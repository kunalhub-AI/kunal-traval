import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

async function hmacSha256Hex(secret: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function escapePdfText(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function buildSimpleReceiptPdf(lines: string[]): Uint8Array {
  const textOps = lines
    .map((line, i) => `1 0 0 1 50 ${760 - i * 24} Tm (${escapePdfText(line)}) Tj`)
    .join("\n");
  const stream = `BT\n/F1 12 Tf\n${textOps}\nET`;

  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
    `4 0 obj << /Length ${stream.length} >> stream\n${stream}\nendstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + "\n";
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const off of offsets) {
    pdf += `${String(off).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new TextEncoder().encode(pdf);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const razorpayKeyId = Deno.env.get("RAZORPAY_KEY_ID");
    const razorpayKeySecret = Deno.env.get("RAZORPAY_KEY_SECRET");

    if (!razorpayKeyId || !razorpayKeySecret) {
      return new Response(JSON.stringify({ error: "Payment gateway not configured" }), {
        status: 503,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const userClient = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });
    const {
      data: { user },
      error: authErr,
    } = await userClient.auth.getUser();
    if (authErr || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = await req.json();
    const {
      bookingId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      action,
    } = body;

    const adminClient = createClient(supabaseUrl, supabaseServiceKey);

    // Safe status-check mode for PENDING payments
    if (action === "check_status" && bookingId) {
      const { data: latest } = await adminClient
        .from("payments")
        .select("*")
        .eq("booking_id", bookingId)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      return new Response(JSON.stringify({ payment: latest }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !bookingId) {
      return new Response(JSON.stringify({ error: "Missing payment verification parameters" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 1. Cryptographic HMAC-SHA256 signature verification
    const expectedSig = await hmacSha256Hex(
      razorpayKeySecret,
      `${razorpay_order_id}|${razorpay_payment_id}`
    );
    if (expectedSig !== razorpay_signature) {
      await adminClient
        .from("payments")
        .update({ payment_status: "FAILED", verification_status: "FAILED" })
        .eq("gateway_order_id", razorpay_order_id);

      return new Response(JSON.stringify({ error: "Invalid payment signature" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 2. Server-to-server verification directly with Razorpay Payments API
    const basicAuth = btoa(`${razorpayKeyId}:${razorpayKeySecret}`);
    const rzpPayRes = await fetch(`https://api.razorpay.com/v1/payments/${razorpay_payment_id}`, {
      headers: { Authorization: `Basic ${basicAuth}` },
    });
    const rzpPay = await rzpPayRes.json();

    if (!rzpPayRes.ok || !["captured", "authorized"].includes(rzpPay.status)) {
      await adminClient
        .from("payments")
        .update({
          gateway_transaction_id: razorpay_payment_id,
          payment_status: rzpPay.status === "failed" ? "FAILED" : "PENDING",
          verification_status: rzpPay.status === "failed" ? "FAILED" : "UNVERIFIED",
        })
        .eq("gateway_order_id", razorpay_order_id);

      return new Response(
        JSON.stringify({
          error: "Payment not captured by gateway",
          status: rzpPay.status || "failed",
        }),
        { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const paidAt = new Date().toISOString();
    const receiptNumber = `RECEIPT-${bookingId}`;
    const paymentMethod = (rzpPay.method || "UPI").toUpperCase();
    const utrRef =
      rzpPay?.acquirer_data?.rrn ||
      rzpPay?.acquirer_data?.upi_transaction_id ||
      rzpPay?.acquirer_data?.bank_transaction_id ||
      null;

    // Fetch existing payment row for receipt details
    const { data: existingPay } = await adminClient
      .from("payments")
      .select("*")
      .eq("gateway_order_id", razorpay_order_id)
      .single();

    // 3. Generate PDF receipt and upload to private Supabase Storage bucket 'payments'
    const storagePath = `${bookingId}/${receiptNumber}.pdf`;
    const pdfBytes = buildSimpleReceiptPdf([
      "KUNAL'S TRAVEL - OFFICIAL DIGITAL PAYMENT RECEIPT",
      "============================================================",
      "PAYMENT STATUS: VERIFIED & PAID",
      `Receipt Number: ${receiptNumber}`,
      `Booking ID: ${bookingId}`,
      `Customer Name: ${existingPay.customer_name}`,
      `Email: ${existingPay.customer_email}`,
      `Mobile: ${existingPay.customer_mobile}`,
      `Destination / Package: ${existingPay.destination}`,
      `Travel Date: ${existingPay.travel_date}`,
      `Travellers: ${existingPay.number_of_persons}`,
      `Amount Paid: INR ${Number(existingPay.amount).toLocaleString("en-IN")}`,
      `Payment Method: ${paymentMethod}`,
      `Gateway Transaction ID: ${razorpay_payment_id}`,
      `UTR / UPI Reference: ${utrRef || "N/A"}`,
      `Payment Date & Time: ${paidAt}`,
      "============================================================",
      "Owner: Kunal Bhange | royalcinematic30@gmail.com | +91 9921139862",
    ]);

    await adminClient.storage.from("payments").upload(storagePath, pdfBytes, {
      contentType: "application/pdf",
      upsert: true,
    });

    // 4. Update public.payments and public.bookings atomically
    const { data: verifiedPayment, error: updateErr } = await adminClient
      .from("payments")
      .update({
        payment_method: paymentMethod,
        gateway_transaction_id: razorpay_payment_id,
        utr_reference: utrRef,
        payment_status: "PAID",
        verification_status: "VERIFIED",
        receipt_number: receiptNumber,
        receipt_url: storagePath,
        paid_at: paidAt,
      })
      .eq("gateway_order_id", razorpay_order_id)
      .select()
      .single();

    if (updateErr) {
      return new Response(JSON.stringify({ error: updateErr.message }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    await adminClient
      .from("bookings")
      .update({
        payment_status: "Verified & Paid",
        status: "Confirmed (Demo)",
        utr_number: utrRef || razorpay_payment_id,
        receipt_number: receiptNumber,
        verified_at: paidAt,
      })
      .eq("id", bookingId);

    return new Response(JSON.stringify({ payment: verifiedPayment }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Verification error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

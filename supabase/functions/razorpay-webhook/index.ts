import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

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

Deno.serve(async (req: Request) => {
  try {
    const webhookSecret = Deno.env.get("RAZORPAY_WEBHOOK_SECRET");
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    if (!webhookSecret) {
      return new Response(JSON.stringify({ error: "Webhook secret not configured" }), { status: 503 });
    }

    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") || "";
    const expected = await hmacSha256Hex(webhookSecret, rawBody);

    if (signature !== expected) {
      return new Response(JSON.stringify({ error: "Invalid webhook signature" }), { status: 400 });
    }

    const payload = JSON.parse(rawBody);
    const event = payload.event as string;
    const payEntity = payload?.payload?.payment?.entity;

    if (!payEntity?.order_id) {
      return new Response(JSON.stringify({ received: true }), { status: 200 });
    }

    const adminClient = createClient(supabaseUrl, supabaseServiceKey);

    if (event === "payment.captured" || event === "order.paid") {
      const { data: row } = await adminClient
        .from("payments")
        .select("*")
        .eq("gateway_order_id", payEntity.order_id)
        .maybeSingle();

      if (row && row.payment_status !== "PAID") {
        const paidAt = new Date().toISOString();
        const receiptNumber = `RECEIPT-${row.booking_id}`;
        const utrRef = payEntity?.acquirer_data?.rrn || payEntity?.acquirer_data?.upi_transaction_id || null;

        await adminClient
          .from("payments")
          .update({
            payment_method: (payEntity.method || "UPI").toUpperCase(),
            gateway_transaction_id: payEntity.id,
            utr_reference: utrRef,
            payment_status: "PAID",
            verification_status: "VERIFIED",
            receipt_number: receiptNumber,
            paid_at: paidAt,
          })
          .eq("id", row.id);

        await adminClient
          .from("bookings")
          .update({
            payment_status: "Verified & Paid",
            status: "Confirmed (Demo)",
            utr_number: utrRef || payEntity.id,
            receipt_number: receiptNumber,
            verified_at: paidAt,
          })
          .eq("id", row.booking_id);
      }
    } else if (event === "payment.failed") {
      await adminClient
        .from("payments")
        .update({
          gateway_transaction_id: payEntity.id,
          payment_status: "FAILED",
          verification_status: "FAILED",
        })
        .eq("gateway_order_id", payEntity.order_id)
        .neq("payment_status", "PAID");
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Webhook error" }),
      { status: 500 }
    );
  }
});

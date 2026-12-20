import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Compass,
  Download,
  FileDown,
  Mail,
  MapPin,
  Phone,
  Printer,
  Share2,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import type { BookingRecord, PaymentRecord } from '../types/travel';
import { useSound } from '../context/SoundContext';
import { supabase } from '../lib/supabase';

interface Props {
  booking: BookingRecord;
  payment?: PaymentRecord;
}

function formatVerifiedDateTime(iso?: string): string {
  const date = iso ? new Date(iso) : new Date();
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export const DigitalPaymentReceipt: React.FC<Props> = ({ booking, payment }) => {
  const { playSound } = useSound();

  const isVerified =
    (payment?.payment_status === 'PAID' && payment?.verification_status === 'VERIFIED') ||
    booking.paymentStatus === 'Verified & Paid';

  // Security guard: NEVER display a paid receipt unless server-confirmed VERIFIED & PAID
  if (!isVerified) {
    return null;
  }

  const receiptNumber =
    payment?.receipt_number ||
    booking.receiptNumber ||
    `RECEIPT-${booking.id}`;
  const verifiedTime = formatVerifiedDateTime(payment?.paid_at || booking.verifiedAt);
  const amountPaid = payment ? Number(payment.amount) : booking.totalPrice;
  const paymentMethod = payment?.payment_method || 'UPI / PhonePe';
  const transactionId = payment?.gateway_transaction_id || booking.id;
  const utrRef = payment?.utr_reference || booking.utrNumber || 'N/A';
  const travellersText = `${booking.adults} Adult${booking.adults > 1 ? 's' : ''}${
    booking.children > 0 ? `, ${booking.children} Child${booking.children > 1 ? 'ren' : ''}` : ''
  }`;

  const handleDownloadPdf = async () => {
    playSound('click');
    // Prefer downloading the server-generated PDF stored in private Supabase Storage bucket 'payments'
    if (supabase && payment?.receipt_url) {
      const { data } = await supabase.storage
        .from('payments')
        .createSignedUrl(payment.receipt_url, 60);
      if (data?.signedUrl) {
        window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
        return;
      }
    }
    window.print();
  };

  const handlePrintOrPdf = () => {
    playSound('click');
    window.print();
  };

  const handleSaveReceipt = () => {
    playSound('click');
    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Kunal's Travel — Digital Payment Receipt (${receiptNumber})</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f4f4f5; color: #111; padding: 24px; }
  .card { max-width: 680px; margin: 0 auto; background: #fff; border-radius: 16px; border: 1px solid #e4e4e7; overflow: hidden; }
  .banner { background: #059669; color: #fff; padding: 24px; text-align: center; }
  .body { padding: 28px; }
  .row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #f4f4f5; font-size: 14px; }
  .label { color: #52525b; }
  .val { font-weight: 700; color: #111; text-align: right; }
  .amount { font-size: 28px; font-weight: 800; color: #059669; }
</style>
</head>
<body>
  <div class="card">
    <div class="banner">
      <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;opacity:.9;">Kunal's Travel — Official Digital Payment Receipt</div>
      <h1 style="margin:8px 0 4px;font-size:26px;">Payment Successful</h1>
      <div>Status: Verified &amp; Paid</div>
    </div>
    <div class="body">
      <div class="row"><span class="label">Verified Payment Amount</span><span class="amount">₹${booking.totalPrice.toLocaleString('en-IN')}</span></div>
      <div class="row"><span class="label">Receipt Number</span><span class="val">${receiptNumber}</span></div>
      <div class="row"><span class="label">Booking ID</span><span class="val">${booking.id}</span></div>
      <div class="row"><span class="label">Customer Name</span><span class="val">${booking.customerName}</span></div>
      <div class="row"><span class="label">Mobile Number</span><span class="val">${booking.customerPhone}</span></div>
      <div class="row"><span class="label">Email Address</span><span class="val">${booking.customerEmail}</span></div>
      <div class="row"><span class="label">Destination / Package</span><span class="val">${booking.destinationName} (${booking.state}) — ${booking.mode}</span></div>
      <div class="row"><span class="label">Travel Date &amp; Duration</span><span class="val">${booking.travelDate} (${booking.durationDays} Days)</span></div>
      <div class="row"><span class="label">Number of Travellers</span><span class="val">${travellersText}</span></div>
      <div class="row"><span class="label">UTR / UPI Transaction Ref</span><span class="val">${booking.utrNumber || 'Verified via PhonePe'}</span></div>
      <div class="row"><span class="label">Verified Date &amp; Time</span><span class="val">${verifiedTime}</span></div>
      <p style="margin-top:20px;font-size:12px;color:#71717a;text-align:center;">Issued by Kunal's Travel • Owner: Kunal Bhange • royalcinematic30@gmail.com • +91 9921139862</p>
    </div>
  </div>
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `KunalsTravel-Receipt-${receiptNumber}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShareWhatsApp = () => {
    playSound('click');
    const text = [
      `*Kunal's Travel — Digital Payment Receipt*`,
      `Status: *Verified & Paid*`,
      `Receipt No: ${receiptNumber}`,
      `Booking ID: ${booking.id}`,
      `Customer: ${booking.customerName}`,
      `Destination: ${booking.destinationName} (${booking.mode})`,
      `Travel Date: ${booking.travelDate} (${booking.durationDays} Days)`,
      `Travellers: ${travellersText}`,
      `Verified Amount: ₹${booking.totalPrice.toLocaleString('en-IN')}`,
      `UTR / UPI Ref: ${booking.utrNumber || 'Verified via PhonePe'}`,
      `Verified On: ${verifiedTime}`,
    ].join('\n');
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="printable-receipt mx-auto max-w-3xl overflow-hidden rounded-3xl border border-emerald-500/40 bg-[#0d1110] shadow-[0_30px_90px_-20px_rgba(16,185,129,0.3)]"
    >
      {/* Green Payment Successful Header */}
      <div className="relative overflow-hidden border-b border-emerald-500/25 bg-gradient-to-r from-emerald-950/90 via-emerald-900/60 to-emerald-950/90 px-6 py-8 text-center sm:px-10">
        <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-emerald-400/60 bg-emerald-500/20 text-emerald-300 shadow-lg shadow-emerald-500/25">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-500/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
          <ShieldCheck className="h-3.5 w-3.5" />
          Verified &amp; Paid
        </div>
        <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
          Payment Successful
        </h2>
        <p className="mt-1 text-xs text-emerald-100/80">
          Your PhonePe payment has been verified by Kunal&apos;s Travel Admin.
        </p>

        {/* Verified Payment Amount */}
        <div className="mt-5 inline-block rounded-2xl border border-emerald-400/35 bg-black/45 px-7 py-3">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-300">
            Verified Payment Amount
          </p>
          <p className="mt-0.5 text-3xl font-extrabold text-white sm:text-4xl">
            ₹{booking.totalPrice.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {/* Receipt Metadata & Customer Booking Summary */}
      <div className="space-y-6 p-6 sm:p-8">
        {/* Brand + Unique Receipt Number & Booking ID */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/45 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF9800]/40 bg-[#FF9800]/15 text-[#FF9800]">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-white">
                Kunal&apos;s <span className="text-[#FF9800]">Travel</span>
              </p>
              <p className="text-[11px] text-neutral-400">Official Digital Payment Receipt</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-right">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-neutral-400">Receipt Number</p>
              <p className="font-mono text-sm font-bold text-emerald-400">{receiptNumber}</p>
            </div>
            <div className="border-l border-white/10 pl-4">
              <p className="text-[10px] uppercase tracking-wider text-neutral-400">Booking ID</p>
              <p className="font-mono text-sm font-bold text-[#FF9800]">{booking.id}</p>
            </div>
          </div>
        </div>

        {/* Short Booking Summary Grid */}
        <div className="grid gap-3.5 text-sm sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-neutral-400">
              <User className="h-3.5 w-3.5 text-emerald-400" />
              Customer Name
            </p>
            <p className="mt-1 font-bold text-white">{booking.customerName}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-neutral-400">
              <Phone className="h-3.5 w-3.5 text-emerald-400" />
              Mobile Number
            </p>
            <p className="mt-1 font-bold text-white">{booking.customerPhone}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-neutral-400">
              <Mail className="h-3.5 w-3.5 text-emerald-400" />
              Email Address
            </p>
            <p className="mt-1 truncate font-bold text-white">{booking.customerEmail}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-neutral-400">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              Destination / Package
            </p>
            <p className="mt-1 font-bold text-white">
              {booking.destinationName} <span className="text-neutral-400">({booking.mode})</span>
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-neutral-400">
              <Calendar className="h-3.5 w-3.5 text-emerald-400" />
              Travel Date
            </p>
            <p className="mt-1 font-bold text-white">
              {booking.travelDate} • {booking.durationDays} Days
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
            <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-neutral-400">
              <Users className="h-3.5 w-3.5 text-emerald-400" />
              Number of Travellers
            </p>
            <p className="mt-1 font-bold text-white">{travellersText}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-neutral-400">
              Payment Method &amp; Transaction ID
            </p>
            <p className="mt-1 font-mono font-bold text-white">
              {paymentMethod} • {transactionId}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-neutral-400">
              UTR / UPI Reference &amp; Amount Paid
            </p>
            <p className="mt-1 font-mono font-bold text-emerald-300">
              {utrRef} • ₹{amountPaid.toLocaleString('en-IN')}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-3.5 sm:col-span-2">
            <p className="text-[11px] uppercase tracking-wider text-neutral-400">
              Payment Verification Date &amp; Time
            </p>
            <p className="mt-1 font-bold text-white">{verifiedTime}</p>
          </div>
        </div>

        {/* Receipt Action Buttons (Hidden when printing) */}
        <div className="no-print grid gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-xs font-extrabold text-black transition hover:bg-emerald-400"
          >
            <FileDown className="h-4 w-4" />
            Download PDF Receipt
          </button>

          <button
            type="button"
            onClick={handleSaveReceipt}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/45 bg-emerald-500/10 px-4 py-3 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500 hover:text-black"
          >
            <Download className="h-4 w-4" />
            Save Receipt
          </button>

          <button
            type="button"
            onClick={handleShareWhatsApp}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-green-500/45 bg-green-500/10 px-4 py-3 text-xs font-bold text-green-300 transition hover:bg-green-500 hover:text-black"
          >
            <Share2 className="h-4 w-4" />
            WhatsApp
          </button>

          <button
            type="button"
            onClick={handlePrintOrPdf}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-bold text-white transition hover:border-emerald-400 hover:text-emerald-300"
          >
            <Printer className="h-4 w-4" />
            Print Receipt
          </button>
        </div>

        <p className="text-center text-[11px] text-neutral-500">
          Kunal&apos;s Travel • Owner: Kunal Bhange • royalcinematic30@gmail.com • +91 9921139862
        </p>
      </div>
    </motion.div>
  );
};

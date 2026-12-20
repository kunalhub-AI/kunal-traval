import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  Calendar,
  Check,
  Clock,
  Copy,
  CreditCard,
  Loader2,
  Lock,
  MapPin,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Users,
  XCircle,
} from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import { useSound } from '../context/SoundContext';
import { supabase } from '../lib/supabase';
import { DigitalPaymentReceipt } from '../components/DigitalPaymentReceipt';
import type {
  BookingRecord,
  PaymentRecord,
  PaymentStatus,
  RoomType,
  TravellerType,
} from '../types/travel';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (res: unknown) => void) => void;
    };
  }
}

interface RawBookingRow {
  id: string;
  mode: 'Full Tour Booking' | 'Custom Trip Planning';
  destination_id: string;
  destination_name: string;
  state: string;
  category_name: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  travel_date: string;
  duration_days: number;
  adults: number;
  children: number;
  room_type: RoomType;
  rooms_count: number;
  traveller_type: TravellerType;
  hotel_tier: string;
  transport_mode: string;
  special_requests: string | null;
  total_price: number;
  status: BookingRecord['status'];
  payment_status: PaymentStatus;
  utr_number: string | null;
  receipt_number: string | null;
  payment_submitted_at: string | null;
  verified_at: string | null;
  created_at: string;
}

function mapRawBooking(row: RawBookingRow): BookingRecord {
  return {
    id: row.id,
    mode: row.mode,
    destinationId: row.destination_id,
    destinationName: row.destination_name,
    state: row.state,
    categoryName: row.category_name,
    customerName: row.customer_name,
    customerEmail: row.customer_email,
    customerPhone: row.customer_phone,
    travelDate: row.travel_date,
    durationDays: row.duration_days,
    adults: row.adults,
    children: row.children,
    roomType: row.room_type,
    roomsCount: row.rooms_count,
    travellerType: row.traveller_type,
    hotelTier: row.hotel_tier,
    transportMode: row.transport_mode,
    specialRequests: row.special_requests ?? undefined,
    totalPrice: Number(row.total_price),
    status: row.status,
    paymentStatus: row.payment_status,
    utrNumber: row.utr_number ?? undefined,
    receiptNumber: row.receipt_number ?? undefined,
    paymentSubmittedAt: row.payment_submitted_at ?? undefined,
    verifiedAt: row.verified_at ?? undefined,
    createdAt: row.created_at,
  };
}

function loadRazorpayCheckoutScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export const PaymentPage: React.FC = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const { bookings } = useTravel();
  const { playSound } = useSound();

  const contextBooking = bookings.find((b) => b.id === bookingId);
  const [booking, setBooking] = useState<BookingRecord | null>(contextBooking ?? null);
  const [payment, setPayment] = useState<PaymentRecord | null>(null);
  const [loadingPage, setLoadingPage] = useState(!contextBooking);
  const [processing, setProcessing] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [gatewayError, setGatewayError] = useState('');
  const [copied, setCopied] = useState(false);

  // Fetch live booking & payment records from Supabase (RLS-enforced) + subscribe to Realtime
  useEffect(() => {
    if (!supabase || !bookingId) {
      setLoadingPage(false);
      return;
    }

    let mounted = true;

    (async () => {
      const [bRes, pRes] = await Promise.all([
        supabase.from('bookings').select('*').eq('id', bookingId).maybeSingle(),
        supabase
          .from('payments')
          .select('*')
          .eq('booking_id', bookingId)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle(),
      ]);
      if (!mounted) return;
      if (bRes.data) setBooking(mapRawBooking(bRes.data as RawBookingRow));
      if (pRes.data) setPayment(pRes.data as PaymentRecord);
      setLoadingPage(false);
    })();

    const channel = supabase
      .channel(`payment-live-${bookingId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'payments', filter: `booking_id=eq.${bookingId}` },
        (payload) => {
          if (!mounted || !payload.new) return;
          const next = payload.new as PaymentRecord;
          setPayment(next);
          if (next.payment_status === 'PAID' && next.verification_status === 'VERIFIED') {
            playSound('paymentVerified');
          }
        }
      )
      .subscribe();

    return () => {
      mounted = false;
      supabase?.removeChannel(channel);
    };
  }, [bookingId, playSound]);

  useEffect(() => {
    playSound('paymentEnter');
  }, [playSound]);

  const handleCopyBookingId = async () => {
    if (!booking) return;
    try {
      await navigator.clipboard.writeText(booking.id);
      setCopied(true);
      playSound('click');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handlePayNow = async () => {
    if (!booking || !supabase) return;
    setGatewayError('');
    setProcessing(true);
    playSound('click');

    try {
      // 1. Create Razorpay order securely on backend using actual Supabase booking amount
      const { data, error } = await supabase.functions.invoke('create-razorpay-order', {
        body: { bookingId: booking.id },
      });

      if (error || data?.error) {
        const msg =
          data?.error ||
          error?.message ||
          'Payment gateway is not yet configured on the backend. Please configure Razorpay secrets in Supabase Edge Functions.';
        setGatewayError(msg);
        playSound('error');
        setProcessing(false);
        return;
      }

      // 2. Load official Razorpay Checkout script
      const scriptLoaded = await loadRazorpayCheckoutScript();
      if (!scriptLoaded || !window.Razorpay) {
        setGatewayError('Could not load Razorpay Checkout. Please check your internet connection.');
        playSound('error');
        setProcessing(false);
        return;
      }

      // 3. Open Razorpay Checkout (PhonePe, UPI, Debit Card, Credit Card, Net Banking)
      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency || 'INR',
        name: "Kunal's Travel",
        description: `${booking.destinationName} (${booking.mode}) — ${booking.id}`,
        order_id: data.orderId,
        prefill: {
          name: booking.customerName,
          email: booking.customerEmail,
          contact: booking.customerPhone,
        },
        theme: {
          color: '#FF9800',
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          // 4. Verify payment cryptographically on backend (never trust frontend callback alone)
          if (!supabase) return;
          setProcessing(true);
          const { data: verifyData, error: verifyErr } = await supabase.functions.invoke(
            'verify-razorpay-payment',
            {
              body: {
                bookingId: booking.id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
            }
          );
          setProcessing(false);

          if (verifyErr || verifyData?.error) {
            setGatewayError(verifyData?.error || verifyErr?.message || 'Payment verification failed.');
            playSound('error');
            return;
          }

          if (verifyData?.payment) {
            setPayment(verifyData.payment as PaymentRecord);
            playSound('paymentVerified');
          }
        },
        modal: {
          ondismiss: () => {
            setProcessing(false);
          },
        },
      });

      rzp.on('payment.failed', () => {
        setProcessing(false);
        setGatewayError('PAYMENT FAILED — The transaction could not be completed. You may try again.');
        playSound('error');
      });

      rzp.open();
    } catch (err) {
      setGatewayError(err instanceof Error ? err.message : 'Unable to initiate online payment.');
      playSound('error');
      setProcessing(false);
    }
  };

  const handleCheckStatus = async () => {
    if (!booking || !supabase) return;
    setCheckingStatus(true);
    playSound('click');
    const { data } = await supabase.functions.invoke('verify-razorpay-payment', {
      body: { bookingId: booking.id, action: 'check_status' },
    });
    setCheckingStatus(false);
    if (data?.payment) {
      setPayment(data.payment as PaymentRecord);
      if (data.payment.payment_status === 'PAID') {
        playSound('paymentVerified');
      }
    }
  };

  if (loadingPage) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-[#050505] text-sm text-neutral-400">
        <Loader2 className="mr-2 h-5 w-5 animate-spin text-[#FF9800]" />
        Loading secure checkout...
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#050505] px-4 text-center">
        <h1 className="text-2xl font-bold text-white">Booking Not Found</h1>
        <p className="mt-2 max-w-md text-sm text-neutral-400">
          We could not find booking <span className="font-mono text-[#FF9800]">{bookingId}</span>{' '}
          for your account.
        </p>
        <Link
          to="/destinations"
          className="mt-6 rounded-xl bg-[#FF9800] px-6 py-3 text-sm font-bold text-black"
        >
          Explore Destinations
        </Link>
      </div>
    );
  }

  const isVerifiedPaid =
    (payment?.payment_status === 'PAID' && payment?.verification_status === 'VERIFIED') ||
    booking.paymentStatus === 'Verified & Paid';
  const isFailed = payment?.payment_status === 'FAILED';
  const isPending = payment?.payment_status === 'PENDING';

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050505] py-10 pb-20 text-white">
      <div className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-[#FF9800]/12 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/destinations"
            onClick={() => playSound('click')}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-neutral-200 transition hover:border-[#FF9800] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Destinations
          </Link>

          <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold ${
              isVerifiedPaid
                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                : isFailed
                ? 'border-red-500/50 bg-red-500/15 text-red-300'
                : 'border-[#FF9800]/45 bg-[#FF9800]/10 text-[#FF9800]'
            }`}
          >
            {isVerifiedPaid ? (
              <ShieldCheck className="h-4 w-4" />
            ) : isFailed ? (
              <XCircle className="h-4 w-4" />
            ) : (
              <Clock className="h-4 w-4" />
            )}
            {isVerifiedPaid
              ? 'VERIFIED & PAID'
              : isFailed
              ? 'PAYMENT FAILED'
              : isPending
              ? 'PAYMENT PENDING'
              : 'READY FOR ONLINE PAYMENT'}
          </span>
        </div>

        {/* AUTOMATIC DIGITAL PAYMENT RECEIPT (ONLY AFTER SERVER-VERIFIED GATEWAY CONFIRMATION) */}
        {isVerifiedPaid ? (
          <DigitalPaymentReceipt booking={booking} payment={payment ?? undefined} />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid gap-8 lg:grid-cols-12"
          >
            {/* LEFT: Booking Summary */}
            <div className="space-y-6 lg:col-span-7">
              <div className="rounded-3xl border border-white/10 bg-[#111111] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                      Booking Summary
                    </p>
                    <h1 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                      {booking.destinationName}
                    </h1>
                    <p className="text-xs text-neutral-400">
                      {booking.state} • {booking.mode}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/50 px-3.5 py-2">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-neutral-500">
                        Booking ID
                      </p>
                      <p className="font-mono text-sm font-bold text-[#FF9800]">{booking.id}</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyBookingId}
                      title="Copy Booking ID"
                      className="ml-1 flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-neutral-300 hover:border-[#FF9800] hover:text-[#FF9800]"
                    >
                      {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="mt-5 grid gap-3.5 text-sm sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-black/45 p-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                      Customer Name
                    </p>
                    <p className="mt-1 font-bold text-white">{booking.customerName}</p>
                    <p className="text-xs text-neutral-400">{booking.customerPhone}</p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-black/45 p-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                      Email Address
                    </p>
                    <p className="mt-1 truncate font-bold text-white">{booking.customerEmail}</p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-black/45 p-3.5">
                    <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-neutral-500">
                      <Calendar className="h-3.5 w-3.5 text-[#FF9800]" />
                      Travel Date
                    </p>
                    <p className="mt-1 font-bold text-white">
                      {booking.travelDate} ({booking.durationDays} Days)
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-black/45 p-3.5">
                    <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-neutral-500">
                      <Users className="h-3.5 w-3.5 text-[#FF9800]" />
                      Travellers &amp; Stay
                    </p>
                    <p className="mt-1 font-bold text-white">
                      {booking.adults} Adults
                      {booking.children > 0 ? `, ${booking.children} Children` : ''} •{' '}
                      {booking.roomsCount} Room(s)
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/10 bg-black/45 p-3.5 text-xs text-neutral-300">
                  <MapPin className="h-4 w-4 shrink-0 text-[#FF9800]" />
                  <span>
                    {booking.hotelTier} • {booking.transportMode}
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT: Direct Online Payment Checkout Box */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#FF9800]/40 bg-[#111111] p-6 shadow-2xl sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#FF9800]">
                    Direct Online Payment
                  </span>
                  <Lock className="h-4 w-4 text-emerald-400" />
                </div>

                <div className="mt-4 rounded-2xl border border-white/10 bg-black/55 p-4">
                  <p className="text-xs text-neutral-400">Total Payable Amount</p>
                  <p className="mt-1 text-4xl font-extrabold text-white">
                    ₹{booking.totalPrice.toLocaleString('en-IN')}
                  </p>
                  <p className="mt-1 text-[11px] text-neutral-500">
                    Inclusive of taxes • Verified server-side amount
                  </p>
                </div>

                {/* Supported Payment Methods */}
                <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold text-neutral-300">
                  <div className="rounded-xl border border-white/10 bg-black/40 p-2.5">
                    <Smartphone className="mx-auto mb-1 h-4 w-4 text-[#FF9800]" />
                    PhonePe / UPI
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/40 p-2.5">
                    <CreditCard className="mx-auto mb-1 h-4 w-4 text-[#FF9800]" />
                    Debit / Credit
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/40 p-2.5">
                    <Building2 className="mx-auto mb-1 h-4 w-4 text-[#FF9800]" />
                    Net Banking
                  </div>
                </div>

                {/* Status Banners */}
                {isFailed && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-200">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                    <span>
                      <strong>PAYMENT FAILED:</strong> Your previous payment attempt failed. Please
                      retry using Pay Now.
                    </span>
                  </div>
                )}

                {isPending && (
                  <div className="mt-5 space-y-2.5 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-200">
                    <p className="font-bold text-amber-300">PAYMENT PENDING</p>
                    <p>
                      Order <span className="font-mono">{payment?.gateway_order_id}</span> is
                      awaiting confirmation from the payment gateway.
                    </p>
                    <button
                      type="button"
                      disabled={checkingStatus}
                      onClick={handleCheckStatus}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/20 px-3 py-1.5 text-xs font-bold text-amber-300 hover:bg-amber-500 hover:text-black"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${checkingStatus ? 'animate-spin' : ''}`} />
                      {checkingStatus ? 'Checking...' : 'Check Payment Status'}
                    </button>
                  </div>
                )}

                {gatewayError && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-red-500/40 bg-red-500/10 p-3.5 text-xs leading-relaxed text-red-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                    <span>{gatewayError}</span>
                  </div>
                )}

                {/* Prominent PAY NOW Button */}
                <button
                  type="button"
                  disabled={processing}
                  onClick={handlePayNow}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF9800] py-4 text-base font-extrabold text-black shadow-lg shadow-[#FF9800]/25 transition hover:bg-[#ffa726] disabled:opacity-60"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Processing Secure Payment...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="h-5 w-5" />
                      <span>PAY NOW — ₹{booking.totalPrice.toLocaleString('en-IN')}</span>
                    </>
                  )}
                </button>

                <p className="mt-4 text-center text-[11px] leading-relaxed text-neutral-500">
                  Powered by Razorpay Server-Verified Checkout. Your Digital Payment Receipt is
                  generated automatically upon confirmed payment — no manual UTR entry required.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

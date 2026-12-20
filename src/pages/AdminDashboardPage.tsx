import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  Compass,
  CreditCard,
  Download,
  Globe,
  Headphones,
  Layers,
  Mail,
  MapPin,
  Package,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ALL_STATES } from '../data/destinations';
import { useTravel } from '../context/TravelContext';
import { useSound } from '../context/SoundContext';
import { supabase } from '../lib/supabase';
import type { PaymentRecord } from '../types/travel';

const OWNER_INFO = {
  websiteName: "Kunal's Travel",
  ownerName: 'Kunal Bhange',
  email: 'royalcinematic30@gmail.com',
  phoneDisplay: '+91 9921139862',
  phoneHref: 'tel:+919921139862',
  emailHref: 'mailto:royalcinematic30@gmail.com',
};

export const AdminDashboardPage: React.FC = () => {
  const { destinations, enquiries, dbConnected } = useTravel();
  const { playSound } = useSound();
  const [payments, setPayments] = useState<PaymentRecord[]>([]);

  useEffect(() => {
    const client = supabase;
    if (!client) return;
    let active = true;

    const loadPayments = async () => {
      const { data } = await client
        .from('payments')
        .select('*')
        .order('created_at', { ascending: false });
      if (active && data) setPayments(data as PaymentRecord[]);
    };
    loadPayments();

    const channel = client
      .channel('admin-payments-live')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'payments' }, () => {
        loadPayments();
      })
      .subscribe();

    return () => {
      active = false;
      client.removeChannel(channel);
    };
  }, []);

  const paymentStats = useMemo(() => {
    const paid = payments.filter((p) => p.payment_status === 'PAID');
    const pending = payments.filter((p) => p.payment_status === 'PENDING');
    const failed = payments.filter((p) => p.payment_status === 'FAILED');
    const revenue = paid.reduce((sum, p) => sum + Number(p.amount || 0), 0);
    return {
      total: payments.length,
      paid: paid.length,
      pending: pending.length,
      failed: failed.length,
      revenue,
    };
  }, [payments]);

  const handleDownloadAdminReceipt = async (p: PaymentRecord) => {
    playSound('click');
    if (supabase && p.receipt_url) {
      const { data } = await supabase.storage.from('payments').createSignedUrl(p.receipt_url, 60);
      if (data?.signedUrl) {
        window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
        return;
      }
    }
    window.open(`/payment/${p.booking_id}`, '_blank', 'noopener,noreferrer');
  };

  const totalDestinations = destinations.length;
  const totalCategories = CATEGORIES.length;
  const totalStates = ALL_STATES.length;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const d of destinations) {
      counts[d.categoryId] = (counts[d.categoryId] || 0) + 1;
    }
    return counts;
  }, [destinations]);

  const travelServices = [
    {
      title: 'India Destination Discovery',
      description:
        'Curated directory covering mountains, treks, sacred temples, beaches, waterfalls, heritage forts, wildlife, and unique cultural gems.',
      icon: Compass,
    },
    {
      title: 'Curated Tour Packages',
      description:
        'Ready-to-book Adventure, Trekking, Pilgrimage, Heritage, Wildlife, Beach, and Luxury packages tailored for Family, Couple, Group, and Solo travellers.',
      icon: Package,
    },
    {
      title: 'Flexible Booking & Reservations',
      description:
        'Customizable travel dates, trip duration, traveller count, room categories, hotel tiers, and private or coach transportation options.',
      icon: CalendarCheck,
    },
    {
      title: 'Travel Planning Services',
      description:
        'Day-by-day destination itineraries, seasonal guidance, and personalized route blueprints crafted to make every journey effortless.',
      icon: Sparkles,
    },
    {
      title: 'Side-by-Side Package Comparison',
      description:
        'Compare up to three Indian destinations across pricing, duration, best season, ratings, and traveller suitability before booking.',
      icon: Scale,
    },
    {
      title: 'Dedicated Customer Support',
      description:
        'Direct owner-led enquiry desk for custom multi-city circuits, group bookings, family holidays, and pilgrimage assistance.',
      icon: Headphones,
    },
  ];

  const packageHighlights = [
    { label: 'Adventure & Trekking', detail: 'Himalayan summits, alpine passes & Sahyadri fort trails' },
    { label: 'Pilgrimage & Spiritual', detail: 'Char Dham, Jyotirlingas, Varanasi & sacred shrines' },
    { label: 'Romantic & Luxury', detail: 'Lakefront palaces, houseboats & boutique island stays' },
    { label: 'Family, Group & Solo', detail: 'Multi-room stays, private SUVs & vetted itineraries' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] py-10 pb-20">
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* TOP BRAND & HEADER BANNER */}
        <section className="relative overflow-hidden rounded-3xl border border-amber-500/35 bg-gradient-to-br from-[#151821] via-[#10131a] to-[#1a1308] p-6 shadow-2xl sm:p-10">
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl" />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin Information Dashboard
              </div>

              {/* Website Logo & Name */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-500/50 bg-amber-500/15 text-amber-400 shadow-lg shadow-amber-500/15">
                  <Compass className="h-8 w-8" />
                </div>
                <div>
                  <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    Kunal&apos;s <span className="text-amber-500">Travel</span>
                  </h1>
                  <p className="mt-0.5 text-xs font-medium text-slate-400 sm:text-sm">
                    Official Business Profile, Website Overview &amp; Owner Contact Desk
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Functional Contact Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href={OWNER_INFO.emailHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-black shadow-lg shadow-amber-500/20 transition hover:-translate-y-0.5 hover:bg-amber-400"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </a>
              <a
                href={OWNER_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-500/50 bg-amber-500/10 px-5 py-3 text-sm font-bold text-amber-300 transition hover:-translate-y-0.5 hover:bg-amber-500 hover:text-black"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
            </div>
          </div>
        </section>

        {/* WEBSITE OVERVIEW STATS */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: 'Total Destinations Available',
              value: `${totalDestinations}`,
              sub: 'Curated places across India',
              icon: MapPin,
            },
            {
              label: 'Destination Categories',
              value: `${totalCategories}`,
              sub: 'Trekking, Temples, Beaches & more',
              icon: Layers,
            },
            {
              label: 'Indian States & Regions',
              value: `${totalStates}+`,
              sub: 'Pan-India travel coverage',
              icon: Globe,
            },
            {
              label: 'Traveller Package Styles',
              value: '4 Styles',
              sub: 'Family, Couple, Group & Solo',
              icon: Award,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="group rounded-2xl border border-white/10 bg-[#111111] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-amber-500/45"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">{stat.label}</span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 transition group-hover:bg-amber-500 group-hover:text-black">
                  <stat.icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-white">{stat.value}</p>
              <p className="mt-1 text-xs text-slate-500">{stat.sub}</p>
            </div>
          ))}
        </section>

        {/* OWNER PROFILE + ABOUT US */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Owner Profile Card */}
          <div className="rounded-3xl border border-amber-500/30 bg-[#111111] p-6 lg:col-span-5">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Website Owner Profile
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                Founder &amp; Admin
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-amber-500/40 bg-gradient-to-br from-amber-500/25 to-amber-500/5 text-amber-400">
                <User className="h-8 w-8" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-white">{OWNER_INFO.ownerName}</h2>
                <p className="text-xs font-medium text-amber-400">
                  Owner &amp; Founder — {OWNER_INFO.websiteName}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-[#0a0a0a] p-4 text-sm">
              <div className="flex items-center gap-3">
                <Briefcase className="h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">Website Name</p>
                  <p className="font-semibold text-white">{OWNER_INFO.websiteName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 border-t border-white/10 pt-3">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">Contact Email</p>
                  <a
                    href={OWNER_INFO.emailHref}
                    className="block truncate font-semibold text-white transition hover:text-amber-400"
                  >
                    {OWNER_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 border-t border-white/10 pt-3">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">Contact Number</p>
                  <a
                    href={OWNER_INFO.phoneHref}
                    className="font-semibold text-white transition hover:text-amber-400"
                  >
                    {OWNER_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Business Introduction / About Us + Website Overview */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111111] p-6 lg:col-span-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Business Introduction &amp; About Us
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white">
                About <span className="text-amber-500">Kunal&apos;s Travel</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                Kunal&apos;s Travel is an India-focused travel discovery and tour booking platform.
                We help travellers explore India&apos;s most beautiful destinations, including
                mountains, trekking locations, temples, beaches, waterfalls, historical places,
                wildlife destinations, adventure locations and spiritual destinations. Our platform
                provides travel packages, destination information, booking options and travel
                planning services to make every journey memorable.
              </p>
            </div>

            <div className="mt-6 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-3.5">
                <p className="text-xs font-bold text-amber-400">Pan-India Focus</p>
                <p className="mt-1 text-xs text-slate-400">
                  From Ladakh &amp; Uttarakhand to Kerala, Goa, Rajasthan &amp; Maharashtra.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-3.5">
                <p className="text-xs font-bold text-amber-400">Transparent Options</p>
                <p className="mt-1 text-xs text-slate-400">
                  Clear tour packages, hotel tiers, transport modes &amp; itineraries.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-3.5">
                <p className="text-xs font-bold text-amber-400">Seamless UX</p>
                <p className="mt-1 text-xs text-slate-400">
                  Responsive experience built for mobile, tablet &amp; desktop travellers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TRAVEL SERVICES INFORMATION */}
        <section className="rounded-3xl border border-white/10 bg-[#111111] p-6 sm:p-8">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Platform Capabilities
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white">
              Travel Services <span className="text-amber-500">Information</span>
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {travelServices.map((service) => (
              <div
                key={service.title}
                className="group rounded-2xl border border-white/10 bg-[#0a0a0a] p-5 transition hover:border-amber-500/45"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 transition group-hover:bg-amber-500 group-hover:text-black">
                  <service.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white">{service.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* DESTINATION CATEGORIES */}
        <section className="rounded-3xl border border-white/10 bg-[#111111] p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Complete Directory Coverage
              </span>
              <h2 className="mt-1 text-2xl font-bold text-white">
                {totalCategories} Destination Categories{' '}
                <span className="text-amber-500">({totalDestinations} Places)</span>
              </h2>
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300"
            >
              Explore All Destinations
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/destinations?category=${cat.id}`}
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0a0a0a] p-4 transition hover:-translate-y-0.5 hover:border-amber-500/50"
              >
                <div className="min-w-0 pr-3">
                  <h3 className="truncate text-sm font-bold text-white group-hover:text-amber-400">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {categoryCounts[cat.id] || 0} destinations
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:text-amber-400" />
              </Link>
            ))}
          </div>
        </section>

        {/* TOUR PACKAGE INFO + BOOKING & RESERVATION INFO */}
        <section className="grid gap-6 lg:grid-cols-2">
          {/* Tour Package Information */}
          <div className="rounded-3xl border border-white/10 bg-[#111111] p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Curated Offerings
              </span>
              <Link
                to="/packages"
                className="text-xs font-semibold text-amber-400 hover:underline"
              >
                View Packages →
              </Link>
            </div>
            <h2 className="text-xl font-bold text-white">Tour Package Information</h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Every destination on Kunal&apos;s Travel features structured packages designed around
              Indian traveller preferences, seasons, and comfort levels.
            </p>
            <div className="mt-5 space-y-3">
              {packageHighlights.map((pkg) => (
                <div
                  key={pkg.label}
                  className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#0a0a0a] p-3.5"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <div>
                    <p className="text-sm font-bold text-white">{pkg.label}</p>
                    <p className="text-xs text-slate-400">{pkg.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Booking & Reservation Information */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111111] p-6">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Reservation Workflow
                </span>
                <Link
                  to="/destinations"
                  className="text-xs font-semibold text-amber-400 hover:underline"
                >
                  Start Booking →
                </Link>
              </div>
              <h2 className="text-xl font-bold text-white">Booking &amp; Reservation Information</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Customers can browse any destination, review day-by-day itineraries, compare up to
                three packages, and customize their reservation directly on the platform.
              </p>

              <ul className="mt-5 space-y-3 text-xs text-slate-300">
                {[
                  'Choose travel start date, custom duration (1–14 days), and adult/child traveller count.',
                  'Select preferred room category (Standard, Deluxe, Luxury Suite, Heritage Villa, or Eco Camp).',
                  'Pick hotel tiers (3-Star Comfort, 4-Star Boutique, 5-Star Luxury) and transport (AC Volvo, Private SUV, or Flight + Cab).',
                  'Instant itemized pricing breakdown with full reservation summary and direct enquiry support.',
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#0a0a0a] p-3.5"
                  >
                    <CalendarCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* AUTOMATED PAYMENTS MANAGEMENT & REVENUE ANALYTICS */}
        <section className="rounded-3xl border border-emerald-500/35 bg-[#111111] p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-emerald-400">
                <CreditCard className="h-4 w-4" />
                Automated Payment Gateway • Live Supabase Realtime
              </span>
              <h2 className="mt-1 text-2xl font-bold text-white">
                Payments <span className="text-emerald-400">Management</span>
              </h2>
            </div>
            <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              Auto-Updates on Confirmed Payment
            </span>
          </div>

          {/* 5 Payment KPI Cards */}
          <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: 'Total Payments', value: paymentStats.total, accent: 'text-white' },
              { label: 'Successful Payments', value: paymentStats.paid, accent: 'text-emerald-400' },
              { label: 'Pending Payments', value: paymentStats.pending, accent: 'text-amber-400' },
              { label: 'Failed Payments', value: paymentStats.failed, accent: 'text-red-400' },
              {
                label: 'Total Revenue',
                value: `₹${paymentStats.revenue.toLocaleString('en-IN')}`,
                accent: 'text-[#FF9800]',
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-4"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  {kpi.label}
                </p>
                <p className={`mt-2 text-2xl font-extrabold ${kpi.accent}`}>{kpi.value}</p>
              </div>
            ))}
          </div>

          {/* Payments Table */}
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0a0a0a]">
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead className="border-b border-white/10 bg-black/50 text-neutral-400 uppercase">
                <tr>
                  <th className="p-3.5">Customer Name</th>
                  <th className="p-3.5">Booking ID</th>
                  <th className="p-3.5">Amount</th>
                  <th className="p-3.5">Payment Method</th>
                  <th className="p-3.5">Transaction ID</th>
                  <th className="p-3.5">Payment Status</th>
                  <th className="p-3.5">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {payments.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-6 text-center text-neutral-500">
                      No gateway payment records yet. Confirmed online payments will appear here automatically.
                    </td>
                  </tr>
                ) : (
                  payments.map((p) => (
                    <tr key={p.id} className="hover:bg-white/[0.02]">
                      <td className="p-3.5">
                        <p className="font-semibold text-white">{p.customer_name}</p>
                        <p className="text-neutral-400">{p.customer_mobile}</p>
                      </td>
                      <td className="p-3.5 font-mono font-bold text-[#FF9800]">{p.booking_id}</td>
                      <td className="p-3.5 font-bold text-white">
                        ₹{Number(p.amount).toLocaleString('en-IN')}
                      </td>
                      <td className="p-3.5 text-neutral-300">
                        {p.payment_method || p.payment_gateway}
                      </td>
                      <td className="p-3.5 font-mono text-neutral-300">
                        {p.gateway_transaction_id || p.gateway_order_id || '—'}
                      </td>
                      <td className="p-3.5">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                            p.payment_status === 'PAID'
                              ? 'bg-emerald-500/15 text-emerald-400'
                              : p.payment_status === 'FAILED'
                              ? 'bg-red-500/15 text-red-400'
                              : 'bg-amber-500/15 text-amber-300'
                          }`}
                        >
                          {p.payment_status}
                        </span>
                      </td>
                      <td className="p-3.5">
                        {p.payment_status === 'PAID' ? (
                          <button
                            type="button"
                            onClick={() => handleDownloadAdminReceipt(p)}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-3 py-1.5 font-bold text-emerald-300 hover:bg-emerald-500 hover:text-black"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Receipt
                          </button>
                        ) : (
                          <span className="text-neutral-500">—</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* LIVE CUSTOMER ENQUIRIES INBOX (SUPABASE) */}
        <section className="rounded-3xl border border-white/10 bg-[#111111] p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Supabase Live Database
              </span>
              <h2 className="mt-1 text-2xl font-bold text-white">
                Customer Enquiries <span className="text-amber-500">Inbox ({enquiries.length})</span>
              </h2>
            </div>
            <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              {dbConnected ? 'Connected to Supabase' : 'Local Fallback'}
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {enquiries.slice(0, 6).map((enq) => (
              <div
                key={enq.id}
                className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-amber-400">{enq.id}</span>
                  <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                    {enq.travellerType}
                  </span>
                </div>
                <p className="mt-2 text-sm font-bold text-white">{enq.name}</p>
                <p className="text-xs text-neutral-400">
                  {enq.email} • {enq.phone}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-amber-300">
                  Interest: {enq.destinationInterest}
                </p>
                <p className="mt-2 rounded-xl border border-white/5 bg-black/50 p-2.5 text-xs text-neutral-300">
                  {enq.message}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CUSTOMER ENQUIRY & DIRECT CONTACT SECTION */}
        <section className="relative overflow-hidden rounded-3xl border border-amber-500/40 bg-gradient-to-r from-[#161922] via-[#111111] to-[#1c1409] p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-amber-400">
                <Headphones className="h-4 w-4" />
                Customer Enquiry &amp; Direct Contact
              </span>
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                Connect Directly With <span className="text-amber-500">{OWNER_INFO.ownerName}</span>
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                For custom India travel enquiries, group tour bookings, pilgrimage planning, or
                business partnerships with Kunal&apos;s Travel, reach out directly using the
                contact details below.
              </p>

              <div className="mt-4 grid gap-3 pt-2 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-black/40 p-3.5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">Owner</p>
                  <p className="mt-1 text-sm font-bold text-white">{OWNER_INFO.ownerName}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/40 p-3.5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">Email</p>
                  <p className="mt-1 truncate text-sm font-bold text-amber-400">
                    {OWNER_INFO.email}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/40 p-3.5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">Phone</p>
                  <p className="mt-1 text-sm font-bold text-white">{OWNER_INFO.phoneDisplay}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col">
              <a
                href={OWNER_INFO.emailHref}
                className="flex flex-1 items-center justify-center gap-2.5 rounded-2xl bg-amber-500 px-6 py-4 text-sm font-extrabold text-black shadow-lg shadow-amber-500/25 transition hover:-translate-y-0.5 hover:bg-amber-400"
              >
                <Mail className="h-5 w-5" />
                Email Me ({OWNER_INFO.email})
              </a>
              <a
                href={OWNER_INFO.phoneHref}
                className="flex flex-1 items-center justify-center gap-2.5 rounded-2xl border border-amber-500/60 bg-amber-500/10 px-6 py-4 text-sm font-extrabold text-amber-300 transition hover:-translate-y-0.5 hover:bg-amber-500 hover:text-black"
              >
                <Phone className="h-5 w-5" />
                Call Now ({OWNER_INFO.phoneDisplay})
              </a>
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-xs font-semibold text-slate-200 transition hover:border-amber-500/50 hover:text-white"
              >
                Or Open Online Enquiry Form
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

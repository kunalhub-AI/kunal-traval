import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Heart,
  MapPin,
  Search,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useTravel } from '../context/TravelContext';
import { DestinationCard } from '../components/DestinationCard';

export const HomePage: React.FC = () => {
  const { destinations, reviews } = useTravel();
  const [heroQuery, setHeroQuery] = useState('');
  const [heroCategory, setHeroCategory] = useState('');
  const navigate = useNavigate();

  const featuredDestinations = destinations.filter((d) => d.featured && d.active !== false).slice(0, 6);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroQuery.trim()) params.set('q', heroQuery.trim());
    if (heroCategory) params.set('category', heroCategory);
    navigate(`/destinations?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-[#090a0d]">
      {/* HERO SECTION (Reference-Inspired Framed Dark + Amber Aesthetic) */}
      <section className="relative overflow-hidden px-4 pt-6 pb-16 sm:px-6 lg:px-8 lg:pt-10 lg:pb-24">
        {/* Geometric amber corner accents inspired by reference */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rotate-12 rounded-3xl bg-amber-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 -rotate-12 rounded-3xl bg-amber-500/15 blur-3xl" />

        <div className="mx-auto max-w-7xl">
          <div className="hero-amber-frame relative overflow-hidden rounded-[28px] bg-[#111318]">
            {/* Background Image */}
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1800&q=85"
              alt="Incredible India Himalayan Valleys and Waterfalls"
              className="h-[540px] w-full object-cover object-center sm:h-[580px] lg:h-[620px]"
            />
            {/* Editorial Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#08090c]/95 via-[#08090c]/70 to-black/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#08090c] via-transparent to-black/40" />

            {/* Hero Content */}
            <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10 lg:p-14">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-black/60 px-3.5 py-1.5 text-xs font-semibold text-amber-400 backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  150+ Curated Destinations Across India • Demo Platform
                </span>
                <Link
                  to="/packages"
                  className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md transition hover:border-amber-500/50 hover:text-amber-400 sm:inline-flex"
                >
                  Compare Tour &amp; Planning Prices
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="max-w-3xl space-y-5">
                <h1 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Discover Rare Places{' '}
                  <span className="text-amber-500">Crafted Around Your Story.</span>
                </h1>
                <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Kunal&apos;s Travel designs private journeys and group expeditions across India&apos;s
                  most striking landscapes — from Himalayan treks and sacred Jyotirlingas to royal
                  palaces, Konkan beaches, and hidden waterfalls.
                </p>

                {/* Instant Search Bar */}
                <form
                  onSubmit={handleHeroSearch}
                  className="flex flex-col gap-2.5 rounded-2xl border border-white/15 bg-black/75 p-2.5 backdrop-blur-xl sm:flex-row sm:items-center"
                >
                  <div className="flex flex-1 items-center gap-2.5 px-2">
                    <Search className="h-4 w-4 shrink-0 text-amber-400" />
                    <input
                      type="text"
                      value={heroQuery}
                      onChange={(e) => setHeroQuery(e.target.value)}
                      placeholder="Search Kedarkantha, Goa, Varanasi, Lonavala, Uttarakhand..."
                      className="w-full bg-transparent py-1.5 text-sm text-white placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  <select
                    value={heroCategory}
                    onChange={(e) => setHeroCategory(e.target.value)}
                    className="rounded-xl border border-white/10 bg-[#14171f] px-3 py-2.5 text-xs font-medium text-slate-200 focus:border-amber-500 focus:outline-none sm:w-48"
                  >
                    <option value="">All 11 Categories</option>
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.shortName}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-black transition hover:bg-amber-400"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="border-y border-white/10 bg-[#0d0f14] py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { value: '150+', label: 'Indian Destinations Covered' },
            { value: '11', label: 'Specialized Travel Categories' },
            { value: '2 Plans', label: 'Separate Booking & Planning Fees' },
            { value: '4.8★', label: 'Average Demo Traveller Rating' },
          ].map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="text-2xl font-extrabold text-amber-400 sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11 CATEGORIES SHOWCASE */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Explore By Theme
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-4xl">
              11 Curated India <span className="text-amber-500">Categories</span>
            </h2>
          </div>
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300"
          >
            View All 150 Destinations
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((cat) => {
            const count = destinations.filter((d) => d.categoryId === cat.id).length;
            return (
              <Link
                key={cat.id}
                to={`/destinations?category=${cat.id}`}
                className="group relative flex h-48 flex-col justify-end overflow-hidden rounded-2xl border border-white/10 bg-[#14171f] p-5 transition hover:-translate-y-1 hover:border-amber-500/50"
              >
                <img
                  src={cat.coverImage}
                  alt={cat.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20" />
                <div className="relative z-10">
                  <span className="inline-block rounded-full bg-amber-500/20 border border-amber-500/40 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                    {count} Places
                  </span>
                  <h3 className="mt-2 text-base font-bold text-white group-hover:text-amber-400">
                    {cat.name}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-slate-300">{cat.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED DESTINATIONS */}
      <section className="border-t border-white/10 bg-[#0c0e13] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Handpicked Expeditions
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-4xl">
                Trending Across <span className="text-amber-500">India</span>
              </h2>
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:border-amber-500 hover:text-amber-400"
            >
              Browse Full Directory
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* TRAVELLER STYLES: FAMILY, COUPLE, GROUP, SOLO */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Tailored For Every Traveller
          </span>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-4xl">
            Travel Your Way — <span className="text-amber-500">Family, Couple, Group or Solo</span>
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Family Holidays',
              desc: 'Spacious rooms, kid-friendly itineraries, senior-assisted temple darshans & private SUVs.',
              icon: Users,
              filter: 'Family',
            },
            {
              title: 'Romantic & Couple',
              desc: 'Lakefront palaces in Udaipur, Kashmir houseboats, Andaman sunsets & boutique resorts.',
              icon: Heart,
              filter: 'Couple',
            },
            {
              title: 'Group & Adventure',
              desc: 'Himalayan snow treks, Rishikesh rafting, Rann Utsav camps & Sahyadri fort trails.',
              icon: Compass,
              filter: 'Group',
            },
            {
              title: 'Solo Explorers',
              desc: 'Safe, vetted stays, spiritual retreats in Varanasi & Rishikesh, and flexible trip plans.',
              icon: MapPin,
              filter: 'Solo',
            },
          ].map((item) => (
            <Link
              key={item.title}
              to={`/packages?traveller=${item.filter}`}
              className="group rounded-2xl border border-white/10 bg-[#12151c] p-6 transition hover:border-amber-500/50"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 transition group-hover:bg-amber-500 group-hover:text-black">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-amber-400">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="border-t border-white/10 bg-[#0c0e13] py-16 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Traveller Stories (Demo)
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-4xl">
                Loved by Explorers <span className="text-amber-500">Across India</span>
              </h2>
            </div>
            <Link
              to="/contact"
              className="text-sm font-semibold text-amber-400 hover:text-amber-300"
            >
              Share Your Experience →
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {reviews.slice(0, 4).map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#13161e] p-5"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-400">
                      {rev.travellerType}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold text-white">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {rev.rating}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white">{rev.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                </div>
                <div className="mt-4 border-t border-white/10 pt-3 text-xs">
                  <p className="font-semibold text-white">{rev.author}</p>
                  <p className="text-slate-400">
                    {rev.city} • {rev.destinationName}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

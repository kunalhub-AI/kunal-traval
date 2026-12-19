import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
import { EarthGlobe3D } from '../components/EarthGlobe3D';
import { ErrorBoundary } from '../components/ErrorBoundary';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const { destinations, reviews } = useTravel();
  const [heroQuery, setHeroQuery] = useState('');
  const [heroCategory, setHeroCategory] = useState('');
  const navigate = useNavigate();
  const pageRef = useRef<HTMLDivElement | null>(null);

  const featuredDestinations = destinations
    .filter((d) => d.featured && d.active !== false)
    .slice(0, 6);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero 3D text entrance
      gsap.from('.hero-3d-stagger', {
        y: 36,
        opacity: 0,
        rotateX: -12,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Scroll-triggered 3D section reveals
      gsap.utils.toArray<HTMLElement>('.reveal-3d-section').forEach((section) => {
        gsap.from(section, {
          y: 44,
          opacity: 0,
          scale: 0.97,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroQuery.trim()) params.set('q', heroQuery.trim());
    if (heroCategory) params.set('category', heroCategory);
    navigate(`/destinations?${params.toString()}`);
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-[#090a0d]">
      {/* 3D IMMERSIVE HERO WITH INTERACTIVE WEBGL EARTH GLOBE */}
      <section className="relative overflow-hidden px-4 pt-6 pb-14 sm:px-6 lg:px-8 lg:pt-10 lg:pb-20">
        {/* Ambient Cinematic Volumetric Lighting */}
        <div className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-amber-500/20 blur-[110px]" />
        <div className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-amber-500/15 blur-[120px]" />

        <div className="mx-auto max-w-7xl">
          <div className="hero-amber-frame relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#0e1118] via-[#090b10] to-[#171108]">
            {/* Subtle Cosmic / Atmospheric Backdrop */}
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 75% 40%, rgba(245,158,11,0.28), transparent 48%), radial-gradient(circle at 20% 80%, rgba(56,189,248,0.12), transparent 45%)',
              }}
            />

            <div className="relative z-10 grid items-center gap-6 p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
              {/* Left 3D Typography & Search */}
              <div className="space-y-6 lg:col-span-7">
                <div className="hero-3d-stagger flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-400 backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5" />
                    3D Interactive India Travel Platform • {destinations.length} Unique Places
                  </span>
                </div>

                <h1 className="hero-3d-stagger text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Discover Rare Places{' '}
                  <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-300 bg-clip-text text-transparent">
                    Crafted Around Your Story.
                  </span>
                </h1>

                <p className="hero-3d-stagger max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Explore India in immersive 3D with Kunal&apos;s Travel — spin the interactive
                  globe, click iconic destinations, and reserve curated tours across mountains,
                  temples, beaches, forts, wildlife, and luxury palaces.
                </p>

                {/* Instant Search Bar */}
                <form
                  onSubmit={handleHeroSearch}
                  className="hero-3d-stagger flex flex-col gap-2.5 rounded-2xl border border-white/15 bg-black/75 p-2.5 shadow-2xl backdrop-blur-xl sm:flex-row sm:items-center"
                >
                  <div className="flex flex-1 items-center gap-2.5 px-2">
                    <Search className="h-4 w-4 shrink-0 text-amber-400" />
                    <input
                      type="text"
                      value={heroQuery}
                      onChange={(e) => setHeroQuery(e.target.value)}
                      placeholder="Search Taj Mahal, Kedarkantha, Goa, Manali, Varanasi..."
                      className="w-full bg-transparent py-1.5 text-sm text-white placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>
                  <select
                    value={heroCategory}
                    onChange={(e) => setHeroCategory(e.target.value)}
                    className="rounded-xl border border-white/10 bg-[#14171f] px-3 py-2.5 text-xs font-medium text-slate-200 focus:border-amber-500 focus:outline-none sm:w-44"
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
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-5 py-2.5 text-sm font-extrabold text-black shadow-lg shadow-amber-500/25 transition hover:brightness-110"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                {/* Floating Quick Links */}
                <div className="hero-3d-stagger flex flex-wrap items-center gap-2 pt-1 text-xs">
                  <span className="text-slate-500">Popular 3D Tours:</span>
                  {[
                    { name: 'Leh-Ladakh', id: 'leh-ladakh-mountains' },
                    { name: 'Taj Mahal', id: 'taj-mahal-agra-historical' },
                    { name: 'Kedarnath', id: 'kedarnath-temple-temples' },
                    { name: 'Udaipur', id: 'udaipur-luxury' },
                    { name: 'Goa', id: 'goa-beaches-beaches' },
                  ].map((q) => (
                    <Link
                      key={q.id}
                      to={`/destinations/${q.id}`}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300 transition hover:border-amber-500/60 hover:text-amber-400"
                    >
                      {q.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Right Interactive 3D WebGL Earth Globe */}
              <div className="lg:col-span-5">
                <ErrorBoundary>
                  <EarthGlobe3D />
                </ErrorBoundary>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="reveal-3d-section border-y border-white/10 bg-[#0d0f14] py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { value: `${destinations.length}`, label: 'Unique Indian Destinations' },
            { value: '11', label: 'Specialized Travel Categories' },
            { value: '100%', label: 'Unique Photography Per Place' },
            { value: '4.8★', label: 'Average Traveller Rating' },
          ].map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="text-2xl font-extrabold text-amber-400 sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11 CATEGORIES SHOWCASE */}
      <section className="reveal-3d-section mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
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
            View All {destinations.length} Destinations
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
                className="card-3d-shadow group relative flex h-48 flex-col justify-end overflow-hidden rounded-2xl bg-[#14171f] p-5 transition duration-300 hover:-translate-y-1.5"
              >
                <img
                  src={cat.coverImage}
                  alt={cat.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20" />
                <div className="relative z-10">
                  <span className="inline-block rounded-full border border-amber-500/40 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300 backdrop-blur-sm">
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

      {/* FEATURED 3D DESTINATIONS */}
      <section className="reveal-3d-section border-t border-white/10 bg-[#0c0e13] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                Interactive 3D Expeditions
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

      {/* TRAVELLER STYLES */}
      <section className="reveal-3d-section mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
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
              className="card-3d-shadow group rounded-2xl bg-[#12151c] p-6 transition duration-300 hover:-translate-y-1.5"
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
      <section className="reveal-3d-section border-t border-white/10 bg-[#0c0e13] py-16 pb-20">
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
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#13161e] p-5 transition hover:-translate-y-1 hover:border-amber-500/40"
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

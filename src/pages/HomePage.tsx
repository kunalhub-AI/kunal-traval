import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Play,
  Search,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useTravel } from '../context/TravelContext';
import { useSound } from '../context/SoundContext';
import { DestinationCard } from '../components/DestinationCard';
import { DestinationImage } from '../components/DestinationImage';
import { EarthGlobe3D } from '../components/EarthGlobe3D';
import { ErrorBoundary } from '../components/ErrorBoundary';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const { destinations, reviews } = useTravel();
  const { playSound } = useSound();
  const [heroQuery, setHeroQuery] = useState('');
  const [heroCategory, setHeroCategory] = useState('');
  const navigate = useNavigate();
  const pageRef = useRef<HTMLDivElement | null>(null);
  const globeSectionRef = useRef<HTMLElement | null>(null);

  const featuredDestinations = destinations
    .filter((d) => d.featured && d.active !== false)
    .slice(0, 6);

  const landscapeTrio = destinations.filter((d) => d.active !== false).slice(0, 3);
  const gallerySix = destinations.filter((d) => d.active !== false).slice(6, 12);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    playSound('click');
    const params = new URLSearchParams();
    if (heroQuery.trim()) params.set('q', heroQuery.trim());
    if (heroCategory) params.set('category', heroCategory);
    navigate(`/destinations?${params.toString()}`);
  };

  const scrollToGlobe = () => {
    playSound('click');
    globeSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-[#050505] text-white">
      {/* 1. FULL-BLEED CINEMATIC LANDSCAPE HERO (Exact Reference Style) */}
      <section className="relative flex min-h-[82vh] items-end overflow-hidden bg-black">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=85"
          alt="Incredible India Dramatic Landscapes"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/45 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-[#050505]/35 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pb-20">
          <div className="max-w-3xl space-y-5">
            <h1 className="hero-editorial-in text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Discover Rare Places{' '}
              <span className="text-[#FF9800]">Crafted</span>
              <br />
              <span className="text-[#FF9800]">Around Your Story.</span>
            </h1>
            <p className="hero-editorial-in max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
              We design private and curated journeys to India&apos;s most striking landscapes — from
              hidden Himalayan waterfalls and sacred temples to historic forts and royal palaces,
              with comfort at every step.
            </p>

            {/* Clean Dark Search Bar integrated seamlessly */}
            <form
              onSubmit={handleHeroSearch}
              className="hero-editorial-in mt-6 flex max-w-2xl flex-col gap-2 rounded-2xl border border-white/15 bg-black/75 p-2 backdrop-blur-xl sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-2.5 px-3">
                <Search className="h-4 w-4 shrink-0 text-[#FF9800]" />
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search Kedarkantha, Taj Mahal, Goa, Manali, Varanasi..."
                  className="w-full bg-transparent py-2 text-sm text-white placeholder:text-neutral-500 focus:outline-none"
                />
              </div>
              <select
                value={heroCategory}
                onChange={(e) => setHeroCategory(e.target.value)}
                className="rounded-xl border border-white/10 bg-[#121212] px-3 py-2.5 text-xs font-medium text-neutral-200 focus:border-[#FF9800] focus:outline-none sm:w-44"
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
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF9800] px-5 py-2.5 text-sm font-bold text-black transition hover:bg-[#ffa726]"
              >
                <span>Explore</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 2. THREE-CARD SIGNATURE SECTION (Orange / White / Charcoal — Exact Reference Match) */}
      <section className="reveal-section mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF9800]" />
            Kunal&apos;s Travel
          </span>
          <h2 className="max-w-xl text-2xl font-bold leading-snug text-white sm:text-4xl">
            Journeys Designed With <span className="text-[#FF9800]">Care For</span>
            <br />
            <span className="text-[#FF9800]">Those Who Value Time.</span>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {/* 01 — SOLID ORANGE CARD */}
          <div className="flex min-h-[290px] flex-col justify-between bg-[#FF9800] p-7 text-black transition duration-300 hover:-translate-y-1">
            <div>
              <p className="text-xs font-bold tracking-wider">01</p>
              <div className="mt-3 h-px w-full bg-black/25" />
            </div>
            <div className="mt-10">
              <h3 className="text-2xl font-bold">Private Expeditions</h3>
              <p className="mt-3 text-xs leading-relaxed text-black/80">
                Custom India adventures for families, couples, and groups — planned around your
                pace, interests, and the best season for every region.
              </p>
              <Link
                to="/destinations"
                onClick={() => playSound('click')}
                className="mt-6 inline-block border-b border-black pb-0.5 text-xs font-bold text-black transition hover:opacity-75"
              >
                Explore More
              </Link>
            </div>
          </div>

          {/* 02 — SOLID PURE WHITE CARD */}
          <div className="flex min-h-[290px] flex-col justify-between bg-white p-7 text-black transition duration-300 hover:-translate-y-1">
            <div>
              <p className="text-xs font-bold tracking-wider text-neutral-500">02</p>
              <div className="mt-3 h-px w-full bg-black/15" />
            </div>
            <div className="mt-10">
              <h3 className="text-2xl font-bold">Curated Stays</h3>
              <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                Handpicked retreats near India&apos;s finest mountain views, beaches, and heritage
                palaces — chosen for comfort, character, and quiet surroundings.
              </p>
              <Link
                to="/packages"
                onClick={() => playSound('click')}
                className="mt-6 inline-block border-b border-black pb-0.5 text-xs font-bold text-black transition hover:opacity-75"
              >
                Explore More
              </Link>
            </div>
          </div>

          {/* 03 — DARK CHARCOAL CARD */}
          <div className="flex min-h-[290px] flex-col justify-between border border-white/10 bg-[#141414] p-7 text-white transition duration-300 hover:-translate-y-1 hover:border-[#FF9800]/50">
            <div>
              <p className="text-xs font-bold tracking-wider text-neutral-400">03</p>
              <div className="mt-3 h-px w-full bg-white/15" />
            </div>
            <div className="mt-10">
              <h3 className="text-2xl font-bold">Signature Moments</h3>
              <p className="mt-3 text-xs leading-relaxed text-neutral-400">
                Unforgettable details — from sunrise darshan and Himalayan ridge treks to private
                houseboat cruises and guided heritage fort tours.
              </p>
              <Link
                to="/planner"
                onClick={() => playSound('click')}
                className="mt-6 inline-block border-b border-white/70 pb-0.5 text-xs font-bold text-white transition hover:border-[#FF9800] hover:text-[#FF9800]"
              >
                Explore More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LANDSCAPES WORTH TRAVELING FOR (3-Column Editorial Photo Grid) */}
      <section className="reveal-section border-t border-white/10 bg-[#080808] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF9800]" />
              Kunal&apos;s Travel
            </span>
            <h2 className="max-w-xl text-2xl font-bold leading-snug text-white sm:text-4xl">
              Landscapes Worth <span className="text-[#FF9800]">Traveling For Moments</span>
              <br />
              <span className="text-[#FF9800]">Worth Remembering.</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {landscapeTrio.map((dest) => (
              <Link
                key={dest.id}
                to={`/destinations/${dest.id}`}
                onClick={() => playSound('click')}
                className="group relative h-72 overflow-hidden bg-[#111111]"
              >
                <DestinationImage
                  src={dest.image}
                  alt={dest.name}
                  destinationName={dest.name}
                  stateName={dest.state}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-xs font-semibold text-[#FF9800]">{dest.state}</p>
                  <p className="text-base font-bold text-white">{dest.name}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 grid gap-6 text-xs leading-relaxed text-neutral-400 md:grid-cols-2">
            <p>
              Every Indian destination in our directory of {destinations.length} places is chosen
              for its beauty and character. We curate stays, routes, and local guides so your
              journey feels effortless and authentic.
            </p>
            <p>
              From dramatic Himalayan passes and Sahyadri forts to calm Kerala backwaters and
              sacred ghats, our routes reveal India with comfort, clarity, and instant PhonePe
              booking.
            </p>
          </div>
        </div>
      </section>

      {/* 4. EDITORIAL SPLIT + INTERACTIVE 3D WEBGL EARTH GLOBE */}
      <section ref={globeSectionRef} className="reveal-section border-t border-white/10 bg-[#050505] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF9800]" />
              Interactive 3D Globe
            </span>
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
              Adventure And Leisure, Perfectly Balanced In One Journey.
            </h2>
            <p className="text-sm leading-relaxed text-neutral-400">
              Spin our real-time 3D Earth globe to discover glowing destination pins across Ladakh,
              Kedarnath, Manali, Taj Mahal, Udaipur, Varanasi, Goa, Kerala, Meghalaya, and Andaman.
              Click any pin to explore its itinerary and book directly.
            </p>
            <div className="pt-2">
              <Link
                to="/planner"
                onClick={() => playSound('click')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#FF9800] py-2 pl-5 pr-2 text-sm font-bold text-black transition hover:bg-[#ffa726]"
              >
                <span>Start Planning</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-[#FF9800] transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ErrorBoundary>
              <EarthGlobe3D />
            </ErrorBoundary>
          </div>
        </div>
      </section>

      {/* 5. EXPLORE OUR MOST LOVED DESTINATIONS (3D Cards + 11 Categories) */}
      <section className="reveal-section border-t border-white/10 bg-[#080808] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mx-auto max-w-3xl text-2xl font-bold leading-snug text-white sm:text-4xl">
              Explore Our Most Loved Destinations.{' '}
              <span className="text-[#FF9800]">
                Each One Carefully Selected For Its Beauty And Peace.
              </span>
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>

          {/* Compact 11 Categories Directory Bar */}
          <div className="mt-14 border-t border-white/10 pt-12">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-lg font-bold text-white">
                Browse All <span className="text-[#FF9800]">11 India Categories</span>
              </h3>
              <Link
                to="/destinations"
                onClick={() => playSound('click')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF9800] hover:underline"
              >
                View All {destinations.length} Destinations
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {CATEGORIES.map((cat) => {
                const count = destinations.filter((d) => d.categoryId === cat.id).length;
                return (
                  <Link
                    key={cat.id}
                    to={`/destinations?category=${cat.id}`}
                    onClick={() => playSound('click')}
                    className="group flex items-center justify-between border border-white/10 bg-[#111111] px-4 py-3.5 transition hover:border-[#FF9800]"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white group-hover:text-[#FF9800]">
                        {cat.shortName}
                      </p>
                      <p className="text-[11px] text-neutral-500">{count} Places</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-neutral-500 transition group-hover:text-[#FF9800]" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. TRUSTED BY TRAVELERS (2x2 Dark Quote Cards with Orange Quote Marks — Exact Reference Match) */}
      <section className="reveal-section border-t border-white/10 bg-[#050505] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF9800]" />
              Kunal&apos;s Travel
            </span>
            <h2 className="max-w-xl text-2xl font-bold leading-snug text-white sm:text-4xl">
              Trusted By Travelers <span className="text-[#FF9800]">Who Expect The</span>
              <br />
              <span className="text-[#FF9800]">Extraordinary.</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {reviews.slice(0, 4).map((rev) => (
              <div
                key={rev.id}
                className="flex gap-5 border border-white/10 bg-[#111111] p-7 transition hover:border-[#FF9800]/50"
              >
                <span className="select-none font-serif text-5xl font-black leading-none text-[#FF9800]">
                  &ldquo;
                </span>
                <div className="flex flex-1 flex-col justify-between">
                  <p className="text-sm leading-relaxed text-neutral-200">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center bg-[#FF9800]/15 text-xs font-bold text-[#FF9800] border border-[#FF9800]/30">
                      {rev.author.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{rev.author}</p>
                      <p className="text-[11px] text-neutral-500">
                        {rev.city} • {rev.destinationName}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FULL-WIDTH CINEMATIC VIDEO / SHOWCASE BANNER */}
      <section className="reveal-section relative h-[380px] w-full overflow-hidden bg-black sm:h-[460px]">
        <DestinationImage
          src={destinations[10]?.bannerImage || destinations[0]?.bannerImage || ''}
          alt="Cinematic India Travel Showcase"
          destinationName="Incredible India"
          stateName="Kunal's Travel"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <button
            type="button"
            onClick={scrollToGlobe}
            aria-label="Explore 3D Experience"
            className="group flex h-20 w-20 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md transition duration-300 hover:scale-110 hover:border-[#FF9800] hover:bg-[#FF9800] hover:text-black"
          >
            <Play className="ml-1 h-7 w-7 fill-current" />
          </button>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-200">
            Explore Interactive 3D India Experience
          </p>
        </div>
      </section>

      {/* 8. TRAVEL THAT FEELS PERSONAL (Editorial Story Split) */}
      <section className="reveal-section bg-[#050505] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium text-neutral-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF9800]" />
                Kunal&apos;s Travel
              </span>
              <div className="h-72 overflow-hidden bg-[#111111]">
                <DestinationImage
                  src={destinations[5]?.image || ''}
                  alt="Personal India Journeys"
                  destinationName={destinations[5]?.name || 'India'}
                  stateName={destinations[5]?.state}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <h2 className="text-3xl font-bold leading-snug text-white sm:text-4xl">
                Travel That Feels Personal <span className="text-[#FF9800]">Because</span>
                <br />
                <span className="text-[#FF9800]">Every Guest Is Different.</span>
              </h2>
              <p className="text-sm leading-relaxed text-neutral-300">
                Kunal&apos;s Travel is an India-focused travel discovery and tour booking platform.
                We help travellers explore India&apos;s most beautiful destinations, including
                mountains, trekking locations, temples, beaches, waterfalls, historical places,
                wildlife destinations, adventure locations and spiritual destinations.
              </p>
              <p className="text-sm leading-relaxed text-neutral-400">
                Our platform provides curated travel packages, destination itineraries, seamless
                booking options, and direct owner support led by Kunal Bhange so every journey
                across India is memorable.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact"
                  onClick={() => playSound('click')}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#FF9800] py-2 pl-5 pr-2 text-sm font-bold text-black transition hover:bg-[#ffa726]"
                >
                  <span>Talk To Our Team</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-[#FF9800] transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOLLOW OUR JOURNEYS — 6-COLUMN TRAVEL GALLERY */}
      <section className="reveal-section border-t border-white/10 bg-[#080808] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-3.5 py-1 text-xs font-medium text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF9800]" />
              Kunal&apos;s Travel
            </span>
            <h2 className="max-w-xl text-2xl font-bold leading-snug text-white sm:text-4xl">
              Follow Our Journeys <span className="text-[#FF9800]">Moments Captured</span>
              <br />
              <span className="text-[#FF9800]">Along The Way.</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {gallerySix.map((dest) => (
              <Link
                key={dest.id}
                to={`/destinations/${dest.id}`}
                onClick={() => playSound('click')}
                className="group relative aspect-square overflow-hidden bg-[#111111]"
              >
                <DestinationImage
                  src={dest.image}
                  alt={dest.name}
                  destinationName={dest.name}
                  stateName={dest.state}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">
                  <Camera className="h-5 w-5 text-[#FF9800]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

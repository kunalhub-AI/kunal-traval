import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Hotel,
  MapPin,
  Scale,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import { DestinationCard } from '../components/DestinationCard';
import { DestinationImage } from '../components/DestinationImage';
import type { TravellerType } from '../types/travel';

export const DestinationDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const {
    destinations,
    openBookingModal,
    compareList,
    toggleCompare,
    reviews,
    addReview,
  } = useTravel();

  const destination = destinations.find((d) => d.id === id);

  const [activeSlide, setActiveSlide] = useState(0);
  const [revAuthor, setRevAuthor] = useState('');
  const [revCity, setRevCity] = useState('');
  const [revType, setRevType] = useState<TravellerType>('Family');
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revSubmitted, setRevSubmitted] = useState(false);

  if (!destination) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#050505] px-4 text-center">
        <h1 className="text-2xl font-bold text-white">Destination Not Found</h1>
        <p className="mt-2 text-sm text-slate-400">
          The destination you are looking for is not in our directory.
        </p>
        <Link
          to="/destinations"
          className="mt-6 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-black"
        >
          Browse All Destinations
        </Link>
      </div>
    );
  }

  const gallery = destination.gallery.length > 0 ? destination.gallery : [destination.bannerImage];
  const safeSlide = activeSlide % gallery.length;
  const isCompared = compareList.some((d) => d.id === destination.id);
  const related = destinations
    .filter((d) => d.id !== destination.id && d.categoryId === destination.categoryId)
    .slice(0, 3);
  const destReviews = reviews.filter(
    (r) => r.destinationId === destination.id || r.destinationName === destination.name
  );

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revComment.trim()) return;
    addReview({
      destinationId: destination.id,
      destinationName: destination.name,
      author: revAuthor.trim(),
      city: revCity.trim() || 'India',
      travellerType: revType,
      rating: revRating,
      title: revTitle.trim() || `Memorable trip to ${destination.name}`,
      comment: revComment.trim(),
    });
    setRevAuthor('');
    setRevCity('');
    setRevTitle('');
    setRevComment('');
    setRevSubmitted(true);
    setTimeout(() => setRevSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#050505] pb-20">
      {/* Full-Screen Cinematic Hero Banner (Uses separate bannerImage) */}
      <div className="relative h-[440px] w-full overflow-hidden sm:h-[520px]">
        <DestinationImage
          src={destination.bannerImage}
          alt={`${destination.name} Banner`}
          destinationName={destination.name}
          stateName={destination.state}
          loading="eager"
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-black/55 to-black/30" />

        <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-between px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:border-amber-500"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Destinations
            </Link>
            <button
              type="button"
              onClick={() => toggleCompare(destination)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur-md transition ${
                isCompared
                  ? 'border-amber-500 bg-amber-500 text-black'
                  : 'border-white/20 bg-black/60 text-white hover:border-amber-500'
              }`}
            >
              <Scale className="h-3.5 w-3.5" />
              {isCompared ? 'Added to Compare' : 'Compare Package'}
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28, rotateX: -10 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="perspective-1000"
          >
            <span className="inline-block rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300 backdrop-blur-md">
              {destination.categoryName}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
              {destination.name}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-200">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-amber-400" />
                {destination.state}, India
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-amber-400" />
                {destination.durationDays} Days / {Math.max(1, destination.durationDays - 1)} Nights
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-amber-400" />
                Best Time: {destination.bestTime}
              </span>
              <span className="flex items-center gap-1.5 font-semibold">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {destination.rating} ({destination.reviewCount} reviews)
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto mt-8 grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column */}
        <div className="space-y-8 lg:col-span-8">
          {/* Interactive 3D Photo Carousel */}
          <section className="rounded-2xl border border-white/10 bg-[#111111] p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">3D Destination Gallery</h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length)}
                  aria-label="Previous photo"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-amber-500 hover:text-amber-400"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-xs font-mono text-slate-400">
                  {safeSlide + 1} / {gallery.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % gallery.length)}
                  aria-label="Next photo"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:border-amber-500 hover:text-amber-400"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="perspective-1000 relative h-64 overflow-hidden rounded-2xl border border-white/10 sm:h-80">
              <motion.div
                key={safeSlide}
                initial={{ opacity: 0.4, scale: 0.96, rotateY: 6 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.45 }}
                className="h-full w-full"
              >
                <DestinationImage
                  src={gallery[safeSlide]}
                  alt={`${destination.name} view ${safeSlide + 1}`}
                  destinationName={destination.name}
                  stateName={destination.state}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>

            <div className="mt-3 grid grid-cols-4 gap-2.5">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`h-16 overflow-hidden rounded-xl border transition ${
                    safeSlide === idx
                      ? 'border-amber-500 ring-2 ring-amber-500/40'
                      : 'border-white/10 opacity-65 hover:opacity-100'
                  }`}
                >
                  <DestinationImage
                    src={imgUrl}
                    alt={`${destination.name} thumb ${idx + 1}`}
                    destinationName={destination.name}
                    stateName={destination.state}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </section>

          {/* Overview & Things to Do */}
          <section className="rounded-2xl border border-white/10 bg-[#111111] p-6">
            <h2 className="text-xl font-bold text-white">Overview &amp; Attractions</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {destination.description}
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {destination.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#0a0a0a] p-3 text-xs text-slate-200"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Day-by-Day Itinerary */}
          <section className="rounded-2xl border border-white/10 bg-[#111111] p-6">
            <h2 className="text-xl font-bold text-white">
              Suggested {destination.durationDays}-Day Itinerary
            </h2>
            <div className="mt-5 space-y-4">
              {destination.itinerary.map((item) => (
                <div
                  key={item.day}
                  className="relative rounded-xl border border-white/10 bg-[#0a0a0a] p-4 pl-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-amber-500/15 px-2.5 py-0.5 text-xs font-bold text-amber-400">
                      Day {item.day}
                    </span>
                    <span className="text-xs text-slate-400">{item.meals}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.activities}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Hotel & Transport Options */}
          <section className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#111111] p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                <Hotel className="h-5 w-5 text-amber-400" />
                Hotels &amp; Accommodation
              </h2>
              <div className="mt-4 space-y-3">
                {destination.hotelOptions.map((h) => (
                  <div
                    key={h.id}
                    className="rounded-xl border border-white/10 bg-[#0a0a0a] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white">{h.name}</span>
                      <span className="text-xs font-semibold text-amber-400">
                        {h.priceAddonPerNight === 0
                          ? 'Included'
                          : `+₹${h.priceAddonPerNight}/night`}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-400">{h.tier}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {h.amenities.map((a) => (
                        <span
                          key={a}
                          className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] text-slate-300"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111111] p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                <Car className="h-5 w-5 text-amber-400" />
                Transportation Options
              </h2>
              <div className="mt-4 space-y-3">
                {destination.transportOptions.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-xl border border-white/10 bg-[#0a0a0a] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-white">{t.mode}</span>
                      <span className="text-xs font-semibold text-amber-400">
                        {t.pricePerPerson === 0
                          ? 'Included'
                          : `+₹${t.pricePerPerson}/person`}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{t.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive Location Map */}
          <section className="rounded-2xl border border-white/10 bg-[#111111] p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
              <MapPin className="h-5 w-5 text-amber-400" />
              Location Map — {destination.name}, {destination.state}
            </h2>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a]">
              <iframe
                title={`Map of ${destination.name}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  `${destination.name}, ${destination.state}, India`
                )}&output=embed`}
                loading="lazy"
                className="h-64 w-full border-0 opacity-90"
              />
            </div>
          </section>

          {/* Reviews & Write Review */}
          <section className="rounded-2xl border border-white/10 bg-[#111111] p-6">
            <h2 className="text-xl font-bold text-white">Traveller Reviews (Demo)</h2>
            <div className="mt-4 space-y-3">
              {(destReviews.length > 0 ? destReviews : reviews.slice(0, 2)).map((rev) => (
                <div key={rev.id} className="rounded-xl border border-white/10 bg-[#0a0a0a] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">{rev.title}</span>
                    <span className="flex items-center gap-1 text-xs font-bold text-amber-400">
                      <Star className="h-3.5 w-3.5 fill-amber-400" />
                      {rev.rating}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-300">&ldquo;{rev.comment}&rdquo;</p>
                  <p className="mt-2 text-[11px] text-slate-500">
                    {rev.author} ({rev.city}) • {rev.travellerType} • {rev.date}
                  </p>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleReviewSubmit}
              className="mt-6 space-y-3 rounded-xl border border-white/10 bg-[#0a0a0a] p-4"
            >
              <h3 className="text-sm font-bold text-white">Leave a Review</h3>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={revAuthor}
                  onChange={(e) => setRevAuthor(e.target.value)}
                  className="rounded-lg border border-white/15 bg-[#111111] px-3 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="City (e.g. Mumbai)"
                  value={revCity}
                  onChange={(e) => setRevCity(e.target.value)}
                  className="rounded-lg border border-white/15 bg-[#111111] px-3 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                />
                <select
                  value={revRating}
                  onChange={(e) => setRevRating(Number(e.target.value))}
                  className="rounded-lg border border-white/15 bg-[#111111] px-3 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                >
                  <option value={5}>5 ★ Excellent</option>
                  <option value={4.5}>4.5 ★ Great</option>
                  <option value={4}>4 ★ Good</option>
                </select>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Review Headline"
                  value={revTitle}
                  onChange={(e) => setRevTitle(e.target.value)}
                  className="rounded-lg border border-white/15 bg-[#111111] px-3 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                />
                <select
                  value={revType}
                  onChange={(e) => setRevType(e.target.value as TravellerType)}
                  className="rounded-lg border border-white/15 bg-[#111111] px-3 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                >
                  <option value="Family">Family</option>
                  <option value="Couple">Couple</option>
                  <option value="Group">Group</option>
                  <option value="Solo">Solo</option>
                </select>
              </div>
              <textarea
                rows={2}
                required
                placeholder="Share your experience..."
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#111111] px-3 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
              />
              <div className="flex items-center justify-between">
                <button
                  type="submit"
                  className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-black hover:bg-amber-400"
                >
                  Submit Review
                </button>
                {revSubmitted && (
                  <span className="text-xs font-semibold text-emerald-400">
                    Review added!
                  </span>
                )}
              </div>
            </form>
          </section>
        </div>

        {/* Right Sticky Booking / Planning Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 space-y-5 rounded-3xl border border-amber-500/35 bg-[#111111] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Sample Package Pricing
              </span>
              <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                Demo Data
              </span>
            </div>

            {/* Option 1: Full Tour Booking */}
            <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-4">
              <p className="text-xs font-semibold text-slate-400">Option 1: Full Tour Booking</p>
              <p className="mt-1 text-3xl font-extrabold text-white">
                ₹{destination.bookingPrice.toLocaleString('en-IN')}
                <span className="text-xs font-normal text-slate-400"> / person</span>
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Includes stays, transfers, guided sightseeing &amp; meals as per itinerary.
              </p>
              <button
                type="button"
                onClick={() => openBookingModal(destination, 'Full Tour Booking')}
                className="mt-4 w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-3 text-sm font-extrabold text-black shadow-lg shadow-amber-500/20 transition hover:brightness-110"
              >
                Book Full Tour
              </button>
            </div>

            {/* Option 2: Separate Trip-Planning Price */}
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-400">
                <Sparkles className="h-3.5 w-3.5" />
                Option 2: Custom Trip Planning Only
              </p>
              <p className="mt-1 text-2xl font-extrabold text-amber-400">
                ₹{destination.planningPrice.toLocaleString('en-IN')}
                <span className="text-xs font-normal text-slate-400"> / custom plan</span>
              </p>
              <p className="mt-1 text-xs text-slate-300">
                Get a personalized day-by-day route, hotel shortlist &amp; booking links without
                buying a full package.
              </p>
              <button
                type="button"
                onClick={() => openBookingModal(destination, 'Custom Trip Planning')}
                className="mt-4 w-full rounded-xl border border-amber-500/60 bg-transparent py-2.5 text-sm font-bold text-amber-400 transition hover:bg-amber-500 hover:text-black"
              >
                Reserve Trip Plan
              </button>
            </div>

            <div className="space-y-2 border-t border-white/10 pt-4 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <Users className="h-4 w-4 text-amber-400" />
                Ideal for: {destination.travellerTypes.join(', ')}
              </p>
              <p className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-amber-400" />
                Customizable duration, dates, rooms &amp; transport
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Destinations */}
      {related.length > 0 && (
        <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-bold text-white">
            More in <span className="text-amber-500">{destination.categoryName}</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

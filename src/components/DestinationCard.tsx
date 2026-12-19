import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, MapPin, Scale, Star } from 'lucide-react';
import type { Destination } from '../types/travel';
import { useTravel } from '../context/TravelContext';

interface Props {
  destination: Destination;
}

const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80';

export const DestinationCard: React.FC<Props> = ({ destination }) => {
  const { compareList, toggleCompare, openBookingModal } = useTravel();
  const isCompared = compareList.some((d) => d.id === destination.id);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#12151c] transition duration-300 hover:-translate-y-1 hover:border-amber-500/45 hover:shadow-2xl hover:shadow-amber-500/10">
      {/* Image */}
      <div className="relative h-52 w-full overflow-hidden bg-slate-900">
        <img
          src={destination.image}
          alt={`${destination.name} - ${destination.state}`}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = FALLBACK_IMG;
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12151c] via-black/20 to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[11px] font-medium text-amber-300 backdrop-blur-md">
            {destination.categoryName.split('&')[0].trim()}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {destination.rating}
          </span>
        </div>

        {/* Bottom location */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-200">
          <span className="flex items-center gap-1 font-medium">
            <MapPin className="h-3.5 w-3.5 text-amber-400" />
            {destination.state}
          </span>
          <span className="flex items-center gap-1 rounded-md bg-black/60 px-2 py-0.5 text-[11px] text-slate-200">
            <Calendar className="h-3 w-3 text-amber-400" />
            {destination.durationDays}D / {Math.max(1, destination.durationDays - 1)}N
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <Link
            to={`/destinations/${destination.id}`}
            className="text-lg font-bold text-white transition group-hover:text-amber-400"
          >
            {destination.name}
          </Link>
          <button
            type="button"
            onClick={() => toggleCompare(destination)}
            title={isCompared ? 'Remove from comparison' : 'Add to compare'}
            className={`flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
              isCompared
                ? 'border-amber-500 bg-amber-500 text-black'
                : 'border-white/15 bg-white/5 text-slate-300 hover:border-amber-500/50 hover:text-amber-400'
            }`}
          >
            <Scale className="h-3 w-3" />
            {isCompared ? 'Added' : 'Compare'}
          </button>
        </div>

        <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-slate-400">
          {destination.tagline}
        </p>

        {/* Separate Booking vs Trip-Planning Prices */}
        <div className="mt-auto grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#0b0d12] p-3">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-slate-400">
              Tour Booking (Demo)
            </p>
            <p className="text-sm font-bold text-white">
              ₹{destination.bookingPrice.toLocaleString('en-IN')}
              <span className="text-[10px] font-normal text-slate-400">/person</span>
            </p>
          </div>
          <div className="border-l border-white/10 pl-2.5">
            <p className="text-[10px] uppercase tracking-wider text-amber-400/90">
              Trip Planning
            </p>
            <p className="text-sm font-bold text-amber-400">
              ₹{destination.planningPrice.toLocaleString('en-IN')}
              <span className="text-[10px] font-normal text-slate-400">/plan</span>
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => openBookingModal(destination, 'Full Tour Booking')}
            className="flex-1 rounded-xl bg-amber-500 px-3 py-2.5 text-xs font-bold text-black transition hover:bg-amber-400"
          >
            Book / Plan Trip
          </button>
          <Link
            to={`/destinations/${destination.id}`}
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-semibold text-white transition hover:border-amber-500/50 hover:text-amber-400"
          >
            Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, MapPin, Scale, Star } from 'lucide-react';
import type { Destination } from '../types/travel';
import { useTravel } from '../context/TravelContext';
import { useSound } from '../context/SoundContext';
import { DestinationImage } from './DestinationImage';

interface Props {
  destination: Destination;
}

export const DestinationCard: React.FC<Props> = ({ destination }) => {
  const { compareList, toggleCompare, openBookingModal } = useTravel();
  const { playSound } = useSound();
  const isCompared = compareList.some((d) => d.id === destination.id);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || window.innerWidth < 768) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = (x - 0.5) * 14;
    const rx = (0.5 - y) * 12;
    setTilt({ rx, ry, gx: x * 100, gy: y * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div className="perspective-1000 h-full">
      <div
        ref={cardRef}
        onMouseEnter={() => playSound('cardHover')}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px)',
          transition: tilt.active ? 'transform 120ms ease-out' : 'transform 450ms cubic-bezier(0.22,1,0.36,1)',
        }}
        className="preserve-3d card-3d-shadow group relative flex h-full flex-col overflow-hidden rounded-xl bg-[#111111]"
      >
        {/* Dynamic 3D Specular Light Glare */}
        <div
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(245, 158, 11, 0.16), transparent 55%)`,
          }}
        />

        {/* Image Container */}
        <div className="relative h-56 w-full overflow-hidden bg-black">
          <DestinationImage
            src={destination.image}
            alt={`${destination.name} - ${destination.state}`}
            destinationName={destination.name}
            stateName={destination.state}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-black/25 to-transparent" />

          {/* Top Floating Badges */}
          <div className="translate-z-6 absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-md">
              {destination.categoryName.split('&')[0].trim()}
            </span>
            <span className="flex items-center gap-1 rounded-full border border-white/10 bg-black/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {destination.rating}
            </span>
          </div>

          {/* Floating Glass Location Strip */}
          <div className="translate-z-12 absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between rounded-xl border border-white/10 bg-black/55 px-3 py-1.5 text-xs text-slate-100 backdrop-blur-md">
            <span className="flex items-center gap-1 truncate font-medium">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span className="truncate">{destination.state}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1 text-[11px] text-amber-300">
              <Calendar className="h-3 w-3" />
              {destination.durationDays}D/{Math.max(1, destination.durationDays - 1)}N
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="relative z-10 flex flex-1 flex-col p-5">
          <div className="mb-2 flex items-start justify-between gap-2">
            <Link
              to={`/destinations/${destination.id}`}
              className="text-lg font-extrabold text-white transition group-hover:text-amber-400"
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

          {/* Glass Pricing Panel */}
          <div className="mt-auto grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#080808] p-3">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400">
                Tour Booking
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

          {/* 3D Depth Action Buttons */}
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playSound('click');
                openBookingModal(destination, 'Full Tour Booking');
              }}
              className="flex-1 rounded-full bg-[#FF9800] px-3 py-2.5 text-xs font-bold text-black transition hover:bg-[#ffa726]"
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
    </div>
  );
};

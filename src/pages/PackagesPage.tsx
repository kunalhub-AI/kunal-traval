import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, Heart, Mountain, Sparkles, Trees, Users } from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import { DestinationCard } from '../components/DestinationCard';
import type { PackageType, TravellerType } from '../types/travel';

const PACKAGE_TYPES: PackageType[] = [
  'Adventure',
  'Trekking',
  'Pilgrimage',
  'Heritage',
  'Luxury',
  'Wildlife',
  'Beach',
  'Cultural',
];

const TRAVELLER_TYPES: TravellerType[] = ['Family', 'Couple', 'Group', 'Solo'];

export const PackagesPage: React.FC = () => {
  const { destinations } = useTravel();
  const [searchParams] = useSearchParams();

  const [pkgType, setPkgType] = useState<PackageType | ''>('');
  const [travellerType, setTravellerType] = useState<TravellerType | ''>(
    (searchParams.get('traveller') as TravellerType) || ''
  );

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      if (d.active === false) return false;
      if (pkgType && !d.packageTypes.includes(pkgType)) return false;
      if (travellerType && !d.travellerTypes.includes(travellerType)) return false;
      return true;
    });
  }, [destinations, pkgType, travellerType]);

  return (
    <div className="min-h-screen bg-[#090a0d] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Curated India Tour Packages (Demo Data)
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
            Adventure, Pilgrimage, Luxury &amp; <span className="text-amber-500">Group Packages</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Every package includes separate sample pricing for Full Tour Booking and Custom
            Trip-Planning Blueprints. Filter by theme or traveller style below.
          </p>
        </div>

        {/* Traveller Style Quick Cards */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { type: 'Family' as TravellerType, icon: Users, desc: 'Multi-room & kid-friendly' },
            { type: 'Couple' as TravellerType, icon: Heart, desc: 'Romantic & boutique' },
            { type: 'Group' as TravellerType, icon: Mountain, desc: 'Treks & road trips' },
            { type: 'Solo' as TravellerType, icon: Compass, desc: 'Flexible & safe' },
          ].map((item) => (
            <button
              key={item.type}
              type="button"
              onClick={() =>
                setTravellerType((prev) => (prev === item.type ? '' : item.type))
              }
              className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                travellerType === item.type
                  ? 'border-amber-500 bg-amber-500/15 text-white'
                  : 'border-white/10 bg-[#12151c] text-slate-300 hover:border-amber-500/40'
              }`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">{item.type} Packages</p>
                <p className="text-[11px] text-slate-400">{item.desc}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Package Type Pills */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-2 flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            <Trees className="h-3.5 w-3.5 text-amber-400" />
            Package Theme:
          </span>
          <button
            type="button"
            onClick={() => setPkgType('')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              !pkgType
                ? 'bg-amber-500 text-black'
                : 'border border-white/15 bg-[#12151c] text-slate-300 hover:border-amber-500/50'
            }`}
          >
            All Themes
          </button>
          {PACKAGE_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setPkgType((prev) => (prev === t ? '' : t))}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                pkgType === t
                  ? 'bg-amber-500 text-black'
                  : 'border border-white/15 bg-[#12151c] text-slate-300 hover:border-amber-500/50'
              }`}
            >
              {t}
            </button>
          ))}
          {TRAVELLER_TYPES.includes(travellerType as TravellerType) && (
            <button
              type="button"
              onClick={() => setTravellerType('')}
              className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-amber-400 hover:underline"
            >
              <Sparkles className="h-3 w-3" /> Clear Traveller Filter ({travellerType})
            </button>
          )}
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, 24).map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </div>
    </div>
  );
};

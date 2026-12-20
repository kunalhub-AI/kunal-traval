import React, { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Compass, Sparkles, Users } from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import type { RoomType, TravellerType } from '../types/travel';

export const PlannerPage: React.FC = () => {
  const { destinations, openBookingModal } = useTravel();
  const [selectedId, setSelectedId] = useState(destinations[0]?.id || '');
  const [days, setDays] = useState(4);
  const [travelDate, setTravelDate] = useState('2026-03-10');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [travellerType, setTravellerType] = useState<TravellerType>('Couple');
  const [roomType, setRoomType] = useState<RoomType>('Deluxe Valley/City View');

  const selectedDest = useMemo(
    () => destinations.find((d) => d.id === selectedId) || destinations[0],
    [destinations, selectedId]
  );

  const estimatedTourTotal = useMemo(() => {
    if (!selectedDest) return 0;
    const ratio = days / Math.max(1, selectedDest.durationDays);
    return Math.round(selectedDest.bookingPrice * ratio * (adults + children * 0.6));
  }, [selectedDest, days, adults, children]);

  return (
    <div className="min-h-screen bg-[#050505] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            Interactive Journey Builder
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
            Custom India <span className="text-amber-500">Trip Planner</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Choose any of our 150 Indian destinations, customize your dates, duration, travellers,
            and room preferences — then choose between Full Tour Booking or Trip Planning Only.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Builder Form */}
          <div className="space-y-6 rounded-3xl border border-white/10 bg-[#111111] p-6 lg:col-span-7">
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                <Compass className="h-4 w-4" />
                1. Select Destination (150 Places)
              </label>
              <select
                value={selectedId}
                onChange={(e) => {
                  setSelectedId(e.target.value);
                  const found = destinations.find((d) => d.id === e.target.value);
                  if (found) setDays(found.durationDays);
                }}
                className="w-full rounded-xl border border-white/15 bg-[#050505] px-4 py-3 text-sm text-white focus:border-amber-500 focus:outline-none"
              >
                {destinations.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.state}) — {d.categoryName}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-300">
                  <Calendar className="h-4 w-4 text-amber-400" />
                  2. Preferred Start Date
                </label>
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-300">
                  3. Trip Duration: <span className="text-amber-400">{days} Days</span>
                </label>
                <input
                  type="range"
                  min={1}
                  max={14}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="mt-2.5 w-full accent-amber-500"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                  <Users className="h-3.5 w-3.5 text-amber-400" />
                  Adults
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={adults}
                  onChange={(e) => setAdults(Math.max(1, Number(e.target.value)))}
                  className="w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Children
                </label>
                <input
                  type="number"
                  min={0}
                  max={15}
                  value={children}
                  onChange={(e) => setChildren(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Traveller Style
                </label>
                <select
                  value={travellerType}
                  onChange={(e) => setTravellerType(e.target.value as TravellerType)}
                  className="w-full rounded-xl border border-white/15 bg-[#050505] px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                >
                  <option value="Family">Family</option>
                  <option value="Couple">Couple</option>
                  <option value="Group">Group</option>
                  <option value="Solo">Solo</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-300">
                4. Preferred Room Category
              </label>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value as RoomType)}
                className="w-full rounded-xl border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
              >
                <option value="Standard Room">Standard Room</option>
                <option value="Deluxe Valley/City View">Deluxe Valley/City View</option>
                <option value="Luxury Suite">Luxury Suite</option>
                <option value="Heritage Villa / Cottage">Heritage Villa / Cottage</option>
                <option value="Alpine Tent / Eco Camp">Alpine Tent / Eco Camp</option>
              </select>
            </div>
          </div>

          {/* Live Preview Card */}
          {selectedDest && (
            <div className="flex flex-col justify-between rounded-3xl border border-amber-500/35 bg-[#111111] p-6 lg:col-span-5">
              <div>
                <div className="relative mb-5 h-44 overflow-hidden rounded-2xl">
                  <img
                    src={selectedDest.image}
                    alt={selectedDest.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <span className="text-[11px] font-semibold text-amber-400">
                      {selectedDest.state}
                    </span>
                    <h2 className="text-xl font-bold text-white">{selectedDest.name}</h2>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-slate-300">
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-400" />
                    {days} Days starting {travelDate} • {adults} Adults, {children} Children
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-400" />
                    {travellerType} Package • {roomType}
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-400" />
                    Best Season: {selectedDest.bestTime}
                  </p>
                </div>

                {/* Separate Price Options */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-[#050505] p-4">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">
                      Est. Full Booking (Demo)
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-white">
                      ₹{estimatedTourTotal.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4">
                    <p className="text-[10px] uppercase tracking-wider text-amber-400">
                      Trip Planning Fee
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-amber-400">
                      ₹{selectedDest.planningPrice.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => openBookingModal(selectedDest, 'Full Tour Booking')}
                  className="rounded-xl bg-amber-500 py-3 text-xs font-bold text-black hover:bg-amber-400"
                >
                  Book Full Tour
                </button>
                <button
                  type="button"
                  onClick={() => openBookingModal(selectedDest, 'Custom Trip Planning')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-500/60 py-3 text-xs font-bold text-amber-400 hover:bg-amber-500 hover:text-black"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Plan Trip Only
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

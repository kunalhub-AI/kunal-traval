import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BedDouble,
  Calendar,
  Car,
  CheckCircle2,
  Compass,
  Hotel,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import type { BookingRecord, RoomType, TravellerType } from '../types/travel';

const ROOM_TYPES: { label: RoomType; addonPerNight: number }[] = [
  { label: 'Standard Room', addonPerNight: 0 },
  { label: 'Deluxe Valley/City View', addonPerNight: 1200 },
  { label: 'Luxury Suite', addonPerNight: 3200 },
  { label: 'Heritage Villa / Cottage', addonPerNight: 4000 },
  { label: 'Alpine Tent / Eco Camp', addonPerNight: 900 },
];

const TRAVELLER_TYPES: TravellerType[] = ['Family', 'Couple', 'Group', 'Solo'];

export const BookingModal: React.FC = () => {
  const { bookingModal, closeBookingModal, addBooking } = useTravel();
  const dest = bookingModal.destination;

  const [mode, setMode] = useState<'Full Tour Booking' | 'Custom Trip Planning'>('Full Tour Booking');
  const [travelDate, setTravelDate] = useState('2026-02-15');
  const [durationDays, setDurationDays] = useState(3);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomType, setRoomType] = useState<RoomType>('Deluxe Valley/City View');
  const [roomsCount, setRoomsCount] = useState(1);
  const [travellerType, setTravellerType] = useState<TravellerType>('Couple');
  const [hotelId, setHotelId] = useState('boutique-4');
  const [transportId, setTransportId] = useState('private-suv');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (dest) {
      setMode(bookingModal.initialMode);
      setDurationDays(dest.durationDays);
      setHotelId(dest.hotelOptions[1]?.id || dest.hotelOptions[0]?.id || 'comfort-3');
      setTransportId(dest.transportOptions[1]?.id || dest.transportOptions[0]?.id || 'volvo-coach');
      setConfirmedBooking(null);
    }
  }, [dest, bookingModal.initialMode]);

  const selectedHotel = useMemo(
    () => dest?.hotelOptions.find((h) => h.id === hotelId) || dest?.hotelOptions[0],
    [dest, hotelId]
  );

  const selectedTransport = useMemo(
    () => dest?.transportOptions.find((t) => t.id === transportId) || dest?.transportOptions[0],
    [dest, transportId]
  );

  const selectedRoom = useMemo(
    () => ROOM_TYPES.find((r) => r.label === roomType) || ROOM_TYPES[0],
    [roomType]
  );

  const priceBreakdown = useMemo(() => {
    if (!dest) return { total: 0, base: 0, hotelAddon: 0, roomAddon: 0, transportCost: 0 };

    if (mode === 'Custom Trip Planning') {
      const customDayExtra = Math.max(0, durationDays - dest.durationDays) * 200;
      const total = dest.planningPrice + customDayExtra;
      return { total, base: dest.planningPrice, hotelAddon: 0, roomAddon: customDayExtra, transportCost: 0 };
    }

    const effectiveTravellers = adults + children * 0.6;
    const durationRatio = durationDays / Math.max(1, dest.durationDays);
    const base = Math.round(dest.bookingPrice * durationRatio * effectiveTravellers);
    const nights = Math.max(1, durationDays - 1);
    const hotelAddon = (selectedHotel?.priceAddonPerNight ?? 0) * nights * roomsCount;
    const roomAddon = selectedRoom.addonPerNight * nights * roomsCount;
    const transportCost = (selectedTransport?.pricePerPerson ?? 0) * (adults + children);

    return {
      total: Math.round(base + hotelAddon + roomAddon + transportCost),
      base,
      hotelAddon,
      roomAddon,
      transportCost,
    };
  }, [dest, mode, durationDays, adults, children, roomsCount, selectedHotel, selectedRoom, selectedTransport]);

  if (!bookingModal.isOpen || !dest) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record = addBooking({
      mode,
      destinationId: dest.id,
      destinationName: dest.name,
      state: dest.state,
      categoryName: dest.categoryName,
      customerName: customerName.trim() || 'Guest Traveller',
      customerEmail: customerEmail.trim() || 'guest@example.com',
      customerPhone: customerPhone.trim() || '+91 98000 00000',
      travelDate,
      durationDays,
      adults,
      children,
      roomType,
      roomsCount,
      travellerType,
      hotelTier: selectedHotel?.tier || '3-Star Comfort',
      transportMode: selectedTransport?.mode || 'AC Volvo / Luxury Coach',
      specialRequests,
      totalPrice: priceBreakdown.total,
    });
    setConfirmedBooking(record);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 24, rotateX: -6 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-amber-500/35 bg-[#101319]/95 shadow-[0_30px_90px_-15px_rgba(245,158,11,0.28)] backdrop-blur-xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#101319]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
              Demo Reservation &amp; Trip Planner
            </span>
            <h2 className="text-lg font-bold text-white sm:text-xl">
              {dest.name}, <span className="text-slate-400">{dest.state}</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBookingModal}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:border-amber-500 hover:text-amber-400"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {confirmedBooking ? (
          <div className="p-6 sm:p-10 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <span className="inline-block rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-400">
              {confirmedBooking.status}
            </span>
            <h3 className="mt-3 text-2xl font-bold text-white">
              Reservation Saved!
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
              Your sample {confirmedBooking.mode.toLowerCase()} for{' '}
              <strong className="text-white">{confirmedBooking.destinationName}</strong> has been
              recorded under demo ID{' '}
              <span className="font-mono font-bold text-amber-400">{confirmedBooking.id}</span>.
              You can also view and manage it in the Admin Dashboard.
            </p>

            <div className="mx-auto mt-6 max-w-lg rounded-2xl border border-white/10 bg-[#0a0c10] p-5 text-left text-sm space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-400">Traveller</span>
                <span className="font-medium text-white">{confirmedBooking.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Travel Date &amp; Duration</span>
                <span className="font-medium text-white">
                  {confirmedBooking.travelDate} ({confirmedBooking.durationDays} Days)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Group &amp; Rooms</span>
                <span className="font-medium text-white">
                  {confirmedBooking.adults} Adults, {confirmedBooking.children} Children •{' '}
                  {confirmedBooking.roomsCount}x {confirmedBooking.roomType}
                </span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2">
                <span className="font-semibold text-amber-400">Total Sample Price</span>
                <span className="text-lg font-bold text-amber-400">
                  ₹{confirmedBooking.totalPrice.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={closeBookingModal}
                className="rounded-xl bg-amber-500 px-6 py-2.5 text-sm font-bold text-black hover:bg-amber-400"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-6 p-6 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="space-y-5 lg:col-span-7">
              {/* Mode Toggle */}
              <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-[#0a0c10] p-1.5">
                <button
                  type="button"
                  onClick={() => setMode('Full Tour Booking')}
                  className={`flex flex-col items-start rounded-xl px-4 py-3 text-left transition ${
                    mode === 'Full Tour Booking'
                      ? 'bg-amber-500 text-black shadow-lg'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide">
                    <Compass className="h-3.5 w-3.5" />
                    Full Tour Booking
                  </span>
                  <span
                    className={`mt-0.5 text-[11px] ${
                      mode === 'Full Tour Booking' ? 'text-black/80' : 'text-slate-400'
                    }`}
                  >
                    Stays + Transport + Guided Tour
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode('Custom Trip Planning')}
                  className={`flex flex-col items-start rounded-xl px-4 py-3 text-left transition ${
                    mode === 'Custom Trip Planning'
                      ? 'bg-amber-500 text-black shadow-lg'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide">
                    <Sparkles className="h-3.5 w-3.5" />
                    Trip Planning Only
                  </span>
                  <span
                    className={`mt-0.5 text-[11px] ${
                      mode === 'Custom Trip Planning' ? 'text-black/80' : 'text-slate-400'
                    }`}
                  >
                    ₹{dest.planningPrice.toLocaleString('en-IN')} Blueprint &amp; Concierge
                  </span>
                </button>
              </div>

              {/* Date, Duration, Traveller Type */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-amber-400" />
                    Travel Date
                  </label>
                  <input
                    type="date"
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-[#0a0c10] px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Duration (Days): <span className="text-amber-400">{durationDays}D</span>
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={14}
                    value={durationDays}
                    onChange={(e) => setDurationDays(Number(e.target.value))}
                    className="mt-2 w-full accent-amber-500"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Package Style
                  </label>
                  <select
                    value={travellerType}
                    onChange={(e) => setTravellerType(e.target.value as TravellerType)}
                    className="w-full rounded-xl border border-white/15 bg-[#0a0c10] px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                  >
                    {TRAVELLER_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t} Package
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Travellers & Rooms */}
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
                    className="w-full rounded-xl border border-white/15 bg-[#0a0c10] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Children (40% off)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={15}
                    value={children}
                    onChange={(e) => setChildren(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-white/15 bg-[#0a0c10] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Rooms
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={roomsCount}
                    onChange={(e) => setRoomsCount(Math.max(1, Number(e.target.value)))}
                    className="w-full rounded-xl border border-white/15 bg-[#0a0c10] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Room Type, Hotel & Transport */}
              {mode === 'Full Tour Booking' && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                        <BedDouble className="h-3.5 w-3.5 text-amber-400" />
                        Room Selection
                      </label>
                      <select
                        value={roomType}
                        onChange={(e) => setRoomType(e.target.value as RoomType)}
                        className="w-full rounded-xl border border-white/15 bg-[#0a0c10] px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                      >
                        {ROOM_TYPES.map((r) => (
                          <option key={r.label} value={r.label}>
                            {r.label} {r.addonPerNight > 0 ? `(+₹${r.addonPerNight}/night)` : '(Included)'}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                        <Hotel className="h-3.5 w-3.5 text-amber-400" />
                        Hotel Category
                      </label>
                      <select
                        value={hotelId}
                        onChange={(e) => setHotelId(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#0a0c10] px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                      >
                        {dest.hotelOptions.map((h) => (
                          <option key={h.id} value={h.id}>
                            {h.tier} {h.priceAddonPerNight > 0 ? `(+₹${h.priceAddonPerNight}/night)` : '(Base)'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                      <Car className="h-3.5 w-3.5 text-amber-400" />
                      Transportation Option
                    </label>
                    <select
                      value={transportId}
                      onChange={(e) => setTransportId(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#0a0c10] px-3 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                    >
                      {dest.transportOptions.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.mode} {t.pricePerPerson > 0 ? `(+₹${t.pricePerPerson}/person)` : '(Included)'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Traveller Contact */}
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="rounded-xl border border-white/15 bg-[#0a0c10] px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="rounded-xl border border-white/15 bg-[#0a0c10] px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone (+91) *"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="rounded-xl border border-white/15 bg-[#0a0c10] px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <textarea
                rows={2}
                placeholder="Special requests (dietary, pickup city, wheelchair access, honeymoon decor...)"
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0a0c10] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
              />
            </div>

            {/* Right Summary */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0a0c10] p-5 lg:col-span-5">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                    Sample Price Summary
                  </h3>
                  <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-400">
                    Demo Data
                  </span>
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-slate-300">
                    <span>
                      {mode === 'Full Tour Booking'
                        ? `Base Tour (${adults}A${children > 0 ? `, ${children}C` : ''})`
                        : 'Custom Itinerary Blueprint'}
                    </span>
                    <span>₹{priceBreakdown.base.toLocaleString('en-IN')}</span>
                  </div>

                  {mode === 'Full Tour Booking' && (
                    <>
                      <div className="flex justify-between text-slate-300">
                        <span>Hotel Tier ({selectedHotel?.tier})</span>
                        <span>₹{priceBreakdown.hotelAddon.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>
                          Room Upgrade ({roomsCount}x {roomType.split(' ')[0]})
                        </span>
                        <span>₹{priceBreakdown.roomAddon.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Transport ({selectedTransport?.mode.split('/')[0]})</span>
                        <span>₹{priceBreakdown.transportCost.toLocaleString('en-IN')}</span>
                      </div>
                    </>
                  )}

                  {mode === 'Custom Trip Planning' && priceBreakdown.roomAddon > 0 && (
                    <div className="flex justify-between text-slate-300">
                      <span>Extended Day Planning</span>
                      <span>₹{priceBreakdown.roomAddon.toLocaleString('en-IN')}</span>
                    </div>
                  )}

                  <div className="border-t border-white/10 pt-3 flex items-baseline justify-between">
                    <span className="font-semibold text-white">Estimated Total</span>
                    <span className="text-2xl font-extrabold text-amber-400">
                      ₹{priceBreakdown.total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] leading-relaxed text-slate-400">
                  Note: All prices and reservations on Kunal&apos;s Travel are sample demonstration
                  data. Submitting confirms a demo reservation you can inspect in the Admin
                  Dashboard.
                </p>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-xl bg-amber-500 py-3.5 text-sm font-bold text-black shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
              >
                {mode === 'Full Tour Booking'
                  ? 'Confirm Demo Tour Booking'
                  : 'Reserve Custom Trip Plan'}
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};

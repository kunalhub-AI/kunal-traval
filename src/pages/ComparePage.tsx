import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Scale, Star, Trash2 } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export const ComparePage: React.FC = () => {
  const { compareList, toggleCompare, clearCompare, openBookingModal, destinations } = useTravel();

  return (
    <div className="min-h-screen bg-[#050505] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Side-by-Side Comparison
            </span>
            <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
              Compare Travel <span className="text-amber-500">Packages</span>
            </h1>
          </div>
          {compareList.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 hover:border-red-500/50 hover:text-red-400"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear All
            </button>
          )}
        </div>

        {compareList.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-[#111111] p-12 text-center">
            <Scale className="mx-auto h-10 w-10 text-amber-400" />
            <h2 className="mt-4 text-xl font-bold text-white">No Destinations Selected Yet</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
              Click &ldquo;Compare&rdquo; on any destination card to compare up to 3 India packages
              side-by-side — including separate booking and trip-planning prices.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/destinations"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-black hover:bg-amber-400"
              >
                Explore Destinations
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  destinations
                    .filter((d) => d.featured)
                    .slice(0, 3)
                    .forEach((d) => toggleCompare(d));
                }}
                className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:border-amber-500"
              >
                Load 3 Sample Destinations
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-3xl border border-white/10 bg-[#111111]">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="w-48 p-5 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Feature
                  </th>
                  {compareList.map((dest) => (
                    <th key={dest.id} className="p-5 align-top">
                      <div className="relative mb-3 h-32 overflow-hidden rounded-xl">
                        <img
                          src={dest.image}
                          alt={dest.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <Link
                        to={`/destinations/${dest.id}`}
                        className="text-lg font-bold text-white hover:text-amber-400"
                      >
                        {dest.name}
                      </Link>
                      <p className="text-xs font-normal text-slate-400">{dest.state}</p>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr>
                  <td className="p-4 font-semibold text-slate-400">Category</td>
                  {compareList.map((d) => (
                    <td key={d.id} className="p-4 text-slate-200">{d.categoryName}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-400">Full Tour Booking (Demo)</td>
                  {compareList.map((d) => (
                    <td key={d.id} className="p-4 text-lg font-extrabold text-white">
                      ₹{d.bookingPrice.toLocaleString('en-IN')}
                      <span className="text-xs font-normal text-slate-400">/person</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-amber-400">Custom Trip Planning</td>
                  {compareList.map((d) => (
                    <td key={d.id} className="p-4 text-base font-bold text-amber-400">
                      ₹{d.planningPrice.toLocaleString('en-IN')}
                      <span className="text-xs font-normal text-slate-400">/plan</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-400">Duration</td>
                  {compareList.map((d) => (
                    <td key={d.id} className="p-4 text-slate-200">
                      {d.durationDays} Days / {Math.max(1, d.durationDays - 1)} Nights
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-400">Best Season</td>
                  {compareList.map((d) => (
                    <td key={d.id} className="p-4 text-slate-200">{d.bestTime}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-400">Traveller Rating</td>
                  {compareList.map((d) => (
                    <td key={d.id} className="p-4">
                      <span className="inline-flex items-center gap-1 font-bold text-white">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        {d.rating} ({d.reviewCount})
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-400">Ideal For</td>
                  {compareList.map((d) => (
                    <td key={d.id} className="p-4 text-slate-200">
                      {d.travellerTypes.join(', ')}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-slate-400">Action</td>
                  {compareList.map((d) => (
                    <td key={d.id} className="p-4">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => openBookingModal(d, 'Full Tour Booking')}
                          className="rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-black hover:bg-amber-400"
                        >
                          Book Tour
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleCompare(d)}
                          className="rounded-xl border border-white/15 px-3 py-2 text-xs text-slate-300 hover:border-red-400 hover:text-red-400"
                        >
                          Remove
                        </button>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

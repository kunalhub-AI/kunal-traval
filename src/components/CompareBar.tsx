import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, X } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export const CompareBar: React.FC = () => {
  const { compareList, toggleCompare, clearCompare } = useTravel();

  if (compareList.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-[94%] max-w-3xl -translate-x-1/2 rounded-2xl border border-amber-500/40 bg-[#111111]/95 p-3 shadow-2xl shadow-black/80 backdrop-blur-xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
            <Scale className="h-4 w-4" />
            Compare ({compareList.length}/3):
          </span>
          {compareList.map((dest) => (
            <span
              key={dest.id}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white"
            >
              {dest.name}
              <button
                type="button"
                onClick={() => toggleCompare(dest)}
                aria-label={`Remove ${dest.name}`}
                className="text-slate-400 hover:text-amber-400"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            type="button"
            onClick={clearCompare}
            className="rounded-lg px-2.5 py-1.5 text-xs text-slate-400 hover:text-white"
          >
            Clear
          </button>
          <Link
            to="/compare"
            className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-black transition hover:bg-amber-400"
          >
            Compare Packages
          </Link>
        </div>
      </div>
    </div>
  );
};

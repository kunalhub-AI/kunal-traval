import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { ALL_STATES } from '../data/destinations';
import { useTravel } from '../context/TravelContext';
import { DestinationCard } from '../components/DestinationCard';
import type { TravellerType } from '../types/travel';

export const DestinationsPage: React.FC = () => {
  const { destinations } = useTravel();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedState, setSelectedState] = useState(searchParams.get('state') || '');
  const [selectedTraveller, setSelectedTraveller] = useState<TravellerType | ''>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [visibleCount, setVisibleCount] = useState(24);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setSelectedCategory(searchParams.get('category') || '');
    setSelectedState(searchParams.get('state') || '');
    setVisibleCount(24);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = destinations.filter((d) => {
      if (d.active === false) return false;
      if (selectedCategory && d.categoryId !== selectedCategory) return false;
      if (selectedState && d.state !== selectedState) return false;
      if (selectedTraveller && !d.travellerTypes.includes(selectedTraveller)) return false;
      if (q) {
        const match =
          d.name.toLowerCase().includes(q) ||
          d.state.toLowerCase().includes(q) ||
          d.categoryName.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.bookingPrice - b.bookingPrice;
      if (sortBy === 'price-desc') return b.bookingPrice - a.bookingPrice;
      if (sortBy === 'rating') return b.rating - a.rating;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [destinations, query, selectedCategory, selectedState, selectedTraveller, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('');
    setSelectedState('');
    setSelectedTraveller('');
    setSortBy('featured');
    setSearchParams({});
  };

  const activeCategoryMeta = CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="min-h-screen bg-[#050505] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              India Destination Directory
            </span>
            <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
              {activeCategoryMeta ? activeCategoryMeta.name : 'Explore All 150 Destinations'}
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              {activeCategoryMeta
                ? activeCategoryMeta.description
                : 'Search by destination name, Indian state, category, or traveller style. Sample demo prices shown.'}
            </p>
          </div>
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300">
            Showing {filtered.length} destination{filtered.length === 1 ? '' : 's'}
          </div>
        </div>

        {/* Category Pills */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('');
              setSearchParams({});
            }}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
              !selectedCategory
                ? 'bg-amber-500 text-black'
                : 'border border-white/15 bg-[#111111] text-slate-300 hover:border-amber-500/50'
            }`}
          >
            All ({destinations.filter((d) => d.active !== false).length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id);
                setSearchParams({ category: cat.id });
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-black'
                  : 'border border-white/15 bg-[#111111] text-slate-300 hover:border-amber-500/50'
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="mb-8 grid gap-3 rounded-2xl border border-white/10 bg-[#111111] p-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#050505] px-3 py-2 lg:col-span-2">
            <Search className="h-4 w-4 text-amber-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, state, or category..."
              className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#050505] px-3 py-2">
            <Filter className="h-4 w-4 text-amber-400 shrink-0" />
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full bg-transparent text-sm text-slate-200 focus:outline-none"
            >
              <option value="" className="bg-[#050505]">All States / UTs</option>
              {ALL_STATES.map((st) => (
                <option key={st} value={st} className="bg-[#050505]">
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#050505] px-3 py-2">
            <SlidersHorizontal className="h-4 w-4 text-amber-400 shrink-0" />
            <select
              value={selectedTraveller}
              onChange={(e) => setSelectedTraveller(e.target.value as TravellerType | '')}
              className="w-full bg-transparent text-sm text-slate-200 focus:outline-none"
            >
              <option value="" className="bg-[#050505]">All Traveller Types</option>
              <option value="Family" className="bg-[#050505]">Family</option>
              <option value="Couple" className="bg-[#050505]">Couple</option>
              <option value="Group" className="bg-[#050505]">Group</option>
              <option value="Solo" className="bg-[#050505]">Solo</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="w-full rounded-xl border border-white/10 bg-[#050505] px-3 py-2.5 text-sm text-slate-200 focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
            <button
              type="button"
              onClick={resetFilters}
              title="Reset filters"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#050505] text-slate-300 hover:border-amber-500 hover:text-amber-400"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Results Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111111] p-12 text-center">
            <p className="text-lg font-semibold text-white">No destinations matched your filter.</p>
            <p className="mt-1 text-sm text-slate-400">
              Try clearing your search query or selecting another Indian state.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-black"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.slice(0, visibleCount).map((dest) => (
                <DestinationCard key={dest.id} destination={dest} />
              ))}
            </div>

            {visibleCount < filtered.length && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 24)}
                  className="rounded-full border border-amber-500/50 bg-amber-500/10 px-8 py-3 text-sm font-bold text-amber-400 transition hover:bg-amber-500 hover:text-black"
                >
                  Load More Destinations ({filtered.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CATEGORIES } from '../data/categories';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#07080b] pt-16 pb-10 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-400">
                <Compass className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold text-white">
                Kunal&apos;s <span className="text-amber-500">Travel</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Curating unforgettable Indian journeys across 150+ iconic destinations — from Himalayan
              treks and sacred Jyotirlingas to royal Rajasthan palaces and Konkan beaches.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-300">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Demo Platform • Sample Pricing &amp; Demo Bookings</span>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Top Categories
            </h3>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/destinations?category=${cat.id}`}
                    className="transition hover:text-amber-400"
                  >
                    {cat.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Categories & Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Explore &amp; Plan
            </h3>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.slice(6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/destinations?category=${cat.id}`}
                    className="transition hover:text-amber-400"
                  >
                    {cat.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/planner" className="transition hover:text-amber-400">
                  Custom Trip Planner
                </Link>
              </li>
              <li>
                <Link to="/admin" className="transition hover:text-amber-400">
                  Admin Dashboard (Demo)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3 text-sm">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              India Travel Desk
            </h3>
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <span>MG Road, Pune &amp; Mumbai Travel Lounge, Maharashtra, India</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-amber-500" />
              <span>+91 98200 00123 (Demo Support)</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-amber-500" />
              <span>concierge@kunalstravel.in</span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Kunal&apos;s Travel. All sample prices and bookings are demonstration data.</p>
          <div className="flex gap-5">
            <Link to="/destinations" className="hover:text-amber-400">
              150+ Destinations
            </Link>
            <Link to="/packages" className="hover:text-amber-400">
              Tour Packages
            </Link>
            <Link to="/contact" className="hover:text-amber-400">
              Enquire Now
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Compass, Menu, Scale, ShieldCheck, X } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { compareList } = useTravel();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Destinations', to: '/destinations' },
    { label: 'Packages', to: '/packages' },
    { label: 'Trip Planner', to: '/planner' },
    { label: 'Compare', to: '/compare', badge: compareList.length },
    { label: 'Admin', to: '/admin', icon: ShieldCheck },
    { label: 'Contact', to: '/contact' },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-50 border-b border-amber-500/15 bg-[#090a0d]/80 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo matching reference */}
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-400 transition group-hover:bg-amber-500 group-hover:text-black">
            <Compass className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Kunal&apos;s <span className="text-amber-500">Travel</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition duration-200 hover:-translate-y-0.5 ${
                isActive(link.to)
                  ? 'border border-amber-500/40 bg-amber-500/15 text-amber-400 shadow-md shadow-amber-500/10'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {link.icon && <link.icon className="h-3.5 w-3.5" />}
              {link.label}
              {link.badge !== undefined && link.badge > 0 && (
                <span className="ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-black">
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Reference-style Pill CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/destinations"
            className="group inline-flex items-center gap-2.5 rounded-full bg-amber-500 py-1.5 pl-5 pr-1.5 text-sm font-semibold text-black shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
          >
            <span>Start Exploring</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-amber-400 transition-transform group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          {compareList.length > 0 && (
            <Link
              to="/compare"
              className="flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-xs font-semibold text-amber-400"
            >
              <Scale className="h-3.5 w-3.5" />
              {compareList.length}
            </Link>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 hover:border-amber-500/50 hover:text-amber-400"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0d0f14] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  isActive(link.to)
                    ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2">
                  {link.icon && <link.icon className="h-4 w-4" />}
                  {link.label}
                </span>
                {link.badge !== undefined && link.badge > 0 && (
                  <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs font-bold text-black">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
            <Link
              to="/destinations"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-amber-500 px-5 py-3 text-sm font-bold text-black"
            >
              <span>Start Exploring India</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

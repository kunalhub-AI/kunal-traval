import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  Menu,
  Scale,
  ShieldCheck,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import { useSound } from '../context/SoundContext';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [volumeOpen, setVolumeOpen] = useState(false);
  const location = useLocation();
  const { compareList } = useTravel();
  const { soundEnabled, volume, toggleSound, setVolume, playSound } = useSound();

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
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => playSound('nav')}
          className="text-xl font-bold tracking-tight text-white sm:text-2xl"
        >
          Kunal&apos;s <span className="text-[#FF9800]">Travel</span>
        </Link>

        {/* Clean Minimal Desktop Nav Links */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => playSound('nav')}
              className={`relative flex items-center gap-1.5 text-sm font-medium transition ${
                isActive(link.to)
                  ? 'text-[#FF9800]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              {link.icon && <link.icon className="h-3.5 w-3.5" />}
              {link.label}
              {link.badge !== undefined && link.badge > 0 && (
                <span className="ml-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF9800] px-1 text-[10px] font-bold text-black">
                  {link.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Right Controls: SFX + Signature Orange Pill CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <div className="relative">
            <button
              type="button"
              onClick={() => setVolumeOpen((v) => !v)}
              title="Sound Settings"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                soundEnabled
                  ? 'border-[#FF9800]/40 bg-[#FF9800]/10 text-[#FF9800] hover:bg-[#FF9800]/20'
                  : 'border-white/15 bg-white/5 text-neutral-400 hover:text-white'
              }`}
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
            {volumeOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-white/15 bg-[#111111]/95 p-4 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Sound Effects</span>
                  <button
                    type="button"
                    onClick={toggleSound}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      soundEnabled ? 'bg-[#FF9800] text-black' : 'bg-white/10 text-neutral-300'
                    }`}
                  >
                    {soundEnabled ? 'ON' : 'OFF'}
                  </button>
                </div>
                <div className="mt-3">
                  <div className="flex justify-between text-[11px] text-neutral-400">
                    <span>Volume</span>
                    <span>{Math.round(volume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="mt-1.5 w-full accent-[#FF9800]"
                  />
                </div>
              </div>
            )}
          </div>

          <Link
            to="/destinations"
            onClick={() => playSound('click')}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#FF9800] py-1.5 pl-5 pr-1.5 text-sm font-semibold text-black transition hover:bg-[#ffa726]"
          >
            <span>Start Exploring</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-[#FF9800] transition-transform group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleSound}
            aria-label="Toggle Sound"
            className={`flex h-9 w-9 items-center justify-center rounded-full border ${
              soundEnabled
                ? 'border-[#FF9800]/40 bg-[#FF9800]/10 text-[#FF9800]'
                : 'border-white/15 bg-white/5 text-neutral-400'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
          {compareList.length > 0 && (
            <Link
              to="/compare"
              className="flex items-center gap-1 rounded-full border border-[#FF9800]/40 bg-[#FF9800]/10 px-2.5 py-1.5 text-xs font-semibold text-[#FF9800]"
            >
              <Scale className="h-3.5 w-3.5" />
              {compareList.length}
            </Link>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-neutral-200 hover:border-[#FF9800] hover:text-[#FF9800]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#080808] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => {
                  playSound('nav');
                  setMobileOpen(false);
                }}
                className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  isActive(link.to)
                    ? 'bg-[#FF9800]/15 text-[#FF9800] border border-[#FF9800]/30'
                    : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2">
                  {link.icon && <link.icon className="h-4 w-4" />}
                  {link.label}
                </span>
                {link.badge !== undefined && link.badge > 0 && (
                  <span className="rounded-full bg-[#FF9800] px-2 py-0.5 text-xs font-bold text-black">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}

            <Link
              to="/destinations"
              onClick={() => {
                playSound('click');
                setMobileOpen(false);
              }}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#FF9800] px-5 py-3 text-sm font-bold text-black"
            >
              <span>Start Exploring</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

import React, { useEffect, useState } from 'react';
import { Compass } from 'lucide-react';

export const CinematicLoader3D: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem('kunals_travel_3d_loaded');
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    let current = 0;
    const interval = window.setInterval(() => {
      current += Math.floor(Math.random() * 18) + 14;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        window.clearInterval(interval);
        setFading(true);
        try {
          sessionStorage.setItem('kunals_travel_3d_loaded', '1');
        } catch {
          // ignore
        }
        window.setTimeout(() => setVisible(false), 450);
      } else {
        setProgress(current);
      }
    }, 95);

    // Safety fallback so loader NEVER blocks indefinitely
    const safety = window.setTimeout(() => {
      setVisible(false);
    }, 2400);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(safety);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06070a] transition-opacity duration-500 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* 3D Animated Orbital Globe */}
      <div className="relative mb-8 flex h-32 w-32 items-center justify-center">
        <div
          className="absolute inset-0 rounded-full border-2 border-amber-500/40 animate-spin"
          style={{ animationDuration: '5s' }}
        />
        <div
          className="absolute inset-2 rounded-full border border-dashed border-amber-400/60 animate-spin"
          style={{ animationDuration: '8s', animationDirection: 'reverse' }}
        />
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-500/30 via-[#121622] to-black shadow-2xl shadow-amber-500/30 border border-amber-500/50">
          <Compass className="h-10 w-10 text-amber-400" />
        </div>
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
        Kunal&apos;s <span className="text-amber-500">Travel</span>
      </h1>
      <p className="mt-1.5 text-xs uppercase tracking-[0.25em] text-slate-400">
        Loading 3D Incredible India Experience
      </p>

      {/* Progress Bar & Percentage */}
      <div className="mt-6 w-60">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-amber-400">
          <span>WebGL &amp; 140 Destinations</span>
          <span>{progress}%</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setVisible(false)}
        className="mt-6 text-[11px] text-slate-500 underline hover:text-amber-400"
      >
        Skip Intro
      </button>
    </div>
  );
};

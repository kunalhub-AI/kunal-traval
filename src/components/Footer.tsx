import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CATEGORIES } from '../data/categories';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#050505] pt-16 text-neutral-400 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-2">
            <Link to="/" className="inline-block text-2xl font-bold tracking-tight text-white">
              Kunal&apos;s <span className="text-[#FF9800]">Travel</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
              Private and curated journeys to India&apos;s most remarkable mountains, temples,
              beaches, waterfalls, forts, and royal heritage — designed with care and guided by
              local experts.
            </p>
          </div>

          {/* Top Categories */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-white">
              Destinations
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/destinations?category=${cat.id}`}
                    className="transition hover:text-[#FF9800]"
                  >
                    {cat.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Links */}
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-white">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/destinations" className="transition hover:text-[#FF9800]">
                  All 140 Destinations
                </Link>
              </li>
              <li>
                <Link to="/packages" className="transition hover:text-[#FF9800]">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/planner" className="transition hover:text-[#FF9800]">
                  Custom Trip Planner
                </Link>
              </li>
              <li>
                <Link to="/compare" className="transition hover:text-[#FF9800]">
                  Compare Packages
                </Link>
              </li>
              <li>
                <Link to="/admin" className="transition hover:text-[#FF9800]">
                  Admin &amp; Business Info
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#FF9800]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="space-y-3 text-sm">
            <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-white">
              Contact Us
            </h3>
            <a
              href="mailto:royalcinematic30@gmail.com"
              className="flex items-center gap-2 text-neutral-300 transition hover:text-[#FF9800]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#FF9800]" />
              <span className="truncate">royalcinematic30@gmail.com</span>
            </a>
            <a
              href="tel:+919921139862"
              className="flex items-center gap-2 text-neutral-300 transition hover:text-[#FF9800]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#FF9800]" />
              <span>+91 9921139862</span>
            </a>
            <p className="flex items-start gap-2 text-neutral-400">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF9800]" />
              <span>Kunal Bhange • Maharashtra, India</span>
            </p>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="mt-14 border-t border-white/10 pt-6 text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} <span className="text-[#FF9800]">Kunal&apos;s Travel</span>. All Rights Reserved.
        </div>
      </div>

      {/* Signature Giant Bottom Wordmark matching Civilization City reference */}
      <div className="mt-6 select-none overflow-hidden px-2 text-center leading-none">
        <p className="footer-giant-wordmark text-[11vw] font-extrabold tracking-tight uppercase sm:text-[10vw] lg:text-[9.2vw]">
          KUNAL&apos;S TRAVEL
        </p>
      </div>
    </footer>
  );
};

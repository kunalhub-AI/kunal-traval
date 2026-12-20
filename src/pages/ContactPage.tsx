import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import type { TravellerType } from '../types/travel';

export const ContactPage: React.FC = () => {
  const { addEnquiry, destinations } = useTravel();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [destinationInterest, setDestinationInterest] = useState(destinations[0]?.name || 'Manali');
  const [travellerType, setTravellerType] = useState<TravellerType>('Family');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addEnquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      destinationInterest,
      travellerType,
      message: message.trim(),
    });
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            24/7 India Travel Concierge
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-white sm:text-4xl">
            Contact &amp; Custom <span className="text-amber-500">Enquiry</span>
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Have a multi-city India circuit in mind or need help choosing between Full Tour Booking
            and Custom Trip Planning? Send us a demo enquiry below.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-[#111111] p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Kunal&apos;s Travel — India HQ</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    MG Road, Pune &amp; Bandra Kurla Complex, Mumbai, Maharashtra, India
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Demo Helpline</h3>
                  <p className="mt-1 text-xs text-slate-400">+91 98200 00123 (Mon–Sun, 9 AM – 9 PM)</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Concierge Email</h3>
                  <p className="mt-1 text-xs text-slate-400">concierge@kunalstravel.in</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="rounded-3xl border border-white/10 bg-[#111111] p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <h2 className="mt-4 text-2xl font-bold text-white">Enquiry Received (Demo)</h2>
                <p className="mt-2 text-sm text-slate-400">
                  Thank you! Your enquiry has been saved to the Admin Dashboard Enquiries inbox.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-xl bg-amber-500 px-6 py-2.5 text-sm font-bold text-black"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Kunal Deshpande"
                      className="w-full rounded-xl border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full rounded-xl border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Destination Interest
                    </label>
                    <input
                      type="text"
                      value={destinationInterest}
                      onChange={(e) => setDestinationInterest(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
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
                  <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                    Trip Requirements *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us your preferred dates, number of travellers, budget, or custom requests..."
                    className="w-full rounded-xl border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-amber-400"
                >
                  <Send className="h-4 w-4" />
                  Submit Demo Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

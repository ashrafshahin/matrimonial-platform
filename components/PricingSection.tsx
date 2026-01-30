
'use client';

import React from 'react';
import { PRICING_TIERS } from '../constants';
import { FiCheckCircle, FiShield } from 'react-icons/fi';
import { FaCrown } from 'react-icons/fa';
import Link from 'next/link';

export default function PricingSection() {
  return (
    <section className="py-40 md:py-64 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-32 md:mb-48">
          <span className="text-amber-500 text-[10px] font-black uppercase tracking-[0.6em] mb-8 block">Elite Circle Access</span>
          <h2 className="text-6xl md:text-9xl font-serif font-bold italic mb-10 tracking-tighter leading-none">The <span className="gold-text">Gold</span> Tiers</h2>
          <p className="text-neutral-500 max-w-2xl mx-auto text-xl md:text-2xl font-light leading-relaxed">Choose the level of discretion and professional concierge support your legacy deserves.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {PRICING_TIERS.map((p, i) => (
            <div 
              key={i} 
              className={`relative flex flex-col p-12 md:p-16 rounded-[4.5rem] border transition-all duration-1000 ${
                p.highlight 
                  ? 'border-amber-500/40 bg-neutral-900/60 lg:scale-105 z-10 shadow-[0_60px_120px_rgba(212,175,55,0.15)]' 
                  : 'border-white/5 bg-neutral-900/20 hover:border-white/10'
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 gold-gradient text-black px-12 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.4em] shadow-2xl flex items-center gap-4">
                  <FaCrown size={14} /> Recommended
                </div>
              )}

              <div className="mb-14">
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-white italic mb-8 tracking-tight">{p.name}</h3>
                <div className="flex items-baseline gap-4">
                  <span className="text-7xl md:text-8xl font-bold gold-text tracking-tighter">{p.price}</span>
                  <span className="text-neutral-600 text-[11px] font-black uppercase tracking-[0.3em]">{p.duration}</span>
                </div>
              </div>

              <div className="space-y-8 mb-20 flex-grow">
                {p.features.map((f, fi) => (
                  <div key={fi} className="flex items-start gap-5">
                    <div className="mt-1.5 p-1 rounded-full border border-amber-500/30 bg-amber-500/10">
                      <FiCheckCircle size={14} className="text-amber-500" />
                    </div>
                    <span className="text-neutral-400 text-lg md:text-xl leading-snug font-light">{f}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-8">
                <Link 
                  href="/auth" 
                  className={`w-full py-7 rounded-3xl font-black text-[12px] uppercase tracking-[0.5em] text-center transition-all block shadow-2xl ${
                    p.highlight 
                      ? 'gold-gradient gold-gradient-animate text-black hover:brightness-110 shadow-amber-500/20' 
                      : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white border border-white/5'
                  }`}
                >
                  {p.buttonText}
                </Link>
                {p.tier === 'VIP' && (
                  <div className="flex items-center justify-center gap-4 text-amber-500/40 text-[10px] font-black uppercase tracking-[0.4em]">
                    <FiShield size={16} /> Secure VIP Vault Access
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


'use client';

import React from 'react';
import { FiChevronRight, FiShield } from 'react-icons/fi';
import { FaHistory } from 'react-icons/fa';
import Link from 'next/link';

export default function LegacySection() {
  return (
    <section className="py-40 md:py-64 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[1200px] h-[1200px] bg-amber-500/[0.04] blur-[220px] rounded-full -translate-x-1/2 pointer-events-none opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-48 items-center">
          
          <div className="space-y-16 md:space-y-24">
            <div className="space-y-12">
              <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full bg-white/5 border border-white/5 backdrop-blur-md">
                <FaHistory className="text-amber-500" size={14} />
                <span className="text-[10px] font-black gold-text uppercase tracking-[0.5em]">The Golden Heritage</span>
              </div>
              
              <div className="space-y-10">
                <h2 className="text-6xl md:text-9xl font-serif font-bold leading-[0.9] italic tracking-tighter">
                  A Decade of <br />
                  <span className="gold-text">Institutional</span> Trust
                </h2>
                <div className="w-48 h-[2px] gold-gradient rounded-full"></div>
              </div>

              <p className="text-neutral-400 text-xl md:text-3xl leading-relaxed font-light max-w-2xl">
                We have curated the most exclusive matrimonial ecosystem in South Asia, merging traditional values with modern verification protocols.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="p-12 rounded-[4rem] bg-neutral-900/40 border border-white/5 group hover:border-amber-500/30 transition-all duration-1000">
                <div className="text-7xl font-serif font-bold gold-text mb-4 italic tracking-tighter">10+</div>
                <p className="text-[10px] font-black text-neutral-600 uppercase tracking-[0.4em] leading-tight">Years of Matchmaking <br />Excellence</p>
              </div>
              <div className="p-12 rounded-[4rem] bg-neutral-900/40 border border-white/5 group hover:border-amber-500/30 transition-all duration-1000">
                <div className="text-7xl font-serif font-bold gold-text mb-4 italic tracking-tighter">5k+</div>
                <p className="text-[10px] font-black text-neutral-600 uppercase tracking-[0.4em] leading-tight">Verified & <br />Legacy Unions</p>
              </div>
            </div>

            <div className="pt-10">
              <Link href="/stories" className="group inline-flex items-center gap-10 text-white hover:text-amber-500 transition-all duration-700">
                <span className="text-sm font-black uppercase tracking-[0.6em]">Our Narrative</span>
                <div className="w-20 h-20 rounded-full border border-neutral-800 flex items-center justify-center group-hover:bg-amber-500 group-hover:border-amber-500 transition-all shadow-[0_20px_50px_rgba(0,0,0,1)] group-hover:shadow-amber-500/20">
                  <FiChevronRight size={32} className="group-hover:text-black group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative h-[800px] md:h-[1000px] w-full">
              <div className="absolute top-0 right-0 w-[95%] h-[90%] rounded-[6rem] overflow-hidden border border-white/10 shadow-2xl z-0">
                <img 
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200" 
                  className="w-full h-full object-cover grayscale-[0.4] hover:grayscale-0 transition-all duration-[3000ms]" 
                  alt="Elite Wedding" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/20 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 w-[65%] h-[60%] rounded-[5rem] overflow-hidden border-[10px] border-[#050505] shadow-[0_60px_120px_rgba(0,0,0,1)] z-20 animate-float">
                <img 
                  src="https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&q=80&w=600" 
                  className="w-full h-full object-cover" 
                  alt="Ceremony Focus" 
                />
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-[#080808]/90 backdrop-blur-3xl border border-amber-500/30 p-10 rounded-[3.5rem] flex items-center gap-8 shadow-[0_40px_80px_rgba(0,0,0,0.9)]">
                 <div className="w-20 h-20 rounded-3xl gold-gradient flex items-center justify-center text-black shadow-[0_15px_40px_rgba(212,175,55,0.4)]">
                    <FiShield size={40} />
                 </div>
                 <div className="pr-10">
                    <p className="text-white font-serif font-bold italic text-3xl leading-tight">Identity Vault</p>
                    <p className="text-[11px] text-amber-500 font-black uppercase tracking-[0.4em] mt-2">100% Secure introductions</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

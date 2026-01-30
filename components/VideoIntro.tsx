
'use client';

import React from 'react';
import { FiPlay } from 'react-icons/fi';

export default function VideoIntro() {
  return (
    <section className="py-16 md:py-32 bg-[#0d0d0d]">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-6xl font-serif font-bold italic mb-4 md:mb-6">Experience <span className="gold-text">Excellence</span></h2>
          <div className="w-24 md:w-32 h-1 gold-gradient mx-auto"></div>
        </div>
        <div className="relative group rounded-[2rem] md:rounded-[3.5rem] overflow-hidden border border-amber-500/10 shadow-2xl cursor-pointer">
          <img 
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200" 
            className="w-full aspect-video object-cover transition-transform group-hover:scale-105 duration-1000" 
            alt="Shadi Gold Intro"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 group-hover:bg-black/30 transition-all">
            <div className="w-16 h-16 md:w-24 md:h-24 rounded-full gold-gradient flex items-center justify-center shadow-2xl shadow-amber-500/40 animate-pulse">
              <FiPlay className="text-black fill-black ml-1" size={32} />
            </div>
          </div>
          <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <span className="text-amber-500 font-bold uppercase tracking-widest text-[10px] mb-2 block">Premium Concierge</span>
              <p className="text-white text-lg md:text-2xl font-serif font-bold italic">How Shadi Gold Works</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-white border border-white/20">
              02:45
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

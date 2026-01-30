'use client';

import React from 'react';
import { FiStar, FiHeart } from 'react-icons/fi';

export default function ReviewsMarquee() {
  const reviews = [
    { name: "Ahmed F.", text: "The discretion Shadi Gold provides is unparalleled. Truly a service for the elite." },
    { name: "Nadia M.", text: "Verified backgrounds gave my family the confidence we needed to move forward." },
    { name: "Tahmid S.", text: "Found a partner who shares both my career drive and our traditional heritage." },
    { name: "Rumana K.", text: "A sophisticated experience from profile creation to the final union." }
  ];

  return (
    <section className="bg-black py-24 border-y border-neutral-900/50 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10 pointer-events-none" />
      
      <div className="flex animate-marquee whitespace-nowrap gap-12">
        {[...reviews, ...reviews, ...reviews].map((r, i) => (
          <div key={i} className="flex flex-col gap-6 bg-[#0c0c0c] border border-white/5 px-12 py-10 rounded-[3rem] min-w-[450px] shadow-2xl">
             <div className="flex justify-between items-center">
               <div className="flex gap-1.5">
                  {[...Array(5)].map((_, j) => <FiStar key={j} size={12} className="text-amber-500 fill-amber-500" />)}
               </div>
               <FiHeart className="text-amber-900/30" size={16} />
             </div>
             <p className="text-neutral-300 font-light italic text-xl leading-relaxed">"{r.text}"</p>
             <div className="flex items-center gap-4 pt-4">
                <div className="w-8 h-[1px] bg-amber-900/50" />
                <span className="text-[10px] font-black gold-text uppercase tracking-[0.4em]">{r.name}</span>
             </div>
          </div>
        ))}
      </div>
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
      ` }} />
    </section>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { FiStar, FiChevronRight, FiShield } from 'react-icons/fi';
import Link from 'next/link';

export default function HomeHero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { 
      title: "Elevated <span class='gold-text italic font-serif'>Unions</span><br />For The Elite", 
      subtitle: "Bangladesh's premier high-end matchmaking circle. We merge heritage with absolute digital safety for the sophisticated few.", 
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=2000" 
    },
    { 
      title: "Legacy of <span class='gold-text italic font-serif'>Trust</span><br />Global Reach", 
      subtitle: "Connecting verified individuals across Dhaka, Dubai, London, and New York. Your privacy is our highest priority.", 
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=2000" 
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(s => (s + 1) % slides.length);
    }, 10000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {slides.map((slide, i) => (
        <div 
          key={i} 
          className={`absolute inset-0 transition-all duration-[2500ms] cubic-bezier(0.4, 0, 0.2, 1) ${i === currentSlide ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-110 z-0'}`}
        >
          <div className="absolute inset-0">
            <img 
              src={slide.image} 
              alt="Elite Backdrop" 
              className="w-full h-full object-cover opacity-60" 
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-[#050505]"></div>
          </div>
          
          <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center">
             <div className="inline-flex items-center gap-4 px-6 py-2 rounded-full glass-card border-amber-500/20 mb-10 animate-fade-in-up">
                <FiStar className="text-amber-500" size={14} />
                <span className="gold-text font-black tracking-[0.6em] text-[9px] uppercase">Elite Circle</span>
             </div>
             
             <h1 
                className="text-5xl md:text-8xl lg:text-[7.5rem] font-bold leading-[0.95] tracking-tighter mb-10 transition-all duration-1000 delay-100"
                style={{ transform: i === currentSlide ? 'translateY(0)' : 'translateY(60px)', opacity: i === currentSlide ? 1 : 0 }}
                dangerouslySetInnerHTML={{ __html: slide.title }}
             />
             
             <div className={`transition-all duration-1000 delay-500 max-w-2xl ${i === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
               <p className="text-lg md:text-2xl text-neutral-400 font-light leading-relaxed mb-16 px-4">
                  {slide.subtitle}
               </p>
               <div className="flex flex-col sm:flex-row gap-8 w-full max-w-2xl px-4 mx-auto">
                  <Link href="/auth" className="flex-1 gold-gradient gold-gradient-animate text-black px-12 py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] shadow-[0_25px_60px_rgba(212,175,55,0.3)] hover:brightness-110 transition-all text-center">
                    Initiate Search
                  </Link>
                  <Link href="/stories" className="flex-1 glass-card border-white/10 text-neutral-300 px-12 py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-white/10 transition-all group">
                    Our Legacy <FiChevronRight className="group-hover:translate-x-2 transition-transform" />
                  </Link>
               </div>
             </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex items-center gap-8">
        {slides.map((_, idx) => (
          <button 
            key={idx} 
            onClick={() => setCurrentSlide(idx)}
            className="group py-4 px-2"
          >
            <div className={`h-[2px] rounded-full transition-all duration-700 ${idx === currentSlide ? 'w-24 bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]' : 'w-8 bg-neutral-800 group-hover:bg-neutral-600'}`} />
          </button>
        ))}
      </div>

      <div className="absolute bottom-10 right-10 z-20 flex flex-col items-end gap-2 opacity-50">
        <span className="text-[8px] font-black uppercase tracking-[0.4em] gold-text">Safety Protocol Active</span>
        <FiShield className="text-amber-500" size={18} />
      </div>
    </section>
  );
}

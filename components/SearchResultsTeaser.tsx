
'use client';

import React from 'react';
import { FiLock, FiX, FiCheckCircle, FiShield, FiArrowRight, FiInfo, FiTrendingUp } from 'react-icons/fi';
import Link from 'next/link';

interface SearchResultsTeaserProps {
  onClose: () => void;
}

export default function SearchResultsTeaser({ onClose }: SearchResultsTeaserProps) {
  // Mock restricted matches for the teaser view
  const previewMatches = [
    { age: 24, profession: "Architect", location: "Dhaka", compatibility: "95%", status: "VIP Verified" },
    { age: 27, profession: "Software Engineer", location: "London", compatibility: "92%", status: "Premium Verified" },
    { age: 23, profession: "Medical Professional", location: "Chittagong", compatibility: "89%", status: "ID Verified" },
    { age: 26, profession: "Business Owner", location: "New York", compatibility: "87%", status: "Premium Verified" },
    { age: 25, profession: "Academician", location: "Dubai", compatibility: "85%", status: "VIP Verified" },
  ];

  return (
    <section className="py-24 md:py-40 bg-[#0a0a0a] relative border-t border-amber-900/10 animate-fade-in overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-amber-500 blur-[150px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="text-left">
            <div className="flex items-center gap-3 mb-4">
              <FiTrendingUp className="text-amber-500" size={18} />
              <span className="text-neutral-500 text-[10px] font-black uppercase tracking-[0.4em]">Proprietary Match Algorithm Results</span>
            </div>
            <h2 className="text-4xl md:text-7xl font-serif font-bold italic mb-4">Top 5 <span className="gold-text">Revelations</span></h2>
            <div className="w-40 h-1 gold-gradient rounded-full"></div>
          </div>
          <button 
            onClick={onClose} 
            className="group flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-neutral-600 hover:text-white transition-all bg-neutral-900/50 px-8 py-4 rounded-2xl border border-neutral-800"
          >
            <FiX className="group-hover:rotate-90 transition-transform" /> Clear Results
          </button>
        </div>

        {/* Results Grid - Blurred/Restricted UI */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10">
          {previewMatches.map((match, i) => (
            <div key={i} className="group relative flex flex-col bg-[#0d0d0d] border border-neutral-900 rounded-[3.5rem] overflow-hidden transition-all hover:border-amber-500/20 hover:-translate-y-3 duration-500 shadow-2xl">
              
              {/* Profile Image Area - Strictly Blurred/Locked */}
              <div className="aspect-[4/5] bg-neutral-950 relative overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-[40px] z-10 flex flex-col items-center justify-center p-8">
                  <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(212,175,55,0.5)]">
                    <FiLock className="text-black" size={26} />
                  </div>
                  <p className="text-white text-[11px] font-black uppercase tracking-[0.2em] leading-relaxed">
                    Identity Vault <br />
                    <span className="text-amber-500/80 font-serif italic lowercase tracking-normal text-sm block mt-2">Premium required</span>
                  </p>
                </div>
                {/* Silhouette Placeholder */}
                <div className="w-32 h-32 rounded-full bg-neutral-800/40 border border-neutral-800" />
              </div>

              {/* Limited Match Data - Blurred Text Effect */}
              <div className="p-10 text-center space-y-5">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/5 border border-amber-500/10">
                   <FiCheckCircle className="text-amber-500" size={13} />
                   <span className="text-[10px] font-black gold-text uppercase tracking-widest">{match.compatibility} Match</span>
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-xl font-serif font-bold text-white italic blur-[6px] select-none group-hover:blur-[2px] transition-all duration-700">
                    {match.age} YRS, {match.profession}
                  </h4>
                  <p className="text-[10px] text-neutral-600 uppercase font-black tracking-widest blur-[4px] select-none group-hover:blur-[1px] transition-all duration-700">
                    {match.location} RESIDENT
                  </p>
                </div>

                <div className="pt-6 border-t border-neutral-900">
                   <span className="text-[9px] font-bold text-neutral-800 uppercase tracking-widest flex items-center justify-center gap-2 italic">
                     <FiShield size={12} /> Privacy Shield
                   </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Access Restriction CTA Card */}
        <div className="mt-32 relative bg-neutral-900/30 border border-amber-900/10 rounded-[5rem] p-12 md:p-28 overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.6)] text-center">
           <div className="absolute top-0 right-0 p-32 opacity-5 pointer-events-none -rotate-12 translate-x-20 -translate-y-20">
              <FiLock size={500} className="text-amber-500" />
           </div>
           
           <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-24 bg-amber-500/10 rounded-full flex items-center justify-center mb-12 border border-amber-500/20 shadow-inner">
                <FiInfo className="text-amber-500" size={36} />
              </div>
              <h3 className="text-4xl md:text-7xl font-serif font-bold italic mb-8 tracking-tight leading-none">Access Your <span className="gold-text">Full Destiny</span></h3>
              <p className="text-neutral-500 text-lg md:text-2xl font-light max-w-4xl mb-20 leading-relaxed">
                As a guest member, profile visibility is restricted to prevent scraping and maintain the high standards of our members' dignity. Create a verified account to reveal identities and start secure conversations.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-10 w-full max-w-2xl justify-center">
                 <Link href="/auth" className="flex-1 gold-gradient text-black px-12 py-7 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.3em] shadow-[0_30px_70px_rgba(212,175,55,0.4)] hover:scale-105 transition-all">
                    Initialize Free Profile
                 </Link>
                 <Link href="/pricing" className="flex-1 bg-black border border-amber-900/30 text-amber-500 px-12 py-7 rounded-[2.5rem] font-black text-xs uppercase tracking-[0.3em] hover:bg-neutral-900 transition-all flex items-center justify-center gap-4">
                    Unlock Premium <FiArrowRight />
                 </Link>
              </div>
              
              <div className="mt-16 flex flex-wrap justify-center gap-10 text-[10px] font-bold text-neutral-700 uppercase tracking-widest italic">
                 <span className="flex items-center gap-3"><FiShield className="text-amber-900" /> AES-256 Vault Encryption</span>
                 <span className="flex items-center gap-3"><FiCheckCircle className="text-amber-900" /> 100% ID Verified Circle</span>
                 <span className="flex items-center gap-3"><FiLock className="text-amber-900" /> Private Introductions</span>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}

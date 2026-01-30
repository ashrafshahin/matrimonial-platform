'use client';

import React, { useState } from 'react';
import { FiSearch, FiChevronDown, FiFilter, FiBriefcase, FiMapPin, FiGlobe, FiTarget, FiActivity } from 'react-icons/fi';
import SearchResultsTeaser from './SearchResultsTeaser';

export default function HomeSearchFilter() {
  const [isAdvanced, setIsAdvanced] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const religions = ['Islam', 'Hinduism', 'Christianity', 'Buddhism', 'Other'];
  const maritalStatuses = ['Never Married', 'Divorced', 'Widowed'];
  const countries = ['Bangladesh', 'USA', 'UK', 'Canada', 'UAE', 'Australia'];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResults(true);
    setTimeout(() => {
      document.getElementById('search-teaser-anchor')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="w-full relative px-2">
      <div className="glass-card border-amber-500/10 rounded-[3.5rem] p-8 md:p-16 shadow-[0_100px_150px_-50px_rgba(0,0,0,0.9)] relative overflow-hidden">
        {/* Subtle Decorative Texture */}
        <div className="absolute -top-1/2 -left-1/4 w-[150%] h-[150%] bg-amber-500/[0.015] rounded-full pointer-events-none" />

        <form onSubmit={handleSearch} className="relative z-10 space-y-14">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 border-b border-white/5 pb-14">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FiActivity className="text-amber-500" size={14} />
                <span className="text-amber-500 text-[9px] font-black uppercase tracking-[0.5em]">Discovery Algorithm</span>
              </div>
              <h3 className="text-4xl md:text-6xl font-serif font-bold italic tracking-tighter leading-none">Find Your <span className="gold-text">Legacy</span></h3>
              <p className="text-neutral-500 text-sm font-light max-w-sm">Analyze matches across our global, verified network.</p>
            </div>
            <button 
              type="button"
              onClick={() => setIsAdvanced(!isAdvanced)}
              className="group flex items-center gap-4 text-[9px] font-black uppercase tracking-[0.4em] text-neutral-500 hover:text-white transition-all bg-white/5 px-8 py-4 rounded-2xl border border-white/5"
            >
              <FiFilter className={`transition-colors ${isAdvanced ? 'text-amber-500' : ''}`} /> {isAdvanced ? 'Collapse' : 'Refined Filters'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-5">
              <label className="text-[9px] font-black text-neutral-600 uppercase tracking-[0.5em] block ml-1">Age Window</label>
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <select className="form-input appearance-none bg-black/40 pr-10">
                    <option>22</option>
                    {[...Array(20)].map((_, i) => <option key={i}>{i + 23}</option>)}
                  </select>
                  <FiChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-700 pointer-events-none" size={14} />
                </div>
                <div className="w-4 h-[1px] bg-neutral-800" />
                <div className="relative flex-1">
                  <select className="form-input appearance-none bg-black/40 pr-10">
                    <option>55</option>
                    {[...Array(20)].map((_, i) => <option key={i}>{54 - i}</option>)}
                  </select>
                  <FiChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-700 pointer-events-none" size={14} />
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <label className="text-[9px] font-black text-neutral-600 uppercase tracking-[0.5em] block ml-1">Spiritual Path</label>
              <div className="relative">
                <select className="form-input appearance-none bg-black/40 pr-12">
                  <option value="">Any Heritage</option>
                  {religions.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
                <FiGlobe className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-800" size={16} />
                <FiChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-neutral-700 pointer-events-none" size={14} />
              </div>
            </div>

            <div className="space-y-5">
              <label className="text-[9px] font-black text-neutral-600 uppercase tracking-[0.5em] block ml-1">Base Region</label>
              <div className="relative">
                <select className="form-input appearance-none bg-black/40 pr-12">
                  <option value="">Any Location</option>
                  {countries.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <FiMapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-800" size={16} />
                <FiChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-neutral-700 pointer-events-none" size={14} />
              </div>
            </div>

            <div className="space-y-5">
              <label className="text-[9px] font-black text-neutral-600 uppercase tracking-[0.5em] block ml-1">Civil Status</label>
              <div className="relative">
                <select className="form-input appearance-none bg-black/40 pr-12">
                  <option value="">Any Status</option>
                  {maritalStatuses.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <FiChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-neutral-700 pointer-events-none" size={14} />
              </div>
            </div>

            {isAdvanced && (
              <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-10 pt-6 animate-fade-in-up">
                <div className="space-y-5">
                  <label className="text-[9px] font-black text-neutral-600 uppercase tracking-[0.5em] block ml-1">Professional Field</label>
                  <div className="relative">
                    <FiBriefcase className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-800" size={16} />
                    <input type="text" placeholder="e.g. Healthcare" className="form-input pl-14 bg-black/40" />
                  </div>
                </div>
                <div className="space-y-5">
                  <label className="text-[9px] font-black text-neutral-600 uppercase tracking-[0.5em] block ml-1">Specific Height</label>
                  <select className="form-input appearance-none bg-black/40">
                    <option>No Preference</option>
                    <option>5'2" (157cm) +</option>
                    <option>5'8" (173cm) +</option>
                    <option>6'0" (183cm) +</option>
                  </select>
                </div>
                <div className="space-y-5">
                  <label className="text-[9px] font-black text-neutral-600 uppercase tracking-[0.5em] block ml-1">Identity Keywords</label>
                  <div className="relative">
                    <FiTarget className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-800" size={16} />
                    <input type="text" placeholder="e.g. Academic, Traveler" className="form-input pl-14 bg-black/40" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col items-center gap-10 pt-12 border-t border-white/5">
            <button 
              type="submit"
              className="gold-gradient gold-gradient-animate text-black font-black px-24 py-6 rounded-[2.5rem] text-[11px] uppercase tracking-[0.6em] flex items-center gap-6 hover:brightness-110 hover:scale-[1.03] transition-all shadow-[0_30px_80px_rgba(212,175,55,0.4)]"
            >
              Analyze Matches <FiSearch size={22} />
            </button>
            <p className="text-[8px] font-black uppercase tracking-[0.4em] text-neutral-700 italic">Security Status: Tier 5 Vault Protocol Active</p>
          </div>
        </form>
      </div>

      <div id="search-teaser-anchor" className="h-4" />
      {showResults && <SearchResultsTeaser onClose={() => setShowResults(false)} />}
    </div>
  );
}
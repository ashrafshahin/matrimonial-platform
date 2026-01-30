'use client';

import React, { useState } from 'react';
import { useAuth } from '@/providers/AuthProvider';
import { SubscriptionTier } from '@/types';
import { FiMessageCircle, FiSend, FiUser, FiPhone, FiVideo, FiPaperclip, FiShield, FiLock } from 'react-icons/fi';
import { FaCrown, FaHeadset } from 'react-icons/fa';
import Link from 'next/link';

export default function ChatPage() {
  const { currentUser, isPremiumOrVip } = useAuth();
  const [msg, setMsg] = useState('');

  if (!currentUser) return null;

  if (!isPremiumOrVip) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-12 text-center bg-black">
        <FiLock size={80} className="text-amber-500 mb-8" />
        <h2 className="text-4xl font-serif font-bold text-white mb-6 italic tracking-tight">Access <span className="gold-text">Restricted</span></h2>
        <p className="text-neutral-500 max-w-md mb-12 text-lg font-light leading-relaxed">
          The elite communication lounge is exclusive to our Premium and VIP members. Upgrade to begin your lifelong journey.
        </p>
        <Link href="/pricing" className="gold-gradient text-black font-black px-12 py-5 rounded-3xl text-[10px] uppercase tracking-widest shadow-2xl">
          View Membership Plans
        </Link>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-80px)] flex bg-black">
      <div className="w-full max-w-7xl mx-auto flex">
        <div className="w-80 lg:w-96 border-r border-amber-900/20 bg-[#070707] hidden md:flex flex-col">
          <div className="p-8 border-b border-amber-900/10">
            <h2 className="text-2xl font-serif font-bold gold-text italic">Elite Lounge</h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="bg-amber-500/10 border border-amber-500/30 p-6 rounded-[2rem] flex items-center gap-4">
              <FaHeadset className="text-amber-500" size={24} />
              <div>
                <h4 className="text-white font-bold text-sm">Personal Concierge</h4>
                <p className="text-[9px] text-amber-500 uppercase font-black">Online</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col bg-[#080808]">
          <div className="p-8 border-b border-amber-900/10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-neutral-900 border border-amber-500/20"></div>
              <div>
                <h3 className="text-white font-serif font-bold text-lg italic">Introduction Concierge</h3>
                <p className="text-[10px] text-neutral-600 uppercase font-black tracking-widest">Secure Channel Active</p>
              </div>
            </div>
            <div className="flex gap-6">
              <FiPhone className="text-neutral-500 hover:text-amber-500 cursor-pointer" size={20} />
              <FiVideo className="text-neutral-500 hover:text-amber-500 cursor-pointer" size={20} />
            </div>
          </div>

          <div className="flex-1 p-8 space-y-8 overflow-y-auto">
            <div className="flex justify-start">
              <div className="max-w-md bg-neutral-900 border border-neutral-800 p-6 rounded-[2rem] rounded-tl-none">
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Welcome to Shadi Gold. As a {currentUser.subscription} member, you have direct access to our relationship experts. How can we facilitate your search today?
                </p>
              </div>
            </div>
          </div>

          <div className="p-8 bg-[#0a0a0a] border-t border-amber-900/10">
            <form className="flex gap-4" onSubmit={(e) => { e.preventDefault(); setMsg(''); }}>
              <input 
                type="text" 
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Compose your golden message..." 
                className="flex-1 bg-black border border-neutral-800 rounded-2xl py-5 px-8 outline-none text-white text-sm"
              />
              <button className="w-16 h-16 gold-gradient text-black rounded-2xl flex items-center justify-center">
                <FiSend size={24} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
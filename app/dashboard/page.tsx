
'use client';

import React, { useEffect } from 'react';
import { useAuth } from '@/providers/AuthProvider';
import { UserRole, SubscriptionTier } from '@/types';
import { useRouter } from 'next/navigation';
import { FiSettings, FiMessageCircle, FiBell, FiShield, FiStar, FiCheckCircle, FiEdit3, FiTrash2, FiUser } from 'react-icons/fi';
import { FaUserShield, FaRegHandshake } from 'react-icons/fa';
import Link from 'next/link';

export default function DashboardPage() {
  const { currentUser, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser) {
      router.push('/auth');
    }
  }, [currentUser, router]);

  if (!currentUser) return null;

  const isAdmin = currentUser.role === UserRole.SYSTEM_MASTER || currentUser.role === UserRole.MASTER_MANAGER;
  const isInternalStaff = [UserRole.SYSTEM_MASTER, UserRole.MASTER_MANAGER, UserRole.EMPLOYEE, UserRole.STAFF, UserRole.DIGITAL_MARKETER].includes(currentUser.role);
  const isPremiumOrVip = currentUser.subscription === SubscriptionTier.PREMIUM || currentUser.subscription === SubscriptionTier.VIP;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white italic tracking-tight">Welcome, {currentUser.name}</h1>
          <p className="text-sm text-neutral-500 mt-1">
            <span className="gold-text font-black uppercase tracking-[0.2em] text-[10px]">{currentUser.role.replace('_', ' ')}</span> 
            <span className="mx-3 text-neutral-800">|</span>
            <span className="text-amber-500 font-bold text-[10px] uppercase tracking-[0.2em]">{currentUser.subscription} Member</span>
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          {isPremiumOrVip && (
            <Link href="/chat" className="flex items-center justify-center gap-3 bg-amber-500/10 border border-amber-500/30 px-8 py-4 rounded-2xl text-xs font-bold text-amber-500 hover:bg-amber-500/20 transition-all">
              <FiMessageCircle size={18} /> Live Chat
            </Link>
          )}
          <Link href="/profile/edit" className="flex items-center justify-center gap-3 bg-neutral-900 border border-neutral-800 px-8 py-4 rounded-2xl text-xs font-bold hover:bg-neutral-800 transition-all">
            <FiSettings size={18} className="text-amber-500" /> Edit Profile
          </Link>
          <button onClick={logout} className="px-8 py-4 bg-red-500/10 text-red-500 border border-red-500/20 rounded-2xl text-[10px] font-black uppercase tracking-widest">Logout</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          {isInternalStaff ? (
             <div className="bg-[#0c0c0c] border border-amber-900/10 rounded-[3rem] p-10 shadow-2xl">
               <h3 className="text-2xl font-serif font-bold italic mb-10 gold-text flex items-center gap-4">
                 <FaUserShield /> Executive Approval Queue
               </h3>
               <div className="space-y-4">
                 <div className="bg-black border border-neutral-800 p-6 rounded-3xl flex justify-between items-center group hover:border-amber-500/20 transition-all">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-2xl bg-neutral-900 flex items-center justify-center font-bold text-amber-500">A</div>
                      <div>
                        <h4 className="font-bold text-white">Arif Rahman</h4>
                        <p className="text-[9px] text-neutral-500 font-black uppercase tracking-widest mt-1">Premium Applicant • Pending Audit</p>
                      </div>
                    </div>
                    <button className="px-6 py-3 gold-gradient text-black rounded-xl text-[10px] font-black uppercase tracking-widest">Authorize</button>
                 </div>
               </div>
             </div>
          ) : (
             <div className="bg-neutral-900/30 border border-amber-900/10 rounded-[3rem] p-12">
                <h3 className="text-3xl font-serif font-bold italic mb-8">Elite <span className="gold-text">Matches</span></h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[1, 2].map(i => (
                    <div key={i} className="bg-black border border-neutral-800 rounded-[2.5rem] p-8 group hover:border-amber-500/30 transition-all">
                      <div className="aspect-[4/3] bg-neutral-900 rounded-[2rem] mb-6 overflow-hidden relative">
                         <img src={`https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400&sig=${i}`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Match" />
                         <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                      </div>
                      <h4 className="text-xl font-bold mb-1">Confidential Profile {i}</h4>
                      <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-black mb-6">95% Compatibility Score</p>
                      <Link href="/chat" className="w-full gold-gradient text-black py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2">Connect Securely</Link>
                    </div>
                  ))}
                </div>
              </div>
          )}
        </div>

        <div className="lg:col-span-4 space-y-10">
          <div className="bg-neutral-900/50 border border-neutral-800 p-10 rounded-[3rem] shadow-2xl">
             <div className="flex items-center gap-4 mb-8">
                <FiShield className="text-amber-500" size={32} />
                <h3 className="text-xl font-serif font-bold text-white italic">Vault Security</h3>
             </div>
             <p className="text-neutral-500 text-sm leading-relaxed mb-8">Your profile data is protected with bank-grade AES-256 encryption.</p>
          </div>
          <div className="bg-amber-500/5 border border-amber-500/20 p-10 rounded-[3rem] text-center">
             <FaRegHandshake className="text-amber-500 mx-auto mb-6" size={48} />
             <h3 className="text-xl font-serif font-bold text-white mb-3 italic">Bespoke Concierge</h3>
             <button className="gold-text font-black text-[10px] uppercase tracking-[0.3em]">Consult Manager</button>
          </div>
        </div>
      </div>
    </div>
  );
}

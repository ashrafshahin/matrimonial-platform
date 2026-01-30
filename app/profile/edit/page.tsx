
'use client';

import React, { useState } from 'react';
import { useAuth } from '@/providers/AuthProvider';
import { SubscriptionTier, UserRole } from '@/types';
import { FiUser, FiBriefcase, FiBook, FiShield, FiCheckCircle, FiLock, FiChevronRight, FiChevronLeft, FiSave, FiUploadCloud } from 'react-icons/fi';
import { FaCrown } from 'react-icons/fa';

export default function ProfileEditPage() {
  const { currentUser } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Basic (All)
    fullName: currentUser?.name || '',
    gender: '',
    dob: '',
    education: '',
    idType: 'NID',
    idNumber: '',
    
    // Premium Info
    profession: '',
    income: '',
    height: '',
    location: '',
    
    // VIP / Confidential
    familyDetails: '',
    pastHistory: '',
    confidentialNotes: '',
  });

  if (!currentUser) return <div className="p-20 text-center">Unauthorized Access</div>;

  const isPremium = currentUser.subscription !== SubscriptionTier.FREE;
  const isVip = currentUser.subscription === SubscriptionTier.VIP;

  const handleNext = () => setStep(s => Math.min(s + 3, 3));
  const handlePrev = () => setStep(s => Math.max(s - 1, 1));

  const inputStyle = "w-full bg-black border border-neutral-800 rounded-2xl py-4 px-6 focus:border-amber-500 outline-none transition-all text-white";
  const labelStyle = "text-xs font-black text-neutral-500 uppercase tracking-widest block mb-3";

  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="mb-12">
        <h1 className="text-4xl font-serif font-bold gold-text italic mb-4">Edit Profile <span className="text-white">Credentials</span></h1>
        <p className="text-neutral-500">Subscription Status: <span className="text-amber-500 font-bold">{currentUser.subscription}</span></p>
      </div>

      <div className="bg-[#0c0c0c] border border-amber-900/20 rounded-[3rem] overflow-hidden shadow-2xl">
        <div className="flex border-b border-neutral-900">
          {[1, 2, 3].map(i => (
            <button 
              key={i}
              onClick={() => setStep(i)}
              className={`flex-1 py-6 text-[10px] font-black uppercase tracking-[0.2em] transition-all ${step === i ? 'gold-text bg-neutral-900' : 'text-neutral-600'}`}
            >
              Step 0{i}
            </button>
          ))}
        </div>

        <div className="p-10 md:p-16">
          {step === 1 && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex items-center gap-4 mb-10">
                <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20"><FiUser className="text-amber-500" size={24} /></div>
                <h2 className="text-2xl font-serif font-bold italic">Identity Foundation</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className={labelStyle}>Full Legal Name</label>
                  <input type="text" className={inputStyle} value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} />
                </div>
                <div>
                  <label className={labelStyle}>National ID / Passport</label>
                  <input type="text" placeholder="Required for verification" className={inputStyle} value={formData.idNumber} onChange={e => setFormData({...formData, idNumber: e.target.value})} />
                </div>
                <div className="md:col-span-2">
                  <label className={labelStyle}>Basic Education</label>
                  <input type="text" className={inputStyle} value={formData.education} onChange={e => setFormData({...formData, education: e.target.value})} />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="relative animate-fade-in">
              {!isPremium && (
                <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-[2rem] text-center p-8 border border-amber-500/10">
                  <FiLock size={60} className="text-amber-500 mb-6" />
                  <h3 className="text-2xl font-serif font-bold text-white mb-2 italic tracking-tight">Premium Circle <span className="gold-text">Exclusive</span></h3>
                  <p className="text-neutral-500 text-sm max-w-xs mb-8">Professional details and income history are only available to Premium and VIP members.</p>
                  <a href="/pricing" className="gold-gradient text-black font-black px-10 py-4 rounded-2xl text-[10px] uppercase tracking-widest shadow-xl">Upgrade Account</a>
                </div>
              )}
              <div className={`space-y-8 ${!isPremium ? 'opacity-10 pointer-events-none grayscale' : ''}`}>
                <div className="flex items-center gap-4 mb-10">
                  <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20"><FiBriefcase className="text-amber-500" size={24} /></div>
                  <h2 className="text-2xl font-serif font-bold italic">Career & Lifestyle</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className={labelStyle}>Current Profession</label>
                    <input type="text" className={inputStyle} value={formData.profession} />
                  </div>
                  <div>
                    <label className={labelStyle}>Annual Income (Estimated)</label>
                    <input type="text" className={inputStyle} value={formData.income} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="relative animate-fade-in">
              {!isVip && (
                <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-[2rem] text-center p-8 border border-amber-500/10">
                  <FaCrown size={60} className="text-amber-500 mb-6" />
                  <h3 className="text-2xl font-serif font-bold text-white mb-2 italic tracking-tight">VIP Vault <span className="gold-text">Restricted</span></h3>
                  <p className="text-neutral-500 text-sm max-w-xs mb-8">Confidential bio-data and family deep-dives are reserved for our VIP concierge clients.</p>
                  <a href="/pricing" className="gold-gradient text-black font-black px-10 py-4 rounded-2xl text-[10px] uppercase tracking-widest shadow-xl">Join VIP Circle</a>
                </div>
              )}
              <div className={`space-y-8 ${!isVip ? 'opacity-10 pointer-events-none grayscale' : ''}`}>
                <div className="flex items-center gap-4 mb-10">
                  <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20"><FiShield className="text-amber-500" size={24} /></div>
                  <h2 className="text-2xl font-serif font-bold italic">Legacy & Confidential</h2>
                </div>
                <div>
                  <label className={labelStyle}>Family Background & Lineage</label>
                  <textarea rows={6} className={`${inputStyle} resize-none`} value={formData.familyDetails}></textarea>
                </div>
              </div>
            </div>
          )}

          <div className="mt-16 flex justify-between items-center pt-10 border-t border-neutral-900">
            <button 
              onClick={handlePrev}
              disabled={step === 1}
              className="text-neutral-500 hover:text-white flex items-center gap-2 disabled:opacity-0"
            >
              <FiChevronLeft /> Previous
            </button>
            <div className="flex gap-4">
              <button className="bg-neutral-900 border border-neutral-800 text-neutral-400 px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-neutral-800">Save Draft</button>
              <button 
                onClick={step === 3 ? () => alert('Profile Updated Successfully') : handleNext}
                className="gold-gradient text-black px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-amber-500/20"
              >
                {step === 3 ? 'Final Submit' : 'Continue'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

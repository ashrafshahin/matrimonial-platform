
'use client';

import React, { useState } from 'react';
import { PRICING_TIERS } from '@/constants';
import { FiCheck, FiX, FiSmartphone, FiShield, FiLoader, FiCheckCircle, FiCreditCard } from 'react-icons/fi';
import { FaWallet } from 'react-icons/fa';
import Link from 'next/link';

export default function PricingClient() {
  const [selectedTier, setSelectedTier] = useState<any | null>(null);
  const [paymentStep, setPaymentStep] = useState<'select' | 'processing' | 'success'>('select');
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null);

  const handleProcessPayment = (method: string) => {
    setPaymentMethod(method);
    setPaymentStep('processing');
    setTimeout(() => setPaymentStep('success'), 2500);
  };

  const closeModal = () => {
    setSelectedTier(null);
    setPaymentStep('select');
    setPaymentMethod(null);
  };

  return (
    <div className="py-12 md:py-24 max-w-7xl mx-auto px-4">
      <div className="text-center mb-12 md:mb-20">
        <h1 className="text-4xl md:text-7xl font-serif font-bold gold-text mb-6 md:mb-8 italic tracking-tight">Invest in Your <span className="text-white">Forever</span></h1>
        <p className="text-neutral-500 max-w-2xl mx-auto text-base md:text-xl font-light px-4">
          Structured tiers to ensure the highest standards of exclusivity, safety, and matrimonial success.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mb-20 md:mb-28">
        {PRICING_TIERS.map((tier, idx) => (
          <div key={idx} className={`relative flex flex-col p-8 md:p-12 rounded-[2rem] md:rounded-[3.5rem] border ${tier.highlight ? 'border-amber-500/50 bg-neutral-900/60 lg:scale-105 z-10 shadow-2xl' : 'border-neutral-800/50 bg-neutral-900/20'} transition-all`}>
            {tier.highlight && <span className="absolute -top-5 left-1/2 -translate-x-1/2 gold-gradient text-black px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-widest shadow-2xl">Elite Choice</span>}
            <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4 italic">{tier.name}</h3>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-5xl md:text-6xl font-bold gold-text tracking-tighter">{tier.price}</span>
              <span className="text-neutral-600 text-xs font-bold uppercase tracking-widest">{tier.duration}</span>
            </div>
            <p className="text-neutral-500 mb-8 text-sm leading-relaxed">{tier.description}</p>
            <ul className="space-y-4 mb-10 flex-grow">
              {tier.features.map((f: string, i: number) => (
                <li key={i} className="flex items-start gap-4 text-sm text-neutral-400">
                  <FiCheck className="text-amber-500 mt-1 flex-shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button 
              onClick={() => { if(tier.tier !== 'FREE') setSelectedTier(tier); }}
              className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${tier.highlight ? 'gold-gradient text-black shadow-xl' : 'bg-neutral-800 text-amber-500'}`}
            >
              {tier.buttonText}
            </button>
          </div>
        ))}
      </div>

      {selectedTier && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#0d0d0d] border border-amber-500/20 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl">
            <button onClick={closeModal} className="absolute top-6 right-6 text-neutral-600 hover:text-white transition-colors p-2 bg-black/40 rounded-full z-20">
              <FiX size={24} />
            </button>

            <div className="p-8 md:p-16">
              {paymentStep === 'select' && (
                <div className="animate-fade-in">
                  <h2 className="text-3xl md:text-4xl font-serif font-bold italic mb-3">Secure Membership</h2>
                  <p className="text-neutral-500 mb-10">Selected: <span className="text-amber-500 font-bold">{selectedTier.name} ({selectedTier.price})</span></p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button onClick={() => handleProcessPayment('bKash')} className="flex items-center justify-between p-5 bg-black border border-neutral-800 rounded-2xl hover:border-amber-500/40 transition-all">
                      <FiSmartphone className="text-[#D12053]" size={24} />
                      <span className="font-black text-xs uppercase tracking-widest">bKash</span>
                    </button>
                    <button onClick={() => handleProcessPayment('PayPal')} className="flex items-center justify-between p-5 bg-black border border-neutral-800 rounded-2xl hover:border-amber-500/40 transition-all">
                      <FaWallet className="text-[#003087]" size={24} />
                      <span className="font-black text-xs uppercase tracking-widest">PayPal</span>
                    </button>
                    <button onClick={() => handleProcessPayment('Stripe')} className="flex items-center justify-between p-5 bg-black border border-neutral-800 rounded-2xl hover:border-amber-500/40 transition-all">
                      <FiCreditCard className="text-[#6772E5]" size={24} />
                      <span className="font-black text-xs uppercase tracking-widest">Card</span>
                    </button>
                  </div>
                </div>
              )}

              {paymentStep === 'processing' && (
                <div className="py-20 text-center flex flex-col items-center">
                  <FiLoader size={72} className="text-amber-500 animate-spin mb-10" />
                  <h3 className="text-2xl font-serif font-bold italic">Authorizing Transaction...</h3>
                </div>
              )}

              {paymentStep === 'success' && (
                <div className="py-12 text-center flex flex-col items-center">
                  <FiCheckCircle size={72} className="text-amber-500 mb-10" />
                  <h3 className="text-3xl font-serif font-bold italic mb-10">Access Granted</h3>
                  <Link href="/dashboard" onClick={closeModal} className="gold-gradient text-black font-black px-16 py-5 rounded-2xl uppercase tracking-widest text-[10px]">
                    Enter Private Dashboard
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

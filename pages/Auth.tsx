import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { UserRole, SubscriptionTier } from '../types';
import { FiLock, FiMail, FiUser, FiShield, FiPhone, FiMapPin, FiHeart, FiFileText, FiChevronLeft } from 'react-icons/fi';
import { FaGoogle, FaFacebookF, FaUserShield } from 'react-icons/fa';

interface AuthProps {
  onLogin: (role: UserRole, sub: SubscriptionTier) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [authType, setAuthType] = useState<'client' | 'staff'>('client');
  const [step, setStep] = useState<'form' | 'verification'>('form');
  const [idFile, setIdFile] = useState<File | null>(null);
  const navigate = useNavigate();

  const handleDemoLogin = (role: UserRole, sub: SubscriptionTier) => {
    onLogin(role, sub);
    navigate('/dashboard');
  };

  const socialLoginButton = (icon: React.ReactNode, label: string, color: string) => (
    <button className={`flex items-center justify-center gap-3 w-full py-4 rounded-2xl border border-neutral-800 bg-black hover:bg-neutral-900 transition-all group`}>
      <span className={color}>{icon}</span>
      <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-white">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-[#050505] relative overflow-hidden">
      <div className="w-full max-w-2xl bg-[#0a0a0a] border border-amber-900/30 rounded-[3rem] shadow-2xl relative overflow-hidden flex flex-col">
        <div className="flex bg-black/50 p-2 border-b border-amber-900/10">
          <button 
            onClick={() => { setAuthType('client'); setStep('form'); }}
            className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl transition-all ${authType === 'client' ? 'gold-gradient text-black font-black' : 'text-neutral-500 hover:text-white'}`}
          >
            <FiHeart size={18} />
            <span className="text-[10px] uppercase tracking-[0.2em]">Member Portal</span>
          </button>
          <button 
            onClick={() => { setAuthType('staff'); setStep('form'); }}
            className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl transition-all ${authType === 'staff' ? 'gold-gradient text-black font-black' : 'text-neutral-500 hover:text-white'}`}
          >
            <FaUserShield size={18} />
            <span className="text-[10px] uppercase tracking-[0.2em]">Executive Access</span>
          </button>
        </div>

        <div className="p-8 md:p-12 relative z-10">
          {step === 'form' ? (
            <>
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-serif font-bold gold-text mb-3 italic tracking-tight">
                  {isLogin ? 'Secure Entrance' : 'Elite Enrollment'}
                </h2>
                <p className="text-neutral-500 text-sm font-medium">
                  {authType === 'client' ? (isLogin ? 'Access your matrimonial dashboard' : 'Begin your journey') : 'Institutional login'}
                </p>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="relative group">
                  <FiMail className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-600 group-focus-within:text-amber-500 transition-colors" size={20} />
                  <input type="email" placeholder="Institutional Email" className="form-input pl-14 py-5 bg-black" />
                </div>
                <div className="relative group">
                  <FiLock className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-600 group-focus-within:text-amber-500 transition-colors" size={20} />
                  <input type="password" placeholder="Access Key" className="form-input pl-14 py-5 bg-black" />
                </div>
                
                <button type="button" onClick={() => handleDemoLogin(UserRole.CLIENT, SubscriptionTier.FREE)} className="w-full gold-gradient text-black font-black py-5 rounded-2xl hover:scale-[1.02] transition-all uppercase tracking-[0.3em] text-[10px] shadow-xl shadow-amber-500/10">
                  Authorize Entry
                </button>
              </form>

              <div className="mt-12 text-center">
                <button onClick={() => setIsLogin(!isLogin)} className="text-amber-500 text-[10px] font-black uppercase tracking-widest hover:underline">
                  {isLogin ? "New to Shadi Gold? Join" : "Already registered? Sign In"}
                </button>
              </div>

              <div className="mt-12 pt-8 border-t border-neutral-900 flex flex-wrap justify-center gap-2">
                <button onClick={() => handleDemoLogin(UserRole.SYSTEM_MASTER, SubscriptionTier.VIP)} className="px-3 py-1.5 bg-black border border-neutral-800 text-[9px] font-black text-amber-500 rounded-lg uppercase">SYSTEM MASTER</button>
                <button onClick={() => handleDemoLogin(UserRole.CLIENT, SubscriptionTier.VIP)} className="px-3 py-1.5 bg-black border border-neutral-800 text-[9px] font-black text-neutral-400 rounded-lg uppercase">CLIENT VIP</button>
              </div>
            </>
          ) : (
            <div className="text-center py-10">
              <FiMail size={64} className="text-amber-500 mx-auto mb-8" />
              <h3 className="text-2xl font-serif font-bold text-white mb-4">Check Your Inbox</h3>
              <button onClick={() => setStep('form')} className="text-neutral-500 text-xs font-black uppercase tracking-widest flex items-center gap-2 mx-auto">
                <FiChevronLeft /> Back
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
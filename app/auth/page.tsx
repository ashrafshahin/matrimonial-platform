
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/providers/AuthProvider';
import { UserRole, SubscriptionTier } from '@/types';
import { 
  FiLock, FiMail, FiUser, FiShield, FiPhone, FiMapPin, 
  FiHeart, FiFileText, FiChevronLeft, FiGlobe, FiCheckCircle, 
  FiCamera, FiBriefcase, FiArrowRight 
} from 'react-icons/fi';
import { FaGoogle, FaFacebookF, FaUserShield, FaCrown } from 'react-icons/fa';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [authType, setAuthType] = useState<'client' | 'staff'>('client');
  const [step, setStep] = useState<'form' | 'verification'>('form');
  const [idFile, setIdFile] = useState<File | null>(null);
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  
  const { login } = useAuth();
  const router = useRouter();

  const handleSocialLogin = (platform: string) => {
    console.log(`Simulating ${platform} login...`);
    login(UserRole.CLIENT, SubscriptionTier.FREE);
    router.push('/dashboard');
  };

  const handleDemoLogin = (role: UserRole, sub: SubscriptionTier) => {
    login(role, sub);
    router.push('/dashboard');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      handleDemoLogin(authType === 'staff' ? UserRole.MASTER_MANAGER : UserRole.CLIENT, SubscriptionTier.PREMIUM);
    } else {
      setStep('verification');
    }
  };

  const handleVerify = () => {
    // Simulate successful verification
    handleDemoLogin(authType === 'staff' ? UserRole.STAFF : UserRole.CLIENT, SubscriptionTier.FREE);
  };

  const inputStyle = "w-full bg-black/60 border border-neutral-800 rounded-2xl py-4 px-6 focus:border-amber-500/50 outline-none transition-all text-white placeholder:text-neutral-700 text-sm";
  const labelStyle = "text-[10px] font-black text-neutral-600 uppercase tracking-[0.2em] mb-2 block ml-2";

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-[#050505] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-amber-500/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-amber-900/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="w-full max-w-2xl bg-[#0a0a0a] border border-amber-900/20 rounded-[3.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] relative overflow-hidden z-10">
        
        {/* Auth Type Switcher */}
        <div className="flex bg-black/40 p-2 border-b border-neutral-900/50">
          <button 
            onClick={() => { setAuthType('client'); setStep('form'); }}
            className={`flex-1 flex items-center justify-center gap-3 py-5 rounded-[2rem] transition-all duration-500 ${authType === 'client' ? 'gold-gradient text-black font-black shadow-lg' : 'text-neutral-500 hover:text-neutral-300'}`}
          >
            <FiHeart size={18} />
            <span className="text-[10px] uppercase tracking-[0.3em] font-serif italic">Elite Member</span>
          </button>
          <button 
            onClick={() => { setAuthType('staff'); setStep('form'); }}
            className={`flex-1 flex items-center justify-center gap-3 py-5 rounded-[2rem] transition-all duration-500 ${authType === 'staff' ? 'gold-gradient text-black font-black shadow-lg' : 'text-neutral-500 hover:text-neutral-300'}`}
          >
            <FaUserShield size={18} />
            <span className="text-[10px] uppercase tracking-[0.3em] font-serif italic">Executive Staff</span>
          </button>
        </div>

        <div className="p-8 md:p-14">
          {step === 'form' ? (
            <div className="animate-fade-in">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-serif font-bold italic tracking-tight mb-4">
                  {isLogin ? 'Secure' : 'Premium'} <span className="gold-text">{isLogin ? 'Access' : 'Enrollment'}</span>
                </h2>
                <p className="text-neutral-500 text-sm font-light">
                  {authType === 'client' 
                    ? (isLogin ? 'Enter the world of sophisticated matchmaking' : 'Begin your journey toward a legacy union')
                    : (isLogin ? 'Institutional login for Shadi Gold executives' : 'Apply for a professional role within our circle')}
                </p>
              </div>

              <form className="space-y-8" onSubmit={handleSubmit}>
                {!isLogin ? (
                  /* SIGNUP FIELDS */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className={labelStyle}>Full Legal Name</label>
                      <div className="relative">
                        <FiUser className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700" />
                        <input type="text" placeholder="As it appears on ID" className={`${inputStyle} pl-14`} required />
                      </div>
                    </div>

                    <div>
                      <label className={labelStyle}>Institutional Email</label>
                      <div className="relative">
                        <FiMail className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700" />
                        <input type="email" placeholder="email@address.com" className={`${inputStyle} pl-14`} required />
                      </div>
                    </div>

                    <div>
                      <label className={labelStyle}>Verified Phone</label>
                      <div className="relative">
                        <FiPhone className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700" />
                        <input type="tel" placeholder="+880 1XXX-XXXXXX" className={`${inputStyle} pl-14`} required />
                      </div>
                    </div>

                    {authType === 'client' ? (
                      <>
                        <div>
                          <label className={labelStyle}>Current Location</label>
                          <div className="relative">
                            <FiMapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700" />
                            <input type="text" placeholder="City, Country" className={`${inputStyle} pl-14`} required />
                          </div>
                        </div>
                        <div>
                          <label className={labelStyle}>Marital Status</label>
                          <div className="relative">
                            <FiHeart className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700" />
                            <select className={`${inputStyle} pl-14 appearance-none cursor-pointer`} required>
                              <option value="">Select Status</option>
                              <option>Never Married</option>
                              <option>Divorced</option>
                              <option>Widowed</option>
                              <option>Awaiting Divorce</option>
                            </select>
                          </div>
                        </div>
                        <div>
                          <label className={labelStyle}>Religion & Sect</label>
                          <div className="relative">
                            <FiGlobe className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700" />
                            <input type="text" placeholder="e.g. Islam (Sunni)" className={`${inputStyle} pl-14`} required />
                          </div>
                        </div>
                        <div>
                          <label className={labelStyle}>Official ID Type</label>
                          <div className="relative">
                            <FiShield className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700" />
                            <select className={`${inputStyle} pl-14 appearance-none cursor-pointer`} required>
                              <option>National ID (NID)</option>
                              <option>Passport</option>
                              <option>Birth Certificate</option>
                            </select>
                          </div>
                        </div>
                        <div className="md:col-span-2">
                          <label className={labelStyle}>Upload Legal Identity Document</label>
                          <div className="relative border-2 border-dashed border-neutral-800 rounded-3xl p-8 text-center group hover:border-amber-500/30 transition-all cursor-pointer bg-black/20">
                            <input 
                              type="file" 
                              className="absolute inset-0 opacity-0 cursor-pointer" 
                              onChange={(e) => setIdFile(e.target.files?.[0] || null)}
                              required 
                            />
                            <div className="flex flex-col items-center">
                              <FiFileText className={`mb-3 transition-colors ${idFile ? 'text-amber-500' : 'text-neutral-700 group-hover:text-amber-500'}`} size={32} />
                              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500">
                                {idFile ? idFile.name : 'Click to upload NID or Passport (PDF/JPG)'}
                              </span>
                              <p className="text-[8px] text-neutral-700 uppercase tracking-tighter mt-2">Maximum file size 5MB</p>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : (
                      /* STAFF SPECIFIC FIELDS */
                      <>
                        <div className="md:col-span-2">
                          <label className={labelStyle}>Requested Executive Role</label>
                          <div className="relative">
                            <FiBriefcase className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700" />
                            <select className={`${inputStyle} pl-14 appearance-none cursor-pointer`} required>
                              <option value="">Select Role</option>
                              <option value={UserRole.STAFF}>Client Support Staff</option>
                              <option value={UserRole.EMPLOYEE}>Operations Executive</option>
                              <option value={UserRole.DIGITAL_MARKETER}>Digital Marketer</option>
                              <option value={UserRole.MASTER_MANAGER}>Master Manager</option>
                            </select>
                          </div>
                        </div>
                        <div className="md:col-span-2">
                          <label className={labelStyle}>Employee ID / Access Code</label>
                          <div className="relative">
                            <FiLock className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700" />
                            <input type="text" placeholder="Internal Referral Code" className={`${inputStyle} pl-14`} required />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  /* LOGIN FIELDS */
                  <div className="space-y-6">
                    <div className="relative">
                      <FiMail className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700" />
                      <input type="email" placeholder="Secure Email Endpoint" className={`${inputStyle} pl-14 py-5`} required />
                    </div>
                    <div className="relative">
                      <FiLock className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700" />
                      <input type="password" placeholder="Identity Key" className={`${inputStyle} pl-14 py-5`} required />
                    </div>
                  </div>
                )}

                <button type="submit" className="w-full gold-gradient text-black font-black py-5 rounded-[2rem] uppercase tracking-[0.4em] text-[10px] shadow-[0_20px_60px_rgba(212,175,55,0.2)] hover:scale-[1.02] transition-all">
                  {isLogin ? 'Authorize Entry' : 'Request Verification'}
                </button>

                {authType === 'client' && (
                  <>
                    <div className="relative flex items-center gap-4 my-10">
                      <div className="flex-1 h-px bg-neutral-900"></div>
                      <span className="text-[9px] font-black text-neutral-700 uppercase tracking-[0.3em]">Or Secure With</span>
                      <div className="flex-1 h-px bg-neutral-900"></div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        type="button"
                        onClick={() => handleSocialLogin('Google')}
                        className="flex items-center justify-center gap-3 py-4 rounded-2xl border border-neutral-900 bg-black/40 hover:bg-neutral-900 transition-all group"
                      >
                        <FaGoogle className="text-white group-hover:text-amber-500 transition-colors" size={18} />
                        <span className="text-[9px] font-black uppercase tracking-widest text-neutral-500">Google</span>
                      </button>
                      <button 
                        type="button"
                        onClick={() => handleSocialLogin('Facebook')}
                        className="flex items-center justify-center gap-3 py-4 rounded-2xl border border-neutral-900 bg-black/40 hover:bg-neutral-900 transition-all group"
                      >
                        <FaFacebookF className="text-[#1877F2] group-hover:scale-110 transition-transform" size={18} />
                        <span className="text-[9px] font-black uppercase tracking-widest text-neutral-500">Facebook</span>
                      </button>
                    </div>
                  </>
                )}
              </form>

              <div className="mt-14 text-center">
                <button 
                  onClick={() => setIsLogin(!isLogin)} 
                  className="text-neutral-500 text-[10px] font-black uppercase tracking-[0.3em] hover:text-amber-500 transition-colors"
                >
                  {isLogin ? "New to the Circle? Enroll Now" : "Already in our Records? Sign In"}
                </button>
              </div>

              {/* DEMO BYPASS */}
              <div className="mt-12 pt-10 border-t border-neutral-900/50 flex flex-wrap justify-center gap-3">
                 <button onClick={() => handleDemoLogin(UserRole.SYSTEM_MASTER, SubscriptionTier.VIP)} className="px-4 py-2 bg-neutral-950 border border-neutral-900 rounded-xl text-[9px] font-black text-amber-500 tracking-widest uppercase hover:border-amber-500/30 transition-all">MASTER ADMIN</button>
                 <button onClick={() => handleDemoLogin(UserRole.CLIENT, SubscriptionTier.PREMIUM)} className="px-4 py-2 bg-neutral-950 border border-neutral-900 rounded-xl text-[9px] font-black text-neutral-500 tracking-widest uppercase hover:border-amber-500/30 transition-all">PREMIUM CLIENT</button>
              </div>
            </div>
          ) : (
            /* VERIFICATION FLOW */
            <div className="animate-fade-in text-center py-10">
              <div className="w-24 h-24 gold-gradient rounded-full flex items-center justify-center mx-auto mb-12 shadow-[0_0_60px_rgba(212,175,55,0.3)] animate-pulse">
                <FiMail size={36} className="text-black" />
              </div>
              <h3 className="text-3xl font-serif font-bold italic mb-4">Validate Your <span className="gold-text">Identity</span></h3>
              <p className="text-neutral-500 text-sm mb-12 max-w-sm mx-auto font-light leading-relaxed">
                A unique authorization code has been dispatched to your email. Please input the digits to activate your secure profile.
              </p>
              
              <div className="flex justify-center gap-3 md:gap-4 mb-12">
                {verificationCode.map((digit, i) => (
                  <input 
                    key={i} 
                    type="text" 
                    maxLength={1} 
                    className="w-12 h-16 md:w-14 md:h-20 bg-black border border-neutral-800 rounded-2xl text-center text-2xl font-bold text-amber-500 focus:border-amber-500 outline-none transition-all shadow-inner"
                    value={digit}
                    onChange={(e) => {
                      const newCode = [...verificationCode];
                      newCode[i] = e.target.value;
                      setVerificationCode(newCode);
                      // Auto-focus next input
                      if (e.target.value && i < 5) {
                        (e.target.nextSibling as HTMLInputElement)?.focus();
                      }
                    }}
                  />
                ))}
              </div>

              <button 
                onClick={handleVerify}
                className="w-full gold-gradient text-black font-black py-5 rounded-[2rem] uppercase tracking-[0.4em] text-[10px] mb-8 shadow-2xl"
              >
                Confirm Verification
              </button>
              
              <div className="flex flex-col items-center gap-4">
                <button className="text-[10px] font-black text-neutral-600 uppercase tracking-widest hover:text-white transition-colors">Resend Authorization Code</button>
                <button onClick={() => setStep('form')} className="flex items-center gap-2 text-[10px] font-black text-neutral-500 uppercase tracking-widest hover:text-amber-500 transition-colors">
                  <FiChevronLeft /> Back to Enrollment
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

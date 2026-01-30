
import React from 'react';
import { FiMail, FiPhone, FiMapPin, FiMessageCircle, FiSend, FiGlobe, FiClock } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import SEO from '../components/SEO';

const Contact: React.FC = () => {
  return (
    <div className="py-24 px-4 max-w-7xl mx-auto">
      <SEO 
        title="Contact & Help Center" 
        description="Get in touch with Shadi Gold relationship managers. We provide 24/7 support for premium and VIP members seeking matrimonial assistance." 
        keywords="contact shadi gold, matrimonial support, relationship manager, help center marriage"
      />
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 italic tracking-tight">Personal <span className="gold-text italic">Concierge</span></h1>
        <p className="text-neutral-500 max-w-2xl mx-auto text-xl font-light">Dedicated relationship managers available across our global centers to facilitate your search.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4 space-y-10">
          <div className="bg-[#0c0c0c] border border-neutral-900 p-12 rounded-[3.5rem] shadow-2xl">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] gold-text mb-12">Direct Channels</h3>
            <div className="space-y-10">
              <div className="flex gap-6 items-start">
                <div className="bg-amber-500/10 p-4 rounded-2xl h-fit border border-amber-500/20">
                  <FiPhone className="text-amber-500" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg tracking-tight">Direct Call</h4>
                  <p className="text-neutral-500 text-sm mt-1">+880 1XXX XXXXXX</p>
                  <p className="text-[10px] text-neutral-700 uppercase font-black tracking-widest mt-2 flex items-center gap-2"><FiClock /> 9AM - 8PM GMT+6</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="bg-amber-500/10 p-4 rounded-2xl h-fit border border-amber-500/20">
                  <FiMail className="text-amber-500" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg tracking-tight">Digital Inquiry</h4>
                  <p className="text-neutral-500 text-sm mt-1">concierge@shadigold.com</p>
                  <p className="text-neutral-500 text-sm mt-1">vip.elite@shadigold.com</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="bg-amber-500/10 p-4 rounded-2xl h-fit border border-amber-500/20">
                  <FiMapPin className="text-amber-500" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg tracking-tight">Global Presence</h4>
                  <p className="text-neutral-500 text-sm mt-1">Gulshan-2 Tower, Dhaka, BD</p>
                  <p className="text-neutral-500 text-sm mt-1">Marina Plaza, Dubai, UAE</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-neutral-900/40 border border-amber-500/10 p-12 rounded-[3.5rem] text-center shadow-2xl group">
             <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform shadow-2xl">
              <FaWhatsapp className="text-emerald-500" size={40} />
             </div>
             <h4 className="text-xl font-serif font-bold text-white mb-3 italic">WhatsApp Concierge</h4>
             <p className="text-xs text-neutral-500 mb-10 leading-relaxed font-medium">Instant priority assistance for Premium & VIP members. Direct encrypted line to your manager.</p>
             <button className="w-full bg-[#25D366] text-white font-black py-5 rounded-2xl hover:bg-emerald-600 transition-all shadow-xl shadow-emerald-900/20 text-xs uppercase tracking-widest">
                Initialize Secure Chat
             </button>
          </div>
        </div>

        <div className="lg:col-span-8">
           <div className="bg-[#0c0c0c] border border-neutral-900 p-14 rounded-[4rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] gold-gradient opacity-[0.02] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
              <h3 className="text-3xl md:text-5xl font-serif font-bold mb-12 italic tracking-tight">Leave an <span className="gold-text">Inquiry</span></h3>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-neutral-600 uppercase tracking-[0.3em] font-serif italic">Full Name</label>
                  <input type="text" className="w-full bg-black border border-neutral-900 rounded-[1.5rem] py-5 px-6 outline-none focus:border-amber-500/40 text-sm transition-all" placeholder="Legal Name" />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-neutral-600 uppercase tracking-[0.3em] font-serif italic">Email Endpoint</label>
                  <input type="email" className="w-full bg-black border border-neutral-900 rounded-[1.5rem] py-5 px-6 outline-none focus:border-amber-500/40 text-sm transition-all" placeholder="email@address.com" />
                </div>
                <div className="md:col-span-2 space-y-4">
                  <label className="text-[10px] font-black text-neutral-600 uppercase tracking-[0.3em] font-serif italic">Subject of Interest</label>
                  <select className="w-full bg-black border border-neutral-900 rounded-[1.5rem] py-5 px-6 outline-none focus:border-amber-500/40 text-sm transition-all appearance-none">
                    <option>General Matrimonial Inquiry</option>
                    <option>Elite VIP Application</option>
                    <option>Subscription & Vault Help</option>
                    <option>Alliance Partnership</option>
                    <option>Corporate Benefits</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-4">
                  <label className="text-[10px] font-black text-neutral-600 uppercase tracking-[0.3em] font-serif italic">The Message</label>
                  <textarea rows={8} className="w-full bg-black border border-neutral-900 rounded-[2rem] py-6 px-8 outline-none focus:border-amber-500/40 text-sm transition-all leading-relaxed" placeholder="Express your inquiry details here..."></textarea>
                </div>
                <div className="md:col-span-2 pt-6 flex justify-end">
                  <button className="gold-gradient text-black font-black px-16 py-5 rounded-2xl flex items-center gap-4 hover:shadow-[0_20px_50px_rgba(212,175,55,0.3)] hover:scale-105 transition-all text-[10px] uppercase tracking-[0.3em]">
                    Dispatch Message <FiSend size={20} />
                  </button>
                </div>
              </form>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

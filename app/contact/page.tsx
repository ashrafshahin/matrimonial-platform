import type { Metadata } from 'next';
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export const metadata: Metadata = {
  title: "Contact Concierge",
  description: "Get in touch with our relationship managers for premium matrimonial support.",
};

export default function ContactPage() {
  return (
    <div className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 italic tracking-tighter">Private <span className="gold-text">Concierge</span></h1>
        <p className="text-neutral-500 text-xl font-light">Dedicated managers available across our global centers.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-[#0c0c0c] border border-neutral-900 p-12 rounded-[3.5rem] shadow-2xl">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] gold-text mb-12">Direct Channels</h3>
            <div className="space-y-10">
              <div className="flex gap-6 items-start">
                <div className="bg-amber-500/10 p-4 rounded-2xl border border-amber-500/20 text-amber-500">
                  <FiPhone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Direct Call</h4>
                  <p className="text-neutral-500 text-sm mt-1">+880 1XXX XXXXXX</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="bg-amber-500/10 p-4 rounded-2xl border border-amber-500/20 text-amber-500">
                  <FiMail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">Institutional Email</h4>
                  <p className="text-neutral-500 text-sm mt-1">concierge@shadigold.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
           <div className="bg-[#0c0c0c] border border-neutral-900 p-16 rounded-[4rem] shadow-2xl">
              <h3 className="text-4xl font-serif font-bold mb-12 italic">Secure <span className="gold-text">Inquiry</span></h3>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-neutral-600 uppercase tracking-widest">Full Name</label>
                  <input type="text" className="form-input bg-black" placeholder="Legal Name" />
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-neutral-600 uppercase tracking-widest">Email Endpoint</label>
                  <input type="email" className="form-input bg-black" placeholder="Institutional Email" />
                </div>
                <div className="md:col-span-2 space-y-4">
                  <label className="text-[10px] font-black text-neutral-600 uppercase tracking-widest">Message Narrative</label>
                  <textarea rows={6} className="form-input bg-black py-6" placeholder="Express your inquiry details..."></textarea>
                </div>
                <div className="md:col-span-2 pt-6 flex justify-end">
                  <button className="gold-gradient text-black font-black px-16 py-5 rounded-2xl flex items-center gap-4 text-[10px] uppercase tracking-widest">
                    Dispatch <FiSend />
                  </button>
                </div>
              </form>
           </div>
        </div>
      </div>
    </div>
  );
}
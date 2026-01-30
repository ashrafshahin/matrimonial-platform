import React from 'react';
import Link from 'next/link';
import { FiHeart, FiGlobe } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#050505] border-t border-amber-900/20 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 gold-gradient rounded-full flex items-center justify-center">
                <FiHeart className="text-black fill-black" size={16} />
              </div>
              <span className="text-xl font-serif font-bold gold-text">SHADI GOLD</span>
            </div>
            <p className="text-neutral-600 text-sm leading-relaxed">
              The most elite matrimonial platform for sophisticated individuals seeking meaningful connections. Built on trust, verified by experts.
            </p>
            <div className="flex space-x-6 text-neutral-600">
              <FaFacebook className="hover:text-amber-500 cursor-pointer" />
              <FaTwitter className="hover:text-amber-500 cursor-pointer" />
              <FaInstagram className="hover:text-amber-500 cursor-pointer" />
              <FaYoutube className="hover:text-amber-500 cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="text-amber-400 font-bold mb-6 text-sm uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-3 text-neutral-500 text-sm">
              <li><Link href="/pricing" className="hover:text-white transition-colors">Subscription Plans</Link></li>
              <li><Link href="/stories" className="hover:text-white transition-colors">Success Stories</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Marriage Tips</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Help Center</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-amber-400 font-bold mb-6 text-sm uppercase tracking-widest">Global Support</h4>
            <div className="flex flex-col space-y-4 text-neutral-500 text-sm">
              <div className="flex items-center gap-3">
                <FiGlobe className="text-amber-600" />
                <span>Dhaka | Dubai | London | NY</span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-amber-600" />
                <span>concierge@shadigold.com</span>
              </div>
            </div>
          </div>

          <div className="bg-neutral-900/30 p-8 rounded-[2rem] border border-amber-900/10">
            <h4 className="text-white font-serif font-bold italic mb-4">The VIP Waitlist</h4>
            <p className="text-neutral-500 text-[10px] uppercase font-black tracking-widest leading-relaxed">
              Submit your credentials for our confidential concierge circle.
            </p>
          </div>
        </div>
      </div>
      
      <div className="bg-black py-8 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-[10px] text-neutral-700 font-black uppercase tracking-[0.3em]">
            &copy; 2026 <span className="gold-text">Shadi Gold</span> Matrimonial Platforms. All Rights Reserved. powered by Md. Ashraf Shahin
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiMenu, FiX, FiHeart } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Home', path: '/' },
    { label: 'Stories', path: '/stories' },
    { label: 'Plans', path: '/pricing' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 border-b ${scrolled ? 'bg-[#050505]/90 backdrop-blur-xl border-amber-900/20 py-4' : 'bg-transparent border-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 gold-gradient rounded-xl flex items-center justify-center shadow-[0_10px_30px_rgba(212,175,55,0.2)] group-hover:scale-110 transition-transform duration-500">
              <FiHeart className="text-black fill-black" size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-serif font-black gold-text tracking-tighter leading-none">
                SHADI GOLD
              </span>
              <span className="text-[7px] text-neutral-500 font-black uppercase tracking-[0.5em] mt-1">Matrimonial Elite</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <Link 
                key={link.path} 
                href={link.path} 
                className={`transition-all duration-300 text-[10px] font-black uppercase tracking-[0.25em] ${pathname === link.path ? 'gold-text' : 'text-neutral-500 hover:text-white'}`}
              >
                {link.label}
              </Link>
            ))}
            
            <div className="h-6 w-px bg-neutral-800/60 mx-2"></div>

            <Link href="/auth" className="gold-gradient gold-gradient-animate text-black px-10 py-3 rounded-xl font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:brightness-110 transition-all">
              Access Circle
            </Link>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-amber-500 p-2">
              {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
            </button>
          </div>
        </div>
      </div>

      <div className={`fixed inset-0 bg-black z-50 transition-all duration-500 md:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col h-full p-12 justify-center gap-12 text-center">
          <button onClick={() => setIsOpen(false)} className="absolute top-10 right-10 text-white"><FiX size={32} /></button>
          {links.map((link) => (
            <Link key={link.path} href={link.path} onClick={() => setIsOpen(false)} className="text-3xl font-serif font-bold italic text-white hover:gold-text transition-all">
              {link.label}
            </Link>
          ))}
          <Link href="/auth" onClick={() => setIsOpen(false)} className="gold-text text-xl font-black uppercase tracking-widest mt-8">Sign In</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

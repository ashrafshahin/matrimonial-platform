import React from 'react';
import { FiHeart, FiStar, FiAward, FiUsers, FiCheckCircle } from 'react-icons/fi';
import { FaQuoteRight, FaHistory } from 'react-icons/fa';
import { Link } from 'react-router';
import SEO from '../components/SEO';

const SuccessStories: React.FC = () => {
  const stories = [
    {
      names: "Faisal & Mariam",
      date: "Jan 2024",
      image: "https://images.unsplash.com/photo-1519225495810-7517c3395cae?auto=format&fit=crop&q=80&w=800",
      quote: "The VIP service at Shadi Gold was beyond our expectations.",
      location: "Chittagong",
      rating: 5
    }
  ];

  return (
    <div className="py-24 bg-[#0a0a0a]">
      <SEO title="Success Stories" description="Real history of unions" keywords="success, shadi" />
      
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-28">
          <div className="inline-block p-4 rounded-3xl bg-amber-500/10 border border-amber-500/20 mb-8">
            <FaHistory className="text-amber-500" size={40} />
          </div>
          <h1 className="text-5xl md:text-[5rem] font-serif font-bold mb-8 italic tracking-tight leading-none">A Legacy of <span className="gold-text">Foundations</span>.</h1>
          <p className="text-neutral-500 max-w-2xl mx-auto text-xl font-light">A decade committed to weaving families together.</p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-40">
          {[
            { icon: <FiAward size={40} className="text-amber-500" />, label: "Excellence Awards", value: "10+" },
            { icon: <FiUsers size={40} className="text-amber-500" />, label: "Global Circle", value: "12,000+" },
            { icon: <FiHeart size={40} className="text-amber-500" />, label: "Successful Unions", value: "5,400+" }
          ].map((stat, i) => (
            <div key={i} className="p-14 rounded-[3.5rem] bg-neutral-900/20 border border-neutral-900/50 text-center hover:border-amber-500/10 transition-all">
              <div className="flex justify-center mb-8">{stat.icon}</div>
              <div className="text-6xl font-serif font-bold gold-text mb-3 italic tracking-tighter">{stat.value}</div>
              <p className="text-neutral-600 font-black uppercase tracking-[0.3em] text-[10px]">{stat.label}</p>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
          {stories.map((s, i) => (
            <div key={i} className="group bg-[#0d0d0d] border border-neutral-900 rounded-[3.5rem] overflow-hidden hover:border-amber-500/20 transition-all flex flex-col h-full shadow-2xl relative">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img src={s.image} alt={s.names} className="w-full h-full object-cover grayscale-[0.6] group-hover:grayscale-0 transition-all duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
                <div className="absolute bottom-10 left-10 right-10">
                  <div className="flex gap-1.5 mb-4">
                    {[...Array(s.rating)].map((_, st) => <FiStar key={st} size={16} className="text-amber-500 fill-amber-500" />)}
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-1 italic tracking-tight">{s.names}</h3>
                  <p className="text-amber-500 text-xs font-black uppercase tracking-widest">{s.location}</p>
                </div>
              </div>
              <div className="p-12 relative flex-grow bg-[#0d0d0d]">
                <FaQuoteRight className="absolute top-8 right-12 text-neutral-800 opacity-20" size={100} />
                <p className="text-neutral-400 italic leading-relaxed relative z-10 text-lg font-light">"{s.quote}"</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 bg-neutral-900/40 border border-amber-900/20 rounded-[4rem] p-16 text-center shadow-2xl">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 italic">Ready for your <span className="gold-text">Legacy</span>?</h2>
          <Link to="/auth" className="gold-gradient text-black font-black px-16 py-6 rounded-3xl text-xs uppercase tracking-[0.25em] hover:scale-105 transition-all inline-block">Begin Your Journey</Link>
        </div>
      </div>
    </div>
  );
};

export default SuccessStories;
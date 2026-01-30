
import React, { useState, useEffect } from 'react';
import { FiStar, FiPlay, FiChevronRight } from 'react-icons/fi';
import { FaHistory } from 'react-icons/fa';
import { Link } from 'react-router';
import SEO from '../components/SEO';

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Elevated <span class='gold-text italic'>Unions</span><br />For The Elite",
      subtitle: "Bangladesh's premier high-end matchmaking circle. We merge heritage with verified safety for a matrimonial experience like no other.",
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=2000",
      cta: "Start Your Journey"
    },
    {
      title: "Find Your <span class='gold-text italic'>Soulmate</span><br />In Pure Luxury",
      subtitle: "Experience a concierge-level service designed for the sophisticated. Your privacy and dignity are our highest priority.",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=2000",
      cta: "Discover VIP"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="overflow-hidden">
      <SEO 
        title="Premium Matrimony & Elite Matchmaking" 
        description="Shadi Gold is Bangladesh's most trusted matrimonial platform for premium matchmaking." 
        keywords="matrimony, premium shadi, bengali wedding, elite matchmaking"
      />
      
      <section className="relative h-[85vh] md:h-[95vh] flex items-center justify-center">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
          >
            <div className="absolute inset-0">
              <img src={slide.image} alt="Matrimony Background" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent"></div>
            </div>

            <div className="relative z-10 h-full max-w-7xl mx-auto px-4 flex flex-col items-center justify-center text-center">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-8 animate-fade-in">
                <FiStar className="text-amber-500" size={14} />
                <span className="gold-text font-bold tracking-[0.2em] text-[10px] uppercase">Exclusive Matrimonial Excellence</span>
              </div>
              <h1 
                className="text-4xl md:text-6xl lg:text-[7rem] font-serif font-bold mb-6 md:mb-10 leading-[1.1] md:leading-[0.9] tracking-tight"
                dangerouslySetInnerHTML={{ __html: slide.title }}
              />
              <p className="text-sm md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 md:mb-14 font-light leading-relaxed px-4">
                {slide.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-8 w-full px-6">
                <Link to="/auth" className="w-full sm:w-auto gold-gradient text-black px-12 py-4 md:py-5 rounded-[2rem] font-black text-base md:text-lg hover:scale-105 transition-all shadow-2xl shadow-amber-500/30 text-center">
                  {slide.cta}
                </Link>
                <Link to="/stories" className="w-full sm:w-auto bg-neutral-900/40 border border-amber-500/20 text-amber-500 px-10 py-4 md:py-5 rounded-[2rem] font-bold text-base md:text-lg hover:bg-neutral-800 transition-all flex items-center justify-center gap-3 backdrop-blur-md">
                  <FiPlay size={20} className="fill-amber-500" />
                  Success Stories
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="py-24 md:py-40 bg-[#0a0a0a] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8 md:space-y-12">
              <div className="inline-flex items-center gap-4 px-5 py-2.5 rounded-2xl bg-neutral-900/80 border border-amber-500/20">
                <FaHistory className="text-amber-500" size={18} />
                <span className="text-[11px] font-black gold-text uppercase tracking-[0.3em]">The Golden Heritage</span>
              </div>
              <h2 className="text-5xl md:text-8xl font-serif font-bold leading-[1.1] italic">
                A Legacy of <br /><span className="gold-text">Trusted</span> Matches
              </h2>
              <p className="text-neutral-400 text-lg md:text-xl leading-relaxed font-light max-w-xl">
                For over a decade, we have curated the most exclusive matrimonial ecosystem for the refined.
              </p>
              <Link to="/stories" className="group flex items-center gap-4 text-white hover:text-amber-500 transition-all">
                <span className="text-lg font-bold uppercase tracking-widest">Our Success Narrative</span>
                <div className="w-12 h-12 rounded-full border border-neutral-800 flex items-center justify-center group-hover:bg-amber-500 transition-all">
                  <FiChevronRight size={20} className="group-hover:text-black" />
                </div>
              </Link>
            </div>
            <div className="relative h-[500px] md:h-[700px] rounded-[4rem] overflow-hidden border border-amber-500/20">
              <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale-[0.2]" alt="Heritage" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

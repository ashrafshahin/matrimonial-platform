
import type { Metadata } from 'next';
import { FiHeart, FiStar, FiShield, FiClock } from 'react-icons/fi';
import { FaQuoteRight } from 'react-icons/fa';

export const metadata: Metadata = {
  title: "A Legacy of Trusted Unions | Success Stories",
  description: "Read real stories of premium marriages facilitated by Shadi Gold. A decade-long history of facilitating high-end matrimonial unions.",
};

export default function StoriesPage() {
  const stories = [
    { name: "Faisal & Mariam", location: "London / Dhaka", story: "Finding someone who shares the same cultural heritage and professional ambition was a challenge until we joined the VIP circle.", image: "https://images.unsplash.com/photo-1519225495810-7517c3395cae?auto=format&fit=crop&q=80&w=800" },
    { name: "Tanvir & Samia", location: "New York", story: "The security measures at Shadi Gold were the deciding factor. We felt safe sharing our details, knowing they were verified.", image: "https://images.unsplash.com/photo-1621112904887-419379ce6824?auto=format&fit=crop&q=80&w=800" }
  ];

  return (
    <div className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-32">
        <h1 className="text-5xl md:text-8xl font-serif font-bold italic mb-8 tracking-tighter">Golden <span className="gold-text">Foundations</span></h1>
        <p className="text-neutral-500 text-xl font-light max-w-2xl mx-auto">Celebrating a decade of building legacies through sophisticated matchmaking.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        {stories.map((s, i) => (
          <div key={i} className="group relative flex flex-col h-full bg-[#0d0d0d] border border-neutral-900 rounded-[4rem] overflow-hidden hover:border-amber-500/20 transition-all">
            <div className="aspect-video relative overflow-hidden">
              <img src={s.image} alt={s.name} className="w-full h-full object-cover grayscale-[0.6] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
              <div className="absolute bottom-10 left-10">
                 <h3 className="text-3xl font-serif font-bold italic gold-text">{s.name}</h3>
                 <p className="text-[10px] text-neutral-500 font-black uppercase tracking-widest">{s.location}</p>
              </div>
            </div>
            <div className="p-16 relative flex-grow">
               <FaQuoteRight className="absolute top-10 right-16 text-neutral-800/20" size={80} />
               <p className="text-neutral-400 italic text-xl font-light leading-relaxed relative z-10">"{s.story}"</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          { icon: <FiShield />, label: "Verified Since", value: "2015" },
          { icon: <FiHeart />, label: "Global Unions", value: "15,000+" },
          { icon: <FiStar />, label: "Excellence Rating", value: "4.9/5.0" }
        ].map((stat, i) => (
          <div key={i} className="bg-neutral-900/20 border border-neutral-900 p-12 rounded-[3.5rem] text-center">
            <div className="text-amber-500 text-3xl mb-6 flex justify-center">{stat.icon}</div>
            <div className="text-5xl font-serif font-bold gold-text italic mb-2 tracking-tight">{stat.value}</div>
            <p className="text-[10px] font-black text-neutral-600 uppercase tracking-[0.3em]">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

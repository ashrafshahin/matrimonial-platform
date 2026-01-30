
import React from 'react';
import { FiSearch, FiChevronRight, FiCalendar, FiUser, FiArrowRight } from 'react-icons/fi';
import SEO from '../components/SEO';

const Blog: React.FC = () => {
  const posts = [
    {
      title: "The Art of Modern Matrimony: Combining Tradition with Tech",
      category: "Culture",
      date: "Oct 12, 2024",
      author: "Dr. Ahmed Rahman",
      excerpt: "Exploring how high-end platforms like Shadi Gold are bridging the gap between ancestral values and modern dating convenience...",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Why Verification Matters in Your Search for a Partner",
      category: "Safety",
      date: "Sep 28, 2024",
      author: "Nusrat Jahan",
      excerpt: "Security is the bedrock of trust. Learn about the multi-layered verification processes that protect our VIP members...",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Preparing for the First Meeting: A Gentleman's Guide",
      category: "Tips",
      date: "Sep 15, 2024",
      author: "Syed Farhan",
      excerpt: "Etiquette, conversation, and presence. Making the right first impression in the world of elite matrimony...",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="py-24 px-4 max-w-7xl mx-auto">
      <SEO 
        title="Marriage & Lifestyle Insights" 
        description="Expert advice on modern matrimony, relationship safety, and cultural trends in the South Asian matrimonial landscape." 
        keywords="marriage tips, relationship blog, matrimonial advice, shadi gold insights, wedding culture"
      />
      <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-8 italic tracking-tight">Marriage & <span className="gold-text italic">Insight</span></h1>
          <p className="text-neutral-500 text-xl font-light leading-relaxed">Sophisticated perspectives on traditional values, modern connections, and the journey toward life-long partnership.</p>
        </div>
        <div className="relative w-full md:w-96">
          <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-700" size={22} />
          <input 
            type="text" 
            placeholder="Search our insights library..." 
            className="w-full bg-[#0d0d0d] border border-neutral-900 rounded-[2rem] py-5 pl-14 pr-6 outline-none focus:border-amber-500/40 text-sm font-medium transition-all shadow-xl"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8 space-y-24">
          {posts.map((post, i) => (
            <article key={i} className="group cursor-pointer">
              <div className="aspect-[21/9] rounded-[3rem] overflow-hidden mb-10 border border-neutral-900 group-hover:border-amber-500/30 transition-all shadow-2xl">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale-[0.4] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" />
              </div>
              <div className="space-y-6 px-4">
                <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em]">
                  <span className="text-amber-500">{post.category}</span>
                  <span className="text-neutral-800">/</span>
                  <span className="text-neutral-600 flex items-center gap-2"><FiCalendar size={12} className="text-neutral-700" /> {post.date}</span>
                </div>
                <h2 className="text-4xl font-serif font-bold group-hover:gold-text transition-all leading-tight italic tracking-tight">{post.title}</h2>
                <p className="text-neutral-500 leading-relaxed text-lg font-light">{post.excerpt}</p>
                <div className="flex items-center justify-between pt-8 border-t border-neutral-900/50">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center">
                      <FiUser className="text-amber-500" size={16} />
                    </div>
                    <span className="text-xs font-bold text-neutral-600 uppercase tracking-widest">{post.author}</span>
                  </div>
                  <button className="flex items-center gap-3 font-black gold-text hover:gap-6 transition-all uppercase text-[10px] tracking-[0.3em]">
                    Read Narrative <FiArrowRight size={18} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="lg:col-span-4 space-y-16">
          <div className="bg-[#0c0c0c] border border-neutral-900 p-12 rounded-[3.5rem] shadow-2xl">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] gold-text mb-10">Knowledge Tiers</h3>
            <ul className="space-y-8">
              {['Success Stories', 'Expert Advice', 'Wedding Planning', 'Cultural Trends', 'Relationship News'].map(cat => (
                <li key={cat} className="flex justify-between items-center text-neutral-500 hover:text-white cursor-pointer group transition-all">
                  <span className="font-serif italic text-lg">{cat}</span>
                  <FiChevronRight size={18} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-amber-500" />
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-amber-500 text-black p-12 rounded-[3.5rem] relative overflow-hidden group shadow-[0_30px_60px_rgba(212,175,55,0.2)]">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <h3 className="text-3xl font-serif font-bold mb-6 relative z-10 italic">The Insight <br />Newsletter</h3>
            <p className="text-sm font-bold mb-10 relative z-10 uppercase tracking-widest opacity-80 leading-relaxed">Weekly elite trends & matrimonial wisdom.</p>
            <div className="space-y-4 relative z-10">
              <input type="email" placeholder="Email coordinates" className="w-full bg-black/10 border border-black/20 rounded-2xl py-5 px-6 outline-none placeholder:text-black/40 font-bold text-sm" />
              <button className="w-full bg-black text-white font-black py-5 rounded-2xl hover:bg-neutral-900 transition-all uppercase tracking-[0.2em] text-[10px]">Secure Access</button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Blog;

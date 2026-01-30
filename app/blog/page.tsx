
import type { Metadata } from 'next';
import { FiArrowRight, FiCalendar, FiSearch } from 'react-icons/fi';
// Added FaCrown import
import { FaCrown } from 'react-icons/fa';

export const metadata: Metadata = {
  title: "Elite Marriage Insights & Lifestyle Blog",
  description: "Discover trends in modern matrimony, relationship advice, and cultural insights from the Shadi Gold expert circle.",
};

export default function BlogPage() {
  const posts = [
    { title: "Combining Tradition with Technology", category: "Culture", date: "Jan 15, 2025", author: "Digital Desk", excerpt: "How elite matchmaking platforms are redefining ancestral values in the 21st century...", image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800" },
    { title: "The Art of Verified Safety", category: "Security", date: "Dec 28, 2024", author: "Vault Team", excerpt: "Deep dive into why identity verification is the cornerstone of premium matrimonial success...", image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800" }
  ];

  return (
    <div className="py-24 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-8xl font-serif font-bold italic mb-8 tracking-tighter">Insights & <span className="gold-text">Lifestyle</span></h1>
          <p className="text-neutral-500 text-xl font-light">Sophisticated perspectives on traditional values and modern connections.</p>
        </div>
        <div className="relative w-full lg:w-96">
           <FiSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-neutral-700" size={20} />
           <input type="text" placeholder="Search the archives..." className="w-full bg-black border border-neutral-900 rounded-3xl py-5 pl-16 pr-8 outline-none focus:border-amber-500/30 transition-all text-sm" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-8 space-y-24">
          {posts.map((post, i) => (
            <article key={i} className="group cursor-pointer">
              <div className="aspect-[21/9] rounded-[4rem] overflow-hidden mb-10 border border-neutral-900 group-hover:border-amber-500/20 transition-all">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover grayscale-[0.4] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105" />
              </div>
              <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
                <span className="text-amber-500">{post.category}</span>
                <span className="text-neutral-700">/</span>
                <span className="text-neutral-500 flex items-center gap-2"><FiCalendar /> {post.date}</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold italic mb-6 group-hover:gold-text transition-all tracking-tight">{post.title}</h2>
              <p className="text-neutral-500 text-lg font-light leading-relaxed mb-8">{post.excerpt}</p>
              <button className="flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] gold-text">
                Read Narrative <FiArrowRight />
              </button>
            </article>
          ))}
        </div>
        <aside className="lg:col-span-4 space-y-16">
           <div className="bg-[#0c0c0c] border border-neutral-900 p-12 rounded-[3.5rem] shadow-xl">
             <h3 className="text-[10px] font-black uppercase tracking-[0.3em] gold-text mb-10">Community Tags</h3>
             <div className="flex flex-wrap gap-3">
                {['Culture', 'Security', 'Advice', 'Legacy', 'Wellness', 'Events'].map(tag => (
                  <span key={tag} className="bg-black border border-neutral-800 px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest text-neutral-500 hover:text-amber-500 cursor-pointer transition-all">{tag}</span>
                ))}
             </div>
           </div>
           <div className="bg-amber-500 text-black p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-all duration-700"><FaCrown size={120} /></div>
             <h3 className="text-3xl font-serif font-bold italic mb-6 leading-tight">Join the Elite <br />Newsletter</h3>
             <p className="text-sm font-bold uppercase tracking-widest mb-10 opacity-70">Curated weekly wisdom.</p>
             <input type="email" placeholder="Email coordinates" className="w-full bg-black/10 border border-black/20 rounded-2xl py-5 px-6 placeholder:text-black/40 font-bold mb-4 outline-none" />
             <button className="w-full bg-black text-white font-black py-5 rounded-2xl text-[10px] uppercase tracking-widest hover:bg-neutral-900 transition-all">Secure Subscription</button>
           </div>
        </aside>
      </div>
    </div>
  );
}

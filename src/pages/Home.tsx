import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { categories, products } from '../data';

export default function Home() {
  const newArrivals = products.filter(p => p.tag === 'New' || p.tag === 'New Season' || p.id === '1' || p.id === '16' || p.id === '12').slice(0, 4);

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero Banner */}
      <header className="relative min-h-[921px] md:h-screen flex flex-col md:flex-row items-center pt-20">
        <div className="w-full md:w-1/2 flex flex-col justify-center px-5 md:px-16 py-12 md:py-0 z-10">
          <h1 className="font-display text-[40px] md:text-[64px] text-primary mb-6 leading-[1.1]">
            Discover <br/> <span className="italic">Timeless</span> Elegance
          </h1>
          <p className="text-lg text-secondary max-w-md mb-10">
            A curated selection of minimalist silhouettes and high-end fabrics designed for the modern woman who values quiet luxury.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/new-arrivals" className="px-10 py-4 bg-primary text-white text-xs font-medium tracking-[0.1em] uppercase text-center hover:scale-[1.02] transition-transform duration-200 editorial-shadow">
              Shop New Collection
            </Link>
            <Link to="/shop" className="px-10 py-4 border border-primary text-primary text-xs font-medium tracking-[0.1em] uppercase text-center hover:bg-primary hover:text-white transition-all duration-300">
              Our Story
            </Link>
          </div>
          <div className="mt-16 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-surface-container-high overflow-hidden" />
              ))}
            </div>
            <p className="text-[10px] font-medium tracking-[0.2em] text-secondary uppercase">Joined by 50K+ enthusiasts</p>
          </div>
        </div>
        <div className="w-full md:w-1/2 h-[512px] md:h-full relative overflow-hidden">
          <div className="absolute inset-0 bg-surface-container-high"></div>
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzgKQqReh6T4ng_fRuqarklD8NIBGZjP2y5hRSwP4RL8_bnv-9zFUgTgmAs45xfhD_lLTqyH2x0ZEtcMcGLBTlfHyFISAG-GBTsqgn86GqDDE7_QW_odpbEI-Xp6tEsZtvL9gj_LRCS3L_amrSOoG9BiHiD4sJyOXoZlve7mATkeVhPYwxLv4hkvbmzYC18XlPEVsHF2AKbgkKR2K-XjJ9WpHdQ7JnS_n8MCiofNfSxVLr6igofnIbteEirnO3tvvgN9KL3J5i0xpn" alt="Hero" className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-105" />
          <div className="absolute bottom-12 right-12 p-8 glass-nav bg-white/30 rounded-xl hidden md:block editorial-shadow border border-white/20">
            <p className="font-display text-2xl italic mb-2">Summer '24</p>
            <p className="text-[10px] font-medium tracking-[0.1em] uppercase text-primary/70">The Architecture of Silence</p>
          </div>
        </div>
      </header>

      {/* Trust Highlights Marquee */}
      <section className="bg-primary text-white py-6 overflow-hidden">
        <div className="animate-marquee">
          <div className="flex items-center gap-12 px-6">
            {['Premium Quality', 'Sustainable Fashion', 'Global Free Shipping', '30-Day Returns', 'Premium Quality', 'Sustainable Fashion', 'Global Free Shipping', '30-Day Returns'].map((text, i) => (
              <span key={i} className="flex items-center gap-2 text-[10px] font-medium tracking-[0.3em] uppercase whitespace-nowrap">
                {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-24 px-5 md:px-16 max-w-[1440px] mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-xs font-medium tracking-[0.1em] text-on-tertiary-container uppercase mb-4 block">Categories</span>
            <h2 className="font-display text-[32px] md:text-[64px] text-primary leading-none">Browse Curated</h2>
          </div>
          <Link to="/shop" className="hidden md:flex items-center gap-2 text-xs font-medium tracking-[0.1em] uppercase border-b border-primary pb-1 group">
            View All Categories 
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <Link to={`/shop`} key={cat.id} className={`group relative overflow-hidden rounded-xl aspect-[3/4] ${index % 2 !== 0 ? 'md:mt-12' : ''}`}>
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-8 left-8">
                <p className="font-display text-2xl text-white">{cat.name}</p>
                <p className="text-[10px] font-medium tracking-[0.1em] text-white/80 uppercase mt-1">{cat.count} Products</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 bg-surface-container-low">
        <div className="px-5 md:px-16 max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
            <div>
              <span className="text-xs font-medium tracking-[0.1em] text-on-tertiary-container uppercase mb-4 block">New Season</span>
              <h2 className="font-display text-[32px] text-primary">Just Arrived</h2>
            </div>
            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
                <ArrowLeft size={20} />
              </button>
              <button className="w-12 h-12 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
            {newArrivals.map(prod => (
              <Link to={`/product/${prod.id}`} key={prod.id} className="group cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden rounded-xl bg-white mb-6 relative">
                  <img src={prod.image} alt={prod.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  {prod.tag && (
                    <div className="absolute top-4 left-4 glass-nav bg-white/60 px-3 py-1 rounded-full border border-white/40">
                      <p className="text-[10px] font-medium tracking-[0.1em] uppercase">{prod.tag}</p>
                    </div>
                  )}
                  <div className="absolute bottom-4 right-4 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                    <span className="text-sm font-display">+</span>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-[10px] font-medium tracking-[0.1em] text-primary mb-1 uppercase">{prod.name}</h3>
                    <p className="text-base text-secondary">${prod.price.toFixed(2)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Campaign Banner */}
      <section className="relative h-[80vh] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIWp5brODLubLB9wlLIfcNnozHaeZrozqP_rJixW_DgX1LZNNzRMc9ZbIdcNqTsL-_WxB3erWhk43QiEpULxL-4G2pOEb_GMnkyPYBZPFHLM5GhDypytA1YQGveb5XBCy8LubERT7BBiBTi7fcf9uD1YuRlpRacSChHcbDb-8DIC0ksh7xydaOaGFSThiuE7EWsmNY7GQlEkPCSsvS84CgzxuRKF9wvWNbjix_Hayfu6XqkLlmDMr-OfmXUzQ1DjyrLReTMldF0R89" alt="Campaign" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        <div className="relative z-10 px-5 max-w-2xl">
          <span className="text-[10px] font-medium text-white/80 uppercase tracking-[0.5em] mb-6 block">Summer 2024 Campaign</span>
          <h2 className="font-display text-[40px] md:text-[64px] text-white mb-8 leading-tight">Quiet Luxury for the Soul</h2>
          <p className="text-lg text-white/90 mb-10">Experience the harmony of nature and textile in our most sustainable collection yet.</p>
          <Link to="/shop" className="inline-block px-12 py-5 bg-white text-primary text-xs font-medium tracking-[0.1em] uppercase hover:scale-[1.05] transition-transform duration-300 editorial-shadow">
            Explore the Campaign
          </Link>
        </div>
      </section>

      {/* The Journal / Editorial */}
      <section className="py-24 px-5 md:px-16 max-w-[1440px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-medium tracking-[0.1em] text-secondary uppercase mb-4 block">The Journal</span>
          <h2 className="font-display text-[32px] md:text-[48px] text-primary">Notes on Style</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="group cursor-pointer">
            <div className="aspect-[4/3] overflow-hidden rounded-xl mb-6">
              <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000" alt="Journal 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <p className="text-[10px] font-medium tracking-[0.1em] text-secondary uppercase mb-2">Editorial — May 12, 2024</p>
            <h3 className="font-display text-2xl text-primary mb-3 group-hover:underline underline-offset-4">The Art of the Capsule Wardrobe</h3>
            <p className="text-base text-secondary">Discover how to build a timeless foundation of versatile pieces that transition effortlessly across seasons and occasions.</p>
          </div>
          <div className="group cursor-pointer md:mt-12">
            <div className="aspect-[4/3] overflow-hidden rounded-xl mb-6">
              <img src="https://images.unsplash.com/photo-1434389673569-37330756784d?q=80&w=1000" alt="Journal 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <p className="text-[10px] font-medium tracking-[0.1em] text-secondary uppercase mb-2">Behind the Seams — April 28, 2024</p>
            <h3 className="font-display text-2xl text-primary mb-3 group-hover:underline underline-offset-4">Sustainable Practices in Modern Tailoring</h3>
            <p className="text-base text-secondary">A look inside our atelier and the meticulous processes we use to minimize waste while maximizing garment longevity.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

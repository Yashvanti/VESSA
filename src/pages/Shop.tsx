import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ChevronRight, Grid, List } from 'lucide-react';
import { products, categories } from '../data';

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const filteredProducts = activeCategory === 'All' ? products : products.filter(p => p.category === activeCategory);

  return (
    <div className="pt-24 pb-20 px-5 md:px-16 max-w-[1440px] mx-auto w-full">
      {/* Header Section */}
      <header className="mb-12 pt-8">
        <nav aria-label="Breadcrumb" className="flex mb-6">
          <ol className="flex items-center space-x-2 text-[10px] font-medium text-secondary tracking-[0.1em] uppercase">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><ChevronRight size={12} /></li>
            <li><Link to="/shop" className="hover:text-primary transition-colors">Shop</Link></li>
            <li><ChevronRight size={12} /></li>
            <li className="text-primary font-bold">The Summer Collection</li>
          </ol>
        </nav>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-[40px] md:text-[64px] mb-4 text-primary">The Summer Collection</h1>
            <p className="text-base text-secondary max-w-xl">Curated essentials for the luminous days ahead. Discover a palette of sun-bleached neutrals, airy linens, and silhouettes that move with the breeze.</p>
          </div>
        </div>
      </header>

      {/* Main Product Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-16">
        {/* Sidebar Filters */}
        <aside className="md:col-span-3 lg:col-span-2 hidden md:block">
          <div className="sticky top-32 space-y-10 max-h-[calc(100vh-160px)] overflow-y-auto pr-4 hide-scrollbar">
            {/* Category */}
            <div>
              <h3 className="text-xs font-medium tracking-[0.1em] mb-4 uppercase text-primary">Category</h3>
              <ul className="space-y-3 text-base text-secondary">
                <li 
                  className={`flex items-center justify-between group cursor-pointer hover:text-primary transition-colors ${activeCategory === 'All' ? 'text-primary font-bold' : ''}`}
                  onClick={() => setActiveCategory('All')}
                >
                  <span>All Items</span>
                  <span className="text-[10px] opacity-50">{products.length}</span>
                </li>
                {categories.map(cat => (
                  <li 
                    key={cat.id}
                    className={`flex items-center justify-between group cursor-pointer hover:text-primary transition-colors ${activeCategory === cat.name ? 'text-primary font-bold' : ''}`}
                    onClick={() => setActiveCategory(cat.name)}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] opacity-50">{cat.count}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Price Range */}
            <div>
              <h3 className="text-xs font-medium tracking-[0.1em] mb-4 uppercase text-primary">Price</h3>
              <div className="space-y-4">
                <input type="range" min="50" max="1000" className="w-full accent-primary bg-surface-container h-1 rounded-full appearance-none cursor-pointer" />
                <div className="flex justify-between text-[11px] font-medium tracking-[0.1em] text-secondary">
                  <span>$50</span>
                  <span>$1,000+</span>
                </div>
              </div>
            </div>
            {/* Size */}
            <div>
              <h3 className="text-xs font-medium tracking-[0.1em] mb-4 uppercase text-primary">Size</h3>
              <div className="grid grid-cols-3 gap-2">
                {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                  <button key={size} className={`py-2 text-[11px] font-medium tracking-[0.1em] border transition-all uppercase ${size === 'S' ? 'border-primary bg-primary text-white' : 'border-outline-variant hover:border-primary text-primary'}`}>{size}</button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Display Area */}
        <div className="md:col-span-9 lg:col-span-10">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-center pb-8 mb-8 border-b border-surface-variant">
            <div className="mb-4 sm:mb-0">
              <p className="text-xs font-medium tracking-[0.1em] text-secondary uppercase">Showing <span className="text-primary font-bold">{filteredProducts.length}</span> Products</p>
            </div>
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-medium tracking-[0.1em] text-secondary uppercase">Sort by:</span>
                <select className="bg-transparent border-none text-xs font-medium tracking-[0.1em] text-primary focus:ring-0 cursor-pointer uppercase pr-8 outline-none">
                  <option>Newest Arrivals</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
              <div className="hidden sm:flex items-center gap-4">
                <button className="text-primary hover:opacity-70 transition-opacity"><Grid size={20} /></button>
                <button className="text-primary/40 hover:text-primary transition-opacity"><List size={20} /></button>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
            {filteredProducts.map(prod => (
              <Link to={`/product/${prod.id}`} key={prod.id} className="group cursor-pointer">
                <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-[20px]">
                  <img src={prod.image} alt={prod.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  {prod.tag && (
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-primary px-3 py-1 text-[10px] font-medium tracking-[0.1em] uppercase rounded-full">
                      {prod.tag}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300"></div>
                  <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="w-full bg-primary text-white py-4 text-xs font-medium tracking-[0.1em] uppercase hover:bg-black transition-colors" onClick={(e) => { e.preventDefault(); }}>Quick Add</button>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] font-medium tracking-[0.1em] text-secondary uppercase mb-1">{prod.brand}</p>
                      <h4 className="text-base text-primary group-hover:underline underline-offset-4 decoration-1 transition-all">{prod.name}</h4>
                    </div>
                    <p className="text-xs font-medium tracking-[0.1em] text-primary">${prod.price.toFixed(2)}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-20 pt-10 border-t border-surface-variant flex flex-col items-center">
            <button className="px-12 py-5 border border-primary text-primary text-xs font-medium tracking-[0.2em] uppercase hover:bg-primary hover:text-white transition-all duration-300 group">
              Load More <span className="inline-block group-hover:translate-y-1 transition-transform">↓</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

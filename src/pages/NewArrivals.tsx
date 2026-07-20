import { Link } from 'react-router-dom';
import { ChevronRight, Grid, List } from 'lucide-react';
import { products } from '../data';

export default function NewArrivals() {
  const newArrivals = products.filter(p => p.tag === 'New' || p.tag === 'New Season' || p.id === '1' || p.id === '16' || p.id === '12');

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
            <li className="text-primary font-bold">New Arrivals</li>
          </ol>
        </nav>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-[40px] md:text-[64px] mb-4 text-primary">New Arrivals</h1>
            <p className="text-base text-secondary max-w-xl">Discover our latest pieces. Fresh silhouettes and foundational classics crafted for the modern wardrobe.</p>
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
                <li className="flex items-center justify-between group cursor-pointer hover:text-primary transition-colors text-primary font-medium">
                  <span>All New</span>
                  <span className="text-[10px] opacity-50">{newArrivals.length}</span>
                </li>
              </ul>
            </div>
          </div>
        </aside>

        {/* Product Display Area */}
        <div className="md:col-span-9 lg:col-span-10">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-center pb-8 mb-8 border-b border-surface-variant">
            <div className="mb-4 sm:mb-0">
              <p className="text-xs font-medium tracking-[0.1em] text-secondary uppercase">Showing <span className="text-primary font-bold">{newArrivals.length}</span> Products</p>
            </div>
            <div className="flex items-center gap-8">
              <div className="hidden sm:flex items-center gap-4">
                <button className="text-primary hover:opacity-70 transition-opacity"><Grid size={20} /></button>
                <button className="text-primary/40 hover:text-primary transition-opacity"><List size={20} /></button>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
            {newArrivals.map(prod => (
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

        </div>
      </section>
    </div>
  );
}

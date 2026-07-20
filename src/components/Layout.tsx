import { Link, Outlet } from 'react-router-dom';
import { Search, Heart, User, ShoppingBag } from 'lucide-react';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col font-body bg-background text-on-background">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 glass-nav">
        <div className="flex justify-between items-center px-5 md:px-16 py-4 w-full max-w-[1440px] mx-auto">
          <div className="flex items-center gap-8 md:gap-12">
            <Link to="/" className="font-display text-4xl tracking-tighter text-primary uppercase">VESSA</Link>
            <div className="hidden md:flex gap-6 md:gap-8 text-xs font-medium tracking-[0.1em] uppercase">
              <Link to="/new-arrivals" className="text-secondary hover:text-primary transition-colors duration-300">New Arrivals</Link>
              <Link to="/shop" className="text-primary border-b border-primary pb-1">Shop</Link>
              <Link to="/collections" className="text-secondary hover:text-primary transition-colors duration-300">Collections</Link>
              <Link to="/about" className="text-secondary hover:text-primary transition-colors duration-300">About</Link>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center bg-surface-container-low px-4 py-1.5 rounded-full">
              <Search size={16} className="text-secondary" />
              <input type="text" placeholder="SEARCH" className="bg-transparent border-none text-xs focus:ring-0 focus:outline-none w-32 font-medium uppercase tracking-[0.1em] placeholder:text-outline ml-2" />
            </div>
            <div className="flex gap-4 items-center">
              <button className="hover:scale-110 transition-transform md:hidden"><Search size={20} strokeWidth={1.5} /></button>
              <button className="hover:scale-110 transition-transform"><Heart size={20} strokeWidth={1.5} /></button>
              <button className="hover:scale-110 transition-transform"><User size={20} strokeWidth={1.5} /></button>
              <button className="hover:scale-110 transition-transform relative">
                <ShoppingBag size={20} strokeWidth={1.5} />
                <span className="absolute -top-1 -right-1 bg-primary text-[9px] font-bold text-white w-4 h-4 flex items-center justify-center rounded-full">2</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="w-full py-20 bg-background border-t border-surface-variant">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-5 md:px-16 max-w-[1440px] mx-auto">
          <div className="col-span-1 md:col-span-1 space-y-6">
            <Link to="/" className="font-display text-3xl text-primary uppercase">VESSA</Link>
            <p className="text-secondary max-w-xs text-base">
              Crafting timeless silhouettes for the discerning woman since 2018. Quality over quantity, always.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-medium tracking-[0.1em] text-primary uppercase mb-6">Shop</h4>
            <ul className="space-y-4 text-secondary">
              <li><Link to="/new-arrivals" className="hover:text-primary transition-all">New Arrivals</Link></li>
              <li><Link to="/shop" className="hover:text-primary transition-all">Bestsellers</Link></li>
              <li><Link to="/collections" className="hover:text-primary transition-all">Collections</Link></li>
              <li><Link to="/shop" className="hover:text-primary transition-all">Sale</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-medium tracking-[0.1em] text-primary uppercase mb-6">Support</h4>
            <ul className="space-y-4 text-secondary">
              <li><a href="#" className="hover:text-primary transition-all">Sustainability</a></li>
              <li><a href="#" className="hover:text-primary transition-all">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-primary transition-all">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-all">Contact Us</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-medium tracking-[0.1em] text-primary uppercase mb-6">Newsletter</h4>
            <p className="text-secondary mb-4">Join our circle for early access to new collections.</p>
            <form className="relative mt-2" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-primary py-2 text-base focus:outline-none placeholder:text-secondary" />
              <button type="submit" className="absolute right-0 top-3 text-xs font-medium tracking-[0.1em] uppercase text-primary">Submit</button>
            </form>
          </div>
        </div>
        <div className="mt-20 px-5 md:px-16 max-w-[1440px] mx-auto pt-8 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-medium tracking-[0.2em] text-secondary uppercase">© 2024 VESSA. All rights reserved. Crafted for the modern woman.</p>
          <div className="flex gap-6 text-[10px] font-medium tracking-[0.2em] text-secondary uppercase">
            <a href="#" className="hover:text-primary">English (US)</a>
            <a href="#" className="hover:text-primary">USD ($)</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

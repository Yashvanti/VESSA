import { Link } from 'react-router-dom';

const collections = [
  {
    id: 'summer-24',
    title: "Summer '24",
    subtitle: 'The Architecture of Silence',
    description: 'A palette of sun-bleached neutrals, airy linens, and silhouettes that move with the breeze.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzgKQqReh6T4ng_fRuqarklD8NIBGZjP2y5hRSwP4RL8_bnv-9zFUgTgmAs45xfhD_lLTqyH2x0ZEtcMcGLBTlfHyFISAG-GBTsqgn86GqDDE7_QW_odpbEI-Xp6tEsZtvL9gj_LRCS3L_amrSOoG9BiHiD4sJyOXoZlve7mATkeVhPYwxLv4hkvbmzYC18XlPEVsHF2AKbgkKR2K-XjJ9WpHdQ7JnS_n8MCiofNfSxVLr6igofnIbteEirnO3tvvgN9KL3J5i0xpn'
  },
  {
    id: 'core-essentials',
    title: 'Core Essentials',
    subtitle: 'Foundation Pieces',
    description: 'The building blocks of a timeless wardrobe. Flawless tailoring meets the finest materials.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000'
  },
  {
    id: 'evening-edit',
    title: 'The Evening Edit',
    subtitle: 'After Dark Elegance',
    description: 'Fluid silks, structured silhouettes, and an air of quiet mystery for your most memorable nights.',
    image: 'https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=1000'
  }
];

export default function Collections() {
  return (
    <div className="pt-24 pb-20 px-5 md:px-16 max-w-[1440px] mx-auto w-full">
      <header className="mb-16 pt-8 text-center">
        <span className="text-xs font-medium tracking-[0.1em] text-secondary uppercase mb-4 block">Curated</span>
        <h1 className="font-display text-[40px] md:text-[64px] text-primary">Collections</h1>
      </header>

      <div className="space-y-24">
        {collections.map((collection, index) => (
          <div key={collection.id} className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24`}>
            <div className="w-full md:w-1/2">
              <Link to="/shop" className="block relative aspect-[4/5] overflow-hidden rounded-2xl group">
                <img 
                  src={collection.image} 
                  alt={collection.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </Link>
            </div>
            <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
              <span className="text-xs font-medium tracking-[0.1em] text-secondary uppercase">{collection.subtitle}</span>
              <h2 className="font-display text-[32px] md:text-[48px] text-primary leading-tight">{collection.title}</h2>
              <p className="text-base text-secondary max-w-md mx-auto md:mx-0">{collection.description}</p>
              <div className="pt-6">
                <Link to="/shop" className="inline-block px-10 py-4 border border-primary text-primary text-xs font-medium tracking-[0.1em] uppercase hover:bg-primary hover:text-white transition-all duration-300">
                  Shop Collection
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

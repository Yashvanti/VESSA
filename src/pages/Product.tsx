import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Star, Plus } from 'lucide-react';
import { products, styleWithItems } from '../data';

export default function Product() {
  const { id } = useParams();
  const product = products.find(p => p.id === id) || products[0];
  const images = product.images || [product.image, product.image, product.image];

  const [activeAccordion, setActiveAccordion] = useState<string | null>('description');
  const [activeColor, setActiveColor] = useState(product.colors?.[0]?.name || '');

  return (
    <div className="pt-32 pb-24 max-w-[1440px] mx-auto px-5 md:px-16 w-full">
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        {/* Left Side: Gallery */}
        <div className="w-full lg:w-[60%] flex gap-6">
          <div className="hidden md:flex flex-col gap-4 w-20 sticky top-32">
            {images.map((img, idx) => (
              <div key={idx} className={`aspect-[3/4] overflow-hidden rounded-lg cursor-pointer ${idx === 0 ? 'ring-1 ring-primary' : 'opacity-50 hover:opacity-100 transition-opacity'}`}>
                <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="flex-1 space-y-6">
            {images.map((img, idx) => (
              <div key={idx} className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-surface-container">
                <img src={img} alt={`${product.name} ${idx}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Info */}
        <div className="w-full lg:w-[40%] lg:sticky lg:top-32 space-y-10">
          <section className="space-y-4">
            <div className="flex justify-between items-start">
              <h1 className="font-display text-[32px] md:text-[40px] text-primary uppercase tracking-tight">{product.name}</h1>
              <button className="text-secondary hover:text-error transition-colors p-2"><Heart size={20} /></button>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-lg text-primary">${product.price.toFixed(2)}</span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map(star => <Star key={star} size={14} className="fill-primary text-primary" />)}
                <Star size={14} className="text-outline" />
                <span className="text-[10px] font-medium tracking-[0.1em] text-secondary ml-2">(48 Reviews)</span>
              </div>
            </div>
            <p className="text-base text-on-surface-variant max-w-md">
              {product.description || 'A masterclass in effortless elegance. This piece features a structured silhouette designed to transition seamlessly from day to night.'}
            </p>
          </section>

          <section className="space-y-8">
            {product.colors && product.colors.length > 0 && (
              <div className="space-y-4">
                <span className="text-xs font-medium tracking-[0.1em] text-secondary uppercase">Color: {activeColor}</span>
                <div className="flex gap-3 mt-2">
                  {product.colors.map(color => (
                    <button 
                      key={color.name}
                      onClick={() => setActiveColor(color.name)}
                      className={`w-8 h-8 rounded-full transition-all ${activeColor === color.name ? 'ring-2 ring-primary ring-offset-2' : 'hover:scale-110'}`}
                      style={{ backgroundColor: color.hex }}
                    ></button>
                  ))}
                </div>
              </div>
            )}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-medium tracking-[0.1em] text-secondary uppercase">Select Size</span>
                <button className="text-[10px] font-medium tracking-[0.1em] text-primary underline underline-offset-4">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 gap-2 mt-2">
                {['XS', 'S', 'M', 'L'].map(size => (
                  <button key={size} className={`py-3 border ${size === 'S' ? 'border-primary bg-primary text-white' : 'border-outline-variant hover:border-primary'} text-xs font-medium tracking-[0.1em] transition-colors`}>{size}</button>
                ))}
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <button className="w-full py-5 bg-primary text-white text-xs font-medium tracking-[0.1em] uppercase hover:opacity-90 active:scale-[0.98] transition-all duration-200">Add to Bag</button>
            <button className="w-full py-5 border border-primary text-primary text-xs font-medium tracking-[0.1em] uppercase hover:bg-surface-container transition-colors">Buy it Now</button>
          </section>

          <section className="border-t border-outline-variant pt-4">
            {[
              { id: 'description', title: 'Description', content: product.description || 'Expertly crafted from a luxurious blend of premium materials. This piece offers a subtle sheen and exceptional drape, making it the perfect layering essential for the modern wardrobe.' },
              { id: 'care', title: 'Material & Care', content: product.details || 'Dry clean only. Iron on low heat. Store in a cool, dry place on a padded hanger to maintain the garment\'s structural integrity.' },
              { id: 'shipping', title: 'Shipping & Returns', content: 'Standard delivery within 3-5 business days. Complimentary returns within 14 days of receipt. Items must be in original condition with tags attached.' }
            ].map(acc => (
              <div key={acc.id} className="border-b border-outline-variant py-4 cursor-pointer" onClick={() => setActiveAccordion(activeAccordion === acc.id ? null : acc.id)}>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium tracking-[0.1em] text-primary uppercase">{acc.title}</span>
                  <Plus size={16} className={`transition-transform duration-300 ${activeAccordion === acc.id ? 'rotate-45' : ''}`} />
                </div>
                <div className={`overflow-hidden transition-all duration-300 ${activeAccordion === acc.id ? 'max-h-40 mt-4' : 'max-h-0'}`}>
                  <p className="text-base text-secondary leading-relaxed">{acc.content}</p>
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>

      {/* Style With */}
      <section className="mt-40 space-y-12">
        <div className="flex justify-between items-end">
          <h2 className="font-display text-[32px] md:text-[40px] text-primary">Style With</h2>
          <Link to="/shop" className="text-xs font-medium tracking-[0.1em] text-secondary uppercase hover:text-primary transition-colors border-b border-secondary hover:border-primary pb-1">View All Related</Link>
        </div>
        <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-8 -mx-5 px-5 md:mx-0 md:px-0">
          {styleWithItems.map(item => (
            <Link to={`/product/${item.id}`} key={item.id} className="min-w-[280px] md:min-w-[320px] group cursor-pointer">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base text-primary group-hover:underline underline-offset-4">{item.name}</h3>
                <p className="text-xs font-medium tracking-[0.1em] text-secondary uppercase">${item.price.toFixed(2)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

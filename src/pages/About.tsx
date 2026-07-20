import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="pt-32 pb-24 max-w-[1440px] mx-auto px-5 md:px-16 w-full">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-16 mb-32">
        <div className="w-full md:w-1/2">
          <h1 className="font-display text-[48px] md:text-[72px] text-primary leading-[1.1] mb-6">
            Crafting <br /> <span className="italic">Timeless</span> <br /> Silhouettes
          </h1>
          <p className="text-lg text-secondary max-w-md">
            Founded in 2018, VESSA was born from a desire to create a wardrobe that transcends seasons. We believe in the power of quiet luxury—where quality, fit, and intentional design speak louder than fleeting trends.
          </p>
        </div>
        <div className="w-full md:w-1/2 h-[600px] overflow-hidden rounded-2xl">
          <img 
            src="https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=1000" 
            alt="Atelier" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="bg-surface-container-low -mx-5 md:-mx-16 px-5 md:px-16 py-24 mb-32">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-xs font-medium tracking-[0.1em] text-secondary uppercase mb-4 block">Our Philosophy</span>
          <h2 className="font-display text-[32px] md:text-[48px] text-primary mb-8 leading-tight">
            "True elegance is found in the absence of the unnecessary."
          </h2>
          <p className="text-base text-secondary leading-relaxed">
            Every VESSA garment is an exercise in reduction. We strip away the extraneous to reveal the essential architecture of clothing. By focusing on exceptional fabrics—sourced responsibly from heritage mills across Europe and Japan—we ensure that our pieces not only look beautiful but feel extraordinary against the skin.
          </p>
        </div>
      </section>

      {/* The Pillars */}
      <section className="mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center md:text-left space-y-4">
            <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6 font-display text-2xl italic">01</div>
            <h3 className="text-xs font-medium tracking-[0.1em] text-primary uppercase">Exceptional Materials</h3>
            <p className="text-base text-secondary">
              We exclusively use natural fibers—European flax linen, Mulberry silk, and traceable cashmere—ensuring breathability, longevity, and a gentle environmental footprint.
            </p>
          </div>
          <div className="text-center md:text-left space-y-4">
            <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6 font-display text-2xl italic">02</div>
            <h3 className="text-xs font-medium tracking-[0.1em] text-primary uppercase">Ethical Craftsmanship</h3>
            <p className="text-base text-secondary">
              Our collections are produced in small batches by family-run ateliers in Italy and Portugal, where artisans are paid fairly and work in safe, dignified conditions.
            </p>
          </div>
          <div className="text-center md:text-left space-y-4">
            <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6 font-display text-2xl italic">03</div>
            <h3 className="text-xs font-medium tracking-[0.1em] text-primary uppercase">Radical Transparency</h3>
            <p className="text-base text-secondary">
              From the cost of raw materials to the labor required for construction, we believe you have the right to know exactly what goes into the garments you wear.
            </p>
          </div>
        </div>
      </section>

      {/* The Atelier */}
      <section className="flex flex-col md:flex-row-reverse items-center gap-16 mb-24">
        <div className="w-full md:w-1/2">
          <h2 className="font-display text-[32px] md:text-[48px] text-primary mb-6">The Atelier</h2>
          <p className="text-base text-secondary mb-8 leading-relaxed">
            Based in a light-filled studio in the heart of the city, our design team operates on a model of slow fashion. Rather than adhering to the traditional fashion calendar, we release curated drops—capsule collections designed to seamlessly integrate with your existing wardrobe and our past releases.
          </p>
          <Link to="/shop" className="inline-block px-10 py-4 bg-primary text-white text-xs font-medium tracking-[0.1em] uppercase hover:scale-[1.02] transition-transform duration-200">
            Explore the Collection
          </Link>
        </div>
        <div className="w-full md:w-1/2 h-[500px] overflow-hidden rounded-2xl">
          <img 
            src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000" 
            alt="Design Studio" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>
    </div>
  );
}

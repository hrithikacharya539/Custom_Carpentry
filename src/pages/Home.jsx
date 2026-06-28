import { Link } from 'react-router-dom';
import { ArrowRight, Wrench, CalendarCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.png" 
            alt="Modern Carpentry Showcase" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-wood-900 bg-opacity-60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-cream">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Crafting Modern Elegance in Wood
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-10 text-wood-100">
            Premium custom carpentry tailoring warm wood tones with modern teal and gold accents for your bespoke spaces.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/services" 
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-wood-900 bg-gold hover:bg-gold-hover md:text-lg transition-colors"
            >
              <Wrench className="mr-2 h-5 w-5" />
              Explore Services
            </Link>
            <Link 
              to="/bookings" 
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-teal-light text-base font-medium rounded-md text-teal-light hover:bg-teal hover:text-cream md:text-lg transition-colors"
            >
              <CalendarCheck className="mr-2 h-5 w-5" />
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-cream text-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block p-4 rounded-full bg-wood-100 mb-6">
            <h2 className="text-3xl font-bold text-wood-900">Our Story</h2>
          </div>
          <p className="max-w-4xl mx-auto text-lg leading-relaxed text-charcoal-light">
            At Craftsmen Carpentry, we redefine traditional woodworking. We believe that wood is more than just brown and beige—it is a canvas for striking modern designs. We specialize in merging warm wood tones with contemporary highlights to create stunning, one-of-a-kind pieces and interiors. From sleek, minimalist furniture to full architectural woodwork, our team guarantees premium quality and unmatched attention to detail.
          </p>
          <div className="mt-10">
            <Link to="/portfolio" className="inline-flex items-center text-teal font-semibold hover:text-teal-dark transition-colors">
              View Our Portfolio <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

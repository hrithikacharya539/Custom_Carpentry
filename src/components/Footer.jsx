import { Link } from 'react-router-dom';
import { Hammer, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#1b120a] to-[#0d0804] text-cream pt-20 pb-8 mt-auto overflow-hidden">
      {/* Decorative Top Accent line with gradient */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-teal/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top Call To Action Banner */}
        <div className="bg-[#23170e]/60 border border-wood-700/30 rounded-2xl p-8 md:p-10 mb-16 flex flex-col md:flex-row justify-between items-center gap-6 backdrop-blur-sm">
          <div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-gold mb-2">Ready to bring your dream woodwork to life?</h3>
            <p className="text-wood-100/80 max-w-xl text-sm md:text-base">Let's collaborate on creating modern wooden masterpieces customized for your lifestyle.</p>
          </div>
          <Link
            to="/bookings"
            className="flex-shrink-0 bg-gold hover:bg-gold-hover text-[#1a1108] font-bold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-gold/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
          >
            Start Your Project
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand & Description */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gold/15 p-2.5 rounded-xl border border-gold/30">
                <Hammer className="h-5 w-5 text-gold" />
              </div>
              <span className="font-extrabold text-xl tracking-widest bg-gradient-to-r from-gold to-wood-300 bg-clip-text text-transparent">CRAFTSMEN</span>
            </div>
            <p className="text-sm text-wood-100/70 leading-relaxed mb-6">
              Exquisite custom carpentry combining timeless Indian carving traditions with clean, striking contemporary lines.
            </p>
            <div className="flex gap-3.5">
              {/* Instagram SVG */}
              <a href="#" className="w-9 h-9 rounded-xl bg-wood-900/60 flex items-center justify-center border border-wood-700/40 text-wood-100 hover:text-gold hover:border-gold hover:shadow-[0_0_12px_rgba(212,175,55,0.3)] transition-all duration-300">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              {/* Facebook SVG */}
              <a href="#" className="w-9 h-9 rounded-xl bg-wood-900/60 flex items-center justify-center border border-wood-700/40 text-wood-100 hover:text-gold hover:border-gold hover:shadow-[0_0_12px_rgba(212,175,55,0.3)] transition-all duration-300">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                </svg>
              </a>
              {/* Pinterest SVG */}
              <a href="#" className="w-9 h-9 rounded-xl bg-wood-900/60 flex items-center justify-center border border-wood-700/40 text-wood-100 hover:text-gold hover:border-gold hover:shadow-[0_0_12px_rgba(212,175,55,0.3)] transition-all duration-300">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0c-6.627 0-12 5.373-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.162 0 7.396 2.966 7.396 6.929 0 4.135-2.607 7.462-6.227 7.462-1.216 0-2.359-.631-2.75-1.378l-.749 2.853c-.27 1.04-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-gold font-bold tracking-wider mb-6 uppercase text-sm border-b border-wood-700/30 pb-2.5">Quick Links</h3>
            <ul className="space-y-3.5">
              {[
                { name: 'Home', path: '/' },
                { name: 'Portfolio', path: '/portfolio' },
                { name: 'Services', path: '/services' },
                { name: 'Bookings', path: '/bookings' },
                { name: 'Payment Portal', path: '/payment' },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link 
                    to={link.path} 
                    className="group flex items-center text-sm text-wood-100/80 hover:text-gold transition-colors duration-300"
                  >
                    <span className="w-0 group-hover:w-2 group-hover:mr-2 h-[1px] bg-gold transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Craft */}
          <div>
            <h3 className="text-gold font-bold tracking-wider mb-6 uppercase text-sm border-b border-wood-700/30 pb-2.5">Our Specialty</h3>
            <ul className="space-y-3.5">
              {[
                'Traditional Mandir/Temples',
                'Royal Teakwood Doors',
                'Modern Sheesham Swings',
                'Jali Wall Partitions',
                'Bespoke Accent Furniture',
                'Premium Cabinetry',
              ].map((specialty, idx) => (
                <li key={idx} className="flex items-center text-sm text-wood-100/80 hover:text-gold/95 transition-colors">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/40 mr-2.5 flex-shrink-0" />
                  {specialty}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-gold font-bold tracking-wider mb-6 uppercase text-sm border-b border-wood-700/30 pb-2.5">Get In Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-sm text-wood-100/80 leading-relaxed">
                  104, Craft Studio Industrial Area, MG Road, Bangalore, India - 560001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-gold flex-shrink-0" />
                <span className="text-sm text-wood-100/80">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-gold flex-shrink-0" />
                <span className="text-sm text-wood-100/80">info@craftsmencarpentry.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="border-t border-wood-700/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-wood-100/50">
          <p className="mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Craftsmen Carpentry. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors duration-300">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors duration-300">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

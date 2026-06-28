import { Link, useLocation } from 'react-router-dom';
import { Hammer, Menu, X, CalendarCheck } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/services' },
    { name: 'Payment', path: '/payment' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 w-full h-16 bg-wood-900/95 backdrop-blur-md border-b border-wood-700/40 z-50 flex items-center shadow-lg transition-all duration-300">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="bg-gold/10 p-2 rounded-lg border border-gold/20 group-hover:border-gold group-hover:bg-gold/20 transition-all duration-300">
              <Hammer className="h-5 w-5 text-gold group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <span className="font-extrabold text-xl tracking-wider bg-gradient-to-r from-gold via-wood-300 to-gold bg-clip-text text-transparent group-hover:opacity-90 transition-opacity duration-300">
              CRAFTSMEN
            </span>
          </Link>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`transition-all duration-200 font-semibold text-sm tracking-widest uppercase py-1.5 px-3 rounded-md relative group ${
                isActive(link.path) 
                  ? 'text-gold' 
                  : 'text-cream/90 hover:text-gold hover:bg-wood-700/20'
              }`}
            >
              {link.name}
              {isActive(link.path) && (
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-gold/50 via-gold to-gold/50 rounded-full shadow-[0_0_8px_#d4af37]" />
              )}
            </Link>
          ))}
          
          {/* CTA Book Consultation Button */}
          <Link
            to="/bookings"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gold to-gold-hover text-[#1a1108] font-extrabold px-4.5 py-2.5 rounded-lg text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_4px_12px_rgba(212,175,55,0.2)] hover:shadow-[0_6px_18px_rgba(212,175,55,0.35)] hover:-translate-y-0.5 active:translate-y-0"
          >
            <CalendarCheck className="h-4 w-4" />
            Book Consult
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg text-cream/90 hover:text-gold hover:bg-wood-700/50 focus:outline-none transition-all"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 right-0 w-full bg-wood-900/95 backdrop-blur-md border-b border-wood-700/40 px-4 pt-3 pb-6 space-y-2 shadow-2xl flex flex-col md:hidden">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2.5 rounded-lg font-medium text-base transition-all ${
                isActive(link.path)
                  ? 'bg-wood-900 text-gold border-l-4 border-gold'
                  : 'text-cream/90 hover:bg-wood-700/30 hover:text-cream'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-wood-700/30">
            <Link
              to="/bookings"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-gold to-gold-hover text-[#1a1108] font-bold py-3 rounded-lg text-center shadow-lg transition-all"
            >
              <CalendarCheck className="h-5 w-5" />
              Book Consultation
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

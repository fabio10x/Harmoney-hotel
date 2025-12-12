import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navClass = `fixed w-full z-50 transition-all duration-300 ${
    scrolled || isOpen ? 'bg-stone-900 shadow-lg py-4' : 'bg-transparent py-6'
  }`;

  const linkClass = "text-white hover:text-gold-400 transition-colors font-sans text-sm tracking-widest uppercase font-medium";

  return (
    <nav className={navClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-12">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-start group">
            <span className="text-2xl font-serif font-bold text-white group-hover:text-gold-400 transition-colors">HARMONY</span>
            <span className="text-xs text-gold-500 tracking-[0.2em] uppercase">Hotel</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={linkClass}>Home</Link>
            <Link to="/rooms" className={linkClass}>Rooms</Link>
            <Link to="/about" className={linkClass}>About</Link>
            <Link to="/contact" className={linkClass}>Contact</Link>
            <a href="tel:0116183100" className="bg-gold-500 hover:bg-gold-600 text-white px-5 py-2 rounded-sm transition-colors flex items-center gap-2 text-sm font-medium">
              <Phone size={16} />
              <span>Book Now</span>
            </a>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gold-400 transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute w-full bg-stone-900 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96 border-b border-stone-800' : 'max-h-0'}`}>
        <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col items-center">
          <Link to="/" className={linkClass}>Home</Link>
          <Link to="/rooms" className={linkClass}>Rooms</Link>
          <Link to="/about" className={linkClass}>About</Link>
          <Link to="/contact" className={linkClass}>Contact</Link>
          <a href="tel:0116183100" className="text-gold-400 font-medium">011 618 3100</a>
        </div>
      </div>
    </nav>
  );
};

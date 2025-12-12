import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import { HOTEL_INFO } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-3xl font-serif text-white font-bold">HARMONY</h3>
            <p className="text-stone-400 leading-relaxed max-w-xs">
              {HOTEL_INFO.localName}<br/>
              Experience Ethiopian hospitality with modern luxury in the heart of Addis Ababa.
            </p>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="hover:text-gold-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-gold-400 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-gold-400 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="text-white uppercase tracking-widest text-sm font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-gold-400 transition-colors">Home</Link></li>
              <li><Link to="/rooms" className="hover:text-gold-400 transition-colors">Rooms & Suites</Link></li>
              <li><Link to="/about" className="hover:text-gold-400 transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-gold-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-white uppercase tracking-widest text-sm font-semibold mb-6">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-gold-400 shrink-0 mt-1" />
                <span>{HOTEL_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-gold-400 shrink-0" />
                <span>{HOTEL_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={20} className="text-gold-400 shrink-0" />
                <span>{HOTEL_INFO.email}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-16 pt-8 text-center text-sm text-stone-500">
          <p>&copy; {new Date().getFullYear()} Harmony Hotel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

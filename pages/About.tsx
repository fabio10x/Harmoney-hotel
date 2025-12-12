import React, { useEffect } from 'react';
import { HOTEL_INFO } from '../constants';
import { ScrollReveal } from '../components/ScrollReveal';
import { Check } from 'lucide-react';

export const About: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="relative h-[40vh] bg-stone-900 flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: "url('https://cf.bstatic.com/xdata/images/hotel/max1024x768/360773656.jpg?k=af6be94de338bec9e36e89bba184b55e3b9a4005c08f9d0d048d543f1608cb79&o=')" }}
        />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">About Harmony</h1>
          <p className="text-lg text-stone-200">Excellence in the heart of Bole</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <h2 className="text-3xl font-serif font-bold text-stone-900 mb-6">Our Story</h2>
            <p className="text-stone-600 mb-6 leading-relaxed">
              {HOTEL_INFO.name} ({HOTEL_INFO.localName}) stands as a beacon of hospitality in Addis Ababa. Rated {HOTEL_INFO.rating} stars by hundreds of satisfied guests, we pride ourselves on delivering a seamless experience for both business and leisure travelers.
            </p>
            <p className="text-stone-600 mb-8 leading-relaxed">
              Our location in the well-to-do Bole district places you minutes away from the international airport and the vibrant city life, while our interiors offer a peaceful retreat from the bustle.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                <span className="bg-gold-100 p-1 rounded-full"><Check size={16} className="text-gold-600" /></span>
                <span className="text-stone-700 font-medium">4-Star Service</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-gold-100 p-1 rounded-full"><Check size={16} className="text-gold-600" /></span>
                <span className="text-stone-700 font-medium">Premium Amenities</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-gold-100 p-1 rounded-full"><Check size={16} className="text-gold-600" /></span>
                <span className="text-stone-700 font-medium">Excellent Location</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-gold-100 p-1 rounded-full"><Check size={16} className="text-gold-600" /></span>
                <span className="text-stone-700 font-medium">Fine Dining</span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="relative">
              <img 
                src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/39178721.jpg?k=c5e4387daba8a77f83e459c045ced6f669620c3c8c9f6928f4af99c524a770ed&o=" 
                alt="Hotel Interior" 
                className="rounded-sm shadow-xl w-full"
              />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-gold-500 rounded-sm hidden md:flex items-center justify-center p-8 z-[-1]">
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Stats */}
        <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-b border-stone-200 py-12">
          <div className="text-center">
            <span className="block text-4xl font-serif font-bold text-stone-900 mb-2">779+</span>
            <span className="text-stone-500 uppercase tracking-widest text-xs">Reviews</span>
          </div>
          <div className="text-center">
            <span className="block text-4xl font-serif font-bold text-stone-900 mb-2">3.9</span>
            <span className="text-stone-500 uppercase tracking-widest text-xs">Rating</span>
          </div>
          <div className="text-center">
            <span className="block text-4xl font-serif font-bold text-stone-900 mb-2">5</span>
            <span className="text-stone-500 uppercase tracking-widest text-xs">Room Types</span>
          </div>
          <div className="text-center">
            <span className="block text-4xl font-serif font-bold text-stone-900 mb-2">24/7</span>
            <span className="text-stone-500 uppercase tracking-widest text-xs">Service</span>
          </div>
        </div>
      </div>
    </div>
  );
};

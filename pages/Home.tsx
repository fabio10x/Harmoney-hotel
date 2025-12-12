import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Wifi, Car, Coffee, Plane, MapPin } from 'lucide-react';
import { MAIN_IMAGE, HOTEL_INFO, ROOMS } from '../constants';
import { ScrollReveal } from '../components/ScrollReveal';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat fixed-bg"
          style={{ 
            backgroundImage: `url(${MAIN_IMAGE})`,
            backgroundAttachment: 'fixed' // Parallax feel
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-white">
          <ScrollReveal delay={0.2}>
            <div className="flex items-center justify-center gap-1 mb-4 text-gold-400">
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
              <Star fill="currentColor" size={20} />
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight">
              Welcome to <span className="text-gold-400">Harmony</span>
            </h1>
            <p className="text-lg md:text-xl font-light mb-8 max-w-2xl mx-auto text-stone-200">
              {HOTEL_INFO.localName} — A sanctuary of elegance in the heart of Bole, Addis Ababa.
            </p>
            <Link to="/rooms" className="inline-block bg-gold-500 hover:bg-gold-600 text-white px-8 py-4 rounded-sm transition-all uppercase tracking-widest font-medium text-sm">
              View Our Rooms
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-gold-500 uppercase tracking-widest font-semibold text-xs mb-2 block">About Us</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-6">Ethiopian Hospitality & Modern Luxury</h2>
              <p className="text-stone-600 leading-relaxed text-lg">
                {HOTEL_INFO.description} Rated {HOTEL_INFO.rating} stars by over {HOTEL_INFO.reviews} guests.
              </p>
            </div>
          </ScrollReveal>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <ScrollReveal delay={0.1}>
              <div className="text-center p-6 border border-stone-100 rounded-lg hover:shadow-lg transition-shadow">
                <Coffee className="w-10 h-10 text-gold-500 mx-auto mb-4" />
                <h3 className="font-serif font-semibold text-lg mb-2">Free Breakfast</h3>
                <p className="text-stone-500 text-sm">Start your day with local & international cuisine.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="text-center p-6 border border-stone-100 rounded-lg hover:shadow-lg transition-shadow">
                <Wifi className="w-10 h-10 text-gold-500 mx-auto mb-4" />
                <h3 className="font-serif font-semibold text-lg mb-2">Free Wi-Fi</h3>
                <p className="text-stone-500 text-sm">High-speed internet throughout the hotel.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="text-center p-6 border border-stone-100 rounded-lg hover:shadow-lg transition-shadow">
                <Car className="w-10 h-10 text-gold-500 mx-auto mb-4" />
                <h3 className="font-serif font-semibold text-lg mb-2">Free Parking</h3>
                <p className="text-stone-500 text-sm">Secure parking for all our guests.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.4}>
              <div className="text-center p-6 border border-stone-100 rounded-lg hover:shadow-lg transition-shadow">
                <Plane className="w-10 h-10 text-gold-500 mx-auto mb-4" />
                <h3 className="font-serif font-semibold text-lg mb-2">Airport Shuttle</h3>
                <p className="text-stone-500 text-sm">Convenient transfer to Bole International Airport.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Featured Rooms Teaser */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex justify-between items-end mb-12">
              <div>
                <span className="text-gold-500 uppercase tracking-widest font-semibold text-xs mb-2 block">Accommodation</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900">Featured Rooms</h2>
              </div>
              <Link to="/rooms" className="hidden md:flex items-center gap-2 text-stone-600 hover:text-gold-500 transition-colors font-medium">
                View All Rooms <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ROOMS.slice(0, 3).map((room, idx) => (
              <ScrollReveal key={room.id} delay={idx * 0.1} width="100%">
                <Link to="/rooms" className="group block bg-white rounded-sm shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={room.images[0]} 
                      alt={room.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-wider text-stone-800">
                      {room.price}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-stone-900 mb-2 group-hover:text-gold-600 transition-colors">{room.title}</h3>
                    <p className="text-stone-500 text-sm mb-4 line-clamp-2">{room.description}</p>
                    <span className="text-gold-500 text-sm font-medium uppercase tracking-wide">View Details</span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/rooms" className="inline-block bg-white border border-stone-300 px-6 py-3 rounded-sm text-stone-800 font-medium">
              View All Rooms
            </Link>
          </div>
        </div>
      </section>

      {/* Location Summary */}
      <section className="py-20 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-12">
           <div className="md:w-1/2">
             <ScrollReveal>
               <span className="text-gold-500 uppercase tracking-widest font-semibold text-xs mb-2 block">Location</span>
               <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Explore Bole</h2>
               <p className="text-stone-400 mb-6 text-lg">
                 Neighborhood: Bole. Excellent for visitors. A bustling, well-to-do area with Bole International Airport, Medhane Alem Cathedral & stylish malls.
               </p>
               <div className="flex flex-col gap-4">
                 <div className="flex items-center gap-3">
                   <MapPin className="text-gold-500" />
                   <span>Minutes away from Bole International Airport</span>
                 </div>
                 <div className="flex items-center gap-3">
                   <MapPin className="text-gold-500" />
                   <span>Close to Medhane Alem Cathedral</span>
                 </div>
               </div>
             </ScrollReveal>
           </div>
           <div className="md:w-1/2 w-full h-80 rounded-sm overflow-hidden border-4 border-white/10">
              <iframe 
                width="100%" 
                height="100%" 
                style={{ border: 0 }}
                loading="lazy"
                title="Harmony Hotel Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.592656916812!2d38.7865!3d9.0097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85065c71987b%3A0xc3b573a4b087a32!2sHarmony%20Hotel!5e0!3m2!1sen!2set!4v1620000000000!5m2!1sen!2set"
              ></iframe>
           </div>
        </div>
      </section>
    </div>
  );
};

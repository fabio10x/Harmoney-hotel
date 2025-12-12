import React, { useEffect } from 'react';
import { RoomCard } from '../components/RoomCard';
import { ROOMS, MAIN_IMAGE } from '../constants';
import { ScrollReveal } from '../components/ScrollReveal';

export const Rooms: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="relative h-[40vh] bg-stone-900 flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${MAIN_IMAGE})` }}
        />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Accommodations</h1>
          <p className="text-lg text-stone-200 max-w-xl mx-auto">
            Experience elegance and comfort in our meticulously designed rooms and suites.
          </p>
        </div>
      </div>

      {/* Rooms List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-12">
          {ROOMS.map((room, index) => (
            <RoomCard 
              key={room.id} 
              room={room} 
              reversed={index % 2 !== 0} 
            />
          ))}
        </div>

        <ScrollReveal width="100%">
          <div className="bg-stone-100 p-8 md:p-12 mt-20 rounded-sm text-center">
            <h3 className="text-2xl font-serif font-bold text-stone-900 mb-4">Not sure which room to choose?</h3>
            <p className="text-stone-600 mb-8 max-w-2xl mx-auto">
              Contact our reservation team for personalized assistance. We are happy to help you find the perfect room for your stay in Addis Ababa.
            </p>
            <a 
              href="tel:0116183100" 
              className="inline-block bg-stone-900 text-white px-8 py-3 rounded-sm hover:bg-gold-500 transition-colors uppercase tracking-wider font-medium"
            >
              Call Us: 011 618 3100
            </a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

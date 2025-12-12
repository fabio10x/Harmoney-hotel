import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Wifi, Monitor, Coffee, Maximize2 } from 'lucide-react';
import { Room } from '../types';
import { ScrollReveal } from './ScrollReveal';

interface RoomCardProps {
  room: Room;
  reversed?: boolean;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, reversed = false }) => {
  const [currentImage, setCurrentImage] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentImage((prev) => (prev + 1) % room.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentImage((prev) => (prev - 1 + room.images.length) % room.images.length);
  };

  return (
    <ScrollReveal width="100%">
      <div className={`flex flex-col ${reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} bg-white shadow-xl rounded-sm overflow-hidden min-h-[500px] mb-16`}>
        
        {/* Image Slider Section */}
        <div className="lg:w-1/2 relative group h-64 lg:h-auto overflow-hidden">
          <div 
            className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-in-out hover:scale-105"
            style={{ backgroundImage: `url(${room.images[currentImage]})` }}
          />
          
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />

          {room.images.length > 1 && (
            <>
              <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white text-stone-800 transition-all opacity-0 group-hover:opacity-100">
                <ChevronLeft size={20} />
              </button>
              <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white text-stone-800 transition-all opacity-0 group-hover:opacity-100">
                <ChevronRight size={20} />
              </button>
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {room.images.map((_, idx) => (
                  <div 
                    key={idx} 
                    className={`h-1.5 rounded-full transition-all ${idx === currentImage ? 'w-6 bg-white' : 'w-1.5 bg-white/50'}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content Section */}
        <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center bg-stone-50">
          <h3 className="text-2xl lg:text-3xl font-serif font-bold text-stone-900 mb-4">{room.title}</h3>
          <p className="text-stone-600 mb-6 leading-relaxed">{room.description}</p>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-2 text-stone-500 text-sm">
              <Wifi size={16} className="text-gold-500" />
              <span>Free High-Speed WiFi</span>
            </div>
            <div className="flex items-center gap-2 text-stone-500 text-sm">
              <Maximize2 size={16} className="text-gold-500" />
              <span>Spacious Layout</span>
            </div>
            <div className="flex items-center gap-2 text-stone-500 text-sm">
              <Monitor size={16} className="text-gold-500" />
              <span>Flat Screen TV</span>
            </div>
            <div className="flex items-center gap-2 text-stone-500 text-sm">
              <Coffee size={16} className="text-gold-500" />
              <span>Tea & Coffee Maker</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-stone-200 pt-8 mt-auto">
            <div>
              <span className="text-sm text-stone-400 uppercase tracking-wider block mb-1">Starting from</span>
              <span className="text-2xl font-bold text-stone-800 font-serif">{room.price}</span>
              <span className="text-xs text-stone-400 block">/night</span>
            </div>
            <button className="bg-stone-900 text-white px-8 py-3 rounded-sm hover:bg-gold-500 transition-colors uppercase text-sm tracking-widest font-medium w-full sm:w-auto">
              Check Availability
            </button>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
};

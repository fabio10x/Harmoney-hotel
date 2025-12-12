import React, { useEffect } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { HOTEL_INFO, MAIN_IMAGE } from '../constants';
import { ScrollReveal } from '../components/ScrollReveal';

export const Contact: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="relative h-[40vh] bg-stone-900 flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${MAIN_IMAGE})` }}
        />
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-stone-200">We're here to assist you</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <ScrollReveal>
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-serif font-bold text-stone-900 mb-6">Get in Touch</h2>
                <p className="text-stone-600 mb-8">
                  Whether you have a question about room availability, event hosting, or need assistance planning your stay in Addis Ababa, our team is ready to help.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-gold-100 p-3 rounded-full text-gold-600">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-900">Address</h3>
                    <p className="text-stone-600">{HOTEL_INFO.address}</p>
                    <p className="text-stone-500 text-sm">Neighborhood: {HOTEL_INFO.neighborhood}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-gold-100 p-3 rounded-full text-gold-600">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-900">Phone</h3>
                    <p className="text-stone-600">{HOTEL_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-gold-100 p-3 rounded-full text-gold-600">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-900">Email</h3>
                    <p className="text-stone-600">{HOTEL_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-gold-100 p-3 rounded-full text-gold-600">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-900">Check-in / Out</h3>
                    <p className="text-stone-600">Check-in: {HOTEL_INFO.checkIn}</p>
                    <p className="text-stone-600">Check-out: {HOTEL_INFO.checkOut}</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Form Side */}
          <ScrollReveal delay={0.2}>
            <div className="bg-stone-50 p-8 rounded-sm shadow-md">
              <h3 className="text-2xl font-serif font-bold text-stone-900 mb-6">Send a Message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">First Name</label>
                    <input type="text" className="w-full border border-stone-300 px-4 py-2 rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Last Name</label>
                    <input type="text" className="w-full border border-stone-300 px-4 py-2 rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Email Address</label>
                  <input type="email" className="w-full border border-stone-300 px-4 py-2 rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Subject</label>
                  <select className="w-full border border-stone-300 px-4 py-2 rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all">
                    <option>General Inquiry</option>
                    <option>Reservation</option>
                    <option>Event Hosting</option>
                    <option>Feedback</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Message</label>
                  <textarea rows={4} className="w-full border border-stone-300 px-4 py-2 rounded-sm focus:ring-1 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"></textarea>
                </div>
                <button type="submit" className="w-full bg-gold-500 hover:bg-gold-600 text-white font-medium py-3 rounded-sm transition-colors uppercase tracking-wider">
                  Send Message
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
};

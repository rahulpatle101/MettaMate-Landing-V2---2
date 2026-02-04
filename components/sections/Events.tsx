import React, { useRef } from 'react';
import { ArrowRight, Calendar, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { UPCOMING_EVENTS } from '../../constants';
import { motion } from 'framer-motion';

export const Events: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-24 bg-white overflow-hidden" id="events">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-brand-600 font-semibold tracking-wider uppercase text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              Happening Now
            </span>
            <h2 className="font-serif text-4xl text-stone-900 mt-2">Community Pulse</h2>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => scroll('left')}
              className="p-3 rounded-full border border-stone-200 hover:bg-stone-50 text-stone-600 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll('right')}
              className="p-3 rounded-full border border-stone-200 hover:bg-stone-50 text-stone-600 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-8 -mx-6 px-6 snap-x snap-mandatory no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {UPCOMING_EVENTS.map((event, index) => (
            <motion.div 
              key={event.id} 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex-none w-[300px] md:w-[350px] snap-start group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4 shadow-sm">
                <img 
                  src={event.imageUrl} 
                  alt={event.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-0 left-0 w-full h-full bg-black/20 group-hover:bg-black/10 transition-colors" />
                
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/95 backdrop-blur p-4 rounded-lg shadow-lg">
                    <div className="flex items-center text-brand-600 text-xs font-bold uppercase tracking-wide mb-1">
                      <Calendar className="w-3 h-3 mr-1" />
                      {event.date}
                    </div>
                    <h3 className="font-serif text-xl text-stone-900 leading-tight mb-2">
                      {event.title}
                    </h3>
                    <div className="flex items-center justify-between mt-2">
                       <span className="text-stone-500 text-xs flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {event.type}
                       </span>
                       <span className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center group-hover:bg-brand-100 group-hover:text-brand-600 transition-colors">
                          <ArrowRight className="w-3 h-3" />
                       </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          
          {/* CTA Card at end of list */}
           <div className="flex-none w-[300px] snap-start flex items-center justify-center bg-brand-50 rounded-xl border-2 border-dashed border-brand-200 aspect-[3/4]">
             <div className="text-center p-6">
               <h3 className="font-serif text-2xl text-stone-900 mb-2">See what's coming up</h3>
               <p className="text-stone-600 mb-6 text-sm">Over 50+ events this week.</p>
               <button className="text-brand-700 font-medium hover:text-brand-900 underline underline-offset-4">
                 View Full Calendar
               </button>
             </div>
           </div>
        </div>

      </div>
    </section>
  );
};
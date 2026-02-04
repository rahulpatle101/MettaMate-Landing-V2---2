import React from 'react';
import { SUPPORT_INITIATIVES } from '../../constants';

export const Support: React.FC = () => {
  return (
    <section className="py-24 bg-white" id="marketplace">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-serif text-4xl text-stone-900 mb-12 text-center">Circulating Resources</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SUPPORT_INITIATIVES.map((item, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative h-64 overflow-hidden rounded-xl mb-6">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
              </div>
              <h3 className="font-serif text-2xl text-stone-900 mb-2 group-hover:text-brand-700 transition-colors">
                {item.title}
              </h3>
              <p className="text-stone-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
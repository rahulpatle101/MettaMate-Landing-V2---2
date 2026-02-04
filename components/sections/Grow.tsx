import React from 'react';
import { FEATURES } from '../../constants';

export const Grow: React.FC = () => {
  return (
    <section className="py-24 bg-brand-50" id="mentorship">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl md:text-5xl text-stone-900 mb-4">Grow Beyond Connection</h2>
            <p className="text-stone-600 text-lg">
              An ecosystem designed to support every aspect of your life journey, fueled by the people who walk it with you.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, idx) => (
            <div 
              key={idx}
              className="group bg-white rounded-2xl p-3 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Avatar Section - Humanizing the feature */}
              <div className="relative mb-4 overflow-hidden rounded-xl aspect-square">
                <img 
                   src={feature.image} 
                   alt={feature.personName} 
                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
                <div className="absolute bottom-3 left-3 text-white">
                  <p className="text-sm font-bold">{feature.personName}</p>
                  <p className="text-xs opacity-90">{feature.personRole}</p>
                </div>
              </div>

              {/* Feature Content */}
              <div className="px-2 pb-4">
                <div className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-2">
                  {feature.category}
                </div>
                <h3 className="font-serif text-xl font-semibold text-stone-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
import React from 'react';
import { motion } from 'framer-motion';

export const Connect: React.FC = () => {
  const images = [
    "https://picsum.photos/id/129/600/800",
    "https://picsum.photos/id/338/600/600",
    "https://picsum.photos/id/64/600/800",
  ];

  return (
    <section className="py-24 bg-brand-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          
          {/* Text Content */}
          <div className="md:w-1/3">
            <h2 className="font-serif text-4xl md:text-5xl text-stone-900 leading-tight mb-6">
              This is what showing up together looks like.
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed mb-8">
              We connect people through shared values and lived experiences. In a world of noise, we offer a quiet space to be understood without saying a word.
            </p>
          </div>

          {/* Image Collage */}
          <div className="md:w-2/3 flex gap-4 md:gap-6 overflow-hidden">
            {images.map((src, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative rounded-2xl overflow-hidden shadow-xl ${index === 1 ? 'mt-12' : ''}`}
                style={{ flex: 1, height: index === 1 ? '350px' : '450px' }}
              >
                <img src={src} alt="Community member" className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
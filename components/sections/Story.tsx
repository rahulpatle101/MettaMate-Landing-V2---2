import React from 'react';
import { Quote } from 'lucide-react';

export const Story: React.FC = () => {
  return (
    <section className="py-28 bg-stone-100">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Quote className="w-12 h-12 text-brand-300 mx-auto mb-8 opacity-50" />
        
        <h2 className="font-serif text-4xl md:text-5xl text-stone-900 leading-tight mb-8">
          Dignity is our baseline. <br/>
          <span className="text-stone-500">History is our bond.</span>
        </h2>

        <div className="prose prose-lg prose-stone mx-auto">
          <p className="text-xl leading-relaxed text-stone-700">
            We built MettaMate because we believe you shouldn't have to explain your existence to find your community. Our platform is rooted in the idea that shared history creates the strongest foundations for the future. Whether you are seeking a mentor, a partner, or a friend, you start here from a place of mutual respect and understanding.
          </p>
        </div>

        <div className="mt-12 pt-12 border-t border-stone-200">
            <p className="font-serif italic text-2xl text-stone-800">
              "To be known without speaking is the greatest comfort."
            </p>
        </div>
      </div>
    </section>
  );
};
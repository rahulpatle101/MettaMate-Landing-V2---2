import React from 'react';
import { Button } from '../ui/Button';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300">
      {/* Final CTA */}
      <div className="py-24 text-center border-b border-stone-800">
        <h2 className="font-serif text-5xl md:text-6xl text-white mb-8">Come home.</h2>
        <div className="max-w-lg mx-auto mb-10">
           <p className="text-stone-400 text-lg">
             The community you've been waiting for is waiting for you.
           </p>
        </div>
        <Button variant="primary" size="lg">
          Join MettaMate
        </Button>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
             <span className="text-2xl font-serif font-bold text-white">MettaMate</span>
             <p className="text-sm text-stone-500 mt-2">© 2024 MettaMate Inc. All rights reserved.</p>
          </div>
          
          <div className="flex gap-8 text-sm font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
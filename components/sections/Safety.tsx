import React from 'react';
import { Shield, Lock, HeartHandshake } from 'lucide-react';

export const Safety: React.FC = () => {
  return (
    <section className="py-24 bg-blue-950 text-white relative overflow-hidden">
        {/* Subtle texture or noise could go here */}
      <div className="max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-blue-900/50 rounded-full mb-8">
          <Shield className="w-6 h-6 text-blue-200" />
        </div>
        
        <h2 className="font-serif text-4xl md:text-5xl mb-6">Safety is our love language.</h2>
        <p className="text-blue-100 text-lg md:text-xl max-w-2xl mx-auto mb-16 leading-relaxed">
          We prioritize quality over quantity. Every member is verified, every interaction is protected by our values-based code of conduct.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
           <div className="bg-blue-900/20 border border-blue-800 p-6 rounded-xl">
              <div className="mb-4 text-blue-300">
                <Shield className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-lg mb-2">Human Verification</h4>
              <p className="text-blue-200 text-sm">Real people, confirmed identities. No bots, no bad actors.</p>
           </div>
           <div className="bg-blue-900/20 border border-blue-800 p-6 rounded-xl">
              <div className="mb-4 text-blue-300">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-lg mb-2">Values First</h4>
              <p className="text-blue-200 text-sm">Moderation based on dignity, respect, and community guidelines.</p>
           </div>
           <div className="bg-blue-900/20 border border-blue-800 p-6 rounded-xl">
              <div className="mb-4 text-blue-300">
                <Lock className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-lg mb-2">Zero Tolerance</h4>
              <p className="text-blue-200 text-sm">Strict policies against harassment or harm of any kind.</p>
           </div>
        </div>
      </div>
    </section>
  );
};
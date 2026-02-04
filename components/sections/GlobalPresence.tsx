import React from 'react';
import { motion } from 'framer-motion';

export const GlobalPresence: React.FC = () => {
  // Nodes for the map
  const nodes = [
    { id: 1, x: 20, y: 30 }, // NA West
    { id: 2, x: 28, y: 40 }, // NA East
    { id: 3, x: 48, y: 28 }, // EU West
    { id: 4, x: 52, y: 35 }, // EU East
    { id: 5, x: 50, y: 55 }, // Africa
    { id: 6, x: 70, y: 35 }, // India
    { id: 7, x: 75, y: 45 }, // SE Asia
    { id: 8, x: 85, y: 70 }, // Aus
  ];

  // Simple connections between nodes to form a constellation
  const connections = [
    [1, 2], [2, 3], [3, 4], [3, 5], [4, 6], [6, 7], [7, 8], [2, 5]
  ];

  const recentActivity = [
    "New mentorship started in Toronto",
    "Potluck confirmed in London",
    "Sarah joined from Mumbai",
    "Design circle meeting in Berlin"
  ];

  return (
    <section className="py-24 bg-stone-900 text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/3">
          <h2 className="font-serif text-4xl md:text-5xl mb-6">A Living Constellation</h2>
          <p className="text-stone-300 text-lg leading-relaxed mb-8">
            From New York to Mumbai, London to Sydney. Our community transcends borders, creating a network of support that follows you wherever life leads.
          </p>
          
          <div className="grid grid-cols-2 gap-8 border-t border-stone-800 pt-8">
             <div>
                <span className="block text-4xl font-serif text-brand-400">85+</span>
                <span className="text-sm text-stone-500 uppercase tracking-wider mt-1 block">Countries</span>
             </div>
             <div>
                <span className="block text-4xl font-serif text-brand-400">12k+</span>
                <span className="text-sm text-stone-500 uppercase tracking-wider mt-1 block">Members</span>
             </div>
          </div>
        </div>

        <div className="md:w-2/3 h-[450px] w-full relative">
          {/* Abstract Map Container */}
          <div className="w-full h-full bg-stone-800/40 rounded-3xl border border-stone-700/50 relative overflow-hidden backdrop-blur-sm shadow-2xl">
             
             {/* Constellation SVG Layer */}
             <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
               {connections.map(([startId, endId], idx) => {
                 const start = nodes.find(n => n.id === startId);
                 const end = nodes.find(n => n.id === endId);
                 if (!start || !end) return null;
                 return (
                   <motion.line
                     key={idx}
                     x1={`${start.x}%`} y1={`${start.y}%`}
                     x2={`${end.x}%`} y2={`${end.y}%`}
                     stroke="#dec2ad" // brand-300
                     strokeWidth="1"
                     initial={{ pathLength: 0, opacity: 0 }}
                     whileInView={{ pathLength: 1, opacity: 1 }}
                     transition={{ duration: 2, delay: idx * 0.1 }}
                   />
                 );
               })}
             </svg>

             {/* Nodes */}
             {nodes.map((node, i) => (
               <div 
                 key={i}
                 className="absolute transform -translate-x-1/2 -translate-y-1/2"
                 style={{ left: `${node.x}%`, top: `${node.y}%` }}
               >
                 <span className="relative flex h-3 w-3">
                  <motion.span 
                    animate={{ scale: [1, 2.5, 2.5], opacity: [0.6, 0, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                    className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"
                  ></motion.span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-200"></span>
                </span>
               </div>
             ))}

            {/* Live Ticker */}
             <div className="absolute bottom-0 left-0 right-0 bg-stone-900/80 backdrop-blur border-t border-stone-700/50 py-3 px-6">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
                  <div className="flex gap-8 whitespace-nowrap animate-marquee text-xs text-stone-400 font-mono tracking-wide">
                     {recentActivity.map((activity, i) => (
                       <span key={i}>{activity}</span>
                     ))}
                     {/* Duplicate for infinite loop illusion */}
                     {recentActivity.map((activity, i) => (
                       <span key={`dup-${i}`}>{activity}</span>
                     ))}
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
      
      {/* Ticker Animation Style */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  );
};
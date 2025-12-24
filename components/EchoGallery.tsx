
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Echo } from '../types';
import EchoCard from './EchoCard';
import DemoAdBox from './DemoAdBox';

interface EchoGalleryProps {
  echoes: Echo[];
}

const EchoGallery: React.FC<EchoGalleryProps> = ({ echoes }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  if (echoes.length === 0) {
    return (
      <div className="text-center py-32 flex flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-slate-500 flex flex-col items-center gap-8"
        >
          <div className="relative w-32 h-32 flex items-center justify-center">
            <div className="absolute inset-0 bg-serenity-purple/10 blur-[40px] rounded-full animate-pulse" />
            <svg className="w-12 h-12 opacity-30 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </div>
          <p className="font-serif italic text-2xl text-white/30">The celestial gallery awaits your first thought...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 items-start">
      <AnimatePresence mode="popLayout">
        {echoes.map((echo, index) => {
          const items = [];
          
          items.push(
            <motion.div
              key={echo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (index % 6) * 0.1 }}
              className="w-full"
            >
              <EchoCard 
                echo={echo} 
                isExpanded={expandedId === echo.id} 
                onToggle={() => handleToggle(echo.id)}
              />
            </motion.div>
          );

          // After every 3 echoes, insert a Demo In-feed Ad placement
          if ((index + 1) % 3 === 0) {
            items.push(
              <motion.div
                key={`ad-feed-demo-${index}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="col-span-1"
              >
                <DemoAdBox 
                  type="in-feed" 
                  title="In-Feed Ad Placement" 
                  description="A native grid placement that matches the visual language of Memory Orbs."
                  className="px-0" // Remove container padding as it's inside the grid
                />
              </motion.div>
            );
          }
          
          return items;
        })}
      </AnimatePresence>
    </div>
  );
};

export default EchoGallery;

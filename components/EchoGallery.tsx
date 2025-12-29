
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Echo } from '../types';
import EchoCard from './EchoCard';
import AdComponent from './AdComponent';
import AdWrapper from './AdWrapper';

interface EchoGalleryProps {
  echoes: Echo[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    }
  }
};

/**
 * EchoGallery component displays a collection of Echo items in a responsive grid.
 * It also handles injecting ads and managing expanded states for individual cards.
 */
const EchoGallery: React.FC<EchoGalleryProps> = ({ echoes }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
    >
      {echoes.map((echo, index) => (
        <React.Fragment key={echo.id}>
          {/* Inject an ad every 6 items for monetization and visual variety */}
          {index > 0 && index % 6 === 0 && (
            <div className="col-span-full">
              <AdWrapper label="Deep Discovery" className="my-8">
                <AdComponent type="in-feed" />
              </AdWrapper>
            </div>
          )}
          <EchoCard
            echo={echo}
            isExpanded={expandedId === echo.id}
            onToggle={() => toggleExpand(echo.id)}
          />
        </React.Fragment>
      ))}
      
      {echoes.length === 0 && (
        <div className="col-span-full py-20 text-center">
          <p className="text-slate-500 font-serif italic text-lg">The gallery is currently silent. Whisper your thoughts to begin the ritual.</p>
        </div>
      )}
    </motion.div>
  );
};

// Fix: Adding the missing default export required by App.tsx
export default EchoGallery;

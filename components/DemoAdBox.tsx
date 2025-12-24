
import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Newspaper, Box, Layers } from 'lucide-react';

interface DemoAdBoxProps {
  title: string;
  description: string;
  type: 'display' | 'in-article' | 'in-feed' | 'multiplex';
  className?: string;
}

const DemoAdBox: React.FC<DemoAdBoxProps> = ({ title, description, type, className = "" }) => {
  const getIcon = () => {
    switch (type) {
      case 'display': return <Layout className="w-5 h-5" />;
      case 'in-article': return <Newspaper className="w-5 h-5" />;
      case 'in-feed': return <Box className="w-5 h-5" />;
      case 'multiplex': return <Layers className="w-5 h-5" />;
    }
  };

  const getGlow = () => {
    switch (type) {
      case 'display': return 'shadow-[0_0_30px_rgba(251,191,36,0.15)]';
      case 'in-feed': return 'shadow-[0_0_30px_rgba(167,139,250,0.15)]';
      default: return 'shadow-[0_0_30px_rgba(244,114,182,0.1)]';
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.01, translateY: -2 }}
      className={`w-full max-w-5xl mx-auto px-6 ${className}`}
    >
      <div className={`relative group overflow-hidden glass-purple rounded-[2.5rem] border-2 border-dashed border-white/10 hover:border-serenity-purple/40 transition-all duration-500 py-10 px-8 flex flex-col items-center justify-center text-center min-h-[180px] ${getGlow()}`}>
        
        {/* Decorative corner accents */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-serenity-purple/20 rounded-tl-xl" />
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-serenity-purple/20 rounded-br-xl" />
        
        <div className="flex items-center gap-3 mb-4 text-white/20 group-hover:text-serenity-purple transition-colors duration-500">
          <div className="p-2 rounded-xl bg-white/5">
            {getIcon()}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.4em]">
            Ad Placement Placeholder
          </span>
        </div>

        <h4 className="text-xl font-serif font-bold text-white/40 group-hover:text-white transition-colors">
          {title}
        </h4>
        
        <p className="mt-2 text-[11px] text-white/20 font-light italic max-w-md">
          {description}
        </p>

        <div className="mt-6 px-4 py-1.5 rounded-full bg-white/5 border border-white/5 text-[8px] font-mono text-white/10 uppercase tracking-widest">
          Type: {type} • Slot: DEMO_RESONANCE_{type.toUpperCase()}
        </div>

        {/* Subtle background pulse */}
        <div className="absolute inset-0 bg-gradient-to-r from-serenity-purple/5 via-transparent to-serenity-pink/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>
    </motion.div>
  );
};

export default DemoAdBox;

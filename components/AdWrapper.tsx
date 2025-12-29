
import React from 'react';
import { motion } from 'framer-motion';

interface AdWrapperProps {
  children: React.ReactNode;
  label?: string;
  className?: string;
}

const AdWrapper: React.FC<AdWrapperProps> = ({ children, label = "Celestial Resonance", className = "" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`mx-auto max-w-4xl my-12 p-1.5 sm:p-2 bg-slate-900/40 backdrop-blur-xl border border-serenity-purple/20 rounded-[2rem] sm:rounded-[3rem] shadow-2xl shadow-serenity-purple/10 relative group overflow-hidden ${className}`}
    >
      {/* Subtle interior glow */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-serenity-purple/10 blur-[80px] rounded-full pointer-events-none group-hover:bg-serenity-purple/20 transition-all duration-1000" />
      <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-serenity-gold/5 blur-[80px] rounded-full pointer-events-none" />

      {/* Labeling */}
      <div className="flex items-center justify-between mb-3 px-6 pt-4">
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 rounded-full bg-serenity-purple animate-pulse" />
          <span className="text-[7px] text-white/20 uppercase tracking-[0.4em] font-bold">
            {label}
          </span>
        </div>
        <span className="text-[6px] text-white/10 uppercase tracking-widest font-mono">
          Sponsored Link
        </span>
      </div>

      <div className="relative z-10 bg-black/20 rounded-2xl sm:rounded-[2.5rem] p-4 border border-white/5 overflow-hidden">
        {children}
      </div>

      <div className="flex justify-center mt-3 pb-2">
        <span className="text-[6px] text-white/5 uppercase tracking-[0.3em] font-light">
          Partnering with the Infinite
        </span>
      </div>
    </motion.div>
  );
};

export default AdWrapper;

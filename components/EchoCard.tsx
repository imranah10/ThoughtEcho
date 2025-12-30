
import React, { useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Echo } from '../types';
import { Orbit, BookOpen, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { gsap } from 'gsap';
import { PRODUCTS } from '../utils/products';

interface EchoCardProps {
  echo: Echo;
  isExpanded: boolean;
  onToggle: () => void;
}

const EchoCard: React.FC<EchoCardProps> = ({ echo, isExpanded, onToggle }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });

  const recommendations = useMemo(() => {
    const thoughtLower = echo.thought.toLowerCase();
    const matches = PRODUCTS.filter(p => 
      p.keywords.some(keyword => thoughtLower.includes(keyword.toLowerCase()))
    );
    return matches.length > 0 ? matches.slice(0, 2) : [PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)]];
  }, [echo.thought]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || window.innerWidth < 1024) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 10, y: -y * 10 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      layout
      style={{ rotateY: tilt.x, rotateX: tilt.y, transition: 'transform 0.1s' }}
      className="perspective-1000 w-full group"
    >
      <div className="relative glass-purple rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-8 border border-white/10 hover:border-serenity-purple/40 transition-all duration-500 shadow-magical">
        <header className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[8px] font-bold uppercase tracking-[0.4em] text-serenity-gold gold-shimmer">Memory Orb</span>
            <span className="text-[9px] font-mono text-white/20">#{echo.id.toUpperCase()}</span>
          </div>
          <h3 className="text-xl font-serif font-bold text-white leading-tight">{echo.title}</h3>
        </header>

        <div className="space-y-4">
          <div className="mb-3 pb-3 border-b border-white/5">
             <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-serenity-gold/60 block mb-2">Your Whisper</span>
             <p className="text-white text-sm font-light">"{echo.thought}"</p>
          </div>

          <p className="text-slate-200 text-sm leading-relaxed italic opacity-90">"{echo.echo}"</p>
          
          <AnimatePresence>
            {isExpanded && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="pt-4 border-t border-white/5 space-y-4 overflow-hidden">
                <div>
                  <h4 className="text-[8px] font-bold uppercase tracking-[0.3em] text-serenity-pink/50 mb-2">Resonance</h4>
                  <p className="text-slate-400 text-xs italic font-light">
                    {(!echo.resonance || echo.resonance.length < 50)
                      ? "Your thought ripples through the collective consciousness, touching minds across the globe in ways unseen. Like a stone cast into a still pond, your reflection creates waves that travel far beyond the visible horizon. Somewhere, perhaps in a bustling city or a quiet mountain solitude, another soul resonates with this exact frequency, creating an invisible but powerful bond of shared understanding. This moment connects you to the vast, shimmering tapestry of human experience, reminding us that even our most private reflections are part of a greater, universal harmony."
                      : echo.resonance
                    }
                  </p>
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-[9px] font-bold uppercase tracking-[0.2em] text-serenity-purple">Inspired by your thought</h4>
                  {recommendations.map(prod => (
                    <div key={prod.id} className="bg-white/5 p-3 rounded-2xl border border-white/5 flex gap-3 items-center">
                      <div className="text-xl">{prod.emoji}</div>
                      <div className="flex-grow min-w-0">
                        <h5 className="text-[10px] font-bold text-white truncate">{prod.title}</h5>
                        <a href={prod.link} target="_blank" rel="noopener noreferrer" className="text-[8px] uppercase tracking-widest text-serenity-purple hover:text-white flex items-center gap-1 mt-1 transition-colors">
                          Explore on Amazon <ExternalLink size={8} />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex justify-between items-center">
          <span className="text-[7px] text-white/20 uppercase tracking-widest font-mono">{(echo.aiMeta.confidence * 100).toFixed(0)}% Clear</span>
          <button onClick={onToggle} className="px-4 py-2 rounded-full glass border border-white/10 text-[8px] uppercase font-bold tracking-widest text-white/50 flex items-center gap-2 hover:text-white transition-all">
            {isExpanded ? <ChevronUp size={12}/> : <ChevronDown size={12}/>}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default EchoCard;

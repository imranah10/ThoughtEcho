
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
  const linesRef = useRef<SVGElement[]>([]);

  const recommendations = useMemo(() => {
    const thoughtLower = echo.thought.toLowerCase();
    const matches = PRODUCTS.filter(p => 
      p.keywords.some(keyword => thoughtLower.includes(keyword.toLowerCase()))
    );
    
    // If match found: Show 1-2 products. If no match: Show 1 random product.
    if (matches.length > 0) {
      return matches.slice(0, 2);
    } else {
      // Pick a truly random product if no keywords match
      const randomIndex = Math.floor(Math.random() * PRODUCTS.length);
      return [PRODUCTS[randomIndex]];
    }
  }, [echo.thought]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || window.innerWidth < 1024) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 15, y: -y * 15 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    clearConstellation();
  };

  const clearConstellation = () => {
    linesRef.current.forEach(line => {
      gsap.to(line, {
        opacity: 0,
        duration: 0.4,
        onComplete: () => line.remove()
      });
    });
    linesRef.current = [];
  };

  const handleMouseEnter = () => {
    if (!cardRef.current || window.innerWidth < 768) return;
    let overlay = document.getElementById('constellation-overlay') as unknown as SVGSVGElement;
    if (!overlay) {
      overlay = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      overlay.id = 'constellation-overlay';
      overlay.setAttribute('style', 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:5;');
      document.body.appendChild(overlay);
    }
    const allCards = Array.from(document.querySelectorAll('[data-echo-card]')) as HTMLDivElement[];
    const otherCards = allCards.filter(c => c !== cardRef.current);
    if (otherCards.length === 0) return;
    const selfRect = cardRef.current.getBoundingClientRect();
    const selfCenter = { x: selfRect.left + selfRect.width / 2, y: selfRect.top + selfRect.height / 2 };
    const neighbors = otherCards
      .map(card => {
        const rect = card.getBoundingClientRect();
        const center = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        const dist = Math.hypot(center.x - selfCenter.x, center.y - selfCenter.y);
        return { card, center, dist };
      })
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 3);
    neighbors.forEach(({ center }, i) => {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const d = `M ${selfCenter.x} ${selfCenter.y} L ${center.x} ${center.y}`;
      path.setAttribute('d', d);
      path.setAttribute('stroke', i % 2 === 0 ? '#fbbf24' : '#a78bfa');
      path.setAttribute('stroke-width', '0.5');
      path.setAttribute('fill', 'none');
      path.setAttribute('opacity', '0');
      overlay.appendChild(path);
      linesRef.current.push(path);
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      path.style.filter = 'blur(1px) drop-shadow(0 0 4px currentColor)';
      const tl = gsap.timeline({ delay: i * 0.08 });
      tl.to(path, { opacity: 0.5, duration: 0.3, ease: 'power2.in' }, 0);
      tl.to(path, { strokeDashoffset: 0, strokeWidth: 1.2, duration: 1.2, ease: 'expo.out' }, 0);
      tl.to(path, { opacity: 0.3, strokeWidth: 0.8, duration: 1, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    });
  };

  useEffect(() => {
    return () => clearConstellation();
  }, []);

  return (
    <motion.div
      ref={cardRef}
      data-echo-card={echo.id}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      layout
      style={{
        rotateY: tilt.x,
        rotateX: tilt.y,
        transition: 'transform 0.1s ease-out'
      }}
      className="perspective-1000 w-full cursor-pointer group"
    >
      <motion.div 
        layout
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex flex-col rounded-3xl sm:rounded-[3.5rem] overflow-hidden glass-purple border border-white/10 hover:border-serenity-purple/50 shadow-magical transition-all duration-500 min-h-0 sm:min-h-[500px]"
      >
        <div className="absolute -top-10 -right-10 w-32 sm:w-40 h-32 sm:h-40 bg-serenity-purple/20 blur-[50px] sm:blur-[60px] group-hover:bg-serenity-purple/40 transition-all duration-500" />
        
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
           <Orbit className="absolute -top-4 -left-4 w-12 h-12 text-serenity-gold/20 animate-spin" />
        </div>

        <div className="p-6 sm:p-8 pb-4 relative z-10 flex flex-col h-full">
          <header className="mb-4 sm:mb-6">
            <div className="flex justify-between items-center mb-3 sm:mb-4">
               <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-serenity-gold/60 gold-shimmer">
                 Memory Orb
               </span>
               <span className="text-[9px] sm:text-[10px] font-mono text-white/5 opacity-20">#{echo.id.toUpperCase()}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white group-hover:text-serenity-gold transition-colors duration-500 leading-tight">
              {echo.title}
            </h3>
          </header>

          <div className="space-y-4 sm:space-y-6 flex-grow">
            <section>
              <h4 className="text-[8px] font-bold uppercase tracking-[0.3em] text-serenity-purple/50 mb-2 sm:mb-3 flex items-center gap-2">
                <span className="w-4 sm:w-6 h-px bg-serenity-purple/20" />
                The Echo
              </h4>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-light italic opacity-90 group-hover:opacity-100 transition-opacity">
                "{echo.echo}"
              </p>
            </section>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.section
                  key="expanded-content"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden border-t border-white/5 pt-4 mt-2 sm:mt-4"
                >
                  <h4 className="text-[8px] font-bold uppercase tracking-[0.3em] text-serenity-pink/50 mb-2 sm:mb-3">Resonance Weave</h4>
                  <p className="text-slate-400 text-[11px] sm:text-xs leading-relaxed italic font-light mb-4 sm:mb-6">
                    {echo.resonance}
                  </p>
                  
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-serenity-purple/80 mb-2">Inspired by your thought</h4>
                    {recommendations.map((prod) => (
                      <div key={prod.id} className="pt-3 border-t border-white/5 group/aff">
                        <div className="bg-white/[0.03] rounded-2xl sm:rounded-3xl p-3 sm:p-4 border border-white/5 group-hover:bg-white/[0.05] transition-all">
                          <div className="flex gap-3 sm:gap-4">
                            <div className="w-12 h-14 sm:w-14 sm:h-18 bg-white/10 rounded-xl flex items-center justify-center text-xl sm:text-2xl shadow-inner shrink-0 group-hover:scale-105 transition-transform">
                              {prod.emoji}
                            </div>
                            <div className="flex flex-col justify-center overflow-hidden">
                              <h5 className="text-[11px] font-bold text-white/90 leading-tight truncate">{prod.title}</h5>
                              <p className="text-[10px] text-white/60 leading-tight font-light mt-1 line-clamp-2">{prod.desc}</p>
                            </div>
                          </div>
                          <motion.a
                            href={prod.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02, boxShadow: '0 0 15px rgba(167, 139, 250, 0.4)' }}
                            whileTap={{ scale: 0.98 }}
                            className="mt-3 w-full py-2.5 rounded-lg sm:rounded-xl bg-serenity-purple/10 border border-serenity-purple/30 text-[9px] font-bold uppercase tracking-[0.2em] text-serenity-purple flex items-center justify-center gap-2 group-hover:bg-serenity-purple group-hover:text-white transition-all shadow-sm"
                          >
                            <BookOpen size={10} />
                            Explore on Amazon
                            <ExternalLink size={8} className="opacity-50" />
                          </motion.a>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.section>
              )}
            </AnimatePresence>
          </div>

          <footer className="mt-6 sm:mt-8 mb-4">
            <div className="bg-white/5 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/5 group-hover:bg-white/10 transition-colors">
              <span className="text-[7px] uppercase tracking-[0.2em] text-white/20 block mb-1.5 font-bold">Original Whisper</span>
              <p className="text-[9px] sm:text-[10px] text-white/40 truncate font-light italic">"{echo.thought}"</p>
            </div>
            
            <div className="flex items-center justify-between mt-4 sm:mt-6">
              <div className="flex gap-4 sm:gap-6">
                <div className="flex flex-col">
                  <span className="text-[6px] uppercase tracking-widest text-white/20">Clarity</span>
                  <span className="text-[9px] sm:text-[10px] font-mono text-serenity-purple">{(echo.aiMeta.confidence * 100).toFixed(0)}%</span>
                </div>
              </div>
              <motion.button 
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.05 }}
                onClick={(e) => { e.stopPropagation(); onToggle(); }}
                className="px-4 sm:px-5 py-2 rounded-full glass border border-white/10 text-[8px] uppercase font-bold tracking-widest text-white/50 flex items-center gap-2 hover:border-serenity-purple/50 hover:text-white transition-all"
              >
                {isExpanded ? <><ChevronUp size={12}/> Hide</> : <><ChevronDown size={12}/> Explore</>}
              </motion.button>
            </div>
          </footer>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default EchoCard;

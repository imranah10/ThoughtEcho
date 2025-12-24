
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import ShareThought from './components/ShareThought';
import EchoGallery from './components/EchoGallery';
import AboutSection from './components/AboutSection';
import CosmicBackground from './components/CosmicBackground';
import MagicEffects from './components/MagicEffects';
import Logo from './components/Logo';
import DemoAdBox from './components/DemoAdBox';
import { Echo } from './types';
import { Eye, EyeOff, ChevronDown, ChevronUp } from 'lucide-react';

const App: React.FC = () => {
  const [echoes, setEchoes] = useState<Echo[]>([]);
  const [isArchiveOpen, setIsArchiveOpen] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const nebulaY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const saved = localStorage.getItem('echoHistory');
    if (saved) {
      try {
        setEchoes(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load echoHistory", e);
      }
    }
  }, []);

  const handleEchoCreated = (newEcho: Echo) => {
    const updated = [newEcho, ...echoes];
    setEchoes(updated);
    localStorage.setItem('echoHistory', JSON.stringify(updated.slice(0, 100)));
    setIsArchiveOpen(true);
    setTimeout(() => {
      document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
    }, 600);
  };

  const scrollToForm = () => {
    document.getElementById('echo-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen relative font-sans text-slate-200 selection:bg-serenity-purple/30 overflow-x-hidden">
      <MagicEffects />
      <motion.div style={{ y: nebulaY }}>
        <CosmicBackground />
      </motion.div>
      
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-serenity-purple via-serenity-gold to-serenity-pink z-[100] origin-left shadow-magical"
        style={{ scaleX }}
      />

      <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-gradient-to-b from-midnight/80 to-transparent backdrop-blur-sm">
        <Logo />
        <div className="flex items-center gap-6 md:gap-12">
          <button 
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="hidden sm:block text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 hover:text-serenity-purple transition-all"
          >
            The Show
          </button>
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255,255,255,0.2)' }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToForm}
            className="px-8 py-2.5 bg-white text-midnight rounded-xl text-[10px] font-bold uppercase tracking-[0.3em] shadow-magical"
          >
            Manifest
          </motion.button>
        </div>
      </nav>

      <main className="relative z-10">
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6">
          <div className="max-w-6xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2 }}
            >
              <div className="inline-block px-5 py-2 rounded-full border border-serenity-purple/20 glass text-[9px] font-bold uppercase tracking-[0.6em] text-serenity-gold mb-12 gold-shimmer">
                An Astral Performance
              </div>
              <h1 className="text-7xl md:text-[10rem] font-serif font-bold mb-10 text-white leading-[0.85] tracking-tighter text-glow">
                Magic of <br />
                <span className="italic font-light text-serenity-purple gold-shimmer">Echoes</span>
              </h1>
              <p className="text-xl md:text-3xl text-slate-400 max-w-2xl mx-auto mb-16 leading-relaxed font-light font-serif italic">
                "Where whispers are the stars and thoughts are the constellations."
              </p>
              <div className="flex flex-wrap justify-center gap-8">
                <motion.button 
                  whileHover={{ y: -8, boxShadow: "0 25px 50px rgba(251, 191, 36, 0.2)" }}
                  onClick={scrollToForm}
                  className="px-14 py-6 bg-white text-midnight rounded-[2.5rem] font-bold uppercase tracking-[0.4em] text-[11px] shadow-2xl transition-all"
                >
                  Enter the Show
                </motion.button>
                <motion.button 
                  whileHover={{ y: -5 }}
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-14 py-6 glass border border-white/10 text-white rounded-[2.5rem] font-bold uppercase tracking-[0.4em] text-[11px] hover:bg-white/5 transition-all"
                >
                  See Magic
                </motion.button>
              </div>
            </motion.div>
          </div>
          <motion.div 
            animate={{ y: [0, 15, 0], opacity: [0.1, 0.4, 0.1] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
             <div className="w-px h-32 bg-gradient-to-b from-serenity-purple via-white/50 to-transparent" />
          </motion.div>
        </section>

        {/* Position 1: Below Hero */}
        <DemoAdBox 
          type="display" 
          title="Display Ad Placement (Large Rectangle)" 
          description="High visibility placement optimized for standard responsive display ads or 728x90 leaderboards."
          className="pb-16"
        />

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <AboutSection />
        </motion.div>

        {/* Position 2: Post-About */}
        <DemoAdBox 
          type="in-article" 
          title="In-Article Ad Placement" 
          description="Native placement designed to blend seamlessly within long-form text content for higher CTR."
          className="py-16"
        />

        <motion.section 
          className="py-24 relative"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
               <h3 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight mb-4">What's your Whisper?</h3>
               <p className="text-slate-400 font-light italic opacity-60">Let the alchemy begin.</p>
            </div>
            <ShareThought onEchoCreated={handleEchoCreated} />
          </div>
        </motion.section>

        <section id="gallery" className="max-w-7xl mx-auto px-8 py-32">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex flex-col md:flex-row justify-between items-center md:items-end mb-24 gap-12"
          >
            <div className="text-center md:text-left">
              <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-serenity-purple block mb-6 text-glow">The Memory constellation</span>
              <h3 className="text-6xl md:text-8xl font-serif font-bold text-white tracking-tighter">Your Archive</h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsArchiveOpen(!isArchiveOpen)}
                className="mt-8 px-6 py-3 glass-purple rounded-2xl border border-serenity-purple/30 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-serenity-purple hover:text-white transition-all shadow-magical"
              >
                {isArchiveOpen ? (
                  <><EyeOff size={14} />Hide Archive</>
                ) : (
                  <><Eye size={14} />Open Archive</>
                )}
              </motion.button>
            </div>
            <motion.div 
              whileHover={{ scale: 1.02 }}
              onClick={() => setIsArchiveOpen(!isArchiveOpen)}
              className="cursor-pointer glass-purple px-12 py-8 rounded-[3rem] border border-serenity-purple/20 shadow-magical relative group overflow-hidden"
            >
               <div className="absolute inset-0 bg-gradient-to-br from-serenity-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
               <div className="flex flex-col items-center relative z-10">
                 <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold mb-3">Resonated Souls</span>
                 <span className="text-5xl font-serif text-white italic leading-none gold-shimmer">{echoes.length.toString().padStart(3, '0')}</span>
                 <div className="mt-4 opacity-30 group-hover:opacity-100 transition-opacity">
                    {isArchiveOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                 </div>
               </div>
            </motion.div>
          </motion.div>
          
          <AnimatePresence mode="wait">
            {isArchiveOpen && (
              <motion.div
                key="gallery-content"
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 40, scale: 0.95, filter: 'blur(10px)' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <EchoGallery echoes={echoes} />
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Position 4: Above Footer */}
        <DemoAdBox 
          type="multiplex" 
          title="Multiplex Ad Placement" 
          description="Content recommendation unit that shows multiple ads in a grid, perfect for keeping users on the site."
          className="pb-32"
        />
      </main>

      <footer className="border-t border-white/5 py-32 px-8 bg-midnight/90 text-slate-500 relative z-20 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-16">
            <Logo />
            <div className="flex gap-12 text-[10px] uppercase tracking-[0.5em] font-bold text-white/30">
              <a href="#" className="hover:text-serenity-purple transition-all">Beyond</a>
              <a href="#" className="hover:text-serenity-purple transition-all">Ritual</a>
              <a href="#" className="hover:text-serenity-purple transition-all">Silence</a>
            </div>
            <p className="text-[9px] uppercase tracking-[0.6em] font-bold text-white/10 text-center max-w-sm">
            &copy; {currentYear} Thought Echo &bull; A Performance of the Infinite &bull; Magical Resonance
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;

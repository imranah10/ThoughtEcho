
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import ShareThought from './components/ShareThought';
import EchoGallery from './components/EchoGallery';
import AboutSection from './components/AboutSection';
import CosmicBackground from './components/CosmicBackground';
import MagicEffects from './components/MagicEffects';
import Logo from './components/Logo';
import AdComponent from './components/AdComponent';
import AdWrapper from './components/AdWrapper';
import Footer from './components/Footer';
import { BeyondPage, RitualPage, SilencePage, GenericInfoPage } from './components/StaticPages';
import { Echo } from './types';
import { Eye, EyeOff, ChevronDown, ChevronUp, HelpCircle, Shield, Mail, FileText } from 'lucide-react';
import { INITIAL_ECHOES } from './utils/dummyData';

const App: React.FC = () => {
  const [echoes, setEchoes] = useState<Echo[]>([]);
  const [isArchiveOpen, setIsArchiveOpen] = useState(true);
  const [activePage, setActivePage] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const nebulaY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Unified load logic for Seeker status
  useEffect(() => {
    const APP_VERSION = 'v1.1'; // Increment to force-reset user data
    const currentVersion = localStorage.getItem('appVersion');
    
    // Force migration if version doesn't match
    if (currentVersion !== APP_VERSION) {
      console.log("Migrating to version", APP_VERSION);
      localStorage.setItem('appVersion', APP_VERSION);
      localStorage.removeItem('echoHistory');
      localStorage.setItem('hasRealEcho', 'false');
      
      setEchoes(INITIAL_ECHOES);
      localStorage.setItem('echoHistory', JSON.stringify(INITIAL_ECHOES));
      return; 
    }

    const hasReal = localStorage.getItem('hasRealEcho') === 'true';
    const saved = localStorage.getItem('echoHistory');
    
    if (hasReal) {
      // User has manifested. Load their history.
      if (saved) {
        try {
          const parsed: Echo[] = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setEchoes(parsed);
          } else {
            setEchoes(INITIAL_ECHOES); // Fallback
          }
        } catch (e) {
          setEchoes(INITIAL_ECHOES);
        }
      } else {
         setEchoes(INITIAL_ECHOES);
      }
    } else {
      // User is a fresh Seeker. Ensure they see the full 10 unique dummy echoes.
      setEchoes(INITIAL_ECHOES);
      localStorage.setItem('echoHistory', JSON.stringify(INITIAL_ECHOES));
    }
  }, []);

  const handleEchoCreated = (newEcho: Echo) => {
    const hasReal = localStorage.getItem('hasRealEcho') === 'true';
    let updated: Echo[];
    
    if (!hasReal) {
      // The First Manifestation: Replace the dummy constellation with the user's first real light.
      updated = [newEcho];
      localStorage.setItem('hasRealEcho', 'true');
    } else {
      // Subsequent Manifestations: Prepend to their existing history.
      updated = [newEcho, ...echoes];
    }
    
    setEchoes(updated);
    localStorage.setItem('echoHistory', JSON.stringify(updated.slice(0, 100)));
    
    // UI Feedback: Ensure archive is visible and scroll to the manifestation
    setIsArchiveOpen(true);
    setActivePage('home');
    setTimeout(() => {
      document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
    }, 600);
  };

  const scrollToForm = () => {
    if (activePage !== 'home') {
      setActivePage('home');
      setTimeout(() => {
        document.getElementById('echo-form')?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } else {
      document.getElementById('echo-form')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigation = (id: string) => {
    setActivePage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (activePage) {
      case 'beyond': return <BeyondPage onBack={() => setActivePage('home')} />;
      case 'ritual': return <RitualPage onBack={() => setActivePage('home')} />;
      case 'silence': return <SilencePage onBack={() => setActivePage('home')} />;
      case 'about-page': return (
        <GenericInfoPage 
          onBack={() => setActivePage('home')}
          title="About Thought Echo"
          subtitle="A Performance of the Infinite"
          icon={<HelpCircle className="text-serenity-purple" size={32} />}
          content={[
            "Thought Echo is a poetic and philosophical space where your thoughts resonate. Using the power of Gemini AI, every thought you share is transformed into a 'Harmonic Echo', creating a visual and emotional gallery of collective consciousness.",
            "We believe that in the digital age, ephemeral thoughts deserve a place of beauty. Our mission is to bridge the gap between human whisper and technological marvel, creating a sanctuary for reflection."
          ]}
        />
      );
      case 'privacy': return (
        <GenericInfoPage 
          onBack={() => setActivePage('home')}
          title="Privacy Policy"
          subtitle="Your Soul, Secured"
          icon={<Shield className="text-serenity-gold" size={32} />}
          content={[
            "Your thoughts are your own. We do not store personal identifiers. Every thought is processed to generate an echo and stored locally in your browser's archive.",
            "We use Google Gemini AI to transform your text, and your data is handled with the highest respect for cosmic anonymity."
          ]}
        />
      );
      case 'contact': return (
        <GenericInfoPage 
          onBack={() => setActivePage('home')}
          title="Connect with Us"
          subtitle="Whisper across the void"
          icon={<Mail className="text-serenity-pink" size={32} />}
          content={[
            "Do you feel a resonance? Have a question about the ritual? We'd love to hear from you.",
            "Reach out to us at cosmic@thoughtecho.art or follow our drift on social platforms."
          ]}
        />
      );
      case 'terms': return (
        <GenericInfoPage 
          onBack={() => setActivePage('home')}
          title="Terms of Resonance"
          subtitle="Sacred Agreements"
          icon={<FileText className="text-blue-400" size={32} />}
          content={[
            "By entering this sanctuary, you agree to respect the collective harmony. Please refrain from using the echo to cast shadows or spread discord.",
            "Thought Echo is provided as an artistic experience. We hope it brings you peace and insight."
          ]}
        />
      );
      default: return (
        <>
          <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 px-6 md:px-12 overflow-hidden">
            <div className="max-w-6xl mx-auto text-center relative z-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2 }}
              >
                <div className="inline-block px-4 py-1.5 sm:px-5 sm:py-2 rounded-full border border-serenity-purple/20 glass text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.4em] sm:tracking-[0.6em] text-serenity-gold mb-8 sm:mb-12 gold-shimmer">
                  An Astral Performance
                </div>
                <h1 className="text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-serif font-bold mb-6 sm:mb-10 text-white leading-[1.1] sm:leading-[0.85] tracking-tighter text-glow">
                  Magic of <br className="hidden sm:block" />
                  <span className="italic font-light text-serenity-purple gold-shimmer block sm:inline">Echoes</span>
                </h1>
                <p className="text-lg sm:text-xl md:text-3xl text-slate-400 max-w-2xl mx-auto mb-10 sm:mb-16 leading-relaxed font-light font-serif italic">
                  "Where whispers are the stars and thoughts are the constellations."
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
                  <motion.button 
                    whileHover={{ y: -8, boxShadow: "0 25px 50px rgba(251, 191, 36, 0.2)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={scrollToForm}
                    className="w-full sm:w-auto px-10 sm:px-14 py-4 sm:py-6 bg-white text-midnight rounded-2xl sm:rounded-[2.5rem] font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[10px] sm:text-[11px] shadow-2xl transition-all"
                  >
                    Enter the Show
                  </motion.button>
                  <motion.button 
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                    className="w-full sm:w-auto px-10 sm:px-14 py-4 sm:py-6 glass border border-white/10 text-white rounded-2xl sm:rounded-[2.5rem] font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[10px] sm:text-[11px] hover:bg-white/5 transition-all"
                  >
                    See Magic
                  </motion.button>
                </div>
              </motion.div>
            </div>
            
            <motion.div 
              animate={{ y: [0, 15, 0], opacity: [0.1, 0.4, 0.1] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 hidden xs:block"
            >
               <div className="w-px h-16 sm:h-32 bg-gradient-to-b from-serenity-purple via-white/50 to-transparent" />
            </motion.div>
          </section>

          <AdWrapper label="Orbital Signal" className="px-4">
            <AdComponent type="display" />
          </AdWrapper>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <AboutSection />
          </motion.div>

          <motion.section 
            className="py-16 sm:py-24 relative"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <div className="max-w-4xl mx-auto px-6">
              <div className="text-center mb-12 sm:mb-16">
                 <h3 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight mb-4">What's your Whisper?</h3>
                 <p className="text-slate-400 font-light italic opacity-60">Let the alchemy begin.</p>
              </div>
              <ShareThought onEchoCreated={handleEchoCreated} />
            </div>
          </motion.section>

          <section id="gallery" className="max-w-7xl mx-auto px-6 sm:px-8 py-20 sm:py-32">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 sm:mb-24 gap-10 sm:gap-12"
            >
              <div className="text-center md:text-left w-full md:w-auto">
                <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.4em] sm:tracking-[0.6em] text-serenity-purple block mb-4 sm:mb-6 text-glow">The Memory constellation</span>
                <h3 className="text-5xl sm:text-6xl md:text-8xl font-serif font-bold text-white tracking-tighter">Your Archive</h3>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsArchiveOpen(!isArchiveOpen)}
                  className="mt-6 sm:mt-8 px-5 sm:px-6 py-3 w-full sm:w-auto glass-purple rounded-xl sm:rounded-2xl border border-serenity-purple/30 flex items-center justify-center sm:justify-start gap-3 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.3em] text-serenity-purple hover:text-white transition-all shadow-magical"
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
                className="cursor-pointer glass-purple px-8 sm:px-12 py-6 sm:py-8 w-full sm:w-auto rounded-3xl sm:rounded-[3rem] border border-serenity-purple/20 shadow-magical relative group overflow-hidden"
              >
                 <div className="absolute inset-0 bg-gradient-to-br from-serenity-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                 <div className="flex flex-col items-center relative z-10">
                   <span className="text-[8px] sm:text-[10px] uppercase tracking-[0.3em] sm:tracking-[0.4em] text-white/40 font-bold mb-2 sm:mb-3">Resonated Souls</span>
                   <span className="text-4xl sm:text-5xl font-serif text-white italic leading-none gold-shimmer">{echoes.length.toString().padStart(3, '0')}</span>
                   <div className="mt-3 sm:mt-4 opacity-30 group-hover:opacity-100 transition-opacity">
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

          <AdWrapper label="Deep Discovery" className="px-4 mb-24">
            <AdComponent type="multiplex" />
          </AdWrapper>
        </>
      );
    }
  };

  return (
    <div className="min-h-screen relative font-sans text-slate-200 selection:bg-serenity-purple/30 overflow-x-hidden flex flex-col">
      <MagicEffects />
      <motion.div style={{ y: nebulaY }}>
        <CosmicBackground />
      </motion.div>
      
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] sm:h-[4px] bg-gradient-to-r from-serenity-purple via-serenity-gold to-serenity-pink z-[100] origin-left shadow-magical"
        style={{ scaleX }}
      />

      <nav className="fixed top-0 w-full z-50 px-4 sm:px-8 py-4 sm:py-6 flex justify-between items-center bg-gradient-to-b from-midnight/90 to-transparent backdrop-blur-md">
        <div onClick={() => handleNavigation('home')} className="cursor-pointer scale-90 sm:scale-100">
          <Logo />
        </div>
        <div className="flex items-center gap-4 sm:gap-12">
          <button 
            onClick={() => {
              if (activePage !== 'home') setActivePage('home');
              setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 100);
            }}
            className="hidden xs:block text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-white/30 hover:text-serenity-purple transition-all"
          >
            The Show
          </button>
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255,255,255,0.2)' }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToForm}
            className="px-5 sm:px-8 py-2 sm:py-2.5 bg-white text-midnight rounded-lg sm:rounded-xl text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] shadow-magical"
          >
            Manifest
          </motion.button>
        </div>
      </nav>

      <main className="relative z-10 flex-grow">
        <AnimatePresence mode="wait">
          <div key={activePage}>
            {renderContent()}
          </div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigation} />
    </div>
  );
};

export default App;

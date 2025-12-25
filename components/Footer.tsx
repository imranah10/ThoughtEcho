
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Github, Twitter, Instagram, Sparkles } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Core Rituals",
      links: [
        { label: "Home", id: "home" },
        { label: "About", id: "about-page" },
        { label: "Contact", id: "contact" }
      ]
    },
    {
      title: "Exploration",
      links: [
        { label: "Beyond", id: "beyond" },
        { label: "Ritual", id: "ritual" },
        { label: "Silence", id: "silence" }
      ]
    },
    {
      title: "Legal Stars",
      links: [
        { label: "Privacy", id: "privacy" },
        { label: "Terms", id: "terms" }
      ]
    }
  ];

  return (
    <footer className="relative mt-auto border-t border-white/5 bg-[#030712]/95 backdrop-blur-3xl pt-16 sm:pt-24 pb-8 sm:pb-12 overflow-hidden">
      {/* Decorative Footer Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-serenity-purple/40 to-transparent shadow-[0_0_40px_rgba(167,139,250,0.2)]" />
      <div className="absolute -top-24 left-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-serenity-purple/5 blur-[100px] sm:blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-y-12 gap-x-8 sm:gap-16 mb-16 sm:mb-20">
          
          {/* Brand Column - Centered on Mobile, Left-aligned on Desktop */}
          <div className="lg:col-span-2 flex flex-col items-center sm:items-start text-center sm:text-left">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              onClick={() => onNavigate('home')} 
              className="mb-6 cursor-pointer inline-block"
            >
              <Logo />
            </motion.div>
            <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed max-w-sm mb-8 italic opacity-80">
              "A performance of the infinite, where every whisper becomes a star in the collective constellation of our consciousness."
            </p>
            <div className="flex gap-4">
              {[Twitter, Instagram, Github].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, color: '#fbbf24', borderColor: 'rgba(251, 191, 36, 0.3)' }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl glass border border-white/5 flex items-center justify-center text-white/30 transition-all duration-300"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation Columns - Stacked on Mobile, Grid on Tablet/Desktop */}
          {footerSections.map((section, idx) => (
            <div key={idx} className="flex flex-col items-center sm:items-start text-center sm:text-left">
              <h4 className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.4em] text-serenity-gold mb-6 sm:mb-8 flex items-center gap-2">
                <Sparkles size={10} className="text-serenity-purple shrink-0" />
                {section.title}
              </h4>
              <ul className="space-y-2 sm:space-y-4 w-full">
                {section.links.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => onNavigate(link.id)}
                      className="w-full sm:w-auto py-2.5 sm:py-0 text-slate-400 text-xs sm:text-sm font-light tracking-wide hover:text-serenity-purple transition-all hover:translate-x-1 flex items-center justify-center sm:justify-start group"
                    >
                      <span className="hidden sm:block w-0 group-hover:w-2 h-px bg-serenity-purple mr-0 group-hover:mr-2 transition-all opacity-0 group-hover:opacity-100" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar - Stacks on Mobile */}
        <div className="border-t border-white/5 pt-10 sm:pt-12 flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.4em] sm:tracking-[0.5em] text-white/10 text-center sm:text-left">
            <div className="flex items-center gap-2">
              <Star size={10} className="text-serenity-gold/40" />
              <span>© {currentYear} Thought <span className="text-serenity-purple/40">Echo</span></span>
            </div>
            <span className="hidden sm:inline opacity-30">•</span>
            <span>Made with <span className="text-serenity-pink/40">❤️</span> in the stars</span>
          </div>
          
          <div className="flex items-center gap-6">
            <motion.div 
              animate={{ opacity: [0.15, 0.4, 0.15] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="text-[7px] sm:text-[8px] font-mono text-white/10 uppercase tracking-[0.2em] sm:tracking-widest"
            >
              Frequency: 432Hz <span className="mx-2">|</span> Status: Aligned
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

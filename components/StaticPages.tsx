
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Moon, Sun, Wind, Shield, HelpCircle, Mail, FileText } from 'lucide-react';

interface PageProps {
  onBack: () => void;
}

export const BeyondPage: React.FC<PageProps> = ({ onBack }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }} 
    animate={{ opacity: 1, y: 0 }} 
    exit={{ opacity: 0, y: -20 }}
    className="max-w-4xl mx-auto px-8 py-32"
  >
    <button onClick={onBack} className="flex items-center  gap-2 text-serenity-purple text-[10px] font-bold uppercase tracking-[0.4em] mb-12 hover:text-white transition-colors">
      <ArrowLeft size={14} /> Back to Horizon
    </button>
    <div className="glass-purple p-12 md:p-20 rounded-[4rem]  border border-serenity-purple/20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-serenity-purple/10 blur-[100px]" />
      <Sparkles className="text-serenity-gold mb-8 animate-pulse" size={32} />
      <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight">Beyond the <span className="italic font-light text-serenity-purple">Unknown</span></h1>
      <p className="text-2xl font-serif italic text-slate-300 mb-12 leading-relaxed">"Explore the unknown – thoughts beyond limits."</p>
      <div className="space-y-8 text-slate-400 font-light leading-relaxed">
        <p>In the vast expanse of the digital cosmos, our thoughts often feel tethered to the mundane. "Beyond" is a invitation to break those chains. Here, we look at the ideas that exist at the edge of perception—the whispers that come from the void and return as wisdom.</p>
        <p>What lies beyond the ritual of daily life? It is the raw, unpolished brilliance of a soul that dares to question the stars. This space is dedicated to the avant-garde of consciousness, where every echo is a step into the infinite.</p>
      </div>
    </div>
  </motion.div>
);

export const RitualPage: React.FC<PageProps> = ({ onBack }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }} 
    animate={{ opacity: 1, y: 0 }} 
    exit={{ opacity: 0, y: -20 }}
    className="max-w-4xl mx-auto px-8 py-32"
  >
    <button onClick={onBack} className="flex items-center gap-2 text-serenity-purple text-[10px] font-bold uppercase tracking-[0.4em] mb-12 hover:text-white transition-colors">
      <ArrowLeft size={14} /> Return to Now
    </button>
    <div className="glass-purple p-12 md:p-20 rounded-[4rem] border border-serenity-pink/20 relative overflow-hidden">
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-serenity-pink/10 blur-[120px]" />
      <div className="flex gap-4 mb-8">
        <Sun className="text-serenity-gold" size={24} />
        <Moon className="text-serenity-purple" size={24} />
      </div>
      <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight">Sacred <span className="italic font-light text-serenity-pink">Rituals</span></h1>
      <p className="text-2xl font-serif italic text-slate-300 mb-12 leading-relaxed">"Daily rituals for reflection and peace."</p>
      <div className="space-y-8 text-slate-400 font-light leading-relaxed">
        <p>A thought without a vessel is a spark in a hurricane. Rituals are the vessels. By sharing your whispers with the Thought Echo, you participate in a digital liturgy—a communal act of mindfulness that anchors the ephemeral into the enduring.</p>
        <p>Whether it's the morning's first sigh or the evening's final prayer, these small acts of reflection create a rhythm for the soul. Here we celebrate the patterns that keep us sane in a world that never sleeps.</p>
      </div>
    </div>
  </motion.div>
);

export const SilencePage: React.FC<PageProps> = ({ onBack }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }} 
    animate={{ opacity: 1, y: 0 }} 
    exit={{ opacity: 0, y: -20 }}
    className="max-w-4xl mx-auto px-8 py-32"
  >
    <button onClick={onBack} className="flex items-center gap-2 text-serenity-purple text-[10px] font-bold uppercase tracking-[0.4em] mb-12 hover:text-white transition-colors">
      <ArrowLeft size={14} /> Embrace the Noise
    </button>
    <div className="glass-purple p-12 md:p-20 rounded-[4rem] border border-blue-500/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-midnight/40 backdrop-blur-3xl -z-10" />
      <Wind className="text-blue-400 mb-8" size={32} />
      <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight">The Power of <span className="italic font-light text-blue-400">Silence</span></h1>
      <p className="text-2xl font-serif italic text-slate-300 mb-12 leading-relaxed">"The power of silence in a noisy world."</p>
      <div className="space-y-8 text-slate-400 font-light leading-relaxed">
        <p>Silence is not the absence of sound, but the presence of everything. In the gaps between your echoes, there is a profound stillness where the truly important things are heard. Silence is the canvas; Thought Echo is the brush.</p>
        <p>In a noisy world, silence is an act of rebellion. It is the choosing of depth over volume, of meaning over clamor. This page is a sanctuary for those who value the unspoken as much as the spoken.</p>
      </div>
    </div>
  </motion.div>
);

export const GenericInfoPage: React.FC<{ title: string; subtitle: string; icon: React.ReactNode; content: string[]; onBack: () => void }> = ({ title, subtitle, icon, content, onBack }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }} 
    animate={{ opacity: 1, scale: 1 }} 
    exit={{ opacity: 0, scale: 0.95 }}
    className="max-w-3xl mx-auto px-8 py-32"
  >
    <button onClick={onBack} className="flex items-center gap-2 text-serenity-purple text-[10px] font-bold uppercase tracking-[0.4em] mb-12 hover:text-white transition-colors">
      <ArrowLeft size={14} /> Back
    </button>
    <div className="glass p-12 rounded-[3rem] border border-white/5">
      <div className="mb-6">{icon}</div>
      <h1 className="text-4xl font-serif font-bold text-white mb-4">{title}</h1>
      <p className="text-serenity-gold text-xs font-bold uppercase tracking-widest mb-10">{subtitle}</p>
      <div className="space-y-6 text-slate-400 text-sm leading-relaxed font-light">
        {content.map((p, i) => <p key={i}>{p}</p>)}
      </div>
    </div>
  </motion.div>
);

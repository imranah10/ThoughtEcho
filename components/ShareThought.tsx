import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Echo } from '../types';
import { generateEchoAI } from '../services/geminiService';
import { Sparkles, Wand2, RefreshCw } from 'lucide-react';
import { INITIAL_ECHOES } from '../utils/dummyData';

interface ShareThoughtProps {
  onEchoCreated: (echo: Echo) => void;
}

const ShareThought: React.FC<ShareThoughtProps> = ({ onEchoCreated }) => {
  const [thought, setThought] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const createRipple = (e: React.MouseEvent | React.FormEvent) => {
    const el = formRef.current;
    if (!el) return;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `0px`;
    ripple.style.top = `0px`;
    el.appendChild(ripple);
    setTimeout(() => ripple.remove(), 800);
  };

  const createFallbackEcho = (userThought: string): Echo => {
    // Robust selection: Sum content char codes to avoid length collisions
    // e.g. "who made GOD" vs "who is your boss" might have same length but different content
    const hash = userThought.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const index = hash % INITIAL_ECHOES.length;
    const template = INITIAL_ECHOES[index];
    
    return {
      id: Math.random().toString(36).substr(2, 6),
      thought: userThought, // Keep user's original thought
      title: template.title, // Use a beautiful pre-written title
      echo: template.echo,   // Use a beautiful pre-written reflection
      resonance: template.resonance,
      timestamp: Date.now(),
      aiMeta: {
        confidence: 0.85,
        processingTime: 50
      }
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!thought.trim() || isGenerating) return;

    createRipple(e);
    setIsGenerating(true);
    setError(null);

    const startTime = Date.now();
    try {
      const result = await generateEchoAI(thought);
      const endTime = Date.now();

      if (result) {
        const newEcho: Echo = {
          id: Math.random().toString(36).substr(2, 6),
          thought: thought,
          title: result.title,
          echo: result.echo,
          resonance: result.resonance,
          timestamp: Date.now(),
          aiMeta: {
            confidence: 0.94 + (Math.random() * 0.05),
            processingTime: endTime - startTime
          }
        };
        onEchoCreated(newEcho);
        setThought('');
      } else {
        // Fallback for empty response
        console.warn("Empty response from Gemini, using fallback.");
        const fallback = createFallbackEcho(thought);
        onEchoCreated(fallback);
        setThought('');
      }
    } catch (err) {
      console.error("Gemini API Error:", err);
      setError("The stars are aligning... Try again in a moment.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRetry = (e: React.MouseEvent) => {
    // Retry effectively just calls submit again if thought is present
    if (thought) {
      handleSubmit(e as any);
    }
  };

  return (
    <div id="echo-form" className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <motion.form 
        ref={formRef}
        onSubmit={handleSubmit}
        className="glass-purple rounded-3xl sm:rounded-[3.5rem] p-8 sm:p-14 relative overflow-hidden group shadow-magical"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="absolute top-0 right-0 w-60 sm:w-80 h-60 sm:h-80 bg-serenity-purple/10 blur-[100px] sm:blur-[120px] rounded-full" />
        
        <div className="relative z-10 mb-6 sm:mb-8">
          <label className="text-[9px] sm:text-[10px] font-bold text-serenity-gold uppercase tracking-[0.4em] sm:tracking-[0.5em] mb-6 sm:mb-8 block gold-shimmer">
            Speak to the Cosmos
          </label>
          <textarea
            value={thought}
            onChange={(e) => setThought(e.target.value)}
            placeholder="Whisper your thought here..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl sm:rounded-[2.5rem] p-6 sm:p-8 text-lg sm:text-xl text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-serenity-purple/30 min-h-[160px] sm:min-h-[200px] transition-all resize-none font-serif leading-relaxed"
            maxLength={500}
          />
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-8">
          <div className="flex flex-col gap-2 w-full sm:w-auto text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-pulse text-serenity-gold' : 'text-serenity-purple'}`} />
              <span className="text-[9px] sm:text-[10px] font-mono text-white/50 tracking-widest uppercase">
                {isGenerating ? 'Transforming Matter...' : 'Astral Alignment: Ready'}
              </span>
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(167, 139, 250, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={!thought.trim() || isGenerating}
            className={`group w-full sm:w-auto px-10 sm:px-12 py-4 sm:py-5 rounded-xl sm:rounded-2xl font-bold transition-all flex items-center justify-center gap-3 text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] ${
              !thought.trim() || isGenerating 
                ? 'bg-white/5 text-white/20 cursor-not-allowed' 
                : 'bg-white text-midnight cursor-pointer shadow-gold-glow'
            }`}
          >
            {isGenerating ? (
              <span className="animate-pulse">Casting Echo...</span>
            ) : (
              <>
                <Wand2 className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                Resonate
              </>
            )}
          </motion.button>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 flex flex-col items-center gap-3"
            >
              <p className="text-[9px] sm:text-[10px] text-rose-300 text-center font-bold uppercase tracking-[0.1em] sm:tracking-[0.2em]">
                {error}
              </p>
              <button
                type="button"
                onClick={handleRetry}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-[9px] sm:text-[10px] text-white/80 transition-colors uppercase tracking-widest"
              >
                <RefreshCw className="w-3 h-3" />
                Try Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.form>
    </div>
  );
};

export default ShareThought;


import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Zap, Globe, MessageCircle, Star } from 'lucide-react';
import AdComponent from './AdComponent';
import AdWrapper from './AdWrapper';

const AboutSection: React.FC = () => {
  const steps = [
    {
      icon: <Star className="w-6 h-6 text-serenity-gold" />,
      title: "The Sanctuary",
      desc: "A free cosmic space where ephemeral whispers find a home and turn into timeless magic."
    },
    {
      icon: <Zap className="w-6 h-6 text-serenity-purple" />,
      title: "The Alchemy",
      desc: "AI listens to your soul, crafting an Echo story that reflects your inner light back to you."
    },
    {
      icon: <Heart className="w-6 h-6 text-serenity-pink" />,
      title: "The Resonance",
      desc: "Feel the peace of being understood. Like talking to a wise friend from across the stars."
    },
    {
      icon: <Globe className="w-6 h-6 text-blue-400" />,
      title: "The Connection",
      desc: "Every echo bridges your heart to someone else's, proving we are never truly alone."
    }
  ];

  return (
    <section id="about" className="py-16 sm:py-24 px-6 sm:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full glass border border-serenity-gold/20 text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-serenity-gold mb-6"
          >
            <Sparkles className="w-3 h-3" />
            Discover the Magic
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl xs:text-4xl sm:text-6xl font-serif font-bold text-white mb-6 tracking-tight text-glow"
          >
            A Journey Through <br className="hidden xs:block" /> <span className="italic font-light text-serenity-purple gold-shimmer">Thought Echo</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-slate-400 text-base sm:text-lg font-light max-w-2xl mx-auto italic leading-relaxed"
          >
            "Where thoughts become wonders and silences become symphonies."
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-6 sm:p-8 rounded-2xl sm:rounded-[3rem] border border-white/5 relative overflow-hidden group hover:border-serenity-purple/30 transition-all duration-500"
            >
              <div className="flex flex-row sm:flex-row gap-4 sm:gap-6 items-start">
                <div className="p-3 sm:p-4 rounded-xl sm:rounded-3xl bg-white/5 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500 shrink-0">
                  {step.icon}
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-white mb-1 sm:mb-2 group-hover:text-serenity-gold transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light opacity-80">
                    {step.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Real In-Article Ad Placement */}
        <AdWrapper label="Inner Reflection" className="mt-16 sm:mt-24">
          <AdComponent type="in-article" />
        </AdWrapper>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 sm:mt-24 text-center"
        >
          <p className="text-lg sm:text-2xl font-serif italic text-white/70 max-w-3xl mx-auto leading-relaxed px-4">
            "Dive in – share your thought and feel the enchantment of a shared universe!"
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('echo-form')?.scrollIntoView({ behavior: 'smooth' })}
            className="mt-8 sm:mt-10 px-8 sm:px-10 py-3 sm:py-4 glass border border-serenity-purple/30 text-serenity-purple text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] rounded-xl sm:rounded-2xl hover:bg-serenity-purple hover:text-white transition-all shadow-magical"
          >
            Begin the Ritual
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

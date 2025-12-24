
import React, { useEffect } from 'react';

type AdType = 'display' | 'in-feed' | 'in-article' | 'multiplex';

interface AdComponentProps {
  type?: AdType;
  slot?: string;
  className?: string;
  layoutKey?: string; // Specific for in-feed ads
}

const AdComponent: React.FC<AdComponentProps> = ({ 
  type = 'display', 
  slot = '0000000000', 
  className = "",
  layoutKey = "" 
}) => {
  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.warn("AdSense push failed:", e);
    }
  }, [type, slot]);

  // AdSense standard configurations based on type
  const getAdProps = () => {
    switch (type) {
      case 'in-feed':
        return {
          'data-ad-format': 'fluid',
          'data-ad-layout-key': layoutKey || '-fb+5w+4e-db+86',
          'data-ad-layout': 'in-article'
        };
      case 'in-article':
        return {
          'data-ad-format': 'fluid',
          'data-ad-layout': 'in-article'
        };
      case 'multiplex':
        return {
          'data-ad-format': 'autorelaxed',
        };
      case 'display':
      default:
        return {
          'data-ad-format': 'auto',
          'data-full-width-responsive': 'true'
        };
    }
  };

  const adProps = getAdProps();

  return (
    <div className={`flex justify-center w-full overflow-hidden ${className}`}>
      <div className="glass-purple border border-white/5 p-4 rounded-[2.5rem] w-full max-w-5xl mx-auto shadow-magical relative overflow-hidden group">
        
        {/* Decorative corner glows */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-serenity-purple/5 blur-3xl rounded-full group-hover:bg-serenity-purple/10 transition-all duration-700" />
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-serenity-gold/5 blur-3xl rounded-full" />
        
        <div className="flex items-center justify-between mb-4 px-2">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-serenity-purple animate-pulse" />
            <span className="text-[7px] text-white/20 uppercase tracking-[0.4em] font-bold">
              Stellar Resonance Space
            </span>
          </div>
          <span className="text-[6px] text-white/10 uppercase tracking-widest font-mono">
            ID: {slot.slice(-4)}
          </span>
        </div>

        <div className="relative z-10 min-h-[100px] flex items-center justify-center bg-white/[0.01] rounded-2xl border border-white/5 overflow-hidden">
          <ins className="adsbygoogle"
               style={{ 
                 display: 'block', 
                 width: '100%',
                 textAlign: 'center',
                 minHeight: type === 'multiplex' ? '250px' : '90px',
               }}
               data-ad-client="ca-pub-0000000000000000"
               data-ad-slot={slot}
               {...adProps}></ins>
        </div>

        <div className="flex justify-center mt-3">
           <span className="text-[6px] text-white/5 uppercase tracking-[0.3em] font-light">
             Partnering with the Infinite
           </span>
        </div>
      </div>
    </div>
  );
};

export default AdComponent;

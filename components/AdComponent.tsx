
import React, { useEffect } from 'react';

type AdType = 'display' | 'in-feed' | 'in-article' | 'multiplex';

interface AdComponentProps {
  type?: AdType;
  slot?: string;
  className?: string;
}

const AdComponent: React.FC<AdComponentProps> = ({ 
  type = 'display', 
  slot = '0000000000', 
  className = "" 
}) => {
  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.warn("AdSense push failed:", e);
    }
  }, []);

  // AdSense standard configurations
  const config = {
    'display': { format: 'auto', layout: undefined },
    'in-feed': { format: 'fluid', layout: 'in-article' },
    'in-article': { format: 'fluid', layout: 'in-article' },
    'multiplex': { format: 'autorelaxed', layout: undefined }
  }[type];

  return (
    <div className={`flex justify-center w-full overflow-hidden ${className}`}>
      <div className="glass-purple border border-white/5 p-4 rounded-[2.5rem] w-full max-w-5xl mx-auto shadow-magical relative overflow-hidden group">
        {/* Subtle Decorative Glows */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-serenity-purple/5 blur-3xl rounded-full" />
        
        <div className="text-[7px] text-white/10 uppercase tracking-[0.5em] text-center mb-4 font-bold">
          Stellar Resonance Space
        </div>

        <ins className="adsbygoogle"
             style={{ 
               display: 'block', 
               minWidth: '250px', 
               minHeight: type === 'multiplex' ? '250px' : '90px',
               textAlign: 'center'
             }}
             data-ad-client="ca-pub-0000000000000000"
             data-ad-slot={slot}
             data-ad-format={config.format}
             data-ad-layout={config.layout}
             data-full-width-responsive="true"></ins>

        <div className="text-[6px] text-white/5 uppercase tracking-widest text-center mt-4">
          Partner Whispers
        </div>
      </div>
    </div>
  );
};

export default AdComponent;

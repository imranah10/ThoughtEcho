
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const MagicEffects: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Background Magical Orbs
    const orbs = containerRef.current.querySelectorAll('.magic-orb');
    orbs.forEach((orb) => {
      gsap.to(orb, {
        x: 'random(-100, 100)',
        y: 'random(-100, 100)',
        duration: 'random(10, 20)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    // Particle Burst Utility (accessible globally via event)
    const burstParticles = (x: number, y: number, color: string) => {
      for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'star-particle';
        p.style.left = `${x}px`;
        p.style.top = `${y}px`;
        p.style.width = `${Math.random() * 4 + 2}px`;
        p.style.height = p.style.width;
        p.style.backgroundColor = color;
        p.style.boxShadow = `0 0 10px ${color}`;
        document.body.appendChild(p);

        gsap.to(p, {
          x: (Math.random() - 0.5) * 200,
          y: (Math.random() - 0.5) * 200,
          opacity: 0,
          scale: 0,
          duration: Math.random() * 1 + 0.5,
          onComplete: () => p.remove(),
        });
      }
    };

    const handleMagicClick = (e: MouseEvent) => {
      burstParticles(e.clientX, e.clientY, '#fbbf24');
    };

    window.addEventListener('click', handleMagicClick);
    return () => window.removeEventListener('click', handleMagicClick);
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Deep Floating Orbs */}
      <div className="magic-orb absolute top-1/4 left-1/4 w-[30vw] h-[30vw] bg-serenity-purple/10 rounded-full blur-[120px]" />
      <div className="magic-orb absolute top-3/4 left-1/2 w-[40vw] h-[40vw] bg-serenity-pink/5 rounded-full blur-[150px]" />
      <div className="magic-orb absolute bottom-1/4 right-1/4 w-[25vw] h-[25vw] bg-serenity-gold/10 rounded-full blur-[100px]" />
      
      {/* Constellation Grid Overlay (Very Subtle) */}
      <svg className="absolute inset-0 w-full h-full opacity-5">
        <pattern id="constellation" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="white" />
          <line x1="2" y1="2" x2="50" y2="50" stroke="white" strokeWidth="0.5" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#constellation)" />
      </svg>
    </div>
  );
};

export default MagicEffects;

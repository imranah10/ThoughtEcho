
import React, { useMemo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CosmicBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Generate unique floating orbs
  const orbs = useMemo(() => {
    const colors = [
      'rgba(167, 139, 250, 0.1)', // Purple
      'rgba(244, 114, 182, 0.08)', // Pink
      'rgba(251, 191, 36, 0.06)',  // Gold
      'rgba(59, 130, 246, 0.08)',  // Blue
    ];
    return Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 100 + Math.random() * 400,
      duration: 20 + Math.random() * 30,
      background: colors[i % colors.length],
      parallax: 15 + Math.random() * 45,
    }));
  }, []);

  // Stars - Multi-layered starfield for depth and drift
  const starLayers = useMemo(() => {
    const generateLayer = (count: number, baseTwinkle: number) => 
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 1.5 + 0.5,
        twinkleDuration: baseTwinkle + Math.random() * 4,
        twinkleDelay: Math.random() * 5,
      }));

    return [
      generateLayer(70, 3), // Faster, closer stars
      generateLayer(50, 5), // Slower, distant stars
    ];
  }, []);

  // Shooting Stars
  const shootingStars = useMemo(() => {
    return Array.from({ length: 3 }).map((_, i) => ({
      id: i,
      x: Math.random() * 80,
      y: Math.random() * 50,
      delay: Math.random() * 15,
    }));
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full bg-[#030712] overflow-hidden pointer-events-none -z-10">
      
      {/* 1. Nebula Clouds - Refined pulsing and layered movement */}
      <div className="absolute inset-0 mix-blend-screen overflow-hidden">
        {/* Deep background haze */}
        <div className="absolute inset-0 bg-[#020617]" />
        
        {/* Pulsing Purple Nebula Layer */}
        <div className="absolute -inset-[50%] animate-nebula-slow animate-nebula-pulse bg-[radial-gradient(circle_at_20%_30%,rgba(167,139,250,0.2),transparent_50%)]" />
        
        {/* Pulsing Pink Nebula Layer */}
        <div className="absolute -inset-[50%] animate-nebula-slow animate-nebula-pulse bg-[radial-gradient(circle_at_70%_70%,rgba(244,114,182,0.15),transparent_50%)]" style={{ animationDelay: '-10s', animationDuration: '35s' }} />
        
        {/* Central Dynamic Depth Orb */}
        <div className="absolute -inset-[50%] animate-nebula-pulse bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_60%)] blur-[150px]" style={{ animationDelay: '-5s' }} />
      </div>

      {/* 2. Gentle Starfield Drift Layers */}
      <div className="absolute inset-0 animate-star-drift opacity-50 overflow-hidden">
        {starLayers[0].map((star) => (
          <div
            key={`layer1-${star.id}`}
            className="star"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              '--twinkle-duration': `${star.twinkleDuration}s`,
              '--twinkle-delay': `${star.twinkleDelay}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>
      
      <div className="absolute inset-0 animate-star-drift opacity-30 overflow-hidden" style={{ animationDirection: 'alternate-reverse', animationDuration: '180s' }}>
        {starLayers[1].map((star) => (
          <div
            key={`layer2-${star.id}`}
            className="star"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size * 0.8}px`,
              height: `${star.size * 0.8}px`,
              background: '#a78bfa',
              '--twinkle-duration': `${star.twinkleDuration}s`,
              '--twinkle-delay': `${star.twinkleDelay}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* 3. Occasional Shooting Stars */}
      <div className="absolute inset-0">
        {shootingStars.map((ss) => (
          <div
            key={`ss-${ss.id}`}
            className="absolute animate-shooting-star"
            style={{
              left: `${ss.x}%`,
              top: `${ss.y}%`,
              width: '120px',
              height: '1px',
              background: 'linear-gradient(90deg, #fff, transparent)',
              animationDelay: `${ss.delay}s`,
            }}
          />
        ))}
      </div>

      {/* 4. Top Aurora Flow */}
      <div className="absolute top-0 left-0 right-0 h-[70vh] overflow-hidden opacity-20">
        <div className="absolute -top-[30%] -left-[20%] w-[140%] h-full bg-gradient-to-r from-emerald-500/10 via-serenity-purple/20 to-serenity-pink/10 blur-[150px] animate-aurora" />
      </div>

      {/* 5. Interactive Floating Orbs with Mouse Influence */}
      {orbs.map((orb) => {
        const moveX = (mousePos.x - 0.5) * orb.parallax;
        const moveY = (mousePos.y - 0.5) * orb.parallax;

        return (
          <motion.div
            key={orb.id}
            animate={{
              x: moveX,
              y: moveY,
            }}
            transition={{ type: 'spring', stiffness: 15, damping: 50 }}
            className="absolute rounded-full animate-pulse-glow"
            style={{
              left: `${orb.x}%`,
              top: `${orb.y}%`,
              width: orb.size,
              height: orb.size,
              background: orb.background,
            }}
          />
        );
      })}

      {/* 6. Vignette & Subtle Stardust Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(3,7,18,0.7)_100%)]" />
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay" />
    </div>
  );
};

export default CosmicBackground;

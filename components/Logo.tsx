
import React from 'react';

const Logo: React.FC = () => {
  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="relative w-10 h-10 flex items-center justify-center">
        <span className="text-2xl filter drop-shadow-[0_0_8px_rgba(251,191,36,0.6)] group-hover:scale-110 transition-transform duration-500">
          🌙
        </span>
        <div className="absolute -right-1 top-1 text-xs opacity-40 group-hover:opacity-100 transition-opacity">
          ↝
        </div>
      </div>
      <span className="text-xl font-serif font-bold tracking-tight text-white group-hover:text-glow transition-all">
        Thought <span className="text-serenity-purple italic font-light">Echo</span>
      </span>
    </div>
  );
};

export default Logo;

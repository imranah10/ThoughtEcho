
import seedrandom from 'seedrandom';

export const generateChainId = (thought: string): string => {
  const rng = seedrandom(thought);
  return Math.floor(rng() * 1000000).toString(16).padStart(6, '0');
};

export const generateUniqueId = (thought: string): string => {
  const rng = seedrandom(thought + Date.now());
  return 'id-' + Math.random().toString(36).substr(2, 9) + '-' + Math.floor(rng() * 10000);
};

export const getMoodColor = (mood: string): string => {
  const moodMap: Record<string, string> = {
    'Hopeful': 'text-emerald-400',
    'Melancholy': 'text-blue-400',
    'Serene': 'text-cyan-400',
    'Fierce': 'text-rose-400',
    'Mystical': 'text-purple-400',
    'Solitude': 'text-indigo-400',
    'Wisdom': 'text-amber-400',
  };
  return moodMap[mood] || 'text-aether-400';
};

export const getMoodGradient = (mood: string): string => {
  const gradientMap: Record<string, string> = {
    'Hopeful': 'from-emerald-500/20 to-transparent',
    'Melancholy': 'from-blue-500/20 to-transparent',
    'Serene': 'from-cyan-500/20 to-transparent',
    'Fierce': 'from-rose-500/20 to-transparent',
    'Mystical': 'from-purple-500/20 to-transparent',
    'Solitude': 'from-indigo-500/20 to-transparent',
    'Wisdom': 'from-amber-500/20 to-transparent',
  };
  return gradientMap[mood] || 'from-aether-500/20 to-transparent';
};


export interface Product {
  id: string;
  title: string;
  desc: string;
  keywords: string[];
  link: string;
  emoji: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    title: "The Power of Now",
    desc: "A timeless guide to finding peace and living in the present moment.",
    keywords: ["lonely", "peace", "mindfulness", "now", "present", "anxiety", "worry"],
    link: "https://amazon.in/placeholder1",
    emoji: "⏳"
  },
  {
    id: "p2",
    title: "Atomic Habits",
    desc: "Transform your life by making tiny changes that lead to remarkable results.",
    keywords: ["motivation", "goals", "change", "habit", "routine", "growth", "better"],
    link: "https://amazon.in/placeholder2",
    emoji: "⚛️"
  },
  {
    id: "p3",
    title: "Cosmos",
    desc: "Explore the vast wonders of the universe and our place within the stars.",
    keywords: ["stars", "cosmic", "wonder", "universe", "space", "astronomy", "sky"],
    link: "https://amazon.in/placeholder3",
    emoji: "🌌"
  },
  {
    id: "p4",
    title: "Big Magic",
    desc: "Unlock your creative potential and live a life driven by curiosity.",
    keywords: ["creative", "inspiration", "art", "writing", "music", "fear", "magic"],
    link: "https://amazon.in/placeholder4",
    emoji: "🎨"
  },
  {
    id: "p5",
    title: "Daily Stoic Journal",
    desc: "A structured space for daily reflection and ancient wisdom.",
    keywords: ["journal", "daily", "thoughts", "writing", "stoic", "philosophy", "morning"],
    link: "https://amazon.in/placeholder5",
    emoji: "📓"
  },
  {
    id: "p6",
    title: "Mindfulness Guide",
    desc: "Practical techniques to reduce stress and find your inner calm.",
    keywords: ["stress", "meditation", "calm", "anxious", "rest", "breathe", "quiet"],
    link: "https://amazon.in/placeholder6",
    emoji: "🧘"
  },
  {
    id: "p7",
    title: "The Alchemist",
    desc: "A magical story about following your heart and fulfilling your destiny.",
    keywords: ["dreams", "journey", "fate", "travel", "heart", "legend", "destiny"],
    link: "https://amazon.in/placeholder7",
    emoji: "🏜️"
  },
  {
    id: "p8",
    title: "Sapiens",
    desc: "A brief history of humankind and how we connected to create the world.",
    keywords: ["humanity", "history", "connection", "people", "evolution", "society", "earth"],
    link: "https://amazon.in/placeholder8",
    emoji: "🌍"
  },
  {
    id: "p9",
    title: "Quiet: Power of Introverts",
    desc: "Celebrate the hidden strengths of solitude and the power of listening.",
    keywords: ["introvert", "solitude", "alone", "quiet", "silence", "listening", "shy"],
    link: "https://amazon.in/placeholder9",
    emoji: "🤫"
  },
  {
    id: "p10",
    title: "Universe in a Nutshell",
    desc: "Deep insights into the laws that govern our mysterious existence.",
    keywords: ["universe", "science", "exploration", "physics", "time", "black hole", "existence"],
    link: "https://amazon.in/placeholder10",
    emoji: "🔭"
  }
];

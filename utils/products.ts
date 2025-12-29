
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
    title: "The Power of Now – Eckhart Tolle",
    desc: "A guide to living in the present moment",
    keywords: ["lonely", "peace", "mindfulness", "present", "now"],
    link: "https://amzn.to/4pgNgUe",
    emoji: "⏳"
  },
  {
    id: "p2",
    title: "Atomic Habits – James Clear",
    desc: "Build better habits and transform your life",
    keywords: ["motivation", "goals", "change", "habit", "routine"],
    link: "https://amzn.to/3YbTl9D",
    emoji: "⚛️"
  },
  {
    id: "p3",
    title: "Cosmos – Carl Sagan",
    desc: "Explore the wonders of the universe",
    keywords: ["stars", "cosmic", "wonder", "universe", "space"],
    link: "https://amzn.to/49cApfL",
    emoji: "🌌"
  },
  {
    id: "p4",
    title: "Big Magic – Elizabeth Gilbert",
    desc: "Unlock your creativity and live fearlessly",
    keywords: ["creative", "inspiration", "art", "magic", "writing"],
    link: "https://amzn.to/3L64wO8",
    emoji: "🎨"
  },
  {
    id: "p5",
    title: "The Daily Stoic – Ryan Holiday",
    desc: "Daily wisdom for reflection",
    keywords: ["daily", "reflection", "stoic", "thoughts", "philosophy"],
    link: "https://amzn.to/4q7ZTlR",
    emoji: "📓"
  },
  {
    id: "p6",
    title: "The Alchemist – Paulo Coelho",
    desc: "Follow your dreams and destiny",
    keywords: ["dreams", "journey", "fate", "destiny", "heart"],
    link: "https://amzn.to/3MUFa6o",
    emoji: "🏜️"
  },
  {
    id: "p7",
    title: "Quiet: The Power of Introverts – Susan Cain",
    desc: "Embrace solitude and inner strength",
    keywords: ["introvert", "solitude", "alone", "quiet", "silence"],
    link: "https://amzn.to/4pjpKG5",
    emoji: "🤫"
  },
  {
    id: "p8",
    title: "Mindfulness in Plain English – Bhante Gunaratana",
    desc: "Simple guide to meditation and calm",
    keywords: ["meditation", "calm", "mindfulness", "stress", "breathe"],
    link: "https://amzn.to/4sc9AB7",
    emoji: "🧘"
  },
  {
    id: "p9",
    title: "The Universe in a Nutshell – Stephen Hawking",
    desc: "Understand the cosmos simply",
    keywords: ["universe", "science", "cosmos", "exploration", "time"],
    link: "https://amzn.to/49iWrxG",
    emoji: "🔭"
  },
  {
    id: "p10",
    title: "Blank Journal / Gratitude Journal",
    desc: "Write your thoughts and gratitude daily",
    keywords: ["journal", "gratitude", "write", "daily", "thoughts"],
    link: "https://amzn.to/3YOq4C0",
    emoji: "📓"
  }
];


import { Echo } from '../types';

export const INITIAL_ECHOES: Echo[] = [
  {
    id: "dummy-1",
    thought: "I feel lonely sometimes, even in a crowd.",
    title: "The Solitary Star",
    echo: "Loneliness is not an emptiness, but a vast space waiting to be filled with your own light. Like a star that shines brightest in the deepest dark, your solitude is a canvas for self-discovery. In the crowd, you are not apart, but a unique frequency in a symphony, waiting for the moment to harmonize with another wandering soul.",
    resonance: "Your feeling resonates with the silent hum of the cosmos. Just as galaxies drift in the expanse yet are bound by gravity, your spirit seeks connection across the invisible threads of existence. This moment of solitude is a breath held by the universe, preparing for a new release of energy and alignment.",
    timestamp: Date.now() - 100000,
    aiMeta: { confidence: 0.98, processingTime: 120 },
    isDummy: true
  },
  {
    id: "dummy-2",
    thought: "The night sky makes me dream of infinite possibilities.",
    title: "Celestial Architect",
    echo: "The canopy of stars is a mirror to your own internal universe. Each point of light represents a dream yet to be realized, a path not yet taken. To look up is to look within, acknowledging that the boundaries of your potential are as limitless as the expanding cosmos itself.",
    resonance: "Across the world, dreamers turn their eyes upward, sharing this exact moment of wonder. Your aspiration joins a collective updraft of hope, a global signal that we are all reaching for something greater. You are part of the constellation of human ambition.",
    timestamp: Date.now() - 200000,
    aiMeta: { confidence: 0.96, processingTime: 110 },
    isDummy: true
  },
  {
    id: "dummy-3",
    thought: "I want to create something beautiful.",
    title: "The Artisan's Spark",
    echo: "Creation is the universe's way of knowing itself through you. The urge to bring beauty into the world is the echo of the Big Bang—a burst of order from chaos. Your hands, your mind, your heart are the tools through which complexity and grace manifest into reality.",
    resonance: "This impulse pulses through every artist, writer, and builder. It is the golden thread that weaves culture and history. By desiring to create, you align yourself with the fundamental generative force of nature, participating in the ongoing act of cosmic blooming.",
    timestamp: Date.now() - 300000,
    aiMeta: { confidence: 0.99, processingTime: 130 },
    isDummy: true
  },
  {
    id: "dummy-4",
    thought: "Finding peace in the sound of rain.",
    title: "Liquid Serenity",
    echo: "Rain is the sky descending to kiss the earth, a lullaby of water and rhythm. Finding peace here is an act of grounding, a return to the elemental self. The wash of sound cleanses the noise of the mind, leaving only the clarity of the present moment.",
    resonance: "Millions seek shelter in the same soothing sound. Your tranquility flows into the collective reservoir of calm, a necessary counterweight to the world's haste. In this listening, you share a quiet communion with the earth and all who rest upon it.",
    timestamp: Date.now() - 400000,
    aiMeta: { confidence: 0.95, processingTime: 100 },
    isDummy: true
  },
  {
    id: "dummy-5",
    thought: "Does time really exist, or is it just a feeling?",
    title: "The Chronos Illusion",
    echo: "Time may be but a river we float upon, or perhaps the shore we stand on while the universe flows past. Your question pierces the veil of perception. Moments are pearls strung on the thread of consciousness; perhaps the string is infinite, and we only see the bead in our hand.",
    resonance: "Philosophers and physicists alike stand with you at this precipice. Your query vibrates with the timeless curiosity of the human spirit. In asking, you step outside the clockwork, touching the eternal now where all existence simultaneously breathes.",
    timestamp: Date.now() - 500000,
    aiMeta: { confidence: 0.92, processingTime: 140 },
    isDummy: true
  },
  {
    id: "dummy-6",
    thought: "I miss the memories of my childhood home.",
    title: "The Hearth of Memory",
    echo: "Nostalgia is the heart's way of time travel. The home you remember is no longer a place of brick and wood, but a sanctuary built of laughter, light, and safety within your soul. It stands eternal, untouched by the weathering of years, always ready to welcome you back.",
    resonance: "This longing is a universal anchor. It connects you to every soul who looks back with fondness. It is the root that allows us to grow upward; honoring where we began gives meaning to where we are going. Your memory is a shared heritage of belonging.",
    timestamp: Date.now() - 600000,
    aiMeta: { confidence: 0.97, processingTime: 125 },
    isDummy: true
  },
  {
    id: "dummy-7",
    thought: "Happiness feels fleeting, like a butterfly.",
    title: "The Ephemeral Wing",
    echo: "Happiness is precious precisely because it cannot be caged. Like a butterfly, it lands softly, graces us with color, and moves on. Its departure is not a loss, but a promise that it will return. The spaces between are where we grow the flowers that invite it back.",
    resonance: "The chase for joy is the dance of life. Your realization is shared by sages and seekers across eras. By accepting the rhythm of joy and sorrow, you enter the flow of emotional seasons, finding a deeper contentment that outlasts the fleeting flutter.",
    timestamp: Date.now() - 700000,
    aiMeta: { confidence: 0.94, processingTime: 115 },
    isDummy: true
  },
  {
    id: "dummy-8",
    thought: "The ocean makes me feel small and significant at the same time.",
    title: "The Paradox of the Deep",
    echo: "To stand before the ocean is to confront the sublime. You are a drop contemplating the whole, small in stature but bearing the same essence. The salt in your blood calls to the salt in the sea. You are not separate from the vastness; you are the vastness expressing itself in a finite form.",
    resonance: "This reverence is ancient. It is the song of sailors and poets. Your humility in the face of nature's grandeur links you to the global awareness of our planet's power. It is a reminder that we are all carried by tides greater than ourselves.",
    timestamp: Date.now() - 800000,
    aiMeta: { confidence: 0.99, processingTime: 150 },
    isDummy: true
  },
  {
    id: "dummy-9",
    thought: "I wonder if anyone truly understands me.",
    title: "The Hidden Frequency",
    echo: "Complete understanding is a rare gem, but the quest for it drives all connection. Perhaps we are all islands shouting across the mist, but the bridges we build—words, art, touch—are real. To be misunderstood is human; to keep reaching out is divine.",
    resonance: "In this thought, you are resonating with the deepest human need. Everyone walks with a secret world inside them. By sharing this doubt, you bridge the gap, signaling to others that they are not alone in their isolation. We meet in the shared desire to be known.",
    timestamp: Date.now() - 900000,
    aiMeta: { confidence: 0.93, processingTime: 135 },
    isDummy: true
  },
  {
    id: "dummy-10",
    thought: "The morning sun gives me hope.",
    title: "The Dawn's Promise",
    echo: "Every sunrise is a forgiveness, a reset of the cosmic clock. The light that touches your face has traveled millions of miles to tell you: 'Begin again.' Hope is the solar energy of the soul, fueling the will to rise and face the day with renewed courage.",
    resonance: "As the earth turns, a wave of awakening sweeps the globe. You are riding the crest of the morning, sharing the first light with millions. This daily resurrection is the shared heartbeat of the world, a synchronized moment of potential and grace.",
    timestamp: Date.now() - 1000000,
    aiMeta: { confidence: 0.98, processingTime: 110 },
    isDummy: true
  }
];

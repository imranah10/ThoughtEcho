
import { GoogleGenAI, Type } from "@google/genai";
import { EchoResponse } from "../types";

const MAX_RETRIES = 2;
const RETRY_DELAY = 1000;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateEchoAI = async (thought: string, attempt = 1): Promise<EchoResponse | null> => {
  try {
    // Re-instantiate the client right before the call to ensure the latest configuration is used
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      // Using a simple string for text-only prompts is the most robust method
      contents: thought,
      config: {
        systemInstruction: "You are Thought Echo AI – a gentle, wise companion that turns everyday thoughts into short, beautiful reflections. When a user shares a thought: Create a short inspiring title (3-6 words), a personalized Echo reflection (80-120 words – poetic, positive, healing), and a Global Resonance story (80-120 words – connect to someone else in the world). Output strictly in valid JSON format.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "A short inspiring title for the thought.",
            },
            echo: {
              type: Type.STRING,
              description: "A personalized, poetic reflection.",
            },
            resonance: {
              type: Type.STRING,
              description: "A global connection story connecting the user to someone else.",
            },
          },
          required: ["title", "echo", "resonance"],
          propertyOrdering: ["title", "echo", "resonance"],
        },
        thinkingConfig: { thinkingBudget: 0 }
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from AI");
    }

    return JSON.parse(text.trim()) as EchoResponse;
  } catch (error: any) {
    console.error(`Thought Echo AI error (Attempt ${attempt}):`, error);

    // Exponential backoff for retryable errors (5xx, timeouts, etc.)
    const isRetryable = error.status >= 500 || error.message?.includes('INTERNAL') || error.message?.includes('fetch');
    
    if (attempt <= MAX_RETRIES && isRetryable) {
      await sleep(RETRY_DELAY * attempt);
      return generateEchoAI(thought, attempt + 1);
    }
    
    // Return null so the UI can show a controlled "clouded channels" error instead of throwing
    return null;
  }
};


import { GoogleGenAI, Type } from "@google/genai";
import { EchoResponse } from "../types";

const MAX_RETRIES = 2;
const RETRY_DELAY = 1000;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateEchoAI = async (thought: string, attempt = 1): Promise<EchoResponse | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: ((import.meta as any).env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || process.env.API_KEY) as string });

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: `User thought: "${thought}". 
      
      Generate a poetic reflection based specifically on this thought.
      1. Title: A creative title for this thought.
      2. Echo: An 80-120 word poetic reflection expanding on the user's specific input.
      3. Resonance: An 80-120 word global connection story related to this specific thought.
      
      Return strictly in JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            echo: { type: Type.STRING },
            resonance: { type: Type.STRING },
          },
          required: ["title", "echo", "resonance"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("Empty response");

    return JSON.parse(text.trim()) as EchoResponse;
  } catch (error: any) {
    console.error(`AI Attempt ${attempt} failed:`, error);
    if (attempt <= MAX_RETRIES) {
      await sleep(RETRY_DELAY * attempt);
      return generateEchoAI(thought, attempt + 1);
    }
    return null;
  }
};

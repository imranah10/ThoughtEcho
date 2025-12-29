
import { GoogleGenAI, Type } from "@google/genai";
import { EchoResponse } from "../types";

const MAX_RETRIES = 2;
const RETRY_DELAY = 1000;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateEchoAI = async (thought: string, attempt = 1): Promise<EchoResponse | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User thought: "${thought}"`,
      config: {
        systemInstruction: "You are Thought Echo AI. Create a short title, a poetic reflection (80-120 words), and a global connection story (80-120 words). Return strictly in JSON format.",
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

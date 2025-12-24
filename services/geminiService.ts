
import { GoogleGenAI, Type } from "@google/genai";
import { EchoResponse } from "../types";

const MAX_RETRIES = 2;
const RETRY_DELAY = 1500;

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const generateEchoAI = async (thought: string, attempt = 1): Promise<EchoResponse | null> => {
  // Re-instantiate the client right before the call to ensure the latest configuration and API key are used
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      // Using an explicit parts structure often helps resolve parsing/internal errors in preview models
      contents: [{ role: "user", parts: [{ text: thought }] }],
      config: {
        systemInstruction: `You are Thought Echo AI – a gentle, wise companion that turns everyday thoughts into short, beautiful reflections.

When a user shares a thought:
- Create a short inspiring title (3-6 words)
- A personalized Echo reflection (80-120 words – poetic, positive, healing)
- A Global Resonance story (80-120 words – connect to someone else in the world)

Output strictly in valid JSON format according to the provided schema.`,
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
        // Explicitly disabling thinking can stabilize requests that otherwise encounter internal timeouts or reasoning errors
        thinkingConfig: { thinkingBudget: 0 }
      },
    });

    // Access the text property directly (not as a method)
    const text = response.text;
    if (!text) {
      throw new Error("Gemini returned an empty response body.");
    }

    const result = JSON.parse(text.trim());
    return result as EchoResponse;
  } catch (error: any) {
    console.error(`Thought Echo AI error (Attempt ${attempt}/${MAX_RETRIES + 1}):`, error);

    // 500 errors and general INTERNAL errors are often transient. 
    // Implementing a retry logic helps handle these temporary server-side snags gracefully.
    const isRetryableError = error.status === 500 || error.message?.includes('INTERNAL') || error.message?.includes('500');
    if (attempt <= MAX_RETRIES && isRetryableError) {
      await sleep(RETRY_DELAY * attempt);
      return generateEchoAI(thought, attempt + 1);
    }
    
    return null;
  }
};

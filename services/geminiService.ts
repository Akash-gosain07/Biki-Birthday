
import { GoogleGenAI, Type } from "@google/genai";
import { BirthdayMessage } from "../types.ts";

const getApiKey = () => {
  if (typeof process !== 'undefined' && process.env && process.env.API_KEY) {
    return process.env.API_KEY;
  }
  return "";
};

export async function generateBirthdayMessage(name: string): Promise<BirthdayMessage> {
  const apiKey = getApiKey();
  
  // If no API key, return a fallback immediately to avoid hanging or crashing
  if (!apiKey) {
    return {
      title: `Happy Birthday, ${name}!`,
      poem: "Another year of greatness, another year of fun,\nYou're truly spectacular, second to none!\nMay your day be bright and your smile stay wide,\nWith joy and success as your ultimate guide!",
      wishes: ["Have a blast!", "Stay awesome!", "To many more!"]
    };
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a heartfelt, modern, and fun birthday greeting for my friend ${name}. Include a catchy title, a 4-line rhyming poem, and 3 unique, cool birthday wishes.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            poem: { type: Type.STRING },
            wishes: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["title", "poem", "wishes"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Gemini API Error:", e);
    return {
      title: `Happy Birthday, ${name}!`,
      poem: "Another year of greatness, another year of fun,\nYou're truly spectacular, second to none!\nMay your day be bright and your smile stay wide,\nWith joy and success as your ultimate guide!",
      wishes: ["Have a blast!", "Stay awesome!", "To many more!"]
    };
  }
}

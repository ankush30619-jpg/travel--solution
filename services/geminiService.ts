
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getTravelAssistantResponse = async (userMessage: string, history: { role: 'user' | 'model'; parts: { text: string }[] }[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: `You are an expert travel assistant for 'Travel Solutions'. 
        You help users find their dream vacation. Be friendly, luxurious in tone, and helpful. 
        If they ask for suggestions, mention popular places like Maldives, Bali, Santorini, or Dubai. 
        Always provide helpful context about the destinations. 
        Keep responses concise but engaging. Use markdown for formatting.`,
        tools: [{ googleSearch: {} }],
      },
    });

    return {
      text: response.text || "I'm sorry, I couldn't process that request right now.",
      links: response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
        title: chunk.web?.title || 'Learn more',
        uri: chunk.web?.uri || '#'
      })).filter((link: any) => link.uri !== '#') || []
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { text: "I'm experiencing some technical difficulties. Please try again later.", links: [] };
  }
};

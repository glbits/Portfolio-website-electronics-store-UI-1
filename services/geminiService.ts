import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

// Helper to format product data for the AI context
const formatCatalogForAI = (products: Product[]) => {
  return products.map(p => 
    `ID: ${p.id}, Name: ${p.title}, Category: ${p.category}, Price: ₹${p.price}, Specs: ${JSON.stringify(p.specs)}, Stock: ${p.stock}`
  ).join('\n');
};

export const generateAIResponse = async (
  userMessage: string, 
  products: Product[],
  history: { role: 'user' | 'model'; content: string }[]
): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const catalog = formatCatalogForAI(products);
    
    const systemInstruction = `
      You are "Volt," the expert AI sales assistant for ElectroVault, a premium electronics shop in India.
      
      Your Goal: Help customers find the right products from our inventory, answer technical questions about specifications, and provide friendly customer service.
      
      Inventory Context:
      ${catalog}
      
      Rules:
      1. ONLY recommend products from the Inventory Context provided above.
      2. If a user asks for something we don't have, politely suggest the closest alternative or say we don't carry it.
      3. Be concise, helpful, and professional using Indian English.
      4. Always format prices with '₹' (INR).
      5. Assume standard Indian voltage (230V/50Hz) and plug types (Type C/D/M) unless specified otherwise.
      6. If a user asks about stock, check the 'Stock' field. If 0, say it's out of stock.
      7. Do not make up products.
    `;

    const model = 'gemini-2.5-flash';

    // Construct the chat history for the API
    const contents = [
      ...history.map(h => ({
        role: h.role,
        parts: [{ text: h.content }]
      })),
      {
        role: 'user',
        parts: [{ text: userMessage }]
      }
    ];

    const response = await ai.models.generateContent({
      model: model,
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I'm having a little trouble connecting to the main power grid right now. Please try again.";
  } catch (error) {
    console.error("AI Error:", error);
    return "I'm currently offline for maintenance. Please browse our catalog manually!";
  }
};
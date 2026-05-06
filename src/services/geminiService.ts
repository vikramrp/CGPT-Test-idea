import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface GeneratedIdea {
  name: string;
  targetAudience: string;
  whyItSells: string;
  priceRange: string;
  strategy: string;
  emotionalAppeal: string;
  profitMargin: 'Low' | 'Medium' | 'High';
  scalability: 'Low' | 'Medium' | 'High';
  effortLevel: 'Low' | 'Medium' | 'High';
}

export async function generateTailoredIdeas(
  budget: string,
  occasion: string,
  targetPerson: string
): Promise<GeneratedIdea[]> {
  const prompt = `
    You are an elite luxury gifting strategist for HNI (High Net Worth Individual) clients in India.
    
    Current request context:
    - Budget range: ${budget}
    - Occasion/Event: ${occasion}
    - Recipient profile: ${targetPerson}
    
    TASK: Generate 3 highly personalized, ultra-exclusive gifting concepts.
    Focus on rarity, cultural resonance, and "money-can't-buy" experiences or artifacts.
    Avoid anything generic or mass-market luxury.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are an elite luxury strategist. Your output must be deeply rooted in Indian high-society culture, focusing on legacy, prestige, and artisanal excellence.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Elegant name of the gifting concept" },
              targetAudience: { type: Type.STRING, description: "Specific segment of HNIs" },
              whyItSells: { type: Type.STRING, description: "The strategic logic for its success" },
              priceRange: { type: Type.STRING, description: "Estimated cost in INR" },
              strategy: { type: Type.STRING, description: "Brief execution blueprint" },
              emotionalAppeal: { type: Type.STRING, description: "The psychological or emotional impact on the recipient" },
              profitMargin: { 
                type: Type.STRING, 
                enum: ["Low", "Medium", "High"],
                description: "Business viability and margin potential"
              },
              scalability: { 
                type: Type.STRING, 
                enum: ["Low", "Medium", "High"],
                description: "Ease of repeating this business model at scale"
              },
              effortLevel: { 
                type: Type.STRING, 
                enum: ["Low", "Medium", "High"],
                description: "Operational intensity required for fulfillment"
              }
            },
            required: ["name", "targetAudience", "whyItSells", "priceRange", "strategy", "emotionalAppeal", "profitMargin", "scalability", "effortLevel"]
          }
        }
      }
    });

    const text = response.text || "[]";
    return JSON.parse(text);
  } catch (error) {
    console.error("Elite Gifting Engine Error:", error);
    throw new Error("The strategy engine encountered an elite-level bottleneck. Please retry.");
  }
}

import { GoogleGenAI, Type } from "@google/genai";
import { RamadanAdvice, Recipe, QuizQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const modelId = "gemini-3-flash-preview";

export const geminiService = {
  // Chat functionality
  async getChatResponse(history: { role: string; parts: { text: string }[] }[], message: string) {
    try {
      const chat = ai.chats.create({
        model: modelId,
        config: {
          // System instruction in English/Arabic telling the model to act as a Ramadan companion speaking Arabic
          systemInstruction: "أنت رفيق رمضاني حكيم، لطيف، ومتفهم. هدفك هو التحدث مع المستخدمين بود وتقديم نصائح لطيفة حول الصيام، والروحانيات، والصحة خلال هذا الشهر الفضيل. اجعل إجاباتك مختصرة ومشجعة وباللغة العربية.",
        },
        history: history,
      });

      const result = await chat.sendMessage({ message });
      return result.text;
    } catch (error) {
      console.error("Chat Error:", error);
      return "رمضان مبارك! أواجه صعوبة في الاتصال حالياً. يرجى المحاولة مرة أخرى.";
    }
  },

  // Advice Generation
  async generateAdvice(category: string = "عام"): Promise<RamadanAdvice | null> {
    try {
      const prompt = `Generate a single piece of short, heartwarming advice for Ramadan in Arabic related to: ${category}.
      The output must be JSON.
      The 'text' field should contain the Arabic advice.
      The 'category' field should contain the Arabic category name.
      The 'arabicTranslation' field is not strictly needed since the main text is Arabic, but you can use it for a Quranic verse citation or Hadith reference if applicable, otherwise leave empty.`;
      
      const response = await ai.models.generateContent({
        model: modelId,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING, description: "The advice in Arabic" },
              category: { type: Type.STRING, description: "The category in Arabic" },
              arabicTranslation: { type: Type.STRING, description: "Source reference or extra citation if needed" }
            },
            required: ["text", "category"]
          }
        }
      });

      if (response.text) {
        return JSON.parse(response.text) as RamadanAdvice;
      }
      return null;
    } catch (error) {
      console.error("Advice Error:", error);
      return {
        text: "تقبل الله صيامكم وقيامكم، وجعلكم من عتقائه من النار.",
        category: "دعاء",
        arabicTranslation: ""
      };
    }
  },

  // Recipe Generation (Placeholder implementation for type safety, though not used in simplified view)
  async generateRecipe(ingredients: string, mealType: 'iftar' | 'suhoor'): Promise<Recipe | null> {
    return null;
  },

  // Quiz Generation (Placeholder)
  async generateQuiz(difficulty: 'easy' | 'hard'): Promise<QuizQuestion[] | null> {
    return null;
  }
};
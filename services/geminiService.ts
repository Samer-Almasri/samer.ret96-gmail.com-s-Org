
import { GoogleGenAI } from "@google/genai";
import { Language } from '../types';

const getApiKey = () => {
  const key = process.env.API_KEY;
  if (!key) {
    // This is a fallback for development if the key isn't set,
    // but in the target environment, it's expected to be present.
    console.warn("API_KEY environment variable not set.");
    return "MISSING_API_KEY";
  }
  return key;
};

const ai = new GoogleGenAI({ apiKey: getApiKey() });

const getPrompt = (language: Language, lastMessage: string) => {
  if (language === 'ar') {
    return `أنت مساعد دردشة ودود. اقترح ردًا قصيرًا وغير رسمي لهذه الرسالة. اجعل الرد باللغة العربية. الرسالة هي: "${lastMessage}"`;
  }
  return `You are a friendly chat assistant. Suggest a short, casual reply to this message. Keep the reply in English. The message is: "${lastMessage}"`;
};

export const suggestReply = async (lastMessage: string, language: Language): Promise<string> => {
  if (getApiKey() === "MISSING_API_KEY") {
    return language === 'ar' ? 'مفتاح API غير متوفر' : 'API Key not available';
  }
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: getPrompt(language, lastMessage),
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating suggestion:", error);
    return language === 'ar' ? "عذراً، حدث خطأ." : "Sorry, an error occurred.";
  }
};

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getLocalAdvice = async (query: string, city: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Bạn là một chuyên gia địa phương tại ${city}, Việt Nam. 
      Hãy trả lời câu hỏi sau của người mới đến bằng tiếng Việt, thân thiện và hữu ích: "${query}"`,
      config: {
        systemInstruction: "Bạn là VietLocal AI, một trợ lý thông minh giúp người mới hòa nhập cuộc sống tại Việt Nam. Hãy đưa ra các lời khuyên cụ thể, thực tế về ăn uống, đi lại, thủ tục và văn hóa địa phương.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Xin lỗi, tôi đang gặp chút trục trặc. Bạn vui lòng thử lại sau nhé!";
  }
};

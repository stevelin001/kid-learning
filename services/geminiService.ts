import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getExplanation = async (question: string, userAnswer: string, correctAnswer: string): Promise<string> => {
  if (!apiKey) return "请配置 API Key 以获取 AI 老师的讲解。";

  try {
    const prompt = `
      You are a friendly and encouraging elementary school Chinese teacher (Grade 2).
      The student was asked: "${question}".
      They answered: "${userAnswer}".
      The correct answer is: "${correctAnswer}".
      
      Please explain simply and briefly (in Chinese) why the correct answer is right. 
      If the user was wrong, gently explain why their answer might be incorrect.
      Keep it fun and under 50 words. Use emojis.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "AI 老师正在思考中...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 老师暂时掉线了，请稍后再试！";
  }
};

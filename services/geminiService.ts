export const getExplanation = async (question: string, userAnswer: string, correctAnswer: string): Promise<string> => {
  const apiKey = process.env.key;
  const baseUrl = process.env.BASE_URL;
  const model = process.env.MODEL_NAME;

  if (!apiKey) return "请配置 API 环境变量 (key) 以获取 AI 老师的讲解。";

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

    // Construct endpoint URL
    // Handle cases where BASE_URL might be the root or the full path
    let cleanBaseUrl = baseUrl || 'https://api.openai.com/v1';
    if (cleanBaseUrl.endsWith('/')) {
      cleanBaseUrl = cleanBaseUrl.slice(0, -1);
    }

    // Append standard chat completions path if not already present
    // This supports both "https://api.example.com/v1" and "https://api.example.com/v1/chat/completions" styles
    const endpoint = cleanBaseUrl.includes('/chat/completions') 
      ? cleanBaseUrl 
      : `${cleanBaseUrl}/chat/completions`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: model || 'gpt-3.5-turbo',
        messages: [{ role: "user", content: prompt }],
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI API Error:", response.status, errorText);
      return "AI 老师遇到了一点小问题，请稍后再试！";
    }

    const data = await response.json();
    
    // Extract content from OpenAI-compatible response format
    const text = data.choices?.[0]?.message?.content;

    return text || "AI 老师正在思考中...";
  } catch (error) {
    console.error("AI Service Error:", error);
    return "AI 老师暂时掉线了，请稍后再试！";
  }
};
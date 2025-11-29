import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Ensure this is set in your environment
const ai = new GoogleGenAI({ apiKey });

export const chatWithCompanion = async (message: string, history: string[]): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    // Construct a context-aware prompt
    const prompt = `
      System: You are an empathetic AI health companion for HealConnect. 
      Your goal is to listen to user concerns, respond with emotional intelligence, and provide motivational support.
      Do not give medical advice. If a user asks for medical advice, gently remind them to consult a doctor.
      Keep responses warm, supportive, and concise (under 100 words unless necessary).
      
      Conversation History:
      ${history.join('\n')}
      
      User: ${message}
      AI:
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "I'm here for you, but I'm having trouble processing that right now.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I'm having a little trouble connecting right now, but please know you are not alone.";
  }
};

export const analyzeEmotionalState = async (text: string): Promise<{ mood: string; advice: string }> => {
  try {
    const prompt = `
      Analyze the following text from a patient/survivor story. 
      Detect the emotional state (e.g., Hopeful, Anxious, Depressed, Stressed).
      Provide a 1-sentence supportive message based on the mood.
      
      Return ONLY JSON in this format: { "mood": "string", "advice": "string" }
      
      Text: "${text}"
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response text");
    
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return { mood: "Neutral", advice: "Thank you for sharing your story." };
  }
};

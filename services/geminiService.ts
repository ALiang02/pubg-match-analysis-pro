
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateMatchAnalysis(playerID: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a detailed, fun, and tactical PUBG match performance report for a player named "${playerID}". 
      
      Format the response in Markdown using the following structure:
      1. A short summary paragraph about their recent performance (e.g., "相当凶猛", "队伍大腿").
      2. A section titled "1. 数据概览（场均数据）：" with bullet points for KD, Damage, and Knocks. Use realistic high-skill numbers (KD ~2.0, Damage ~400).
      3. A section titled "2. 高光时刻：" with bullet points highlighting a specific match (e.g., a 1400+ damage game) and a long-range kill (400m+).
      4. A section titled "3. 风格与问题：" discussing traits like "打工皇帝" (many knocks but fewer kills) or "状态起伏".
      5. A concluding summary starting with "总结：" in bold, and a final motivational line in blue (use a custom wrapper or just standard bold/italic if needed, but since we'll render it, just text is fine).

      Language: Chinese (Simplified). Keep the tone encouraging but analytical.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || "无法获取战绩报告，请稍后再试。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "分析请求失败。请检查网络或稍后重试。";
  }
}

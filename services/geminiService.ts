
// import { GoogleGenAI } from "@google/genai";

// const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// export async function generateMatchAnalysis(playerID: string): Promise<string> {
//   try {
//     const response = await ai.models.generateContent({
//       model: 'gemini-3-flash-preview',
//       contents: `Generate a detailed, fun, and tactical PUBG match performance report for a player named "${playerID}". 
      
//       Format the response in Markdown using the following structure:
//       1. A short summary paragraph about their recent performance (e.g., "相当凶猛", "队伍大腿").
//       2. A section titled "1. 数据概览（场均数据）：" with bullet points for KD, Damage, and Knocks. Use realistic high-skill numbers (KD ~2.0, Damage ~400).
//       3. A section titled "2. 高光时刻：" with bullet points highlighting a specific match (e.g., a 1400+ damage game) and a long-range kill (400m+).
//       4. A section titled "3. 风格与问题：" discussing traits like "打工皇帝" (many knocks but fewer kills) or "状态起伏".
//       5. A concluding summary starting with "总结：" in bold, and a final motivational line in blue (use a custom wrapper or just standard bold/italic if needed, but since we'll render it, just text is fine).

//       Language: Chinese (Simplified). Keep the tone encouraging but analytical.`,
//       config: {
//         temperature: 0.7,
//         topP: 0.95,
//       }
//     });

//     return response.text || "无法获取战绩报告，请稍后再试。";
//   } catch (error) {
//     console.error("Gemini API Error:", error);
//     return "分析请求失败。请检查网络或稍后重试。";
//   }
// }

export async function generateMatchAnalysis(playerID: string): Promise<string> {
  try {

    return `根据 **thelight02** 最近一周（约19场比赛）的战绩数据，以下是详细评价：

### 📊 **综合表现：A- （状态火热，但略有起伏）**
整体来看，这位选手具备很强的 Carry 能力，爆发力十足，但偶尔也会出现“落地成盒”或“白给”的情况。

### 核心数据
*   **场均伤害**：**~323**（相当不错的输出能力）
*   **场均击杀 (K/D)**：**~2.05**（作为路人局数据算很强势了）
*   **单场最高击杀**：**9**（泰戈图）
*   **单场最高伤害**：**814**（沙漠图）

### 战绩高光与槽点
1.  **高光时刻**：
    *   **泰戈战神**：在最近的一场泰戈对局中，单局拿下 **9杀**，伤害 **725**，存活近30分钟，大概率吃鸡或前二。
    *   **远程狙击**：最远击杀距离达到 **277米**，具备不错的中远距离抽靶能力。

2.  **“打工皇帝”**：
    *   有一场沙漠地图的比赛非常有趣，他打出了 **795** 的高额伤害，却 **0杀**，拿了 **3个助攻**。这说明枪法很准但运气稍差，人头全被队友收走了。

3.  **状态起伏**：
    *   虽然上限很高，但也有约 **3-4场** 比赛伤害挂零或个位数，且存活时间不足 200秒（落地成盒），说明在初期选点或近战博弈上稳定性有待提高。

### 风格分析
*   **战斗风格**：偏向进攻型，愿意主动找人打（多场伤害500+）。
*   **团队贡献**：除了击杀，助攻数也不少（总计23个），且多次救起队友，不是单纯的“独狼”。

**一句话总结**：这是一位**大腿级**的队友，一旦让他发育起来进入决赛圈，统治力极强；但开局需要稍微稳住，避免过早减员。`;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "分析请求失败。请检查网络或稍后重试。";
  }
}

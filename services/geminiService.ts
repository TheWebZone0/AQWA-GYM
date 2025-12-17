import { GoogleGenAI } from "@google/genai";
import { DashboardStats } from "../types";

export const generateGymReport = async (stats: DashboardStats, recentRevenue: any[]): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      return "API Key is missing. Please check your configuration.";
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = `
      Act as a professional gym business consultant. Analyze the following gym statistics and provide a short, 
      insightful paragraph (max 100 words) summarizing performance and suggesting one improvement. 
      Do not use markdown formatting like bolding, just plain text.
      
      Data:
      Total Members: ${stats.totalMembers}
      Active Subscriptions: ${stats.activeSubscriptions}
      Expired Subscriptions: ${stats.expiredSubscriptions}
      Revenue this month: $${stats.revenue}
      Men Count: ${stats.menCount}
      Women Count: ${stats.womenCount}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate insights.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to generate AI report at this time.";
  }
};

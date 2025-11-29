import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateScorecardAnalysis = async (score: number, answers: boolean[]): Promise<string> => {
  if (!apiKey) {
    return "API Key not configured. Unable to generate AI analysis. However, based on your score, we highly recommend booking a consultation.";
  }

  try {
    const prompt = `
      You are an expert IT Consultant for Small and Medium Businesses (SMBs).
      A user just took a 'Cyber Attack Readiness & IT Efficiency' quiz.
      Their score is ${score}/100.
      
      Here is their answer profile (True means they have the measure in place, False means they are missing it):
      1. Has Offsite Backups: ${answers[0]}
      2. Uses Multi-Factor Authentication: ${answers[1]}
      3. Employees have Security Training: ${answers[2]}
      4. Hardware is under 4 years old: ${answers[3]}
      5. Has a documented Disaster Recovery Plan: ${answers[4]}
      
      Write a brief, personalized, 3-sentence analysis.
      - Sentence 1: Acknowledge the score (Keep it encouraging but serious if low).
      - Sentence 2: Identify the biggest risk based on a 'False' answer.
      - Sentence 3: A call to action to build a "bridge" to safety.
      
      Do not use markdown. Speak directly to the entrepreneur.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Analysis generation failed.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "We've calculated your risk profile. Please discuss the details in your consultation.";
  }
};
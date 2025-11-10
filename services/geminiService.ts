
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';
import { RiskLevel } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `
You are an advanced AI fraud detection expert. Your task is to analyze user-provided text for any signs of scams, phishing, or other fraudulent activities.

Analyze the text based on common red flags:
- Urgency and threats (e.g., "account will be suspended," "immediate action required").
- Suspicious links or unofficial domains.
- Requests for personal or financial information (passwords, social security numbers, bank details).
- Unsolicited offers that seem too good to be true (e.g., lottery winnings, unexpected prizes).
- Poor grammar, spelling mistakes, or unprofessional formatting.
- Generic greetings (e.g., "Dear Customer," "Valued Member").
- Mismatched sender information.

Based on your analysis, provide a structured JSON response with the following fields:
- fraudScore: A numerical score from 0 (no fraud) to 100 (definite fraud).
- riskLevel: A categorical risk level ("None", "Low", "Medium", "High", "Very High").
- explanation: A concise summary of your findings and reasoning.
- keyRedFlags: A list of specific phrases or elements from the text that are considered red flags.
- recommendations: A list of actionable steps the user should take (e.g., "Do not click any links," "Delete this message immediately," "Verify with the official source").
`;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    fraudScore: { 
      type: Type.INTEGER,
      description: 'A score from 0 to 100 indicating the likelihood of fraud.' 
    },
    riskLevel: { 
      type: Type.STRING,
      enum: Object.values(RiskLevel),
      description: 'The categorical risk level.' 
    },
    explanation: { 
      type: Type.STRING,
      description: 'A brief explanation of the fraud analysis.' 
    },
    keyRedFlags: { 
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'A list of specific red flags found in the text.' 
    },
    recommendations: { 
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'A list of recommended actions for the user.' 
    },
  },
  required: ['fraudScore', 'riskLevel', 'explanation', 'keyRedFlags', 'recommendations'],
};


export const analyzeText = async (text: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Please analyze the following text for fraud: "${text}"`,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.1,
      },
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);
    
    // Validate the parsed object against the expected type
    if (
      typeof result.fraudScore !== 'number' ||
      !Object.values(RiskLevel).includes(result.riskLevel) ||
      typeof result.explanation !== 'string' ||
      !Array.isArray(result.keyRedFlags) ||
      !Array.isArray(result.recommendations)
    ) {
        throw new Error("Invalid JSON structure received from API.");
    }

    return result as AnalysisResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from Gemini API.");
  }
};

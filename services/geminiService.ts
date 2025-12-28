
import { GoogleGenAI, Type } from "@google/genai";

export const analyzeMedicalReport = async (imageBase64: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Analyze this medical report for a student with hearing impairment. 
  Extract the following details in a structured JSON format: 
  diagnosis, doctorName, reportDate (YYYY-MM-DD), treatmentPlan, hearingLevelLeft (number in dB), hearingLevelRight (number in dB).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: imageBase64 } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnosis: { type: Type.STRING },
            doctorName: { type: Type.STRING },
            reportDate: { type: Type.STRING },
            treatmentPlan: { type: Type.STRING },
            hearingLevelLeft: { type: Type.NUMBER },
            hearingLevelRight: { type: Type.NUMBER }
          },
          required: ["diagnosis", "doctorName", "reportDate", "treatmentPlan", "hearingLevelLeft", "hearingLevelRight"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("AI Analysis failed:", error);
    throw new Error("Failed to analyze report. Please ensure the image is clear.");
  }
};

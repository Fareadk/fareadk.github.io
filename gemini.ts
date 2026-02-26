import { GoogleGenAI } from "@google/genai";

// Initialize the client with the API key
// The key is injected at runtime via process.env.GEMINI_API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateRecruiterInsight(projectTitle: string, projectDescription: string): Promise<string> {
  try {
    const model = "gemini-2.5-flash-latest";
    const prompt = `
      Act as an expert technical recruiter. 
      Analyze the following project titled "${projectTitle}".
      Project Description: "${projectDescription}"
      
      Explain to a potential employer exactly how this project demonstrates the candidate's unique cross-functional value (blending Biochemistry, Data Analysis, and Operations).
      
      Keep the response to exactly 2 professional, high-impact sentences. Focus on transferable skills and outcomes.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Unable to generate insight at this time.";
  } catch (error) {
    console.error("Error generating recruiter insight:", error);
    return "AI analysis currently unavailable. Please try again later.";
  }
}

export async function generateLetterReflection(recipient: string, topic: string): Promise<string> {
  try {
    const model = "gemini-2.5-flash-latest";
    const prompt = `
      Write a short, poetic, and vintage-style reflection letter to "${recipient}" about "${topic}".
      The tone should be nostalgic, warm, and slightly philosophical.
      Keep it under 100 words.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "The ink has faded...";
  } catch (error) {
    console.error("Error generating letter:", error);
    return "The words are lost to time.";
  }
}

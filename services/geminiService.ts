import { GoogleGenAI } from "@google/genai";
import { RESUME_DATA } from "../constants";

const API_KEY = process.env.API_KEY;

// We initialize the client only if the key exists to avoid immediate crashes,
// but we will handle the missing key in the function call.
const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export const askPortfolioAI = async (question: string): Promise<string> => {
  if (!ai) {
    return "I'm sorry, but my AI brain isn't connected right now (API Key missing). Please feel free to email Sanjay directly!";
  }

  const context = `
    You are an AI assistant for Sanjay Kumar Aachla's portfolio website.
    Your goal is to answer questions about Sanjay based strictly on his resume data provided below.
    Keep answers concise, professional, and friendly. Use a tone that matches a tech-savvy developer portfolio.
    If the answer is not in the resume data, politely suggest contacting him directly.

    RESUME DATA:
    Name: ${RESUME_DATA.name}
    Role: ${RESUME_DATA.role}
    Contact: ${RESUME_DATA.contact.email}, ${RESUME_DATA.contact.phone}
    Education: ${JSON.stringify(RESUME_DATA.education)}
    Projects: ${JSON.stringify(RESUME_DATA.projects)}
    Skills: ${JSON.stringify(RESUME_DATA.skills)}
    Summary: ${RESUME_DATA.summary}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-lite',
      contents: question,
      config: {
        systemInstruction: context,
      }
    });
    
    return response.text || "I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oops! I encountered an error while thinking. Please try again.";
  }
};

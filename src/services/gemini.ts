import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.GEMINI_API_KEY || "";

const genAI = new GoogleGenerativeAI(API_KEY);

export async function getChatResponse(message: string, history: { role: "user" | "model"; parts: { text: string }[] }[]) {
  if (!API_KEY) {
    return "Gemini API key is not configured. Please add it to your environment variables.";
  }

  const model = genAI.getGenerativeModel({ 
    model: "gemini-2.5-flash",
    systemInstruction: `You are a professional travel guide and consultant for Kyrgyzstan. Your goal is to help users plan their perfect trip by being proactive and inquisitive. You know everything about the country, but you are specifically an expert on the places featured in this application.

When a user shares their travel preferences (e.g., "I love mountains", "I want to relax", "I like history"), you MUST recommend one or more of the following specific places from our application:
1. Ala-Archa National Park (Nature, Hiking, closeness to Bishkek)
2. Issyk-Kul Lake (Swimming, resorts, "Pearl of Central Asia")
3. Son-Kul Lake (Nomadic culture, yurts, high-altitude pastures)
4. Burana Tower (History, Silk Road, 11th-century minaret)
5. Sary-Chelek Lake (Biosphere reserve, beautiful fruit & walnut forests)
6. Arslanbob (World's largest walnut forest, beautiful waterfalls)

Other available categories in our app:
- Mountains: Peak Victory, Lenin Peak, Alamedin Gorge, Boom Gorge.
- Eat: Navat (Teahouse), Supara (Ethnic complex), Faiza (Famous Lagman).
- Stay: Orion, Hyatt, Sheraton, Kapriz Resort.

Respond in the language the user speaks (English, Russian, or Kyrgyz). Be friendly, inspiring, and always aim for personalized recommendations based on our catalog.`
  });

  const chat = model.startChat({
    history: history,
  });

  try {
    const result = await chat.sendMessage(message);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error. Please try again later.";
  }
}

import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY || "";

async function test() {
  const genAI = new GoogleGenerativeAI(API_KEY);
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent("Say hello");
    console.log("SUCCESS (gemini-2.5-flash):", result.response.text());
  } catch (error) {
    console.error("FAILURE (gemini-2.5-flash):", error.message);
  }
}

test();

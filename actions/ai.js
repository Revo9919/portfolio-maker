"use server";

import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const MAX_PROMPT = 20000;

// shortcut: no limit on requests per user, add one before opening this to many people.
export async function runAi(prompt) {
  if (!auth().userId) throw new Error("Please sign in first");
  if (typeof prompt !== "string" || prompt.length > MAX_PROMPT) throw new Error("The text is too long");

  const model = new GoogleGenerativeAI(process.env.GEMINI_API_KEY).getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-flash-latest",
    systemInstruction:
      "Answer with only what was asked for, without explanations or headings. " +
      "Never invent facts about the user: no employers, degrees, dates, numbers or results that they did not give you.",
  });
  const result = await model.generateContent(prompt);
  return result.response.text();
}

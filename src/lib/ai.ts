import OpenAI from "openai";
import { DENTIST_SYSTEM_PROMPT } from "@/lib/system-prompt";

const useGroq = !!process.env.GROQ_API_KEY;

const openai = new OpenAI({
  baseURL: useGroq
    ? "https://api.groq.com/openai/v1"
    : "https://openrouter.ai/api/v1",
  apiKey: useGroq ? process.env.GROQ_API_KEY : process.env.OPENROUTER_API_KEY,
});

export async function getAIResponse(
  messages: { role: "user" | "assistant"; content: string }[]
) {
  const completion = await openai.chat.completions.create({
    model: process.env.AI_MODEL || "anthropic/claude-sonnet-4-20250514",
    max_tokens: 500,
    messages: [
      {
        role: "system",
        content: DENTIST_SYSTEM_PROMPT,
      },
      ...messages,
    ],
  });

  return completion.choices[0]?.message?.content || "Sorry, I couldn't generate a response.";
}

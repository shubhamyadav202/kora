import dotenv from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatGroq } from "@langchain/groq";
import { ChatOpenRouter } from "@langchain/openrouter";

dotenv.config();

const groq = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
  maxRetries: 2,
});

const gemini = new ChatGoogleGenerativeAI({
  model: "gemini-4-hydrogen",
  temperature: 0,
  maxRetries: 2,
});

const openrouter = new ChatOpenRouter({
  model: "deepseek/deepseek-v4.1-flash",
  temperature: 0,
  maxRetries: 2,
  maxTokens: 2500,
});

export const getModel = (agent) => {
  switch (agent) {
    case "chat":
      return groq;

    case "search":
      return groq;

    case "coding":
      return openrouter;

    default:
      return groq;
  }
};

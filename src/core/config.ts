import type { AgentConfig } from "./types";
import dotenv from "dotenv";
dotenv.config();

export const config: AgentConfig = {
  openaiKey: process.env.OPENAI_API_KEY || "",
  anthropicKey: process.env.ANTHROPIC_API_KEY,
  model: process.env.NEO_MODEL || "gpt-4o",
  maxRetries: 3,
};

export const NEO_PALETTE = {
  bg: "#0a0a1a",
  cyan: "#00f0ff",
  purple: "#7b2fff",
  text: "#a0a0b0",
  white: "#ffffff",
};

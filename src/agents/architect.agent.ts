import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { config } from "../core/config";
import type { SitePrompt, GeneratedFile } from "../core/types";

const llm = new ChatOpenAI({ modelName: config.model, apiKey: config.openaiKey, temperature: 0.2 });

const SYSTEM = `Eres ArchitectAgent de NeoWeb (NeoStratego NEOLAB).
Analiza la descripción del sitio web y define la estructura completa de archivos necesarios.
Responde SOLO con JSON válido: { "files": [{"path":"...","language":"...","purpose":"..."}] }`;

export async function runArchitect(prompt: SitePrompt) {
  const response = await llm.invoke([
    new SystemMessage(SYSTEM),
    new HumanMessage(`Describe el sitio: ${prompt.description}. Framework: ${prompt.framework || "nextjs"}`)
  ]);
  return JSON.parse(response.content as string);
}

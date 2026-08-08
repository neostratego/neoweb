import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { config } from "../core/config";
import type { GeneratedFile } from "../core/types";

const llm = new ChatOpenAI({ modelName: config.model, apiKey: config.openaiKey, temperature: 0.1 });

const SYSTEM = `Eres DeveloperAgent de NeoWeb. Genera código funcional completo sin placeholders.
Responde SOLO con el código puro, sin markdown fences.`;

export async function runDeveloper(filePath: string, purpose: string, context: string): Promise<GeneratedFile> {
  const response = await llm.invoke([
    new SystemMessage(SYSTEM),
    new HumanMessage(`Genera el archivo ${filePath}. Propósito: ${purpose}. Contexto: ${context}`)
  ]);
  const ext = filePath.split(".").pop() || "ts";
  const langMap: Record<string,string> = { ts:"typescript", tsx:"typescript", js:"javascript", css:"css", html:"html", json:"json" };
  return { path: filePath, content: response.content as string, language: langMap[ext] || "text" };
}

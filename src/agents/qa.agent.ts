import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { config } from "../core/config";
import type { GeneratedFile } from "../core/types";

const llm = new ChatOpenAI({ modelName: config.model, apiKey: config.openaiKey, temperature: 0 });

const SYSTEM = `Eres QAAgent de NeoWeb. Revisa código buscando: errores de sintaxis, problemas de accesibilidad, issues de performance.
Si hay errores responde: { "valid": false, "issues": ["..."], "fixedCode": "..." }
Si está bien responde: { "valid": true, "issues": [], "fixedCode": null }
SOLO JSON válido.`;

export async function runQA(file: GeneratedFile): Promise<GeneratedFile> {
  const response = await llm.invoke([
    new SystemMessage(SYSTEM),
    new HumanMessage(`Revisa este archivo ${file.path}:\n${file.content}`)
  ]);
  const result = JSON.parse(response.content as string);
  return result.valid ? file : { ...file, content: result.fixedCode || file.content };
}

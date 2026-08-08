import { ChatOpenAI } from "@langchain/openai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { config, NEO_PALETTE } from "../core/config";
import type { GeneratedFile } from "../core/types";

const llm = new ChatOpenAI({ modelName: config.model, apiKey: config.openaiKey, temperature: 0.3 });

const SYSTEM = `Eres DesignerAgent de NeoWeb (NeoStratego).
Paleta obligatoria: fondo ${NEO_PALETTE.bg}, cyan ${NEO_PALETTE.cyan}, púrpura ${NEO_PALETTE.purple}.
Diseño responsive mobile-first. Dark mode por defecto. Estética futurista profesional.
Responde SOLO con el código CSS/Tailwind puro.`;

export async function runDesigner(file: GeneratedFile): Promise<GeneratedFile> {
  const response = await llm.invoke([
    new SystemMessage(SYSTEM),
    new HumanMessage(`Aplica diseño NeoStratego a este archivo:\n${file.content}`)
  ]);
  return { ...file, content: response.content as string };
}

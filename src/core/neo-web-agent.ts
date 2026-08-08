import { runArchitect } from "../agents/architect.agent";
import { runDeveloper } from "../agents/developer.agent";
import { runDesigner } from "../agents/designer.agent";
import { runQA } from "../agents/qa.agent";
import type { SitePrompt, AgentResponse, GeneratedFile } from "./types";

export async function runNeoWebAgent(prompt: SitePrompt): Promise<AgentResponse> {
  try {
    console.log("[NeoWeb] 🏗️  ArchitectAgent analizando...");
    const architecture = await runArchitect(prompt);

    console.log("[NeoWeb] 💻 DeveloperAgent generando código...");
    const files: GeneratedFile[] = [];
    for (const fileSpec of architecture.files) {
      const file = await runDeveloper(fileSpec.path, fileSpec.purpose, prompt.description);
      files.push(file);
    }

    console.log("[NeoWeb] 🎨 DesignerAgent aplicando paleta NeoStratego...");
    const styledFiles = await Promise.all(files.map(f => runDesigner(f)));

    console.log("[NeoWeb] ✅ QAAgent validando...");
    const validatedFiles = await Promise.all(styledFiles.map(f => runQA(f)));

    return {
      success: true,
      files: validatedFiles,
      summary: `NeoWeb generó ${validatedFiles.length} archivos para: "${prompt.description}"`,
    };
  } catch (error) {
    return {
      success: false,
      files: [],
      summary: "Error en el agente NeoWeb",
      error: String(error),
    };
  }
}

// CLI entry point
if (require.main === module) {
  const args = process.argv.slice(2).join(" ");
  if (!args) { console.log("Uso: npm run agent -- \"Crea una landing page para...\""); process.exit(1); }
  runNeoWebAgent({ description: args }).then(r => {
    console.log(r.summary);
    r.files.forEach(f => console.log(`📄 ${f.path} (${f.language})`));
  });
}

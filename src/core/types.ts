export type AgentRole = "architect" | "developer" | "designer" | "qa";

export interface GeneratedFile {
  path: string;
  content: string;
  language: string;
}

export interface SitePrompt {
  description: string;
  style?: string;
  pages?: string[];
  framework?: "nextjs" | "astro" | "html";
}

export interface AgentResponse {
  success: boolean;
  files: GeneratedFile[];
  summary: string;
  error?: string;
}

export interface AgentConfig {
  openaiKey: string;
  anthropicKey?: string;
  model: string;
  maxRetries: number;
}

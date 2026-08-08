"use client";
import { useState } from "react";

interface FileResult { path: string; content: string; language: string; }

export default function ChatPage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState<FileResult[]>([]);
  const [summary, setSummary] = useState("");

  async function handleGenerate() {
    if (!prompt.trim()) return;
    setLoading(true); setFiles([]); setSummary("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.success) { setFiles(data.files); setSummary(data.summary); }
      else { setSummary(`Error: ${data.error}`); }
    } catch { setSummary("Error de conexión"); }
    finally { setLoading(false); }
  }

  return (
    <main className="min-h-screen bg-neo-bg p-6 flex flex-col gap-6">
      <header className="flex items-center gap-3">
        <span className="text-neo-cyan font-bold text-xl">NEOWEB</span>
        <span className="text-neo-text text-sm">Agente de Desarrollo Web</span>
      </header>
      <div className="flex gap-3 max-w-3xl">
        <input value={prompt} onChange={e=>setPrompt(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleGenerate()}
          placeholder="Describe el sitio web que quieres crear..."
          className="flex-1 bg-white/5 border border-white/10 rounded px-4 py-3 text-white placeholder-neo-text focus:border-neo-cyan outline-none" />
        <button onClick={handleGenerate} disabled={loading}
          className="bg-neo-cyan text-neo-bg font-bold px-6 rounded hover:opacity-90 disabled:opacity-50 transition whitespace-nowrap">
          {loading ? "Generando..." : "Generar →"}
        </button>
      </div>
      {summary && <p className="text-neo-cyan text-sm max-w-3xl">{summary}</p>}
      <div className="grid gap-4 max-w-5xl w-full">
        {files.map((f,i)=>(
          <div key={i} className="border border-white/10 rounded overflow-hidden">
            <div className="bg-white/5 px-4 py-2 flex justify-between items-center">
              <span className="text-neo-cyan text-sm font-mono">{f.path}</span>
              <span className="text-neo-text text-xs">{f.language}</span>
            </div>
            <pre className="p-4 text-sm text-neo-text overflow-x-auto"><code>{f.content}</code></pre>
          </div>
        ))}
      </div>
    </main>
  );
}

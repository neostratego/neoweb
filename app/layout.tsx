import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeoWeb — Agente de Desarrollo Web | NeoStratego",
  description: "Agente autónomo de desarrollo web impulsado por IA. NEOLAB · NeoStratego.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-neo-bg text-white min-h-screen font-sans">{children}</body>
    </html>
  );
}

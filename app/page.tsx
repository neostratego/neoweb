export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-neo-bg px-6">
      <div className="max-w-3xl text-center">
        <p className="text-neo-cyan text-sm tracking-[0.3em] uppercase mb-4">NEOLAB · NeoStratego</p>
        <h1 className="text-6xl md:text-8xl font-bold leading-none mb-6">
          <span className="text-white">NEO</span><br/>
          <span className="text-neo-cyan">WEB</span>
        </h1>
        <p className="text-neo-text text-lg mb-10 max-w-xl mx-auto">
          Agente autónomo de desarrollo web. Describe tu sitio y lo construimos completo.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="/chat" className="bg-neo-cyan text-neo-bg font-bold px-8 py-4 rounded hover:opacity-90 transition">
            Iniciar Agente →
          </a>
          <a href="https://github.com/neostratego/neoweb" className="border border-neo-purple text-neo-purple px-8 py-4 rounded hover:bg-neo-purple hover:text-white transition">
            Ver en GitHub
          </a>
        </div>
      </div>
    </main>
  );
}

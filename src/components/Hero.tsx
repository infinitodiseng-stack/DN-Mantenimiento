export function Hero() {
  return (
    <section id="inicio" className="relative text-white text-center py-24 px-5 bg-cover bg-center" style={{
      backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)), url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1350&q=80')`
    }}>
      <div className="max-w-[1100px] mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-5 text-white">Soluciones integrales para tu hogar</h1>
        <p className="text-xl mb-8 max-w-[700px] mx-auto">
          Electricidad, Durlock, Pintura y Mantenimiento General. <br className="hidden md:inline" />
          Trabajos prolijos y garantizados en Argentina.
        </p>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <a href="https://wa.me/5493447400732" className="inline-block px-8 py-3 rounded font-bold bg-accent text-secondary hover:bg-[#e0a800] transition-colors w-full md:w-auto">
            Pedir Presupuesto
          </a>
          <a href="#servicios" className="inline-block px-8 py-3 rounded font-bold bg-transparent border-2 border-white text-white hover:bg-white hover:text-secondary transition-colors w-full md:w-auto">
            Ver Servicios
          </a>
        </div>
      </div>
    </section>
  );
}

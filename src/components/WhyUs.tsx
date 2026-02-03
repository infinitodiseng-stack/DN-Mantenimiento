export function WhyUs() {
  return (
    <section id="nosotros" className="py-16 bg-white">
      <div className="max-w-[1100px] mx-auto px-5">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-secondary mb-2 relative inline-block after:content-[''] after:block after:w-12 after:h-1 after:bg-accent after:mx-auto after:mt-2">
            ¿Por qué elegir a DN?
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-bold text-primary mb-3">🤝 Confianza</h3>
            <p className="text-gray-600">Cumplimos con lo pactado. Sin sorpresas en el presupuesto.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-primary mb-3">🧹 Limpieza</h3>
            <p className="text-gray-600">Cuidamos tu casa como si fuera nuestra. Obra limpia y ordenada.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-primary mb-3">✅ Garantía</h3>
            <p className="text-gray-600">Trabajos bien hechos para que duren. Usamos buenos materiales.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

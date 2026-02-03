const services = [
  { icon: "⚡", title: "Electricidad", desc: "Instalaciones domiciliarias, reparaciones, cableado y colocación de artefactos." },
  { icon: "🏗️", title: "Durlock", desc: "Tabiques divisorios, cielorrasos y soluciones antihumedad rápidas." },
  { icon: "🧱", title: "Albañilería", desc: "Refacciones generales, carpetas, revoques y arreglos de veredas." },
  { icon: "🎨", title: "Pintura", desc: "Pintura de obra y decorativa. Interiores y exteriores con terminaciones prolijas." },
  { icon: "🪑", title: "Muebles a Medida", desc: "Diseño y armado en melamina. Cocinas, placares y vestidores." },
  { icon: "🔧", title: "Herrería", desc: "Rejas, reparaciones de soldadura y estructuras metálicas." }
];

export function Services() {
  return (
    <section id="servicios" className="py-16 bg-light">
      <div className="max-w-[1100px] mx-auto px-5">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-secondary mb-2 relative inline-block after:content-[''] after:block after:w-12 after:h-1 after:bg-accent after:mx-auto after:mt-2">
            Nuestros Servicios
          </h2>
          <p className="text-gray-600 mt-4">Todo lo que necesitás para tu refacción en un solo lugar</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg text-center shadow-sm border-b-4 border-primary hover:-translate-y-1 transition-transform duration-300">
              <span className="text-4xl text-primary mb-4 block">{service.icon}</span>
              <h3 className="text-xl font-bold text-secondary mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

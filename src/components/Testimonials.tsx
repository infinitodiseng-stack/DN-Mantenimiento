export function Testimonials() {
  return (
    <section className="py-16 bg-secondary text-white">
      <div className="max-w-[1100px] mx-auto px-5">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-2 relative inline-block after:content-[''] after:block after:w-12 after:h-1 after:bg-accent after:mx-auto after:mt-2">
            Lo que dicen nuestros clientes
          </h2>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          <div className="bg-white/10 p-6 rounded-lg max-w-[350px] italic">
            "Tenía una humedad terrible en el baño. Instalaron el cielorraso de PVC y quedó impecable. Rápido y prolijo."
            <span className="block mt-4 font-bold text-accent not-italic">- Mariana G.</span>
          </div>
          <div className="bg-white/10 p-6 rounded-lg max-w-[350px] italic">
            "Hicieron una división de Durlock en mi local. Cumplieron el horario y el precio fue excelente."
            <span className="block mt-4 font-bold text-accent not-italic">- Carlos R.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

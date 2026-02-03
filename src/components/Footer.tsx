export function Footer() {
  return (
    <footer id="contacto" className="bg-secondary text-white py-10 text-center">
      <div className="max-w-[1100px] mx-auto px-5">
        <h2 className="text-2xl font-bold mb-4 text-white">Contactanos</h2>
        <div className="space-y-2">
          <p>¿Tenés dudas o querés un presupuesto sin cargo?</p>
          <p>📞 Tel: +54 3447 40-0732</p>
          <p>📧 Facebook: <a href="https://www.facebook.com/profile.php?id=100031660676066" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">DN Mantenimiento</a></p>
          <p>📍 Zona de cobertura: Colón, Entre Rios, Argentina</p>
        </div>
        <br />
        <small className="block mt-4">&copy; 2024 DN Mantenimiento y Construcción. Todos los derechos reservados.</small>
      </div>
    </footer>
  );
}

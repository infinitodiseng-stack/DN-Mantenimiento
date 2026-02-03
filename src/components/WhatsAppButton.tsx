export function WhatsAppButton() {
  return (
    <a 
      href="https://wa.me/5493447400732" 
      className="fixed bottom-5 right-5 bg-[#25d366] text-white w-16 h-16 rounded-full text-4xl shadow-md z-50 flex items-center justify-center hover:bg-[#20ba5a] transition-colors"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" width="30px" />
    </a>
  );
}

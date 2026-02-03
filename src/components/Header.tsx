import React, { useState } from 'react';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-[1100px] mx-auto px-5">
        <nav className="flex justify-between items-center py-4">
          <div className="text-xl md:text-2xl font-bold text-secondary border-2 border-primary px-3 py-1">
            DN Mantenimiento
          </div>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden text-secondary p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-6 font-medium text-secondary">
            <a href="#inicio" className="hover:text-primary transition-colors">Inicio</a>
            <a href="#servicios" className="hover:text-primary transition-colors">Servicios</a>
            <a href="#nosotros" className="hover:text-primary transition-colors">Nosotros</a>
            <a href="#contacto" className="hover:text-primary transition-colors">Contacto</a>
          </div>
        </nav>
        
        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col space-y-3 font-medium text-secondary border-t border-gray-100 pt-3">
            <a href="#inicio" className="block px-2 py-1 hover:text-primary hover:bg-gray-50 rounded transition-colors" onClick={() => setIsOpen(false)}>Inicio</a>
            <a href="#servicios" className="block px-2 py-1 hover:text-primary hover:bg-gray-50 rounded transition-colors" onClick={() => setIsOpen(false)}>Servicios</a>
            <a href="#nosotros" className="block px-2 py-1 hover:text-primary hover:bg-gray-50 rounded transition-colors" onClick={() => setIsOpen(false)}>Nosotros</a>
            <a href="#contacto" className="block px-2 py-1 hover:text-primary hover:bg-gray-50 rounded transition-colors" onClick={() => setIsOpen(false)}>Contacto</a>
          </div>
        )}
      </div>
    </header>
  );
}

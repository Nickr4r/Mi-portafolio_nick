// app/layout.js
'use client'
import { useState, useEffect } from 'react';
import { Menu, X, Github, Mail, Phone } from 'lucide-react';
import './globals.css'

export default function RootLayout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [navOpacity, setNavOpacity] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const heroHeight = window.innerHeight;
      
      // Calcula la opacidad basada en el scroll (0 al inicio, 1 después de la sección hero)
      const opacity = Math.min(scrollPosition / (heroHeight * 0.8), 1);
      setNavOpacity(opacity);
    };
    
    handleScroll(); // Llamada inicial
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <html lang="es">
      <head>
        <title>Nick - Desarrollador Fullstack</title>
        <meta name="description" content="Portafolio de Nick - Desarrollador Fullstack" />
      </head>
      <body className="font-pixel antialiased">
        {/* Navbar Global con efecto de aparición gradual */}
        <nav 
          className="fixed w-full z-50 transition-all duration-300"
          style={{
            opacity: navOpacity,
            backgroundColor: `rgba(255, 255, 255, ${navOpacity * 0.8})`,
            backdropFilter: `blur(${navOpacity * 16}px)`,
            WebkitBackdropFilter: `blur(${navOpacity * 16}px)`, // Para Safari
            boxShadow: navOpacity > 0.5 ? '0 1px 3px rgba(0, 0, 0, 0.1)' : 'none',
            pointerEvents: navOpacity > 0.1 ? 'auto' : 'none' // Evita interacciones cuando está invisible
          }}
        >
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <button
              onClick={() => {
                // Si estamos en la home, scroll suave al inicio
                if (window.location.pathname === '/') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  // Si estamos en otra página, navegar a home
                  window.location.href = '/#inicio';
                }
              }}
              className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent hover:scale-105 transition-transform cursor-pointer"
            >
              wasa
            </button>
            
            <div className="hidden md:flex gap-8">
              {['inicio', 'habilidades', 'roadmap', 'proyectos', 'experiencia', 'contacto'].map((item) => (
                <a 
                  key={item} 
                  href={`/#${item}`} 
                  className="hover:text-indigo-600 transition-colors text-sm capitalize font-medium"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              ))}
            </div>

            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="md:hidden text-indigo-600"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {isOpen && (
            <div className="md:hidden bg-white/98 backdrop-blur-md shadow-lg">
              {['inicio', 'habilidades', 'roadmap', 'proyectos', 'experiencia', 'contacto'].map((item) => (
                <a 
                  key={item} 
                  href={`/#${item}`} 
                  className="block px-6 py-3 hover:bg-indigo-50 capitalize font-medium" 
                  onClick={() => setIsOpen(false)}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              ))}
            </div>
          )}
        </nav>

        {/* Contenido de cada página */}
        <main>
          {children}
        </main>

        {/* Footer Global */}
        <footer className="border-t-2 border-indigo-100 py-8 px-6 text-center text-gray-600 bg-white">
          <div className="flex gap-6 justify-center mb-4">
            <a 
              href="https://github.com/Nickr4r" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 bg-slate-100 text-slate-600 rounded-full hover:bg-slate-600 hover:text-white transition-colors"
            >
              <Github size={24} />
            </a>
            <a 
              href="mailto:nickvilcapomachamorro@gmail.com" 
              className="p-3 bg-slate-100 text-slate-600 rounded-full hover:bg-slate-600 hover:text-white transition-colors"
            >
              <Mail size={24} />
            </a>
            <a 
              href="tel:+51957767979" 
              className="p-3 bg-slate-100 text-slate-600 rounded-full hover:bg-slate-600 hover:text-white transition-colors"
            >
              <Phone size={24} />
            </a>
          </div>
          <p>© 2025 Nick – Desarrollador Fullstack. made with love and code</p>
        </footer>
      </body>
    </html>
  );
}
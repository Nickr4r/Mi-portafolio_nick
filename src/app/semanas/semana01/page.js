'use client'
import { useState, useEffect } from 'react';
import { Menu, X, Github, Mail, Phone, ArrowLeft, Code, BookOpen, Lightbulb } from 'lucide-react';

// IMPORTANTE: Este es un template. Crea 6 archivos separados (semana1/page.js, semana2/page.js, etc.)
// y cambia el contenido de 'semanaData' para cada uno

export default function SemanaPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // CAMBIA ESTE OBJETO PARA CADA SEMANA
  const semanaData = {
    numero: 1,
    titulo: 'Fundamentos Sólidos del Desarrollo Web',
    emoji: '🚀',
    descripcion: 'En esta primera semana del bootcamp, me sumergí en los conceptos fundamentales que todo desarrollador web debe dominar.',
    temas: [
      {
        titulo: 'Arquitectura Web',
        contenido: 'Aprendí cómo funciona la arquitectura cliente-servidor, el modelo request-response, y cómo los navegadores interpretan y renderizan las páginas web.'
      },
      {
        titulo: 'Ciclo de Vida de las Aplicaciones',
        contenido: 'Comprendí el flujo completo desde que un usuario ingresa una URL hasta que ve el contenido en pantalla, incluyendo DNS, HTTP/HTTPS y renderizado.'
      },
      {
        titulo: 'Diseño Responsivo',
        contenido: 'Exploré los principios del diseño adaptativo: mobile-first, breakpoints, viewport y media queries para crear experiencias que funcionan en cualquier dispositivo.'
      },
      {
        titulo: 'Comunicación Cliente-Servidor',
        contenido: 'Entendí los métodos HTTP (GET, POST, PUT, DELETE), códigos de estado, headers y cómo las APIs permiten la comunicación entre frontend y backend.'
      }
    ],
    aprendizajes: [
      'La importancia de pensar en términos de componentes reutilizables desde el inicio',
      'Cómo optimizar el rendimiento considerando el critical rendering path',
      'La diferencia entre desarrollo local y producción'
    ],
    herramientas: ['VS Code', 'Chrome DevTools', 'Git', 'Terminal']
  };

  return (
    <div className="min-h-screen text-gray-900 overflow-x-hidden bg-white">
 

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-indigo-50 via-white to-teal-50">
        <div className="max-w-4xl mx-auto">
          <a href="/#roadmap" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-8 font-medium transition-colors group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Volver al Roadmap
          </a>
          
          <div className="bg-gradient-to-br from-indigo-600 to-teal-500 rounded-full w-20 h-20 flex items-center justify-center mb-6 shadow-lg">
            <span className="text-4xl">{semanaData.emoji}</span>
          </div>

          <h1 className="text-5xl font-bold mb-4 text-gray-900">
            Semana {semanaData.numero.toString().padStart(2, '0')}
          </h1>
          <h2 className="text-3xl font-bold mb-6 text-indigo-600">
            {semanaData.titulo}
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            {semanaData.descripcion}
          </p>
        </div>
      </section>

      {/* Temas Aprendidos */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <BookOpen className="text-indigo-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Temas Principales</h3>
          </div>
          
          <div className="space-y-6">
            {semanaData.temas.map((tema, index) => (
              <div key={index} className="bg-gradient-to-r from-indigo-50 to-teal-50 p-6 rounded-lg border-l-4 border-indigo-600 hover:shadow-lg transition-shadow">
                <h4 className="text-xl font-bold text-indigo-600 mb-3">{tema.titulo}</h4>
                <p className="text-gray-700 leading-relaxed">{tema.contenido}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Aprendizajes Clave */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Lightbulb className="text-teal-500" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Aprendizajes Clave</h3>
          </div>
          
          <div className="bg-white p-8 rounded-lg border-2 border-teal-100 shadow-lg">
            <ul className="space-y-4">
              {semanaData.aprendizajes.map((aprendizaje, index) => (
                <li key={index} className="flex gap-4">
                  <span className="text-teal-500 font-bold text-xl flex-shrink-0">✓</span>
                  <p className="text-gray-700 text-lg">{aprendizaje}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Herramientas */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Code className="text-indigo-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Herramientas Utilizadas</h3>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {semanaData.herramientas.map((herramienta, index) => (
              <span key={index} className="px-6 py-3 bg-indigo-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                {herramienta}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-600 to-teal-500">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-white mb-6">¿Quieres ver más de mi progreso?</h3>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/#roadmap" className="px-8 py-3 bg-white text-indigo-600 rounded-lg hover:shadow-xl transition-all font-semibold">
              Ver todo el Roadmap
            </a>
            <a href="/#proyectos" className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-indigo-600 transition-all font-semibold">
              Ver Proyectos
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
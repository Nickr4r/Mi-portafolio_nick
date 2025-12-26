'use client'
import { useState } from 'react';
import { ArrowLeft, Code, BookOpen, Lightbulb, Palette } from 'lucide-react';

export default function Semana2() {
  const semanaData = {
    numero: 2,
    titulo: 'HTML – CSS (Básico, Intermedio & Avanzado)',
    emoji: '🎨',
    descripcion: 'Una inmersión completa en los pilares del desarrollo web frontend. Desde la estructura semántica hasta las animaciones más complejas, esta semana transformó mi forma de crear interfaces web.',
    temas: [
      {
        titulo: 'HTML5 Semántico',
        contenido: 'Aprendí a usar etiquetas semánticas correctamente: <header>, <nav>, <main>, <article>, <section>, <aside>, y <footer>. Comprendí cómo mejorar la accesibilidad y el SEO con una estructura HTML bien pensada.'
      },
      {
        titulo: 'CSS Básico e Intermedio',
        contenido: 'Dominé selectores, especificidad, box model, posicionamiento (static, relative, absolute, fixed, sticky), y el modelo de cascada. Entendí cómo funciona el flujo del documento y cómo manipularlo.'
      },
      {
        titulo: 'Flexbox - Layouts Flexibles',
        contenido: 'Flexbox cambió mi forma de pensar en layouts. Aprendí flex-direction, justify-content, align-items, flex-wrap, y cómo crear diseños responsive de forma intuitiva sin floats.'
      },
      {
        titulo: 'CSS Grid - Layouts Complejos',
        contenido: 'CSS Grid me permitió crear layouts bidimensionales complejos. Trabajé con grid-template-columns, grid-template-rows, grid-gap, y áreas de grid para diseños tipo magazine.'
      },
      {
        titulo: 'Animaciones y Transiciones',
        contenido: 'Descubrí cómo dar vida a las interfaces con transitions, transforms, y @keyframes. Creé efectos hover sofisticados, animaciones de carga, y micro-interacciones que mejoran la UX.'
      },
      {
        titulo: 'Responsive Design & Media Queries',
        contenido: 'Aprendí a crear diseños que se adaptan a cualquier pantalla usando media queries, unidades relativas (rem, em, %, vw, vh), y el enfoque mobile-first para diseño responsive.'
      },
      {
        titulo: 'CSS Avanzado',
        contenido: 'Exploré pseudo-clases (:hover, :focus, :nth-child), pseudo-elementos (::before, ::after), variables CSS (custom properties), y técnicas de optimización para rendimiento.'
      }
    ],
    aprendizajes: [
      'La importancia de escribir HTML semántico no solo para SEO, sino para accesibilidad',
      'Flexbox es ideal para layouts unidimensionales (filas o columnas), Grid para bidimensionales',
      'Las animaciones CSS son más performantes que JavaScript para efectos visuales simples',
      'Mobile-first es más que una técnica: es una mentalidad de diseño',
      'La especificidad en CSS puede ser tu mejor amiga o tu peor enemiga si no la entiendes'
    ],
    proyectos: [
      'Landing page responsive con Flexbox',
      'Dashboard layout con CSS Grid',
      'Galería de imágenes con efectos hover y transitions',
      'Menú de navegación animado',
      'Cards con animaciones 3D usando transforms'
    ],
    herramientas: ['HTML5', 'CSS3', 'Chrome DevTools', 'Flexbox', 'CSS Grid', 'Sass/SCSS'],
    recursos: [
      'MDN Web Docs - Referencia definitiva de CSS',
      'CSS-Tricks - Guías y trucos avanzados',
      'Can I Use - Compatibilidad de navegadores',
      'Flexbox Froggy - Juego para aprender Flexbox',
      'Grid Garden - Juego para dominar CSS Grid'
    ]
  };

  return (
    <div className="min-h-screen text-gray-900 bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
        <div className="max-w-4xl mx-auto">
          <a href="/#roadmap" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-8 font-medium transition-colors group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Volver al Roadmap
          </a>
          
          <div className="bg-gradient-to-br from-pink-500 to-purple-600 rounded-full w-20 h-20 flex items-center justify-center mb-6 shadow-lg">
            <span className="text-4xl">{semanaData.emoji}</span>
          </div>

          <h1 className="text-5xl font-bold mb-4 text-gray-900">
            Semana {semanaData.numero.toString().padStart(2, '0')}
          </h1>
          <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
            {semanaData.titulo}
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            {semanaData.descripcion}
          </p>
        </div>
      </section>

      {/* Temas Principales */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <BookOpen className="text-pink-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Temas Principales</h3>
          </div>
          
          <div className="space-y-6">
            {semanaData.temas.map((tema, index) => (
              <div key={index} className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-lg border-l-4 border-pink-600 hover:shadow-lg transition-shadow">
                <h4 className="text-xl font-bold text-pink-600 mb-3">{tema.titulo}</h4>
                <p className="text-gray-700 leading-relaxed">{tema.contenido}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proyectos Realizados */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Palette className="text-purple-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Proyectos Realizados</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {semanaData.proyectos.map((proyecto, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border-2 border-purple-100 hover:border-purple-400 transition-all hover:shadow-lg">
                <div className="flex items-start gap-3">
                  <span className="text-purple-600 font-bold text-2xl flex-shrink-0">→</span>
                  <p className="text-gray-700 font-medium">{proyecto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Aprendizajes Clave */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Lightbulb className="text-amber-500" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Aprendizajes Clave</h3>
          </div>
          
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-lg border-2 border-amber-200 shadow-lg">
            <ul className="space-y-4">
              {semanaData.aprendizajes.map((aprendizaje, index) => (
                <li key={index} className="flex gap-4">
                  <span className="text-amber-500 font-bold text-xl flex-shrink-0">✓</span>
                  <p className="text-gray-700 text-lg">{aprendizaje}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Herramientas */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Code className="text-pink-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Herramientas & Tecnologías</h3>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {semanaData.herramientas.map((herramienta, index) => (
              <span key={index} className="px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                {herramienta}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Recursos Útiles */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <BookOpen className="text-indigo-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Recursos Útiles</h3>
          </div>
          
          <div className="bg-indigo-50 p-8 rounded-lg border-2 border-indigo-200">
            <ul className="space-y-3">
              {semanaData.recursos.map((recurso, index) => (
                <li key={index} className="flex gap-3 items-start">
                  <span className="text-indigo-600 font-bold text-lg flex-shrink-0">📚</span>
                  <p className="text-gray-700 font-medium">{recurso}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-white mb-6">¿Quieres ver más de mi progreso?</h3>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/#roadmap" className="px-8 py-3 bg-white text-purple-600 rounded-lg hover:shadow-xl transition-all font-semibold">
              Ver todo el Roadmap
            </a>
            <a href="/#proyectos" className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-purple-600 transition-all font-semibold">
              Ver Proyectos
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
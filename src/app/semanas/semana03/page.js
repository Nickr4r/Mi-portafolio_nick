'use client'
import { useState } from 'react';
import { ArrowLeft, Code, BookOpen, Lightbulb, Zap, Layout } from 'lucide-react';

export default function Semana3() {
  const semanaData = {
    numero: 3,
    titulo: 'Bootstrap & Tailwind CSS',
    emoji: '✨',
    descripcion: 'Esta semana exploré dos de los frameworks CSS más poderosos del ecosistema web. Bootstrap me enseñó los componentes prediseñados, mientras que Tailwind revolucionó completamente mi forma de pensar en el diseño con su filosofía utility-first.',
    temas: [
      {
        titulo: 'Bootstrap 5 - Sistema de Grid',
        contenido: 'Aprendí el sistema de 12 columnas de Bootstrap, cómo usar containers, rows, y cols para crear layouts responsive. Entendí los breakpoints (xs, sm, md, lg, xl, xxl) y cómo combinarlos para diferentes dispositivos.'
      },
      {
        titulo: 'Componentes de Bootstrap',
        contenido: 'Exploré la biblioteca completa de componentes: navbar, cards, modals, alerts, buttons, forms, carousel, accordion, y más. Aprendí a customizarlos con clases utility y modificadores.'
      },
      {
        titulo: 'Utilidades de Bootstrap',
        contenido: 'Dominé las clases utility de Bootstrap para spacing (m-, p-), display (d-flex, d-grid), colores (text-, bg-), borders, shadows, y más. Entendí cómo combinarlas para prototipar rápidamente.'
      },
      {
        titulo: 'Tailwind CSS - Filosofía Utility-First',
        contenido: 'Descubrí el enfoque utility-first: en lugar de escribir CSS custom, componer diseños con clases utilitarias. Esto cambió completamente mi workflow y velocidad de desarrollo.'
      },
      {
        titulo: 'Sistema de Diseño de Tailwind',
        contenido: 'Aprendí sobre el sistema de diseño integrado: spacing scale, color palette, typography scale, breakpoints responsive, y cómo todo está pensado para mantener consistencia visual.'
      },
      {
        titulo: 'Tailwind - Clases Avanzadas',
        contenido: 'Exploré estados como hover:, focus:, active:, group-hover:, peer, variantes responsive (sm:, md:, lg:), dark mode, y cómo crear componentes reutilizables con @apply.'
      },
      {
        titulo: 'Comparación y Casos de Uso',
        contenido: 'Entendí cuándo usar cada framework: Bootstrap para MVPs rápidos con diseño consistente, Tailwind para proyectos custom donde el control total del diseño es prioridad.'
      }
    ],
    aprendizajes: [
      'Bootstrap es excelente para prototipos rápidos y proyectos con diseño corporativo estándar',
      'Tailwind te da control total pero requiere más decisiones de diseño desde el inicio',
      'La filosofía utility-first de Tailwind elimina el problema de nombrar clases CSS',
      'Ambos frameworks son herramientas: lo importante es saber cuándo usar cada uno',
      'PurgeCSS/JIT compiler de Tailwind es crucial para mantener el CSS bundle pequeño',
      'Bootstrap tiene más componentes JS prediseñados, Tailwind se enfoca solo en estilos'
    ],
    proyectos: [
      'Landing page corporativa con Bootstrap',
      'Dashboard admin con componentes de Bootstrap',
      'Portfolio personal con Tailwind CSS',
      'E-commerce product page con Tailwind',
      'Blog layout combinando ambos frameworks (experimento)',
      'Sistema de componentes reutilizables con Tailwind'
    ],
    comparacion: [
      {
        aspecto: 'Curva de aprendizaje',
        bootstrap: 'Fácil: Componentes listos para usar',
        tailwind: 'Media: Requiere aprender muchas utility classes'
      },
      {
        aspecto: 'Velocidad de desarrollo',
        bootstrap: 'Muy rápida para MVPs',
        tailwind: 'Rápida una vez dominas las utilities'
      },
      {
        aspecto: 'Personalización',
        bootstrap: 'Limitada sin override de Sass',
        tailwind: 'Total: Diseños completamente únicos'
      },
      {
        aspecto: 'Tamaño del bundle',
        bootstrap: '~200KB (todos los componentes)',
        tailwind: '~10KB (con PurgeCSS/JIT)'
      }
    ],
    herramientas: ['Bootstrap 5', 'Tailwind CSS', 'PostCSS', 'PurgeCSS', 'Sass', 'Tailwind JIT'],
    recursos: [
      'Bootstrap Docs - Documentación oficial completa',
      'Tailwind CSS Docs - Guía definitiva con ejemplos',
      'Tailwind UI - Componentes premium de los creadores',
      'Flowbite - Componentes Open Source para Tailwind',
      'daisyUI - Plugin de componentes para Tailwind',
      'Headless UI - Componentes accesibles sin estilos'
    ]
  };

  return (
    <div className="min-h-screen text-gray-900 bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto">
          <a href="/#roadmap" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-8 font-medium transition-colors group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Volver al Roadmap
          </a>
          
          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full w-20 h-20 flex items-center justify-center mb-6 shadow-lg">
            <span className="text-4xl">{semanaData.emoji}</span>
          </div>

          <h1 className="text-5xl font-bold mb-4 text-gray-900">
            Semana {semanaData.numero.toString().padStart(2, '0')}
          </h1>
          <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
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
            <BookOpen className="text-cyan-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Temas Principales</h3>
          </div>
          
          <div className="space-y-6">
            {semanaData.temas.map((tema, index) => (
              <div key={index} className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 rounded-lg border-l-4 border-cyan-600 hover:shadow-lg transition-shadow">
                <h4 className="text-xl font-bold text-cyan-600 mb-3">{tema.titulo}</h4>
                <p className="text-gray-700 leading-relaxed">{tema.contenido}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparación Bootstrap vs Tailwind */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Layout className="text-blue-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Bootstrap vs Tailwind</h3>
          </div>
          
          <div className="space-y-4">
            {semanaData.comparacion.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border-2 border-blue-100 hover:border-blue-400 transition-all">
                <h4 className="text-lg font-bold text-blue-600 mb-4">{item.aspecto}</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="text-purple-600 font-semibold mb-2">Bootstrap</p>
                    <p className="text-gray-700">{item.bootstrap}</p>
                  </div>
                  <div className="bg-cyan-50 p-4 rounded-lg">
                    <p className="text-cyan-600 font-semibold mb-2">Tailwind</p>
                    <p className="text-gray-700">{item.tailwind}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proyectos Realizados */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Zap className="text-amber-500" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Proyectos Realizados</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {semanaData.proyectos.map((proyecto, index) => (
              <div key={index} className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-lg border-2 border-cyan-100 hover:border-cyan-400 transition-all hover:shadow-lg">
                <div className="flex items-start gap-3">
                  <span className="text-cyan-600 font-bold text-2xl flex-shrink-0">→</span>
                  <p className="text-gray-700 font-medium">{proyecto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Aprendizajes Clave */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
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
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Code className="text-cyan-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Herramientas & Tecnologías</h3>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {semanaData.herramientas.map((herramienta, index) => (
              <span key={index} className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                {herramienta}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Recursos Útiles */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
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
      <section className="py-20 px-6 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-white mb-6">¿Quieres ver más de mi progreso?</h3>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/#roadmap" className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:shadow-xl transition-all font-semibold">
              Ver todo el Roadmap
            </a>
            <a href="/#proyectos" className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-blue-600 transition-all font-semibold">
              Ver Proyectos
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
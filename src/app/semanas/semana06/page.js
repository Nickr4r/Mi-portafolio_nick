'use client'
import { useState } from 'react';
import { ArrowLeft, Code, BookOpen, Lightbulb, Zap, Rocket, Package, Terminal } from 'lucide-react';

export default function Semana6() {
  const semanaData = {
    numero: 6,
    titulo: 'React & Vite',
    emoji: '🔥',
    descripcion: 'La semana final consolidó todo lo aprendido. Descubrí Vite, una herramienta de desarrollo que revoluciona la forma en que creamos aplicaciones React. También nos introdujeron a Next.js, el framework de React que lleva el desarrollo web al siguiente nivel con rendering del lado del servidor.',
    temas: [
      {
        titulo: 'Instalación de React con Vite',
        contenido: 'Aprendí a crear proyectos React usando Vite con npm create vite@latest. Vite es mucho más rápido que Create React App gracias a su uso de módulos ES nativos. La experiencia de desarrollo mejoró drásticamente con tiempos de inicio instantáneos.'
      },
      {
        titulo: 'Vite - Build Tool Moderno',
        contenido: 'Vite usa esbuild (escrito en Go) para el bundling en desarrollo, lo que lo hace extremadamente rápido. En producción usa Rollup para optimizar el código. Entendí por qué Vite está reemplazando a Webpack en muchos proyectos.'
      },
      {
        titulo: 'Hot Module Replacement (HMR)',
        contenido: 'El HMR de Vite es instantáneo: los cambios se reflejan en el navegador sin recargar la página completa. Esto preserva el estado de la aplicación y hace el desarrollo increíblemente ágil.'
      },
      {
        titulo: 'Estructura de Proyecto con Vite',
        contenido: 'Aprendí la estructura estándar: src/ para código fuente, public/ para assets estáticos, vite.config.js para configuración. Entendí cómo importar CSS, imágenes y otros assets de forma óptima.'
      },
      {
        titulo: 'Módulos ES Nativos',
        contenido: 'Vite aprovecha los import/export nativos del navegador en desarrollo, eliminando la necesidad de bundling. Esto hace que el servidor de desarrollo sea casi instantáneo, incluso en proyectos grandes.'
      },
      {
        titulo: 'Optimización y Build de Producción',
        contenido: 'npm run build genera una versión optimizada con code splitting, tree shaking, minificación y compresión. Aprendí a analizar el bundle size y optimizar imports para mejor rendimiento.'
      },
      {
        titulo: 'Introducción a Next.js',
        contenido: 'Nos presentaron Next.js, el framework de React para producción. Aprendí sobre Server-Side Rendering (SSR), Static Site Generation (SSG), y el nuevo App Router con React Server Components.'
      },
      {
        titulo: 'Next.js vs React puro',
        contenido: 'Entendí las diferencias: Next.js incluye routing, SSR, optimización de imágenes, API routes y más out-of-the-box. Es ideal para aplicaciones de producción mientras que React + Vite es excelente para proyectos más simples o aprendizaje.'
      }
    ],
    aprendizajes: [
      'Vite es significativamente más rápido que Create React App en desarrollo',
      'El tiempo de inicio en frío de Vite es prácticamente instantáneo',
      'Next.js resuelve muchos problemas de SEO que React SPA tiene',
      'Server Components en Next.js permiten mejor rendimiento y menos JavaScript en el cliente',
      'El routing file-based de Next.js elimina la necesidad de configurar React Router',
      'npm create vite@latest es el comando más rápido para iniciar un proyecto React moderno',
      'La optimización automática de imágenes en Next.js es un game-changer para performance'
    ],
    comandos: [
      {
        comando: 'npm create vite@latest',
        descripcion: 'Crear nuevo proyecto con Vite (seleccionar React)'
      },
      {
        comando: 'npm install',
        descripcion: 'Instalar dependencias del proyecto'
      },
      {
        comando: 'npm run dev',
        descripcion: 'Iniciar servidor de desarrollo (usualmente en puerto 5173)'
      },
      {
        comando: 'npm run build',
        descripcion: 'Crear build de producción optimizado'
      },
      {
        comando: 'npm run preview',
        descripcion: 'Previsualizar build de producción localmente'
      },
      {
        comando: 'npx create-next-app@latest',
        descripcion: 'Crear nuevo proyecto con Next.js'
      }
    ],
    proyectos: [
      'Portfolio personal con Vite + React',
      'Single Page Application (SPA) optimizada',
      'Aplicación con múltiples rutas usando React Router',
      'Dashboard con gráficos y data fetching',
      'E-commerce frontend con carrito',
      'Blog estático con Next.js (introducción)',
      'Migración de proyecto de CRA a Vite'
    ],
    comparacion: [
      {
        aspecto: 'Tiempo de inicio',
        vite: '~200ms (instantáneo)',
        cra: '~10-30s (lento)'
      },
      {
        aspecto: 'Hot Module Replacement',
        vite: 'Instantáneo (<50ms)',
        cra: '1-3s (perceptible)'
      },
      {
        aspecto: 'Build de producción',
        vite: 'Rollup (optimizado)',
        cra: 'Webpack (más lento)'
      },
      {
        aspecto: 'Configuración',
        vite: 'Mínima, casi zero-config',
        cra: 'Oculta, requiere eject para customizar'
      }
    ],
    herramientas: ['Vite', 'React 18', 'Rollup', 'esbuild', 'Next.js 14', 'npm/pnpm'],
    recursos: [
      'Vite Official Docs - Documentación clara y concisa',
      'Next.js Official Docs - La mejor documentación de frameworks',
      'Vite vs CRA - Comparativas de rendimiento',
      'Awesome Vite - Plugins y recursos para Vite',
      'Next.js Examples - Repositorio con ejemplos oficiales',
      'Vercel - Plataforma de deploy ideal para Next.js'
    ]
  };

  return (
    <div className="min-h-screen text-gray-900 bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-purple-50 via-violet-50 to-fuchsia-50">
        <div className="max-w-4xl mx-auto">
          <a href="/#roadmap" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-8 font-medium transition-colors group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Volver al Roadmap
          </a>
          
          <div className="bg-gradient-to-br from-purple-600 to-fuchsia-600 rounded-full w-20 h-20 flex items-center justify-center mb-6 shadow-lg">
            <span className="text-4xl">{semanaData.emoji}</span>
          </div>

          <h1 className="text-5xl font-bold mb-4 text-gray-900">
            Semana {semanaData.numero.toString().padStart(2, '0')}
          </h1>
          <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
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
            <BookOpen className="text-purple-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Temas Principales</h3>
          </div>
          
          <div className="space-y-6">
            {semanaData.temas.map((tema, index) => (
              <div key={index} className="bg-gradient-to-r from-purple-50 to-fuchsia-50 p-6 rounded-lg border-l-4 border-purple-600 hover:shadow-lg transition-shadow">
                <h4 className="text-xl font-bold text-purple-600 mb-3">{tema.titulo}</h4>
                <p className="text-gray-700 leading-relaxed">{tema.contenido}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comandos Esenciales */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Terminal className="text-fuchsia-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Comandos Esenciales</h3>
          </div>
          
          <div className="space-y-4">
            {semanaData.comandos.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border-2 border-fuchsia-100 hover:border-fuchsia-400 transition-all hover:shadow-lg">
                <code className="block bg-gray-900 text-green-400 p-4 rounded-lg mb-3 font-mono text-sm">
                  $ {item.comando}
                </code>
                <p className="text-gray-700">{item.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparación Vite vs CRA */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Zap className="text-purple-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Vite vs Create React App</h3>
          </div>
          
          <div className="space-y-4">
            {semanaData.comparacion.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border-2 border-purple-100 hover:border-purple-400 transition-all">
                <h4 className="text-lg font-bold text-purple-600 mb-4">{item.aspecto}</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-purple-50 to-fuchsia-50 p-4 rounded-lg">
                    <p className="text-purple-600 font-semibold mb-2">⚡ Vite</p>
                    <p className="text-gray-700">{item.vite}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-600 font-semibold mb-2">🐌 Create React App</p>
                    <p className="text-gray-700">{item.cra}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proyectos Realizados */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Rocket className="text-fuchsia-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Proyectos Realizados</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {semanaData.proyectos.map((proyecto, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-50 to-fuchsia-50 p-6 rounded-lg border-2 border-purple-100 hover:border-purple-400 transition-all hover:shadow-lg">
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
            <Package className="text-purple-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Herramientas & Tecnologías</h3>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {semanaData.herramientas.map((herramienta, index) => (
              <span key={index} className="px-6 py-3 bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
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

      {/* CTA Final */}
      <section className="py-20 px-6 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-white mb-4">🎉 ¡Fin del Bootcamp!</h3>
          <p className="text-xl text-purple-100 mb-8">6 semanas intensas de aprendizaje. De fundamentos a React con herramientas modernas.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/#roadmap" className="px-8 py-3 bg-white text-purple-600 rounded-lg hover:shadow-xl transition-all font-semibold">
              Ver todo el Roadmap
            </a>
            <a href="/#proyectos" className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-purple-600 transition-all font-semibold">
              Ver Proyectos
            </a>
            <a href="/#contacto" className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-purple-600 transition-all font-semibold">
              Contáctame
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
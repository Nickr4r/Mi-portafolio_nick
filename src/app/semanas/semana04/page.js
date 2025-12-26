'use client'
import { useState } from 'react';
import { ArrowLeft, Code, BookOpen, Lightbulb, Zap, Terminal, Cpu } from 'lucide-react';

export default function Semana4() {
  const semanaData = {
    numero: 4,
    titulo: 'JavaScript (Básico & Avanzado)',
    emoji: '⚡',
    descripcion: 'Una inmersión profunda en el lenguaje que impulsa la web moderna. Desde los fundamentos hasta conceptos avanzados como closures y programación asíncrona, esta semana transformó mi comprensión de JavaScript y cómo escribir código verdaderamente profesional.',
    temas: [
      {
        titulo: 'Fundamentos de JavaScript',
        contenido: 'Variables (var, let, const), tipos de datos (primitivos y objetos), operadores, estructuras de control (if/else, switch, loops), funciones básicas y scope. Entendí la diferencia entre declaración y expresión de funciones.'
      },
      {
        titulo: 'ES6+ Características Modernas',
        contenido: 'Arrow functions, template literals, destructuring (arrays y objetos), spread/rest operators, default parameters, y enhanced object literals. Estas características modernas cambiaron completamente mi forma de escribir JavaScript.'
      },
      {
        titulo: 'Manipulación del DOM',
        contenido: 'Selección de elementos (querySelector, getElementById), modificación de contenido, atributos y estilos, creación y eliminación de elementos, event listeners y event delegation. Aprendí a hacer páginas interactivas sin frameworks.'
      },
      {
        titulo: 'Arrays y Métodos Funcionales',
        contenido: 'Dominé map(), filter(), reduce(), find(), some(), every(), forEach(). Entendí la programación funcional en JavaScript y cómo estos métodos hacen el código más limpio y declarativo que los loops tradicionales.'
      },
      {
        titulo: 'Objetos y Prototipos',
        contenido: 'Object literals, métodos de objetos, this keyword, prototypal inheritance, constructor functions, y Object.create(). Comprendí cómo funciona realmente la herencia en JavaScript bajo el capó.'
      },
      {
        titulo: 'Closures y Scope',
        contenido: 'Function scope, block scope, lexical scope, closures y sus casos de uso prácticos (módulos, funciones privadas, callbacks). Este fue uno de los conceptos más poderosos y al mismo tiempo complejos.'
      },
      {
        titulo: 'Programación Asíncrona',
        contenido: 'Callbacks, callback hell, Promises (then/catch/finally), async/await, manejo de errores con try/catch. Aprendí a manejar operaciones asíncronas de forma limpia y a entender el Event Loop.'
      },
      {
        titulo: 'Módulos ES6',
        contenido: 'Import/export, named exports vs default exports, module patterns. Entendí cómo organizar código en archivos separados y crear arquitecturas escalables.'
      }
    ],
    aprendizajes: [
      'JavaScript es un lenguaje de tipado dinámico pero eso no significa que debamos ignorar los tipos',
      'Los closures son fundamentales para entender React Hooks y muchos patrones avanzados',
      'async/await es syntactic sugar sobre Promises pero hace el código asíncrono más legible',
      'El Event Loop es crucial para entender cómo JavaScript maneja asincronía siendo single-threaded',
      'La programación funcional con map/filter/reduce produce código más predecible y testeable',
      'this en JavaScript es complicado: su valor depende de CÓMO se llama la función, no dónde se define',
      'Entender la diferencia entre == y === evita bugs sutiles y frustrantes'
    ],
    proyectos: [
      'To-Do List interactiva con localStorage',
      'Calculadora funcional con manejo de eventos',
      'Consumo de API REST con fetch y async/await',
      'Juego de memoria (Memory Game)',
      'Validación de formularios en tiempo real',
      'Generador de contraseñas aleatorias',
      'Reloj digital con setInterval',
      'Galería de imágenes con lazy loading'
    ],
    conceptosClave: [
      {
        concepto: 'Hoisting',
        explicacion: 'Las declaraciones se mueven al inicio del scope antes de la ejecución'
      },
      {
        concepto: 'Event Loop',
        explicacion: 'Mecanismo que permite JavaScript ser asíncrono a pesar de ser single-threaded'
      },
      {
        concepto: 'Closure',
        explicacion: 'Función que "recuerda" variables de su scope externo incluso después de que este termine'
      },
      {
        concepto: 'Promise',
        explicacion: 'Objeto que representa el resultado eventual de una operación asíncrona'
      }
    ],
    herramientas: ['JavaScript ES6+', 'Node.js', 'Chrome DevTools', 'ESLint', 'Babel', 'npm'],
    recursos: [
      'MDN JavaScript Guide - Documentación oficial más completa',
      'JavaScript.info - Tutorial moderno y detallado',
      'You Don\'t Know JS (book series) - Deep dive en JavaScript',
      'Eloquent JavaScript - Libro gratuito para dominar JS',
      'JavaScript30 - 30 proyectos en 30 días',
      'FreeCodeCamp JavaScript Algorithms'
    ]
  };

  return (
    <div className="min-h-screen text-gray-900 bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50">
        <div className="max-w-4xl mx-auto">
          <a href="/#roadmap" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-8 font-medium transition-colors group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Volver al Roadmap
          </a>
          
          <div className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full w-20 h-20 flex items-center justify-center mb-6 shadow-lg">
            <span className="text-4xl">{semanaData.emoji}</span>
          </div>

          <h1 className="text-5xl font-bold mb-4 text-gray-900">
            Semana {semanaData.numero.toString().padStart(2, '0')}
          </h1>
          <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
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
            <BookOpen className="text-yellow-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Temas Principales</h3>
          </div>
          
          <div className="space-y-6">
            {semanaData.temas.map((tema, index) => (
              <div key={index} className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg border-l-4 border-yellow-600 hover:shadow-lg transition-shadow">
                <h4 className="text-xl font-bold text-yellow-600 mb-3">{tema.titulo}</h4>
                <p className="text-gray-700 leading-relaxed">{tema.contenido}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conceptos Clave */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Cpu className="text-orange-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Conceptos Técnicos Clave</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {semanaData.conceptosClave.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border-2 border-orange-100 hover:border-orange-400 transition-all hover:shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <Terminal className="text-orange-600" size={24} />
                  <h4 className="text-lg font-bold text-orange-600">{item.concepto}</h4>
                </div>
                <p className="text-gray-700">{item.explicacion}</p>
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
              <div key={index} className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-lg border-2 border-yellow-100 hover:border-yellow-400 transition-all hover:shadow-lg">
                <div className="flex items-start gap-3">
                  <span className="text-yellow-600 font-bold text-2xl flex-shrink-0">→</span>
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
            <Code className="text-yellow-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Herramientas & Tecnologías</h3>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {semanaData.herramientas.map((herramienta, index) => (
              <span key={index} className="px-6 py-3 bg-gradient-to-r from-yellow-600 to-orange-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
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
      <section className="py-20 px-6 bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-white mb-6">¿Quieres ver más de mi progreso?</h3>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/#roadmap" className="px-8 py-3 bg-white text-orange-600 rounded-lg hover:shadow-xl transition-all font-semibold">
              Ver todo el Roadmap
            </a>
            <a href="/#proyectos" className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-orange-600 transition-all font-semibold">
              Ver Proyectos
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
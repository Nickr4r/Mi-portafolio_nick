'use client'
import { useState } from 'react';
import { ArrowLeft, Code, BookOpen, Lightbulb, Zap, Layers, RefreshCw } from 'lucide-react';

export default function Semana5() {
  const semanaData = {
    numero: 5,
    titulo: 'JavaScript & React',
    emoji: '⚛️',
    descripcion: 'Esta semana cambió completamente mi perspectiva sobre el desarrollo frontend. React no es solo una librería, es una nueva forma de pensar en interfaces de usuario: declarativa, basada en componentes y extremadamente poderosa.',
    temas: [
      {
        titulo: 'Introducción a React y JSX',
        contenido: 'Entendí qué es React, por qué revolucionó el desarrollo web, y cómo JSX combina JavaScript con sintaxis similar a HTML. Aprendí que JSX es syntactic sugar que se compila a JavaScript puro con React.createElement().'
      },
      {
        titulo: 'Componentes Funcionales',
        contenido: 'Descubrí cómo crear componentes reutilizables como funciones JavaScript. Los componentes son el corazón de React: piezas independientes de UI que reciben props y retornan elementos JSX para renderizar.'
      },
      {
        titulo: 'Props - Comunicación entre Componentes',
        contenido: 'Aprendí a pasar datos de padres a hijos mediante props. Entendí que las props son read-only (inmutables) y que el flujo de datos en React es unidireccional (one-way data flow), lo cual hace el código más predecible.'
      },
      {
        titulo: 'Eventos en React',
        contenido: 'Los eventos en React son similares al DOM pero con camelCase (onClick, onChange). Aprendí a manejar eventos, pasar funciones como props, y entendí por qué a veces necesitamos arrow functions para preservar el contexto.'
      },

    ],
    aprendizajes: [
      'React piensa en UI como una función del estado: UI = f(state)',
      'El Virtual DOM permite a React ser increíblemente rápido al minimizar manipulaciones del DOM real',
      'Los hooks solo funcionan en componentes funcionales y deben llamarse en el top level',
      'Nunca mutar el estado directamente: siempre usar setState o la función del hook',
      'useEffect con array vacío [] se ejecuta solo una vez (componentDidMount)',
      'Cada componente debe tener una sola responsabilidad (Single Responsibility Principle)',
      'Props down, events up: el patrón de comunicación básico en React',
      'El key prop ayuda a React identificar qué items cambiaron en listas'
    ],
    proyectos: [
      'Contador interactivo con useState',
      'To-Do List con agregar/eliminar tareas',
      'Formulario de registro con validación',
      'Buscador en tiempo real con useEffect',
      'Galería de imágenes con paginación',
      'Weather App consumiendo API',
      'Shopping Cart básico',
      'Sistema de tabs/pestañas'
    ],
    hooksEsenciales: [
      {
        hook: 'useState',
        uso: 'Agregar estado local a componentes funcionales',
        ejemplo: 'const [count, setCount] = useState(0)'
      },
      {
        hook: 'useEffect',
        uso: 'Ejecutar side effects (API calls, subscriptions, DOM)',
        ejemplo: 'useEffect(() => { /* código */ }, [dependencies])'
      },
      {
        hook: 'useContext',
        uso: 'Consumir contexto sin prop drilling',
        ejemplo: 'const value = useContext(MyContext)'
      },
      {
        hook: 'useRef',
        uso: 'Referenciar elementos DOM o valores persistentes',
        ejemplo: 'const inputRef = useRef(null)'
      }
    ],
    herramientas: ['React 18', 'JSX', 'React DevTools', 'Create React App', 'npm/yarn', 'Babel'],
    recursos: [
      'React Official Docs - Documentación oficial (nueva versión)',
      'React Beta Docs - Nueva documentación con hooks first',
      'Scrimba React Course - Tutorial interactivo gratuito',
      'Kent C. Dodds Blog - Experto en React y testing',
      'React Patterns - Patrones comunes y best practices',
      'Awesome React - Lista curada de recursos React'
    ]
  };

  return (
    <div className="min-h-screen text-gray-900 bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-cyan-50 via-sky-50 to-blue-50">
        <div className="max-w-4xl mx-auto">
          <a href="/#roadmap" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-8 font-medium transition-colors group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Volver al Roadmap
          </a>
          
          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full w-20 h-20 flex items-center justify-center mb-6 shadow-lg animate-spin-slow">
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


      {/* Herramientas */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Zap className="text-cyan-600" size={32} />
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
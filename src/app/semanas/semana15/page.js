'use client'
import { ArrowLeft, BookOpen, Lightbulb, Rocket, Package } from 'lucide-react';

export default function Semana15() {

  const semanaData = {
    numero: 15,
    titulo: 'Sistema de IA para Clasificación de Patentes basado en NLP',
    emoji: '🤖📄',
    descripcion:
      'Durante esta semana se analizó el artículo PyPatentAlice y se diseñó un sistema completo de inteligencia artificial para la clasificación de textos de patentes según el criterio de la decisión Alice v. CLS Bank, integrando NLP, Machine Learning y arquitectura web moderna.',
    temas: [
      {
        titulo: 'Análisis del artículo PyPatentAlice',
        contenido:
          'Se estudió un modelo de clasificación de texto basado en NLP para identificar si una reivindicación de patente es elegible o no tras la decisión Alice (2014), permitiendo analizar impactos económicos y de innovación.'
      },
      {
        titulo: 'Modelo de Inteligencia Artificial',
        contenido:
          'Se implementó un modelo supervisado de clasificación binaria utilizando Support Vector Machine (SVM) junto con representación TF-IDF para transformar textos legales en vectores numéricos.'
      },
      {
        titulo: 'Arquitectura del Sistema',
        contenido:
          'El sistema adopta una arquitectura Cliente–Servidor en tres capas: Frontend en React, Backend mediante Flask API REST y servicios internos de NLP e inferencia del modelo.'
      },
      {
        titulo: 'Backend con Flask',
        contenido:
          'El backend fue desarrollado en Python con Flask, organizado por capas de rutas, lógica de negocio y modelo de IA, incorporando autenticación segura basada en JWT.'
      },
      {
        titulo: 'Frontend con React',
        contenido:
          'La interfaz se desarrolló en React con una arquitectura basada en componentes, permitiendo el envío de textos, la visualización de resultados y una experiencia de usuario clara y responsiva.'
      },
      {
        titulo: 'Base de Datos MySQL',
        contenido:
          'Se diseñó una base de datos relacional para gestionar usuarios y resultados del análisis, asegurando integridad referencial, seguridad y trazabilidad histórica.'
      }
    ],
    proyectos: [
      'Sistema de clasificación automática de patentes',
      'API REST para análisis de textos legales',
      'Panel web para visualización de resultados',
      'Historial de análisis por usuario',
      'Arquitectura IA aplicada al dominio legal'
    ],
    aprendizajes: [
      'Comprendí la aplicación del NLP y Machine Learning en el ámbito legal',
      'Aprendí a diseñar arquitecturas cliente-servidor escalables',
      'Reforcé el uso de Flask para APIs REST con autenticación JWT',
      'Entendí la importancia de la interpretabilidad de modelos de IA',
      'Integré frontend, backend y modelo de IA en un sistema completo'
    ],
    herramientas: [
      'Python',
      'Flask',
      'Support Vector Machine (SVM)',
      'TF-IDF',
      'NLP',
      'React',
      'MySQL',
      'JWT',
      'API REST'
    ],
    conclusion:
      'El sistema de IA de patentes demuestra cómo la inteligencia artificial puede apoyar la toma de decisiones jurídicas, ofreciendo resultados interpretables, escalables y reproducibles.'
  };

  return (
    <div className="min-h-screen text-gray-900 bg-white">

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-indigo-50 via-purple-50 to-fuchsia-50">
        <div className="max-w-4xl mx-auto">
          <a href="/#roadmap" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-8 font-medium">
            <ArrowLeft size={20} /> Volver al Roadmap
          </a>

          <div className="bg-gradient-to-br from-indigo-600 to-fuchsia-600 rounded-full w-20 h-20 flex items-center justify-center mb-6 shadow-lg">
            <span className="text-4xl">{semanaData.emoji}</span>
          </div>

          <h1 className="text-5xl font-bold mb-4">
            Semana {semanaData.numero.toString().padStart(2, '0')}
          </h1>

          <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-transparent">
            {semanaData.titulo}
          </h2>

          <p className="text-xl text-gray-700 leading-relaxed">
            {semanaData.descripcion}
          </p>
        </div>
      </section>

      {/* Temas */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <BookOpen size={32} className="text-indigo-600" />
            <h3 className="text-3xl font-bold">Temas Principales</h3>
          </div>

          <div className="space-y-6">
            {semanaData.temas.map((tema, i) => (
              <div key={i} className="p-6 bg-gradient-to-r from-indigo-50 to-fuchsia-50 rounded-lg border-l-4 border-indigo-600">
                <h4 className="text-xl font-bold text-indigo-600 mb-3">
                  {tema.titulo}
                </h4>
                <p className="text-gray-700">{tema.contenido}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proyectos */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Rocket size={32} className="text-fuchsia-600" />
            <h3 className="text-3xl font-bold">Aplicaciones Desarrolladas</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {semanaData.proyectos.map((p, i) => (
              <div key={i} className="p-6 bg-white rounded-lg border shadow hover:shadow-lg transition">
                → {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Aprendizajes */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Lightbulb size={32} className="text-amber-500" />
            <h3 className="text-3xl font-bold">Aprendizajes Clave</h3>
          </div>

          <ul className="space-y-4 bg-amber-50 p-8 rounded-lg border">
            {semanaData.aprendizajes.map((a, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-amber-500 font-bold">✓</span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Herramientas */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Package size={32} className="text-indigo-600" />
            <h3 className="text-3xl font-bold">Tecnologías Utilizadas</h3>
          </div>

          <div className="flex flex-wrap gap-4">
            {semanaData.herramientas.map((h, i) => (
              <span key={i} className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white rounded-full font-semibold">
                {h}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Conclusión */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4">Conclusión</h3>
          <p className="text-xl opacity-90">
            {semanaData.conclusion}
          </p>
        </div>
      </section>

    </div>
  );
}

'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, BookOpen, Code, Lightbulb } from 'lucide-react'

export default function Semana10Page() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // ===== DATA SEMANA 10 =====
  const semanaData = {
    numero: 10,
    titulo: 'Desarrollo de Aplicaciones Java con JSP, Spring y Spring Boot',
    emoji: '☕',
    descripcion:
      'Durante esta semana profundicé en el desarrollo backend con Java, abordando desde la configuración de servidores web con Apache Tomcat, el uso de JSP, la gestión de dependencias con Maven, hasta la creación de APIs REST usando Spring Framework y Spring Boot bajo el modelo MVC.',
    temas: [
      {
        titulo: 'Servidor Web Apache Tomcat',
        contenido:
          'Aprendí el funcionamiento de Apache Tomcat como contenedor de servlets y JSP, su estructura de directorios (bin, conf, logs, webapps, etc.) y la configuración del archivo server.xml con conectores, puertos e hilos.'
      },
      {
        titulo: 'Gestión de Dependencias con Maven',
        contenido:
          'Comprendí el uso de Maven para gestionar dependencias, compilar proyectos, empaquetar aplicaciones y manejar el ciclo de vida del build mediante el archivo pom.xml y repositorios.'
      },
      {
        titulo: 'Jakarta Server Pages (JSP)',
        contenido:
          'Desarrollé aplicaciones web dinámicas usando JSP, comprendiendo scriptlets, expresiones, directivas, acciones y el uso de objetos implícitos como request, response, session y out.'
      },
      {
        titulo: 'Arquitectura MVC con JSP',
        contenido:
          'Apliqué el patrón Modelo–Vista–Controlador separando la lógica de negocio, la presentación y el control del flujo de la aplicación.'
      },
      {
        titulo: 'Spring Framework',
        contenido:
          'Estudié los conceptos fundamentales de Spring como Beans, Inversión de Control (IoC), Inyección de Dependencias (DI) y el uso del Spring Container para la gestión del ciclo de vida de los objetos.'
      },
      {
        titulo: 'Spring Boot y APIs REST',
        contenido:
          'Creé APIs RESTful con Spring Boot, integrando MySQL, Spring Data JPA y controladores REST para realizar operaciones CRUD y validaciones.'
      }
    ],
    aprendizajes: [
      'Comprendí la configuración y despliegue de aplicaciones Java en Apache Tomcat',
      'Aprendí a usar Maven para gestionar dependencias y el ciclo de vida del proyecto',
      'Desarrollé aplicaciones JSP usando formularios GET y POST',
      'Implementé el patrón MVC en aplicaciones Java',
      'Construí APIs REST con Spring Boot y Spring Data JPA',
      'Probé servicios REST usando Postman'
    ],
    herramientas: [
      'OpenJDK',
      'Apache Tomcat',
      'IntelliJ IDEA',
      'Maven',
      'JSP',
      'Spring Framework',
      'Spring Boot',
      'MySQL',
      'Postman'
    ]
  }

  return (
    <div className="min-h-screen text-gray-900 overflow-x-hidden bg-white">

      {/* HERO */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-indigo-50 via-white to-teal-50">
        <div className="max-w-4xl mx-auto">
          <a
            href="/#roadmap"
            className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-8 font-medium transition-colors group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Volver al Roadmap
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

      {/* TEMAS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <BookOpen className="text-indigo-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Temas Principales</h3>
          </div>

          <div className="space-y-6">
            {semanaData.temas.map((tema, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-indigo-50 to-teal-50 p-6 rounded-lg border-l-4 border-indigo-600 hover:shadow-lg transition-shadow"
              >
                <h4 className="text-xl font-bold text-indigo-600 mb-3">
                  {tema.titulo}
                </h4>
                <p className="text-gray-700 leading-relaxed">
                  {tema.contenido}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APRENDIZAJES */}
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

      {/* HERRAMIENTAS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Code className="text-indigo-600" size={32} />
            <h3 className="text-3xl font-bold text-gray-900">Herramientas Utilizadas</h3>
          </div>

          <div className="flex flex-wrap gap-4">
            {semanaData.herramientas.map((herramienta, index) => (
              <span
                key={index}
                className="px-6 py-3 bg-indigo-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                {herramienta}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-600 to-teal-500">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-white mb-6">
            ¿Quieres ver más de mi progreso?
          </h3>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="/#roadmap"
              className="px-8 py-3 bg-white text-indigo-600 rounded-lg hover:shadow-xl transition-all font-semibold"
            >
              Ver todo el Roadmap
            </a>
            <a
              href="/#proyectos"
              className="px-8 py-3 border-2 border-white text-white rounded-lg hover:bg-white hover:text-indigo-600 transition-all font-semibold"
            >
              Ver Proyectos
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}

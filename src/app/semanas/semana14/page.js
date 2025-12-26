'use client'
import { ArrowLeft, BookOpen, Lightbulb, Terminal, Package, Server } from 'lucide-react';

export default function Semana14() {
  const semanaData = {
    numero: 14,
    titulo: 'Desarrollo Backend con Python, Flask y Django',
    emoji: '🐍',
    descripcion:
      'Durante esta semana se abordaron los fundamentos del desarrollo backend utilizando Python. Se estudiaron servidores web, integración con Apache mediante mod_wsgi, fundamentos del lenguaje Python, buenas prácticas de codificación, así como el desarrollo de aplicaciones web con Flask y el uso de plantillas Jinja2.',
    temas: [
      {
        titulo: 'Servidor Web Apache HTTP Server',
        contenido:
          'Apache HTTP Server es el servidor web de código abierto más utilizado. Se encarga de recibir solicitudes HTTP/HTTPS, buscar los recursos solicitados y enviar respuestas al navegador del usuario.'
      },
      {
        titulo: 'Apache Lounge',
        contenido:
          'Apache Lounge proporciona versiones compiladas de Apache para Windows. Permite ejecutar Apache de forma portable sin necesidad de instalarlo como servicio.'
      },
      {
        titulo: 'Instalación y Configuración de mod_wsgi',
        contenido:
          'mod_wsgi es un módulo de Apache que permite ejecutar aplicaciones Python mediante el estándar WSGI, integrando frameworks como Flask y Django directamente en Apache.'
      },
      {
        titulo: 'Introducción al Lenguaje Python',
        contenido:
          'Python es un lenguaje interpretado, multiparadigma y de tipado dinámico. Utiliza bytecode y una máquina virtual para ejecutar programas de forma eficiente.'
      },
      {
        titulo: 'Historia y Evolución de Python',
        contenido:
          'Desde su creación por Guido van Rossum hasta Python 3.x, el lenguaje ha evolucionado incorporando mejoras en sintaxis, rendimiento y soporte para aplicaciones modernas.'
      },
      {
        titulo: 'Ámbitos de Uso de Python',
        contenido:
          'Python se utiliza en educación, ciencia de datos, inteligencia artificial, desarrollo web, automatización, scripting, IoT y desarrollo de software.'
      },
      {
        titulo: 'Instalación y Ejecución de Python',
        contenido:
          'Se realizó la instalación de Python en Windows, configuración del PATH y ejecución de scripts básicos desde la terminal.'
      },
      {
        titulo: 'Gestión de Dependencias con PIP',
        contenido:
          'PIP es el gestor de paquetes oficial de Python, utilizado para instalar, actualizar y administrar librerías desde PyPI.'
      },
      {
        titulo: 'Estándares de Código PEP 8',
        contenido:
          'PEP 8 define buenas prácticas de estilo en Python, como indentación de 4 espacios, longitud de línea, nombres de variables y organización de importaciones.'
      },
      {
        titulo: 'Sintaxis Básica de Python',
        contenido:
          'Se estudiaron variables, estructuras condicionales, bucles, funciones, manejo de archivos y programación orientada a objetos.'
      },
      {
        titulo: 'Framework Flask',
        contenido:
          'Flask es un microframework web ligero y flexible que permite crear aplicaciones web rápidamente mediante rutas, vistas y extensiones.'
      },
      {
        titulo: 'Motor de Plantillas Jinja2',
        contenido:
          'Jinja2 permite generar contenido HTML dinámico usando variables, bucles, condicionales, herencia de plantillas y filtros.'
      }
    ],
    aprendizajes: [
      'Comprendí el funcionamiento de un servidor web Apache',
      'Aprendí a integrar Python con Apache usando mod_wsgi',
      'Entendí la sintaxis y filosofía del lenguaje Python',
      'Aplicar buenas prácticas de codificación con PEP 8',
      'Desarrollar aplicaciones web básicas con Flask',
      'Separar lógica y presentación usando Jinja2',
      'Gestionar dependencias de proyectos Python con PIP'
    ],
    comandos: [
      {
        comando: 'python --version',
        descripcion: 'Verificar la versión instalada de Python'
      },
      {
        comando: 'pip install flask',
        descripcion: 'Instalar el framework Flask'
      },
      {
        comando: 'pip install mod_wsgi',
        descripcion: 'Instalar mod_wsgi para integración con Apache'
      },
      {
        comando: 'python app.py',
        descripcion: 'Ejecutar una aplicación Flask'
      }
    ],
    herramientas: [
      'Python 3.x',
      'Apache HTTP Server',
      'mod_wsgi',
      'Flask',
      'Jinja2',
      'PIP',
      'MySQL'
    ],
    recursos: [
      'https://www.python.org/',
      'https://docs.python.org/es/',
      'https://flask.palletsprojects.com/',
      'https://www.apachelounge.com/'
    ]
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* HERO */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-yellow-50 via-white to-orange-50">
        <div className="max-w-4xl mx-auto">
          <a href="/#roadmap" className="inline-flex items-center gap-2 text-orange-600 mb-8 font-medium">
            <ArrowLeft size={20} /> Volver al Roadmap
          </a>

          <div className="bg-orange-500 w-20 h-20 rounded-full flex items-center justify-center mb-6">
            <span className="text-4xl">{semanaData.emoji}</span>
          </div>

          <h1 className="text-5xl font-bold mb-4">Semana {semanaData.numero}</h1>
          <h2 className="text-3xl font-bold mb-6 text-orange-600">
            {semanaData.titulo}
          </h2>
          <p className="text-xl text-gray-700">{semanaData.descripcion}</p>
        </div>
      </section>

      {/* TEMAS */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <BookOpen className="text-orange-600" size={32} />
            <h3 className="text-3xl font-bold">Temas Desarrollados</h3>
          </div>

          <div className="space-y-6">
            {semanaData.temas.map((tema, i) => (
              <div key={i} className="p-6 border-l-4 border-orange-500 bg-orange-50 rounded-lg">
                <h4 className="text-xl font-bold text-orange-600 mb-2">
                  {tema.titulo}
                </h4>
                <p className="text-gray-700">{tema.contenido}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMANDOS */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <Terminal className="text-gray-700" size={32} />
            <h3 className="text-3xl font-bold">Comandos Utilizados</h3>
          </div>

          {semanaData.comandos.map((c, i) => (
            <div key={i} className="mb-4 bg-white p-6 rounded-lg border">
              <code className="block bg-gray-900 text-green-400 p-4 rounded mb-2">
                $ {c.comando}
              </code>
              <p>{c.descripcion}</p>
            </div>
          ))}
        </div>
      </section>

      {/* APRENDIZAJES */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <Lightbulb className="text-amber-500" size={32} />
            <h3 className="text-3xl font-bold">Aprendizajes Clave</h3>
          </div>

          <ul className="space-y-4">
            {semanaData.aprendizajes.map((a, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-amber-500 font-bold">✓</span>
                <p>{a}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HERRAMIENTAS */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <Package className="text-orange-600" size={32} />
            <h3 className="text-3xl font-bold">Herramientas</h3>
          </div>

          <div className="flex flex-wrap gap-4">
            {semanaData.herramientas.map((h, i) => (
              <span key={i} className="px-6 py-3 bg-orange-500 text-white rounded-full font-semibold">
                {h}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
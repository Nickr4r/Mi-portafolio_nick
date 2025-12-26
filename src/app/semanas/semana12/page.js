'use client'
import { ArrowLeft, Code, BookOpen, Lightbulb, Terminal, Package, ShieldCheck } from 'lucide-react';

export default function Semana12() {
  const semanaData = {
    numero: 12,
    titulo: 'Desarrollo Backend PHP Laravel Avanzado',
    emoji: '🛡️',
    descripcion:
      'En esta semana se consolidaron los conocimientos de desarrollo backend con Laravel, abordando autenticación, validaciones, protección de rutas y seguridad, así como el desarrollo de CRUD completos utilizando Eloquent ORM y Blade.',
    objetivos: [
      'Implementar autenticación de usuarios en Laravel',
      'Aplicar validaciones de formularios',
      'Gestionar sesiones y protección CSRF',
      'Desarrollar operaciones CRUD completas con Laravel',
      'Comprender el flujo de seguridad en aplicaciones web modernas'
    ],
    temas: [
      {
        titulo: 'Autenticación en Laravel',
        contenido:
          'Laravel ofrece un sistema de autenticación integrado que permite el registro de usuarios, inicio y cierre de sesión, protección de rutas y gestión segura de sesiones.'
      },
      {
        titulo: 'Laravel Breeze',
        contenido:
          'Se utilizó Laravel Breeze para implementar autenticación básica, generando formularios de login y registro, middleware de autenticación, vistas Blade y rutas protegidas.'
      },
      {
        titulo: 'Middleware de Autenticación',
        contenido:
          'El uso de middleware permite restringir el acceso a determinadas rutas, asegurando que solo los usuarios autenticados puedan interactuar con áreas sensibles del sistema.'
      },
      {
        titulo: 'Validación de Formularios',
        contenido:
          'Laravel valida automáticamente los datos enviados desde formularios, asegurando la integridad de la información antes de almacenarla en la base de datos.'
      },
      {
        titulo: 'Protección CSRF',
        contenido:
          'Se aplicó protección contra ataques CSRF mediante tokens integrados en los formularios Blade, reforzando la seguridad de las solicitudes.'
      },
      {
        titulo: 'CRUD con Eloquent ORM',
        contenido:
          'Se desarrollaron operaciones CRUD completas utilizando Eloquent ORM para interactuar con la base de datos de forma eficiente y estructurada.'
      },
      {
        titulo: 'Blade Avanzado',
        contenido:
          'Se profundizó en el uso de Blade mediante layouts, secciones y componentes reutilizables para construir interfaces limpias y mantenibles.'
      }
    ],
    aprendizajes: [
      'Laravel facilita la implementación de sistemas de autenticación seguros',
      'El uso de middleware mejora el control de acceso a las rutas',
      'Las validaciones automáticas reducen errores y vulnerabilidades',
      'CSRF es fundamental para proteger aplicaciones web modernas',
      'Eloquent ORM simplifica la interacción con la base de datos',
      'Blade permite estructurar vistas reutilizables y organizadas'
    ],
    comandos: [
      {
        comando: 'composer require laravel/breeze --dev',
        descripcion: 'Instalar Laravel Breeze para autenticación'
      },
      {
        comando: 'php artisan breeze:install',
        descripcion: 'Generar vistas y lógica de autenticación'
      },
      {
        comando: 'php artisan migrate',
        descripcion: 'Crear las tablas necesarias en la base de datos'
      },
      {
        comando: 'php artisan serve',
        descripcion: 'Iniciar el servidor de desarrollo de Laravel'
      }
    ],
    herramientas: [
      'PHP 8+',
      'Laravel 12',
      'Composer',
      'MySQL',
      'Blade',
      'Tailwind CSS'
    ]
  };

  return (
    <div className="min-h-screen text-gray-900 bg-white">

      {/* HERO */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="max-w-4xl mx-auto">
          <a
            href="/#roadmap"
            className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-8 font-medium group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Volver al Roadmap
          </a>

          <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full w-20 h-20 flex items-center justify-center mb-6 shadow-lg">
            <span className="text-4xl">{semanaData.emoji}</span>
          </div>

          <h1 className="text-5xl font-bold mb-4">
            Semana {semanaData.numero}
          </h1>
          <h2 className="text-3xl font-bold mb-6 text-emerald-600">
            {semanaData.titulo}
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            {semanaData.descripcion}
          </p>
        </div>
      </section>

      {/* OBJETIVOS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <ShieldCheck className="text-emerald-600" size={32} />
            <h3 className="text-3xl font-bold">Objetivos</h3>
          </div>

          <ul className="space-y-4">
            {semanaData.objetivos.map((obj, index) => (
              <li key={index} className="flex gap-4">
                <span className="text-emerald-600 font-bold text-xl">✓</span>
                <p className="text-lg text-gray-700">{obj}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TEMAS */}
      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <BookOpen className="text-emerald-600" size={32} />
            <h3 className="text-3xl font-bold">Temas Desarrollados</h3>
          </div>

          <div className="space-y-6">
            {semanaData.temas.map((tema, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg border-l-4 border-emerald-600 shadow-sm"
              >
                <h4 className="text-xl font-bold text-emerald-600 mb-3">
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

      {/* COMANDOS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Terminal className="text-teal-600" size={32} />
            <h3 className="text-3xl font-bold">Comandos Utilizados</h3>
          </div>

          <div className="space-y-4">
            {semanaData.comandos.map((cmd, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg border">
                <code className="block bg-gray-900 text-green-400 p-4 rounded-lg mb-3">
                  $ {cmd.comando}
                </code>
                <p className="text-gray-700">{cmd.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APRENDIZAJES */}
      <section className="py-20 px-6 bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Lightbulb className="text-amber-500" size={32} />
            <h3 className="text-3xl font-bold">Aprendizajes Clave</h3>
          </div>

          <ul className="space-y-4">
            {semanaData.aprendizajes.map((ap, index) => (
              <li key={index} className="flex gap-4">
                <span className="text-amber-500 font-bold text-xl">✓</span>
                <p className="text-lg text-gray-700">{ap}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HERRAMIENTAS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Package className="text-emerald-600" size={32} />
            <h3 className="text-3xl font-bold">Herramientas</h3>
          </div>

          <div className="flex flex-wrap gap-4">
            {semanaData.herramientas.map((h, index) => (
              <span
                key={index}
                className="px-6 py-3 bg-emerald-600 text-white rounded-full font-semibold"
              >
                {h}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
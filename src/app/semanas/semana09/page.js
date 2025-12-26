'use client'
import { ArrowLeft, BookOpen, Lightbulb, Zap, Rocket, Package, Terminal, Server } from 'lucide-react';

export default function Semana9() {
  const semanaData = {
    numero: 9,
    titulo: 'Arquitecturas Web, Servidores y Server Side',
    emoji: '🖥️',
    descripcion: 'Durante esta semana comprendí en profundidad cómo funcionan las aplicaciones web modernas desde el lado del servidor. Aprendí los distintos tipos de arquitecturas web, el rol de los servidores, el hosting, la computación en la nube y la administración de servidores con Apache y Tomcat, además del uso de Maven para la gestión de dependencias en proyectos Java.',
    temas: [
      {
        titulo: 'Arquitectura Cliente / Servidor',
        contenido: 'Entendí que el desarrollo web se basa en el modelo cliente-servidor, donde el navegador realiza solicitudes HTTP y el servidor procesa la lógica, accede a datos y responde con HTML, JSON o XML.'
      },
      {
        titulo: 'MPA – Multi Page Applications',
        contenido: 'Aprendí cómo funcionan las aplicaciones multipágina tradicionales, donde cada vista corresponde a un archivo HTML distinto y el servidor recarga la página completa en cada navegación.'
      },
      {
        titulo: 'Arquitectura Multicapa y Modelo MVC',
        contenido: 'Comprendí el uso de arquitecturas en capas para separar responsabilidades y el modelo MVC como base para aplicaciones escalables y mantenibles.'
      },
      {
        titulo: 'SPA – Single Page Applications',
        contenido: 'Analicé cómo las SPA cargan una sola página HTML y utilizan JavaScript para manejar la navegación, solicitando al servidor únicamente datos puros.'
      },
      {
        titulo: 'Arquitecturas Híbridas SPA / MPA',
        contenido: 'Conocí arquitecturas híbridas como Next.js, que combinan componentes SPA con enfoque multipágina para mejorar rendimiento y SEO.'
      },
      {
        titulo: 'Arquitectura Hexagonal',
        contenido: 'Aprendí el concepto de puertos y adaptadores para desacoplar la lógica de negocio de las dependencias externas, facilitando pruebas y mantenimiento.'
      },
      {
        titulo: 'Servidores Web y Hosting',
        contenido: 'Comprendí el rol de los servidores web como Apache y NGINX, los distintos tipos de hosting (compartido, VPS, dedicado y cloud) y su impacto en el despliegue de aplicaciones.'
      },
      {
        titulo: 'Cloud Computing y Cloud Hosting',
        contenido: 'Entendí el modelo de pago por uso y la escalabilidad que ofrece la computación en la nube para aplicaciones modernas.'
      },
      {
        titulo: 'Apache HTTP Server con PHP',
        contenido: 'Aprendí cómo Apache procesa solicitudes HTTP y delega la ejecución de archivos PHP al motor correspondiente para generar contenido dinámico.'
      },
      {
        titulo: 'Apache Tomcat y JSP',
        contenido: 'Comprendí el funcionamiento de Tomcat como contenedor de servlets y JSP, su estructura de directorios y el ciclo de procesamiento de una página JSP.'
      },
      {
        titulo: 'Gestión de Dependencias con Maven',
        contenido: 'Aprendí a usar Maven para gestionar dependencias, compilar proyectos Java, generar archivos JAR y desplegar aplicaciones en Tomcat.'
      },
      {
        titulo: 'Autenticación basada en Tokens',
        contenido: 'Conocí el funcionamiento de la autenticación mediante tokens como JWT, OAuth y SAML, entendiendo su importancia en la seguridad de aplicaciones web.'
      }
    ],
    aprendizajes: [
      'Comprendí cómo se comunican el cliente y el servidor mediante HTTP',
      'Identifiqué cuándo usar MPA, SPA o arquitecturas híbridas',
      'Aprendí a instalar y configurar Apache Tomcat',
      'Entendí la importancia de Maven en proyectos Java empresariales',
      'Reconocí el valor del cloud computing para la escalabilidad',
      'Comprendí el flujo completo del Server Side',
      'Aprendí conceptos clave de seguridad con autenticación por tokens'
    ],
    comandos: [
      {
        comando: 'java --version',
        descripcion: 'Verificar la versión instalada de Java'
      },
      {
        comando: 'javac --version',
        descripcion: 'Verificar la versión del compilador Java'
      },
      {
        comando: 'mvn clean install',
        descripcion: 'Compilar y construir un proyecto Maven'
      },
      {
        comando: 'mvn tomcat7:deploy',
        descripcion: 'Desplegar una aplicación web en Tomcat'
      },
      {
        comando: 'mvn tomcat7:redeploy',
        descripcion: 'Redesplegar una aplicación en Tomcat'
      },
      {
        comando: 'mvn tomcat7:undeploy',
        descripcion: 'Eliminar una aplicación desplegada'
      }
    ],
    proyectos: [
      'Instalación y configuración de OpenJDK',
      'Instalación de Apache Tomcat',
      'Creación de proyecto web JSP',
      'Despliegue de aplicación Java con Maven',
      'Configuración básica de servidor web',
      'Análisis de arquitecturas web',
      'Simulación de autenticación con tokens'
    ],
    herramientas: [
      'Apache HTTP Server',
      'Apache Tomcat',
      'Java OpenJDK',
      'IntelliJ IDEA',
      'Maven',
      'JSP',
      'Cloud Hosting'
    ],
    recursos: [
      'Apache Tomcat Official Docs',
      'Maven Documentation',
      'OpenJDK Official Site',
      'Arquitecturas Web Cliente/Servidor',
      'JWT.io – JSON Web Tokens',
      'Cloud Computing Concepts'
    ]
  };

  return (
    <div className="min-h-screen text-gray-900 bg-white">
      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-50">
        <div className="max-w-4xl mx-auto">
          <a href="/#roadmap" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 mb-8 font-medium transition-colors group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Volver al Roadmap
          </a>

          <div className="bg-gradient-to-br from-indigo-600 to-cyan-600 rounded-full w-20 h-20 flex items-center justify-center mb-6 shadow-lg">
            <span className="text-4xl">{semanaData.emoji}</span>
          </div>

          <h1 className="text-5xl font-bold mb-4">
            Semana {semanaData.numero.toString().padStart(2, '0')}
          </h1>
          <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent">
            {semanaData.titulo}
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed">
            {semanaData.descripcion}
          </p>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <BookOpen className="text-indigo-600" size={32} />
            <h3 className="text-3xl font-bold">Temas Principales</h3>
          </div>

          <div className="space-y-6">
            {semanaData.temas.map((tema, index) => (
              <div key={index} className="bg-gradient-to-r from-indigo-50 to-cyan-50 p-6 rounded-lg border-l-4 border-indigo-600">
                <h4 className="text-xl font-bold text-indigo-600 mb-3">{tema.titulo}</h4>
                <p className="text-gray-700 leading-relaxed">{tema.contenido}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Terminal className="text-cyan-600" size={32} />
            <h3 className="text-3xl font-bold">Comandos Esenciales</h3>
          </div>

          <div className="space-y-4">
            {semanaData.comandos.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border-2 border-cyan-100">
                <code className="block bg-gray-900 text-green-400 p-4 rounded-lg mb-3 font-mono text-sm">
                  $ {item.comando}
                </code>
                <p className="text-gray-700">{item.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Lightbulb className="text-amber-500" size={32} />
            <h3 className="text-3xl font-bold">Aprendizajes Clave</h3>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-lg border-2 border-amber-200">
            <ul className="space-y-4">
              {semanaData.aprendizajes.map((aprendizaje, index) => (
                <li key={index} className="flex gap-4">
                  <span className="text-amber-500 font-bold text-xl">✓</span>
                  <p className="text-gray-700 text-lg">{aprendizaje}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-12">
            <Package className="text-indigo-600" size={32} />
            <h3 className="text-3xl font-bold">Herramientas & Tecnologías</h3>
          </div>

          <div className="flex flex-wrap gap-4">
            {semanaData.herramientas.map((herramienta, index) => (
              <span key={index} className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white rounded-full font-semibold">
                {herramienta}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

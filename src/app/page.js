'use client'
import { useState, useEffect, useRef } from 'react';
import { Github, Mail, ExternalLink, Code, Zap, Globe, Phone, MapPin, Award } from 'lucide-react';

export default function Portfolio() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullText = "Hola, soy Nick";
  const typingSpeed = 150; // Velocidad en milisegundos

  useEffect(() => {
    const container = document.querySelector('[data-roadmap-scroll]');
    if (!container) return;

    const interval = setInterval(() => {
      container.scrollBy({ left: 400, behavior: 'smooth' });
      setActiveSlide((prev) => (prev + 1) % roadmap.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Efecto para el typing animation
  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, typingSpeed);

      return () => clearTimeout(timer);
    }
  }, [currentIndex]);

  const projects = [
    {
      id: 'tienda-virtual',
      title: '🛒 Tienda Virtual en Node.js',
      desc: 'Desarrollo de una tienda en línea funcional desde cero con backend robusto y gestión de datos avanzada',
      tech: ['Node.js', 'MySQL', 'Express', 'JavaScript'],
      details: 'Plataforma e-commerce completa con carrito dinámico, sistema de pagos y panel de administración'
    }
  ];

  const roadmap = [
    {
      semana: 'Semana 01',
      numero: '01',
      titulo: 'Fundamentos Sólidos del Desarrollo Web',
      desc: 'Aprendí los conceptos clave que todo desarrollador necesita: arquitectura web, ciclo de vida de las aplicaciones, principios de diseño responsivo y cómo se comunica realmente el cliente con el servidor.'
    },
    {
      semana: 'Semana 02',
      numero: '02',
      titulo: 'HTML – CSS (Básico, Intermedio & Avanzado)',
      desc: 'Dominé la estructura semántica del HTML, CSS avanzado con Flexbox, Grid, animaciones y transiciones. Creé interfaces pixel-perfect y aprendí a optimizar para todos los navegadores.'
    },
    {
      semana: 'Semana 03',
      numero: '03',
      titulo: 'Bootstrap & Tailwind CSS',
      desc: 'Exploré dos de los frameworks CSS más poderosos. Tailwind cambió mi forma de pensar en el diseño con su enfoque utility-first, permitiéndome crear interfaces modernas en tiempo récord.'
    },
    {
      semana: 'Semana 04',
      numero: '04',
      titulo: 'JavaScript (Básico & Avanzado)',
      desc: 'Sumergimiento profundo en JavaScript: ES6+, promesas, async/await, closures, prototipos y manipulación del DOM. Aprendí a escribir código limpio, eficiente y mantenible.'
    },
    {
      semana: 'Semana 05',
      numero: '05',
      titulo: 'JavaScript & React',
      desc: 'Introdución a React: componentes, hooks, estado y efectos. Descubrí cómo React revoluciona el desarrollo frontend con su modelo declarativo y reutilización de componentes.'
    },
    {
      semana: 'Semana 06',
      numero: '06',
      titulo: 'React & Vite',
      desc: 'Optimización del flujo de desarrollo con Vite, módulos ES nativos y hot module replacement. Construí aplicaciones React ultra-rápidas y escalables con herramientas de última generación.'
    },
    {
      semana: 'Semana 09',
      numero: '09',
      titulo: 'Backend con Node.js y Express',
      desc: 'Desarrollo de APIs RESTful con Node.js y Express. Aprendí sobre middlewares, rutas, controladores y cómo conectar el backend con bases de datos.'
    },
    {
      semana: 'Semana 10',
      numero: '10',
      titulo: 'Bases de Datos y Autenticación',
      desc: 'Implementación de sistemas de autenticación y autorización. Trabajé con bases de datos SQL y NoSQL, aprendiendo sobre modelos de datos y consultas avanzadas.'
    },
    {
      semana: 'Semana 11',
      numero: '11',
      titulo: 'Full Stack Integration',
      desc: 'Integración completa de frontend y backend. Desarrollé aplicaciones full stack conectando React con APIs personalizadas y gestionando el estado global.'
    },
    {
      semana: 'Semana 12',
      numero: '12',
      titulo: 'Proyecto Final y Deployment',
      desc: 'Desarrollo de un proyecto completo desde cero. Aprendí sobre deployment, CI/CD, optimización de rendimiento y buenas prácticas de producción.'
    },
    {
      semana: 'Semana 14',
      numero: '14',
      titulo: 'Tecnologías Avanzadas y Arquitectura',
      desc: 'Exploración de arquitecturas de software avanzadas, microservicios, GraphQL y patrones de diseño para aplicaciones escalables.'
    },
    {
      semana: 'Semana 15',
      numero: '15',
      titulo: 'Preparación para el Mundo Laboral',
      desc: 'Optimización de perfil profesional, preparación de portafolio, técnicas de entrevista y mejores prácticas para el desarrollo en equipo.'
    }
  ];

  const skills = [
    {
      categoria: 'Lenguajes & Tecnologías',
      items: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'Java', 'C++', 'Python'],
      icon: Code
    },
    {
      categoria: 'Frameworks & Herramientas',
      items: ['Node.js', 'React', 'Laravel', 'Vite', 'Git', 'Docker'],
      icon: Zap
    },
    {
      categoria: 'Bases de Datos',
      items: ['MySQL', 'SQL Server', 'Modelado de datos', 'Optimización'],
      icon: Globe
    }
  ];

  return (
    <div className="min-h-screen text-gray-900 overflow-x-hidden">
      {/* Hero Section */}
      <section id="inicio" className="min-h-screen flex items-center justify-center pt-20 px-6 bg-fogata">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="p-5 text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-slate-600 to-orange-500 bg-clip-text text-transparent">
            {displayText}
            {currentIndex < fullText.length && (
              <span className="ml-1 animate-pulse">|</span>
            )}
          </h2>

          <div className="mb-8 inline-block">
            <div className="w-28 h-28 bg-gradient-to-br from-slate-600 to-orange-500 rounded-full flex items-center justify-center animate-pulse shadow-lg">
              <Code size={56} className="text-white" />
            </div>
          </div>
          <br/>
          <br/>
          <br/>
          <br/>
          <p className="text-xl text-orange-900 mb-2 font-semibold">Estudiante de Ingeniería de Sistemas</p>
          <p className="text-lg text-zinc-900 mb-8">
            Desarrollador Fullstack | Apasionado por transformar ideas en soluciones digitales
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap mb-12">
            <a href="#proyectos" className="px-8 py-3 bg-gradient-to-r from-slate-600 to-orange-500 text-white rounded-lg hover:shadow-lg hover:shadow-indigo-300/50 transition-all transform hover:scale-105 font-semibold">
              Ver Proyectos
            </a>
            <a href="#contacto" className="px-8 py-3 border-2 border-orange-900 text-orange-900 rounded-lg hover:bg-orange-50 transition-all font-semibold">
              Contactarme
            </a>
          </div>

          <div className="flex gap-6 justify-center">
            <a href="https://github.com/Nickr4r" target="_blank" rel="noopener noreferrer" className="p-3 bg-orange-100 text-orange-900 rounded-full hover:bg-orange-900 hover:text-white transition-colors">
              <Github size={24} />
            </a>
            <a href="mailto:nickvilcapomachamorro@gmail.com" className="p-3 bg-orange-100 text-orange-900 rounded-full hover:bg-orange-900 hover:text-white transition-colors">
              <Mail size={24} />
            </a>
            <a href="tel:+51957767979" className="p-3 bg-orange-100 text-orange-900 rounded-full hover:bg-orange-900 hover:text-white transition-colors">
              <Phone size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="habilidades" className="min-h-screen flex items-center justify-center py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto w-full">
          <h3 className="text-4xl font-bold mb-16 text-center text-gray-900">Habilidades Técnicas</h3>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {skills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <div key={i} className="bg-white p-8 rounded-lg border-2 border-orange-900 hover:border-orange-600 transition-all hover:shadow-lg hover:shadow-orange-100">
                  <div className="flex items-center gap-3 mb-6">
                    <Icon className="text-orange-900" size={28} />
                    <h4 className="text-xl font-bold text-gray-900">{skill.categoria}</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item, j) => (
                      <span key={j} className="px-4 py-2 bg-orange-50 text-orange-900 text-sm rounded-full font-medium hover:bg-orange-100 transition-colors">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Soft Skills */}
          <div className="bg-gradient-to-r from-orange-100 to-stone-500 border-2 border-orange-200 rounded-lg p-8">
            <h4 className="text-2xl font-bold mb-6 flex items-center gap-3 text-gray-900">
              <Award size={28} className="text-orange-900" /> Habilidades Blandas
            </h4>
            <div className="grid md:grid-cols-2 gap-4 text-gray-700">
              <div className="flex items-center gap-3 font-medium">✓ Trabajo en equipo</div>
              <div className="flex items-center gap-3 font-medium">✓ Resolución de problemas</div>
              <div className="flex items-center gap-3 font-medium">✓ Creatividad</div>
              <div className="flex items-center gap-3 font-medium">✓ Persistencia ante los retos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap" className="min-h-screen flex items-center justify-center py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto w-full">
          <h3 className="text-4xl font-bold mb-16 text-center text-gray-900">Mi Camino de Aprendizaje</h3>
          
          <div className="flex-1">
            <div 
              data-roadmap-scroll
              className="overflow-x-auto pb-4 scroll-smooth"
            >
              <div className="flex gap-6 min-w-max px-4">
                {roadmap.map((item, i) => (
                  <a href={`/semanas/semana${item.numero}`} key={i}>
                    <div className="bg-white p-8 rounded-lg border-2 border-orange-100 hover:border-orange-600 transition-all hover:shadow-lg hover:shadow-orange-100 transform hover:-translate-y-1 w-96 flex-shrink-0 cursor-pointer">
                      <div className="flex flex-col h-full">
                        <div className="bg-gradient-to-br from-orange-600 to-slate-500 rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0 font-bold text-sm text-white mb-4 shadow-lg">
                          {item.numero}
                        </div>
                        <h4 className="text-2xl font-bold text-orange-900 mb-3">{item.titulo}</h4>
                        <p className="text-gray-700 leading-relaxed">{item.desc}</p>
                        <div className="flex items-center gap-2 text-orange-900 font-semibold mt-4 hover:text-orange-700">
                          Ver más <ExternalLink size={16} />
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {roadmap.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  const container = document.querySelector('[data-roadmap-scroll]');
                  container.scrollBy({ left: (index - activeSlide) * 400, behavior: 'smooth' });
                  setActiveSlide(index);
                }}
                className={`w-3 h-3 rounded-full transition-all ${
                  activeSlide === index
                    ? 'bg-orange-600 w-8'
                    : 'bg-orange-200 hover:bg-orange-400'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="proyectos" className="min-h-screen flex items-center justify-center py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto w-full">
          <h3 className="text-4xl font-bold mb-16 text-center text-gray-900">Proyectos Destacados</h3>
          
          <div className="flex items-center justify-end">
            <div className="w-1/2">
              <div className="grid md:grid-cols-1 gap-8">
                {projects.map((project, i) => (
                  <a 
                    href="https://mi-tiendita-production-4ca4.up.railway.app/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    key={i}
                  >
                    <div className="bg-white p-8 rounded-lg border-2 border-orange-100 hover:border-orange-600 transition-all hover:shadow-lg hover:shadow-orange-100 cursor-pointer transform hover:-translate-y-1">
                      <h4 className="text-3xl font-bold mb-3 text-orange-600">{project.title}</h4>
                      <p className="text-gray-700 mb-4 text-lg">{project.desc}</p>
                      <p className="text-gray-600 mb-6 italic">{project.details}</p>
                      
                      <div className="flex gap-2 flex-wrap mb-4">
                        {project.tech.map((tech, j) => (
                          <span key={j} className="px-4 py-2 bg-orange-50 text-orange-600 text-sm rounded-full font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700">
                        Ver proyecto en vivo <ExternalLink size={18} />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experiencia" className="min-h-screen flex items-center justify-center py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto w-full">
          <h3 className="text-4xl font-bold mb-16 text-center text-gray-900">Experiencia Laboral</h3>
          
          <div className="flex items-center justify-start">
            <div className="w-1/2">
              <div className="bg-white p-8 rounded-lg border-2 border-orange-100 hover:border-orange-600 transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <MapPin className="text-teal-500 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-2xl font-bold text-orange-600">Clínica Confia Salud – Huancayo</h4>
                    <p className="text-gray-600 font-medium">Soporte en pruebas y ayudante de programación</p>
                  </div>
                </div>
                
                <div className="ml-10 mt-6 space-y-3">
                  <div className="flex gap-3">
                    <span className="text-orange-600 font-bold">✓</span>
                    <p className="text-gray-700">Testeo de aplicativos internos (Sistema PERSEUS)</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-orange-600 font-bold">✓</span>
                    <p className="text-gray-700">Soporte en el uso del software</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-orange-600 font-bold">✓</span>
                    <p className="text-gray-700">Colaboración en programación y resolución de incidencias</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="min-h-screen flex items-center justify-center py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center w-full">
          <h3 className="text-4xl font-bold mb-12 text-gray-900">¿Quieres trabajar conmigo? :D</h3>
          
          <div className="space-y-6">
            <div className="flex items-center justify-center gap-4 p-6 bg-white rounded-lg border-2 border-orange-100 hover:border-orange-600 transition-all cursor-pointer hover:shadow-lg hover:shadow-orange-100">
              <Mail className="text-orange-600" size={28} />
              <a href="mailto:nickvilcapomachamorro@gmail.com" className="text-lg text-gray-700 hover:text-orange-600 transition-colors font-medium">
                nickvilcapomachamorro@gmail.com
              </a>
            </div>

            <div className="flex items-center justify-center gap-4 p-6 bg-white rounded-lg border-2 border-orange-100 hover:border-orange-600 transition-all cursor-pointer hover:shadow-lg hover:shadow-orange-100">
              <Phone className="text-orange-600" size={28} />
              <a href="tel:+51957767979" className="text-lg text-gray-700 hover:text-orange-600 transition-colors font-medium">
                +51 957 767 979
              </a>
            </div>

            <div className="flex items-center justify-center gap-4 p-6 bg-white rounded-lg border-2 border-orange-100 hover:border-orange-600 transition-all cursor-pointer hover:shadow-lg hover:shadow-orange-100">
              <Github className="text-orange-600" size={28} />
              <a href="https://github.com/Nickr4r" target="_blank" rel="noopener noreferrer" className="text-lg text-gray-700 hover:text-orange-600 transition-colors font-medium">
                github.com/Nickr4r
              </a>
            </div>
          </div>

          <p className="text-gray-600 mt-12 text-lg">
            Estoy siempre abierto a nuevas oportunidades y desafíos. ¡No dudes en contactarme!
          </p>
        </div>
      </section>
    </div>
  );
}
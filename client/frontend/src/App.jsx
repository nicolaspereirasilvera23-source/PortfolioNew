import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, MessageCircle, X } from 'lucide-react';
import './hero-editorial.css';
import { Folder } from './components/Folder.jsx';
import { projects } from './projects.js';

const MAILTO_URL = 'mailto:nicolas.psilvera@gmail.com?subject=Contacto%20desde%20el%20portfolio';
const GMAIL_COMPOSE_URL = 'https://mail.google.com/mail/?view=cm&fs=1&to=nicolas.psilvera%40gmail.com&su=Contacto%20desde%20el%20portfolio';
const WHATSAPP_URL = 'https://wa.me/59897977644?text=Hola%20Nicol%C3%A1s%2C%20vi%20tu%20portfolio%20y%20me%20gustar%C3%ADa%20conversar.';
const WHATSAPP_DISPLAY = '+598 97 977 644';
const LINKEDIN_URL = 'https://www.linkedin.com/in/nicolas-psilvera';
const GITHUB_URL = 'https://github.com/nicolaspereirasilvera23-source';

const LogoLoop = lazy(() => import('./components/LogoLoop.jsx').then(module => ({ default: module.LogoLoop })));
const Lanyard = lazy(() => import('./components/Lanyard.jsx').then(module => ({ default: module.Lanyard })));
const FluxLines = lazy(() => import('./components/FluxLines.jsx').then(module => ({ default: module.FluxLines })));

const tech = [
  { name: 'TypeScript', slug: 'typescript' }, { name: 'React', slug: 'react' },
  { name: 'Next.js', slug: 'nextdotjs' }, { name: 'NestJS', slug: 'nestjs' },
  { name: 'Node.js', slug: 'nodedotjs' }, { name: 'Express', slug: 'express' },
  { name: 'HTML', slug: 'html5' }, { name: 'CSS', slug: 'css3' }, { name: 'JavaScript', slug: 'javascript' },
  { name: 'Go', slug: 'go' },
  { name: 'Python', slug: 'python' }, { name: 'Tailwind CSS', slug: 'tailwindcss' },
  { name: 'PostgreSQL', slug: 'postgresql' }, { name: 'Supabase', slug: 'supabase' },
  { name: 'Resend', slug: 'resend' }, { name: 'Cloudinary', slug: 'cloudinary' },
  { name: 'Vercel', slug: 'vercel' },
];

const FEATURED_NAMES = new Set([
  'Museo Ezequiel Zamora',
  'Assistance System SVC',
  'Bot de consulta de carnés SENade',
  'QRLY',
]);

const featuredProjects = projects.filter(project => FEATURED_NAMES.has(project.name));
const secondaryProjects = projects.filter(project => !FEATURED_NAMES.has(project.name));

const APPROACH_PILLARS = [
  {
    index: '01 — ENTENDER',
    title: 'Entender el problema',
    items: ['Identificar necesidades reales.', 'Comprender el contexto operativo.', 'Definir el problema antes de elegir herramientas.', 'Establecer objetivos y alcance claro.'],
  },
  {
    index: '02 — DISEÑAR',
    title: 'Diseñar con criterio',
    items: ['Definir estructura y arquitectura.', 'Evaluar tecnologías adecuadas.', 'Pensar en la experiencia de quien lo usa.', 'Priorizar mantenibilidad y evolución.'],
  },
  {
    index: '03 — CONSTRUIR',
    title: 'Construir la solución',
    items: ['Desarrollo frontend y backend.', 'Integraciones y automatizaciones.', 'Gestión y modelado de datos.', 'Implementación iterativa de funcionalidades.'],
  },
  {
    index: '04 — VALIDAR Y EVOLUCIONAR',
    title: 'Validar y mejorar',
    items: ['Testing y control de calidad.', 'Corrección de errores en uso real.', 'Despliegue a producción.', 'Mantenimiento y mejora continua.'],
  },
];

function ProjectFolder({ project }) {
  const [open, setOpen] = useState(false);
  const screenshots = project.images || (project.image ? [project.image] : []);

  return (
    <article className={`project-entry ${open ? 'is-open' : ''}`}>
      <button
        className="project-trigger"
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={`${open ? 'Cerrar' : 'Abrir'} detalles de ${project.name}`}
      >
        <span className="project-count">{project.index}</span>
        {screenshots.length > 0 && (
          <span className={`project-thumb ${screenshots.length > 1 ? 'has-multiple' : ''}`}>
            {screenshots.map((image, index) => (
              <span className="project-thumb-shot" key={image}>
                <img src={image} alt={`Captura ${index + 1} de ${project.name}`} loading="lazy" />
              </span>
            ))}
            <span className="project-status">{project.status || 'Proyecto propio'}</span>
          </span>
        )}
        <span className="project-card-copy">
          <span className="project-type">{project.type}</span>
          <span className="project-name">{project.name}</span>
          <span className="project-description">{project.description}</span>
          <span className="project-card-stack">
            {project.stack.slice(0, 4).map(item => <span key={item}>{item}</span>)}
          </span>
        </span>
        <ArrowDownRight className="project-arrow" size={22} />
      </button>
      {open && (
        <div className="folder-stage">
          <Folder project={project} />
        </div>
      )}
    </article>
  );
}

function StackMarquee({ logos }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current || visible) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { rootMargin: '120px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);
  return (
    <div ref={ref} className="logo-loop-slot">
      {visible ? (
        <Suspense fallback={<p className="stack-loading">Cargando tecnologías…</p>}>
          <LogoLoop logos={logos} />
        </Suspense>
      ) : (
        <p className="stack-loading" aria-hidden="true">STACK · {logos.length} TECNOLOGÍAS</p>
      )}
    </div>
  );
}

function HeroPortrait() {
  return (
    <div className="portrait-wrap">
      <img className="lanyard-fallback" src="/assets/yop.jpg" alt="Retrato de Nicolás Pereira" />
      <Suspense fallback={null}><Lanyard /></Suspense>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Suspense fallback={null}><FluxLines /></Suspense>
      <header className="site-header site-header-editorial">
        <a className="wordmark" href="#inicio" aria-label="Nicolás Pereira, inicio">
          <span className="wordmark-mark">NP</span>
          <span>Nicolás Pereira</span>
        </a>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Navegación principal">
          {[
            ['Proyectos', '#proyectos'],
            ['Enfoque', '#enfoque'],
            ['Trayectoria', '#trayectoria'],
            ['Sobre mí', '#sobre-mi'],
            ['Contacto', '#contacto'],
          ].map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="header-contact" href="#contacto">
          Hablemos <ArrowUpRight size={15} />
        </a>
        <button
          className="menu-button"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main id="inicio">
        <section className="hero-section hero-editorial">
          <div className="hero-meta">
            <span>NICOLÁS PEREIRA · SOFTWARE DEVELOPER</span>
            <span className="hero-meta-status">
              <span className="status-dot" aria-hidden="true" />
              Montevideo, Uruguay · Disponible para oportunidades y proyectos.
            </span>
          </div>

          <div className="hero-editorial-grid">
            <div className="hero-editorial-copy">
              <p className="hero-role-kicker">Software Developer</p>
              <h1>Construyo software <em>con propósito.</em></h1>
              <p className="hero-editorial-description">
                Desarrollo soluciones digitales entendiendo primero el problema, diseñando con criterio y construyendo productos pensados para funcionar, evolucionar y generar valor.
              </p>
              <ul className="hero-identifiers" aria-label="Áreas de enfoque">
                <li>Software Engineering</li>
                <li>Product Thinking</li>
                <li>Full Stack Development</li>
                <li>Automation</li>
              </ul>
              <div className="hero-actions">
                <a className="button-primary" href="#proyectos">
                  Explorar proyectos <ArrowDown size={16} />
                </a>
                <a className="text-link" href="#contacto">
                  Hablemos <ArrowUpRight size={15} />
                </a>
                <a
                  className="text-link"
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Perfil de LinkedIn de Nicolás Pereira"
                >
                  <Linkedin size={15} aria-hidden="true" /> LinkedIn
                </a>
              </div>
            </div>

            <HeroPortrait />
          </div>
        </section>

        <section className="projects-section" id="proyectos">
          <div className="section-kicker">
            <span>01 — PROYECTOS Y CASOS</span>
            <span>2024 — 2026</span>
          </div>
          <div className="projects-heading">
            <h2>De la idea<br />a <em>lo que funciona.</em></h2>
            <p>Soluciones reales desarrolladas para clientes, organizaciones y proyectos propios. Abrí cada tarjeta para ver el desafío, mi aporte y las tecnologías utilizadas.</p>
          </div>

          <div className="project-groups">
            <div className="project-group">
              <div className="project-group-heading">
                <h3>Proyectos destacados</h3>
                <span>04 / CASOS PRINCIPALES</span>
              </div>
              <div className="projects-list">
                {featuredProjects.map(project => (
                  <ProjectFolder key={project.index} project={project} />
                ))}
              </div>
            </div>

            <div className="project-group is-secondary">
              <div className="project-group-heading">
                <h3>Otros proyectos</h3>
                <span>05 / COLABORACIONES, FREELANCE & EXPERIMENTOS</span>
              </div>
              <div className="projects-list">
                {secondaryProjects.map(project => (
                  <ProjectFolder key={project.index} project={project} />
                ))}
              </div>
            </div>
          </div>
          <p className="projects-note">09 PROYECTOS <span>·</span> FREELANCE, AUTOMATIZACIÓN, PRODUCTO PROPIO & OPEN SOURCE</p>
        </section>

        <section className="approach-section" id="enfoque">
          <div className="section-kicker">
            <span>02 — ENFOQUE DE TRABAJO</span>
            <span>PRODUCT THINKING</span>
          </div>
          <div className="approach-heading">
            <h2>El software empieza<br /><em>antes del código.</em></h2>
            <p>Cada solución comienza con una necesidad. Antes de implementar, es necesario entender el problema, evaluar alternativas y definir qué tiene sentido construir.</p>
          </div>
          <div className="approach-pillars">
            {APPROACH_PILLARS.map(pillar => (
              <article className="approach-pillar" key={pillar.index}>
                <span className="approach-pillar-index">{pillar.index}</span>
                <h3>{pillar.title}</h3>
                <ul>
                  {pillar.items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="journey-section" id="trayectoria">
          <div className="section-kicker">
            <span>03 — TRAYECTORIA</span>
            <span>APRENDER · HACER · MEJORAR</span>
          </div>
          <div className="journey-grid">
            <h2>Experiencia<br />con los pies<br /><em>en la tierra.</em></h2>
            <div className="timeline">
              <article>
                <time>SEPTIEMBRE 2026 — DICIEMBRE 2026</time>
                <div>
                  <h3>Fullstack Developer Freelance</h3>
                  <p className="org">Museo Ezequiel Zamora Casa Pulpería · Freelance</p>
                  <p>Desarrollé la web pública, el panel administrativo y el backend. El equipo puede publicar artículos, cambiar imágenes y revisar métricas de visitas. React, Tailwind CSS, Go, PostgreSQL, Cloudinary y Resend.</p>
                </div>
              </article>
              <article>
                <time>JULIO 2026 — DICIEMBRE 2026</time>
                <div>
                  <h3>Backend Developer</h3>
                  <p className="org">Qubik Timer · Colaboración Open Source</p>
                  <p>NestJS y TypeScript en un equipo colaborativo. Arquitectura, Git Flow, PRs y trabajo junto a frontend, QA y DB.</p>
                </div>
              </article>
              <article>
                <time>ABRIL 2026 — PRESENTE</time>
                <div>
                  <h3>Software Developer</h3>
                  <p className="org">QRLY · Proyecto propio (Álbum QR / SaaS)</p>
                  <p>Producto propio que utilicé inicialmente para un cliente: solución digital para centralizar fotos de eventos mediante QR, desde el flujo de usuario hasta la gestión de archivos.</p>
                </div>
              </article>
              <article>
                <time>FEB 2024 — PRESENTE</time>
                <div>
                  <h3>Administrador / Coordinador y Soluciones Digitales</h3>
                  <p className="org">Club Suárez Vóley · Uruguay</p>
                  <p>Además de coordinar personas, datos y operación, desarrollé soluciones digitales para agilizar tareas manuales del club: automatización de consulta de carnés SENade (de 5 horas a ~20 minutos), landing page y un sistema de asistencias con métricas, kanban y acceso por PIN de 4 dígitos.</p>
                </div>
              </article>
            </div>
          </div>
          <div className="education-line">
            <span>FORMACIÓN CONTINUA</span>
            <p>Backend · APIs · testing · arquitectura · TypeScript · NestJS · Python · bases de datos</p>
          </div>
        </section>

        <section className="manifesto-section" id="sobre-mi">
          <div className="section-kicker">
            <span>04 — SOBRE MÍ</span>
            <span>PERFIL PROFESIONAL</span>
          </div>
          <div className="manifesto-grid">
            <p className="manifesto-title">Me interesa el momento en que una tarea cotidiana se convierte en <em>una buena solución.</em></p>
            <div className="manifesto-body">
              <p>Soy desarrollador de software autodidacta en Montevideo, Uruguay, con interés en ingeniería de software, arquitectura, calidad y desarrollo full stack.</p>
              <p>Empecé por el backend para entender qué ocurre detrás de un formulario. Antes de escribir código, dibujo la arquitectura; después construyo, documento y reviso cada decisión. He colaborado con un club deportivo, un museo, eventos y equipos de desarrollo, transformando procesos manuales en sistemas simples, mantenibles y útiles.</p>
              <a className="arrow-link" href="#contacto">Conversar sobre una oportunidad <ArrowUpRight size={17} /></a>
            </div>
          </div>

          <div className="stack-compact" id="stack">
            <div className="stack-compact-header">
              <h3>Tecnologías y herramientas</h3>
              <span>CONTEXTO DE PROYECTOS REALES</span>
            </div>
            <StackMarquee logos={tech} />
            <div className="stack-groups">
              <div><span>01 / BACKEND</span><p>NestJS · Node.js · Go · Python · REST APIs</p></div>
              <div><span>02 / FRONTEND</span><p>React · Next.js · TypeScript · Tailwind CSS · HTML & CSS</p></div>
              <div><span>03 / DATOS & SERVICIOS</span><p>PostgreSQL · Supabase · Cloudinary · Resend · Vercel · Git</p></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="section-kicker">
            <span>05 — CONTACTO</span>
            <span>MONTEVIDEO, URUGUAY</span>
          </div>
          <div className="contact-body">
            <p className="overline">PRÓXIMO PASO</p>
            <h2>Hagamos que<br /><em>funcione.</em></h2>
            <div className="contact-paths">
              <article className="contact-path-card">
                <span className="contact-path-kicker">01 / PROYECTOS Y CLIENTES</span>
                <h3>¿Tenés un proyecto en mente?</h3>
                <p>Si necesitás desarrollar una solución digital, mejorar un proceso o llevar una idea a producción, podemos conversar.</p>
                <div className="contact-path-actions">
                  <a className="button-primary" href={MAILTO_URL}>
                    Hablemos de tu proyecto <ArrowUpRight size={16} />
                  </a>
                  <a className="text-link" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    WhatsApp <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>

              <article className="contact-path-card">
                <span className="contact-path-kicker">02 / OPORTUNIDADES LABORALES</span>
                <h3>¿Buscás incorporar talento?</h3>
                <p>Estoy abierto a oportunidades junior, trainee y entry-level en desarrollo de software, tanto en Uruguay como en modalidad remota.</p>
                <div className="contact-path-actions">
                  <a className="button-primary" href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                    Conocer mi perfil <ArrowUpRight size={16} />
                  </a>
                  <a className="text-link" href={GMAIL_COMPOSE_URL} target="_blank" rel="noopener noreferrer">
                    Escribir por Gmail <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            </div>

            <div className="contact-channels-row">
              <a href={MAILTO_URL} aria-label="Enviar correo electrónico">
                <Mail size={15} /> nicolas.psilvera@gmail.com
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Enviar mensaje por WhatsApp">
                <MessageCircle size={15} /> {WHATSAPP_DISPLAY}
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={15} /> GitHub
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={15} /> LinkedIn
              </a>
            </div>
          </div>

          <div className="contact-bottom">
            <span>DISPONIBLE PARA OPORTUNIDADES Y PROYECTOS FREELANCE</span>
            <span>MONTEVIDEO, URUGUAY</span>
          </div>
        </section>
      </main>

      <footer>
        <a className="wordmark" href="#inicio">
          <span className="wordmark-mark">NP</span>
          <span>Nicolás Pereira</span>
        </a>
        <span>HECHO CON CURIOSIDAD · © 2026</span>
        <a href="#inicio">VOLVER ARRIBA ↑</a>
      </footer>
    </>
  );
}

export default App;

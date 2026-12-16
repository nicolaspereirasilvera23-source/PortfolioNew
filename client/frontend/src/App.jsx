import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, MessageCircle, X } from 'lucide-react';
import { Folder } from './components/Folder.jsx';
import { featuredProjects, secondaryProjects } from './projects.js';
import { APPROACH, CONTACT, EXPERIENCE, PROFILE, SERVICES, TECHNOLOGY_GROUPS } from './portfolio-content.js';

const Lanyard = lazy(() => import('./components/Lanyard.jsx').then(module => ({ default: module.Lanyard })));
const FluxLines = lazy(() => import('./components/FluxLines.jsx').then(module => ({ default: module.FluxLines })));

function ProjectFolder({ project }) {
  const [open, setOpen] = useState(false);
  const screenshots = project.images || (project.image ? [project.image] : []);

  return (
    <article id={`project-${project.index}`} className={`project-entry ${open ? 'is-open' : ''}`}>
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
  const navRef = useRef(null);
  const menuToggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeMenu = () => {
      setMenuOpen(false);
      menuToggleRef.current?.focus();
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeMenu();
    };

    const handlePointerDown = (event) => {
      const target = event.target;
      if (navRef.current?.contains(target) || menuToggleRef.current?.contains(target)) return;
      closeMenu();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <>
      <Suspense fallback={null}><FluxLines /></Suspense>
      <header className="site-header site-header-editorial">
        <a className="wordmark" href="#inicio" aria-label="Nicolás Pereira, inicio">
          <span className="wordmark-mark">NP</span>
          <span>Nicolás Pereira</span>
        </a>
        <nav ref={navRef} className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Navegación principal">
          {[
            ['Inicio', '#inicio'],
            ['Servicios', '#servicios'],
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
          ref={menuToggleRef}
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
              {PROFILE.location} · Disponible para oportunidades y proyectos.
            </span>
          </div>

          <div className="hero-editorial-stage">
            <p className="hero-background-name" aria-hidden="true">{PROFILE.heroDisplayName}</p>
            <HeroPortrait />
            <div className="hero-editorial-copy">
              <p className="hero-role-kicker">{PROFILE.role}</p>
              <h1>{PROFILE.heroTitle[0]} <em>{PROFILE.heroTitle[1]}</em></h1>
              <p className="hero-editorial-description">
                {PROFILE.summary}
              </p>
              <div className="hero-actions">
                <a className="button-primary" href="#contacto">
                  Tengo un proyecto <ArrowDownRight size={16} />
                </a>
                <a className="text-link" href="#proyectos">
                  Ver proyectos <ArrowDown size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section" id="servicios">
          <div className="section-kicker">
            <span>01 — SERVICIOS</span>
            <span>SOFTWARE · PRODUCTO · AUTOMATIZACIÓN</span>
          </div>
          <div className="services-heading">
            <h2>Qué puedo <em>desarrollar.</em></h2>
            <p>Soluciones digitales para necesidades concretas de negocios, organizaciones y equipos.</p>
          </div>
          <div className="services-grid">
            {SERVICES.map(service => (
              <article id={`service-${service.index}`} className="service-card" key={service.index}>
                <span className="service-index">{service.index}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-examples">{service.examples}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section" id="proyectos">
          <div className="section-kicker">
            <span>02 — PROYECTOS Y CASOS</span>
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

            <details className="project-group is-secondary">
              <summary className="project-group-heading">
                <h3>Otros proyectos</h3>
                <span>05 / COLABORACIONES, FREELANCE & EXPERIMENTOS</span>
              </summary>
              <div className="projects-list">
                {secondaryProjects.map(project => (
                  <ProjectFolder key={project.index} project={project} />
                ))}
              </div>
            </details>
          </div>
          <p className="projects-note">09 PROYECTOS <span>·</span> FREELANCE, AUTOMATIZACIÓN, PRODUCTO PROPIO & OPEN SOURCE</p>
        </section>

        <section className="approach-section" id="enfoque">
          <div className="section-kicker">
            <span>03 — ENFOQUE DE TRABAJO</span>
            <span>PRODUCT THINKING</span>
          </div>
          <div className="approach-heading">
            <h2>El software empieza<br /><em>antes del código.</em></h2>
            <p>Cada solución comienza con una necesidad. Antes de implementar, es necesario entender el problema, evaluar alternativas y definir qué tiene sentido construir.</p>
          </div>
          <div className="approach-pillars">
            {APPROACH.map(pillar => (
              <article className="approach-pillar" key={pillar.index}>
                <span className="approach-pillar-index">{pillar.index}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="journey-section" id="trayectoria">
          <div className="section-kicker">
            <span>04 — TRAYECTORIA</span>
            <span>APRENDER · HACER · MEJORAR</span>
          </div>
          <div className="journey-grid">
            <h2>Experiencia<br />con los pies<br /><em>en la tierra.</em></h2>
            <div className="timeline">
              {EXPERIENCE.map(experience => (
                <article key={experience.organization}>
                  <time>{experience.period.toUpperCase()}</time>
                  <div>
                    <h3>{experience.title}</h3>
                    <p className="org">{experience.organization} · {experience.category}</p>
                    <p>{experience.contribution}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="education-line">
            <span>FORMACIÓN CONTINUA</span>
            <p>Backend · APIs · testing · arquitectura · TypeScript · NestJS · Python · bases de datos</p>
          </div>

        <div className="manifesto-section" id="sobre-mi">
          <div className="section-kicker">
            <span>05 — SOBRE MÍ</span>
            <span>PERFIL PROFESIONAL</span>
          </div>
          <div className="manifesto-grid">
            <p className="manifesto-title">{PROFILE.aboutLead[0]} <em>{PROFILE.aboutLead[1]}</em></p>
            <div className="manifesto-body">
              <p>{PROFILE.aboutSummary}</p>
              <p>{PROFILE.aboutPhilosophy}</p>
              <a className="arrow-link" href="#contacto">Conversar sobre una oportunidad <ArrowUpRight size={17} /></a>
            </div>
          </div>

          <div className="stack-compact" id="stack">
            <div className="stack-compact-header">
              <h3>Tecnologías y herramientas</h3>
              <span>CONTEXTO DE PROYECTOS REALES</span>
            </div>
            <div className="stack-groups">
              {TECHNOLOGY_GROUPS.map(group => (
                <div key={group.label}>
                  <span>{group.label}</span>
                  <p>{group.values.join(' · ')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="section-kicker">
            <span>06 — CONTACTO</span>
            <span>MONTEVIDEO, URUGUAY</span>
          </div>
          <div className="contact-body">
            <p className="overline">PRÓXIMO PASO</p>
            <h2>Hagamos que<br /><em>funcione.</em></h2>
            <div className="contact-paths">
              <article className="contact-path-card">
                <span className="contact-path-kicker">01 / PROYECTOS Y CLIENTES</span>
                <h3>{CONTACT.clientMessage}</h3>
                <p>Conversemos sobre una solución digital para las necesidades de tu negocio o equipo.</p>
                <div className="contact-path-actions">
                  <a className="button-primary" href={CONTACT.mailto}>
                  {CONTACT.clientCta} <ArrowUpRight size={16} />
                  </a>
                  <a className="text-link" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                    WhatsApp <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>

              <article className="contact-path-card">
                <span className="contact-path-kicker">02 / OPORTUNIDADES LABORALES</span>
                <h3>{CONTACT.hiringMessage}</h3>
                <p>Conocé mi perfil y experiencia en desarrollo de software.</p>
                <div className="contact-path-actions">
                  <a className="button-primary" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                    {CONTACT.hiringCta} <ArrowUpRight size={16} />
                  </a>
                  <a className="text-link" href={CONTACT.gmailCompose} target="_blank" rel="noopener noreferrer">
                    Escribir por Gmail <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
            </div>

            <div className="contact-channels-row">
              <a href={CONTACT.mailto} aria-label="Enviar correo electrónico">
                <Mail size={15} /> {CONTACT.email}
              </a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Enviar mensaje por WhatsApp">
                <MessageCircle size={15} /> {CONTACT.whatsappDisplay}
              </a>
              <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={15} /> GitHub
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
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

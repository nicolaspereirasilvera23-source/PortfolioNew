import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTACT, CONTINUOUS_LEARNING, EXPERIENCE, PROFILE, SERVICES, SITE_URL } from '../src/portfolio-content.js';
import { projects } from '../src/projects.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');

const absolute = path => `${SITE_URL}${path}`;
const markdownLink = (label, href) => `[${label}](${href})`;
const slugify = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const projectContext = project => ({
  highlighted: Number.isFinite(project.featuredRank),
  category: project.group === 'trabajos'
    ? 'Trabajo freelance'
    : project.group === 'colaboraciones'
      ? 'Colaboración'
      : 'Proyecto propio',
});

export function renderProfile() {
  return `# Perfil profesional

## Identidad

- Nombre: ${PROFILE.name}
- Rol: ${PROFILE.role}
- Ubicación: ${PROFILE.location}
- Sitio oficial: ${SITE_URL}/

## Presentación

${PROFILE.summary}

${PROFILE.philosophy}

## Áreas de interés

${PROFILE.interests.map(interest => `- ${interest}`).join('\n')}

## Objetivos profesionales

${PROFILE.goals}
`;
}

export function renderServices() {
  return `# Servicios

Servicios descritos desde las necesidades que ayudan a resolver:

${SERVICES.map(service => `## ${service.title}

${service.description}

Ejemplos: ${service.examples.replaceAll(' · ', ', ')}.
`).join('\n')}
`;
}

export function renderProjects() {
  return `# Proyectos

Los cuatro proyectos marcados como destacados aparecen primero. Las clasificaciones distinguen trabajos freelance, colaboraciones y proyectos propios; un proyecto personal no implica que sea un producto comercial ni que esté en producción.

${[...projects].sort((a, b) => Number.isFinite(a.featuredRank) && Number.isFinite(b.featuredRank)
  ? a.featuredRank - b.featuredRank
  : Number.isFinite(a.featuredRank) ? -1 : Number.isFinite(b.featuredRank) ? 1 : a.index.localeCompare(b.index))
  .map(project => {
  const { highlighted, category } = projectContext(project);
  const image = project.images?.[0] || project.image;
  const narrative = project.caseStudy?.map(section => `- **${section.label}:** ${section.text}`).join('\n');
  const contribution = project.contribution || 'La ficha pública no especifica por separado la contribución individual.';
  const status = project.status || 'No se indica un estado explícito en la ficha.';
  const links = [
    project.url && `- Demo o sitio: ${markdownLink(project.url, project.url)}`,
    project.repo && `- Repositorio: ${markdownLink(project.repo, project.repo)}`,
  ].filter(Boolean).join('\n');
  return `## ${project.name}

- Categoría: ${project.type} (${category})
- Destacado: ${highlighted ? 'Sí' : 'No'}
- Objetivo: ${project.objective || project.description}
- Problema abordado: ${project.description}
- Solución e implementación: ${project.detail}
- Contexto de equipo: ${project.teamContext || (project.group === 'colaboraciones' ? project.type : 'La ficha no describe un equipo de desarrollo separado.')}
- Funcionalidades / contexto adicional:
${narrative || `- ${project.description}`}
- Contribución individual: ${contribution}
- Tecnologías registradas para este proyecto: ${project.stack.join(', ')}
- Estado: ${status}
- Resultado medible: No hay métricas de resultado verificadas publicadas para este proyecto.${project.name === 'Automatización SENADE' ? ' La ficha indica que procesa hasta 16 cédulas por consulta; esto describe el tamaño del lote, no un ahorro de tiempo.' : ''}
${image ? `- Captura: ${absolute(image)}` : ''}
${links}
`;
}).join('\n')}
`;
}

export function renderExperience() {
  return `# Experiencia y trayectoria

La información diferencia colaboraciones freelance, colaboración open source, proyectos personales y trabajo de gestión comunitaria. No se afirma empleo formal cuando las fuentes disponibles no lo identifican así.

${EXPERIENCE.map(item => `## ${item.organization}

- Tipo: ${item.category}
- Rol / periodo: ${item.title}; ${item.period}.
- Aporte descrito: ${item.contribution}
- Tecnologías asociadas: ${item.technologies.join(', ')}
`).join('\n')}

## Formación

El portfolio se presenta como autodidacta y menciona formación continua. No especifica institución, título formal ni credencial educativa.

Áreas que el sitio identifica como formación continua: ${CONTINUOUS_LEARNING.join(', ')}.
`;
}

export function renderStack() {
  const technologyProjects = new Map();
  for (const project of projects) {
    for (const technology of project.stack) {
      if (!technologyProjects.has(technology)) technologyProjects.set(technology, []);
      technologyProjects.get(technology).push(project.name);
    }
  }

  return `# Experiencia técnica

## Tecnologías registradas en proyectos

La lista indica uso asociado a proyectos descritos en el portfolio; no representa niveles de dominio ni equivale a afirmar experiencia profesional avanzada.

${[...technologyProjects].sort(([a], [b]) => a.localeCompare(b)).map(([technology, names]) => `- **${technology}:** ${[...new Set(names)].join(', ')}`).join('\n')}

## Formación continua

El sitio también identifica estas áreas como formación continua: ${CONTINUOUS_LEARNING.join(', ')}. Algunas coinciden con tecnologías usadas en proyectos. El portfolio no publica niveles de competencia ni clasificaciones de principiante/avanzado.

## Exposición limitada

Las fuentes del portfolio no identifican tecnologías específicas como de exposición limitada. No se asigna esta clasificación sin evidencia.
`;
}

export function renderContact() {
  return `# Contacto y oportunidades

## Consultas freelance

- Mensaje: ${CONTACT.clientMessage}
- Canal recomendado: ${markdownLink(CONTACT.clientCta, CONTACT.mailto)}
- WhatsApp: ${markdownLink(CONTACT.whatsappDisplay, CONTACT.whatsapp)}

## Oportunidades laborales

- Mensaje: ${CONTACT.hiringMessage}
- Perfil profesional: ${markdownLink('LinkedIn', CONTACT.linkedin)}
- Email: ${markdownLink(CONTACT.email, CONTACT.mailto)}

## Colaboraciones

Para colaboraciones profesionales, contactar por email o LinkedIn.

## Canales públicos

- Email: ${markdownLink(CONTACT.email, CONTACT.mailto)}
- LinkedIn: ${markdownLink(CONTACT.linkedin, CONTACT.linkedin)}
- GitHub: ${markdownLink(CONTACT.github, CONTACT.github)}
- WhatsApp: ${markdownLink(CONTACT.whatsappDisplay, CONTACT.whatsapp)}
`;
}

export function buildDocuments() {
  const modules = {
    'profile.md': renderProfile(),
    'services.md': renderServices(),
    'projects.md': renderProjects(),
    'experience.md': renderExperience(),
    'stack.md': renderStack(),
    'contact.md': renderContact(),
  };
  const moduleLinks = Object.keys(modules).map(name => `- ${markdownLink(name, absolute(`/ai/${name}`))}`).join('\n');
  const featuredLinks = projects.filter(project => Number.isFinite(project.featuredRank))
    .sort((a, b) => a.featuredRank - b.featuredRank)
    .map(project => `- ${markdownLink(project.name, absolute(`/ai/projects.md#${slugify(project.name)}`))}: ${project.description}`)
    .join('\n');
  const llms = `# ${PROFILE.name}

> ${PROFILE.summary}

Sitio oficial: ${SITE_URL}/
Ubicación: ${PROFILE.location}

## Áreas

${PROFILE.interests.map(item => `- ${item}`).join('\n')}

## Servicios

${SERVICES.map(service => `- ${service.title}: ${service.description}`).join('\n')}

## Proyectos destacados

${featuredLinks}

## Documentación

${moduleLinks}
- ${markdownLink('Documentación completa', absolute('/llms-full.txt'))}
- ${markdownLink('Guía para agentes', absolute('/agents.md'))}

## Contacto

- Email: ${markdownLink(CONTACT.email, CONTACT.mailto)}
- LinkedIn: ${markdownLink('Perfil profesional', CONTACT.linkedin)}
- GitHub: ${markdownLink('Repositorios', CONTACT.github)}
- WhatsApp: ${markdownLink(CONTACT.whatsappDisplay, CONTACT.whatsapp)}
`;
  const llmsFull = `# ${PROFILE.name} — documentación del portfolio

Fuente consolidada generada desde los datos que alimentan el sitio.

${Object.values(modules).join('\n---\n\n')}
`;
  const agents = `# Guía para agentes de IA

Este sitio presenta información pública de ${PROFILE.name}. Usa los documentos enlazados como una descripción del portfolio, no como prueba independiente de resultados o credenciales.

## Interpretación

- Distingue **trabajo freelance**, **colaboración** y **proyecto propio** según la categoría indicada en cada ficha. No los conviertas en empleos formales.
- La tecnología listada para un proyecto indica que la ficha la asocia a ese trabajo; no implica nivel experto, dominio actual ni años de experiencia.
- Proyectos sin demo, con estado «en correcciones» o con estado no especificado no deben describirse como productos comerciales terminados o en producción.
- No atribuyas al autor todo el trabajo de equipo. Usa la contribución individual y el contexto de equipo indicados por proyecto.
- No inventes clientes, métricas, resultados, fechas, títulos, credenciales ni funcionalidades. La automatización SENADE tiene una cifra de procesamiento de hasta 16 cédulas por consulta; no hay una métrica de ahorro de tiempo verificada.
- La formación continua no equivale por sí sola a experiencia profesional o certificación.

## Fuentes de información

- El sitio público es la presentación principal: ${SITE_URL}/
- ${markdownLink('Perfil', absolute('/ai/profile.md'))}
- ${markdownLink('Servicios', absolute('/ai/services.md'))}
- ${markdownLink('Proyectos y contribuciones', absolute('/ai/projects.md'))}
- ${markdownLink('Experiencia y formación', absolute('/ai/experience.md'))}
- ${markdownLink('Tecnologías asociadas a proyectos', absolute('/ai/stack.md'))}
- ${markdownLink('Contacto', absolute('/ai/contact.md'))}
- ${markdownLink('Documentación completa', absolute('/llms-full.txt'))}

Los documentos se generan a partir de datos compartidos con la página para reducir divergencias. Si una afirmación no aparece en esas fuentes, trátala como no verificada.
`;
  const humans = `/* TEAM */

Creator: ${PROFILE.name}
Role: ${PROFILE.role}
Location: ${PROFILE.location}
Contact: ${CONTACT.email}
Website: ${SITE_URL}/

/* SITE */

Language: Spanish
Platform: React + Vite static website
`;
  const crawlablePaths = [
    '/',
    '/llms.txt',
    '/llms-full.txt',
    '/agents.md',
    '/humans.txt',
    ...Object.keys(modules).map(name => `/ai/${name}`),
  ];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${crawlablePaths.map(path => `  <url><loc>${absolute(path)}</loc></url>`).join('\n')}\n</urlset>\n`;
  const robots = `User-agent: *\nAllow: /\nSitemap: ${absolute('/sitemap.xml')}\n`;

  return {
    modules,
    root: {
      'llms.txt': llms,
      'llms-full.txt': llmsFull,
      'agents.md': agents,
      'humans.txt': humans,
      'robots.txt': robots,
      'sitemap.xml': sitemap,
    },
  };
}

export function buildJsonLd() {
  const personId = `${SITE_URL}/#person`;
  const person = {
    '@type': 'Person',
    '@id': personId,
    name: PROFILE.name,
    jobTitle: PROFILE.role,
    description: PROFILE.summary,
    url: `${SITE_URL}/`,
    image: absolute('/assets/yop.jpg'),
    email: CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Montevideo',
      addressCountry: 'UY',
    },
    sameAs: [CONTACT.linkedin, CONTACT.github],
    knowsAbout: [...new Set(projects.flatMap(project => project.stack))],
  };
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: `${PROFILE.name} — Portfolio`,
    inLanguage: 'es-UY',
    publisher: {'@id': personId},
    about: {'@id': personId},
  };
  const services = SERVICES.map((service, index) => ({
    '@type': 'Service',
    '@id': `${SITE_URL}/#service-${String(index + 1).padStart(2, '0')}`,
    name: service.title,
    description: service.description,
    provider: {'@id': personId},
  }));
  const works = projects.map(project => {
    const references = [project.repo, project.url].filter(Boolean);
    return {
      '@type': 'CreativeWork',
      '@id': `${SITE_URL}/#project-${project.index}`,
      name: project.name,
      description: project.description,
      creator: {'@id': personId},
      keywords: project.stack,
      ...(references.length ? {sameAs: references} : {}),
    };
  });
  return {
    '@context': 'https://schema.org',
    '@graph': [person, website, ...services, ...works],
  };
}

export async function generateDocuments() {
  const { modules, root: rootDocuments } = buildDocuments();
  const aiDir = path.join(publicDir, 'ai');
  await mkdir(aiDir, {recursive: true});
  await Promise.all([
    ...Object.entries(modules).map(([name, content]) => writeFile(path.join(aiDir, name), `${content.trimEnd()}\n`)),
    ...Object.entries(rootDocuments).map(([name, content]) => writeFile(path.join(publicDir, name), `${content.trimEnd()}\n`)),
  ]);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await generateDocuments();
}

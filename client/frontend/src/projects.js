export const projects = [
  { name:'Qubik Timer', index:'01', group:'colaboraciones', image:'/assets/projects/qubik-timer.jpg', type:'Colaboración · Open source', description:'Proyecto open source colaborativo en el que participo como backend developer.', detail:'Trabajo con NestJS y TypeScript, colaborando en arquitectura, Git Flow, PRs y coordinación entre backend, frontend, QA y base de datos.', contribution:'Colaboración de equipo; no es un proyecto propio.', objective:'Contribuir al desarrollo de una herramienta open source para Qubik Timer.', stack:['NestJS','TypeScript','Open source','Git Flow'], url:'https://qubiktimer.com/', repo:'https://github.com/Eloxbdeveloper/Qubik-Timer-API', action:'Visitar proyecto' },
  { name:'NEZT', index:'02', group:'propios', image:'/assets/projects/nezt.jpg', type:'Proyecto propio · Startup', description:'Sitio de mi startup para presentar servicios y soluciones digitales.', detail:'Frontend con Next.js y Tailwind CSS. Backend en NestJS; envío de mensajes por correo integrado con Resend.', contribution:'Proyecto propio: desarrollo full stack de la web y su flujo de contacto.', objective:'Presentar NeztLabs y facilitar consultas de potenciales clientes.', stack:['Next.js','Tailwind CSS','NestJS','Resend'], url:'https://websitie-startup.vercel.app/', repo:'https://github.com/NeztLabs/neztlabs-website', action:'Visitar sitio' },
  {
    name:'Automatización SENADE', index:'03', featuredRank:3, group:'propios',
    image:'/assets/projects/validacion-documental.jpg', type:'Proyecto propio · Automatización deportiva',
    description:'Automatiza la consulta y clasificación de carnés deportivos para dos planteles.',
    detail:'Procesa hasta 16 cédulas por consulta en la web de SENade y recopila nombre, apellido, cédula y vencimiento. Clasifica los carnés como en fecha, próximos a vencer o vencidos.',
    contribution:'Lo desarrollé para automatizar tareas de mi rol como delegado y coordinador administrativo de Suárez Vóley Club.',
    objective:'Organizar la consulta y verificación de la vigencia de carnés de los jugadores.',
    caseStudy:[
      {label:'Proceso',text:'La verificación de carnés deportivos forma parte de las tareas administrativas vinculadas a la gestión de los planteles.'},
      {label:'Automatización',text:'La herramienta consulta hasta 16 cédulas por lote en la web de SENade y recopila nombre, apellido, cédula y vencimiento.'},
      {label:'Información organizada',text:'Clasifica cada carné como vigente, próximo a vencer o vencido.'},
      {label:'Mi aporte',text:'Desarrollé el flujo para automatizar tareas de mi rol como delegado y coordinador administrativo del club.'},
    ],
    stack:['Python','Automatización','Web scraping'],
    url:'https://validation-documentals-bot.vercel.app/',
    repo:'https://github.com/nicolaspereirasilvera23-source/validation-documentals-bot', action:'Ver proyecto',
  },
  {
    name:'Museo Casa Pulpería Ezequiel Zamora', index:'04', featuredRank:1, group:'trabajos',
    status:'En correcciones', images:['/assets/projects/museo-dashboard.png'],
    type:'Freelance · Cultura',
    description:'Web pública, dashboard administrativo y backend para un museo en Venezuela.',
    detail:'El equipo administrativo puede publicar artículos, cambiar imágenes del sitio y consultar métricas de visitas. Backend en Go con PostgreSQL; Cloudinary para imágenes y Resend para correo. El panel administrativo y el backend forman parte de la implementación del proyecto.',
    contribution:'Desarrollador full stack, con mayor foco en frontend e implementación de los pedidos del cliente.',
    objective:'Dar al museo una web pública y herramientas para gestionar contenido y revisar visitas.',
    caseStudy:[
      {label:'Contexto',text:'El museo necesitaba una web pública y herramientas para que el equipo administrativo gestionara contenido y consultara visitas.'},
      {label:'Solución',text:'El equipo puede publicar artículos, cambiar imágenes del sitio y revisar métricas de visitas.'},
      {label:'Mi aporte',text:'Desarrollo full stack, con mayor foco en frontend y en implementar los pedidos del cliente.'},
      {label:'Implementación y estado',text:'Frontend integrado con backend en Go y PostgreSQL; Cloudinary para imágenes y Resend para correo. El proyecto continúa en correcciones.'},
    ],
    stack:['React','Tailwind CSS','Go','PostgreSQL','Cloudinary','Resend'],
    url:'https://casa-pulperia-museo.vercel.app/',
    repo:'https://github.com/nicolaspereirasilvera23-source/Casa-Pulperia-Museo', action:'Visitar sitio',
  },
  { name:'Suárez Vóley', index:'05', group:'trabajos', status:'Entregado', image:'/assets/projects/suarez-voley.jpg', type:'Freelance · Deporte', description:'Landing page para presentar al club y su actividad.', detail:'Sitio institucional desarrollado con HTML, CSS, JavaScript y Bootstrap.', contribution:'Trabajo freelance para el club deportivo.', objective:'Ofrecer al club una presencia web clara para jugadores, familias y comunidad.', stack:['HTML','CSS','JavaScript','Bootstrap'], url:'https://suarezvoleyweb.vercel.app/', repo:'https://github.com/nicolaspereirasilvera23-source/Suarezvoleyclub-Landing-Page', action:'Visitar sitio' },
  { name:'LS Acondicionadores', index:'06', group:'trabajos', status:'En correcciones', image:'/assets/projects/ls-acondicionadores.jpg', type:'Freelance · Servicios', description:'Landing page para un servicio de instalación de aire acondicionado.', detail:'Proyecto realizado para un familiar con tecnologías similares al sitio de NeztLabs.', contribution:'Desarrollo freelance.', objective:'Presentar el servicio y facilitar consultas de potenciales clientes.', stack:['Next.js','Tailwind CSS','NestJS','Resend'], url:'https://ls-acondicioner-lp.vercel.app/', repo:'https://github.com/nicolaspereirasilvera23-source/LS-Acondicioner-LP', action:'Visitar sitio' },
  {
    name:'Telegram Lead Bot', index:'07', featuredRank:4, group:'propios',
    image:'/assets/projects/telegram-lead-bot.jpg', type:'Automatización · Integración de IA',
    description:'Flujo automatizado para analizar y organizar información de leads desde Telegram.',
    detail:'Extrae información del lead mediante un LLM, aplica reglas de calificación ICP en Python y guarda los datos en Google Sheets.',
    caseStudy:[
      {label:'Contexto',text:'Proyecto de automatización desarrollado en respuesta a una propuesta laboral.'},
      {label:'Flujo',text:'Telegram recibe el lead; un LLM extrae información y reglas ICP implementadas en Python clasifican el contacto.'},
      {label:'Integración',text:'Los datos procesados se guardan en Google Sheets.'},
      {label:'Alcance',text:'El repositorio permite revisar la implementación; no se presentan resultados comerciales.'},
    ],
    stack:['Python','Telegram API','LLM','Google Sheets'],
    repo:'https://github.com/nicolaspereirasilvera23-source/Telegram-Bot-Leads', action:'Ver repositorio',
  },
  {
    name:'Asistencias SVC', index:'08', featuredRank:2, group:'propios',
    status:'En correcciones · Local',
    images:['/assets/projects/assistance-dashboard.png','/assets/projects/assistance-pin-access.png'],
    type:'Proyecto propio · Gestión deportiva',
    description:'Sistema para registrar asistencias y organizar el trabajo del cuerpo técnico.',
    detail:'Dashboard con métricas, kanban de tareas y materiales, calendario de partidos, entrenamientos y pruebas, y acceso de jugadores mediante PIN de cuatro dígitos. Actualmente corre en local y está en correcciones; aún no tiene demo pública.',
    contribution:'Proyecto propio desarrollado para el club Suárez Vóley.',
    objective:'Reemplazar procesos manuales y facilitar el seguimiento del plantel.',
    caseStudy:[
      {label:'Necesidad',text:'Facilitar el registro de asistencias y la organización de tareas e información del plantel.'},
      {label:'Funciones',text:'Dashboard con métricas, kanban de tareas y materiales, calendario y acceso de jugadores mediante PIN de cuatro dígitos.'},
      {label:'Mi aporte',text:'Proyecto propio desarrollado para el club Suárez Vóley.'},
      {label:'Estado',text:'En correcciones, ejecutándose en local y sin demo pública.'},
    ],
    stack:['React','Tailwind CSS','NestJS','PostgreSQL'],
    repo:'https://github.com/nicolaspereirasilvera23-source/assistance-system-web', action:'Ver repositorio',
  },
  { name:'QRLY', index:'09', group:'propios', status:'En correcciones · Sin demo', images:['/assets/projects/qrly-upload.png'], type:'Proyecto propio · Álbum QR', description:'Álbum compartido para que invitados subieran fotos y videos de un cumpleaños de quince.', detail:'El anfitrión comparte un QR y los invitados cargan contenido sin crear una cuenta. En el evento, la alta demanda volvió lenta la carga. La experiencia dejó aprendizajes sobre rate limiting y gestión de archivos; el proyecto está en correcciones y no tiene demo pública activa.', contribution:'Proyecto propio desarrollado para un evento familiar.', objective:'Centralizar en un álbum los recuerdos aportados por los invitados.', stack:['Node.js','Express','Supabase','Cloudinary','HTML','CSS','JavaScript'], repo:'https://github.com/nicolaspereirasilvera23-source/QRLY-AlbumWeb', action:'Ver repositorio' },
];

export const getProjectsByGroup = group => projects.filter(project => project.group === group);

export const featuredProjects = projects
  .filter(project => Number.isFinite(project.featuredRank))
  .sort((a, b) => a.featuredRank - b.featuredRank);

export const secondaryProjects = projects.filter(project => !Number.isFinite(project.featuredRank));


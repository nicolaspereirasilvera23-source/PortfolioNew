# SDD — Portfolio de Nicolás Pereira
**Software Design Document · Rediseño y evolución del portfolio**

**Proyecto:** portfolio-new-lake-ten.vercel.app
**Tipo:** Portfolio profesional / captación de clientes / presentación laboral  
**Estado:** Especificación para implementación  
**Objetivo:** Mejorar la comunicación, presentación y conversión del portfolio sin perder su identidad visual ni su contenido de valor.

---

# 1. Visión general

## 1.1. Propósito

Rediseñar y mejorar el portfolio personal para convertirlo en una herramienta profesional que permita:

- Presentar las capacidades técnicas y de desarrollo de software.
- Demostrar experiencia práctica mediante proyectos reales.
- Transmitir una filosofía de trabajo orientada a resolver problemas y construir soluciones útiles.
- Generar oportunidades freelance con negocios locales y startups.
- Facilitar oportunidades laborales como desarrollador de software junior, entry-level o trainee.
- Establecer credibilidad sin exagerar experiencia profesional ni asumir cargos que todavía no representan la trayectoria actual.

El portfolio debe comunicar que su autor no se limita a escribir código: entiende necesidades, analiza problemas, desarrolla soluciones y participa en distintas etapas del ciclo de vida del software.

## 1.2. Posicionamiento profesional

La identidad debe construirse alrededor de tres conceptos:

- **Carrera:** Software Engineering.
- **Filosofía:** Product Thinking.
- **Forma de trabajo:** Desarrollo de soluciones de principio a fin.

No presentar Product Engineer como un cargo profesional consolidado. Product Thinking debe funcionar como filosofía y metodología de trabajo.

### Posicionamiento principal

**Software Developer**

Subtítulo conceptual:

Software Engineering · Product Thinking · Full Stack Development · Automation

### Mensaje central

Construyo software con propósito. Desarrollo soluciones digitales entendiendo primero el problema, diseñando con criterio y construyendo productos pensados para funcionar, evolucionar y generar valor.

## 1.3. Audiencias

El portfolio debe atender cuatro públicos:

1. **Negocios locales:** necesitan digitalizar procesos, tener presencia web o automatizar tareas.
2. **Startups:** necesitan desarrollar productos, MVP, funcionalidades e integraciones.
3. **Clientes freelance:** buscan un desarrollador que pueda comprender y ejecutar un proyecto.
4. **Empresas tecnológicas:** buscan incorporar desarrolladores junior con fundamentos, iniciativa y experiencia práctica.

No crear cuatro portfolios diferentes ni cuatro páginas de inicio. Utilizar una propuesta central que conecte con necesidades comunes.

---

# 2. Diagnóstico del estado actual

## 2.1. Problema principal

El portfolio tiene una base visual y una cantidad interesante de proyectos, pero todavía no demuestra suficientemente por qué alguien debería contratar a su autor.

Actualmente comunica tecnologías y proyectos, pero necesita comunicar mejor:

- Qué problemas puede resolver.
- Qué responsabilidades puede asumir.
- Qué decisiones toma durante el desarrollo.
- Qué resultados ha conseguido.
- Qué aportó personalmente en cada proyecto.
- Cómo puede ayudar a un potencial cliente o equipo.

El objetivo del rediseño no es añadir más contenido indiscriminadamente, sino mejorar la calidad de la información y su jerarquía.

## 2.2. Problemas identificados

| Área | Problema | Corrección |
|---|---|---|
| Hero | Mensaje genérico | Propuesta de valor más clara |
| Tecnologías | Demasiado protagonismo y repetición | Reducir y contextualizar |
| Proyectos | Muchas tarjetas con poca profundidad | Seleccionar casos principales |
| Trayectoria | Fechas y orden poco claros | Corregir cronología |
| Experiencia | No siempre queda claro el aporte individual | Definir responsabilidades |
| Contacto | CTA general | Separar consultas comerciales y laborales |
| Conversión | No hay suficiente evidencia para generar confianza | Casos de estudio y resultados |
| Narrativa | Se habla mucho de lo que se construye | Explicar por qué y para quién |

---

# 3. Elementos que deben mantenerse

El rediseño debe ser evolutivo. No reemplazar indiscriminadamente los componentes existentes.

## 3.1. Identidad visual

Mantener:

- Tema oscuro.
- Estética minimalista.
- Apariencia moderna y tecnológica.
- Uso de espacios negativos.
- Diseño limpio y ordenado.
- Identidad visual personal.
- Animaciones discretas cuando aporten valor.
- Paleta de colores actual, salvo ajustes necesarios de contraste.

No convertir el portfolio en una plantilla genérica de desarrollador.

## 3.2. Contenido que debe conservarse

Mantener y mejorar:

- Presentación personal.
- Ubicación en Uruguay.
- Sección de proyectos.
- Información de trayectoria.
- Enlaces a GitHub y LinkedIn.
- Contacto por correo.
- Tecnologías utilizadas.
- Disponibilidad para proyectos y oportunidades laborales.

## 3.3. Proyectos existentes

No eliminar proyectos automáticamente. Reorganizar su importancia.

Conservar el inventario actual, pero diferenciar entre:

- Proyectos destacados.
- Proyectos secundarios.
- Colaboraciones.
- Experimentos o proyectos en desarrollo.

Cada proyecto debe mostrar su estado real.

---

# 4. Nueva arquitectura de información

La página debe tener una navegación sencilla y una jerarquía orientada a la conversión.

## 4.1. Estructura propuesta

1. Inicio.
2. Proyectos.
3. Enfoque de trabajo.
4. Trayectoria.
5. Sobre mí.
6. Contacto.

La navegación debe permitir acceder rápidamente a los proyectos y al contacto.

## 4.2. Inicio — Hero

**Objetivo:** explicar quién es el desarrollador, qué hace y qué valor puede aportar en los primeros segundos.

### Copy propuesto

Título:

**Construyo software con propósito.**

Descripción:

Desarrollo soluciones digitales entendiendo primero el problema, diseñando con criterio y construyendo productos pensados para funcionar, evolucionar y generar valor.

Identificadores secundarios:

- Software Engineering
- Product Thinking
- Full Stack Development
- Automation

Ubicación:

Montevideo, Uruguay · Disponible para oportunidades y proyectos.

### CTA

CTA principal: `Explorar proyectos`

CTA secundario: `Hablemos`

Agregar un enlace discreto para consultar el perfil profesional o descargar el CV, si existe una versión actualizada.

### Requisitos visuales

- El mensaje debe ser el elemento dominante.
- Evitar bloques de texto extensos.
- Evitar animaciones que retrasen la lectura.
- No utilizar un carrusel de tecnologías como elemento principal.
- Mantener una jerarquía tipográfica clara.
- El hero debe funcionar correctamente en escritorio y móvil.

---

# 5. Proyectos y casos de estudio

Esta es una de las secciones más importantes del portfolio.

La prioridad es demostrar capacidad de resolución, no cantidad de proyectos.

## 5.1. Nueva organización

Crear dos niveles:

**Nivel 1 — Proyectos destacados**

Mostrar entre tres y cuatro proyectos principales con mayor profundidad.

**Nivel 2 — Otros proyectos**

Mostrar el resto del inventario mediante tarjetas más compactas.

No es necesario que todos los proyectos tengan una página de caso de estudio completa.

## 5.2. Proyectos principales recomendados

### A. Museo Casa Pulpería Ezequiel Zamora

**Enfoque:** desarrollo full stack y colaboración en un producto real.

Presentar:

- Contexto del proyecto.
- Necesidad del cliente.
- Desarrollo de la experiencia pública.
- Panel de administración.
- Backend e integraciones.
- Autenticación.
- Gestión de archivos y comunicaciones.
- Colaboración con otros integrantes.

Tecnologías que pueden aparecer según la implementación correspondiente:

React, Tailwind CSS, Go, OAuth, Cloudinary y Resend.

Diferenciar claramente el trabajo individual del trabajo del equipo.

### B. Suárez Vóley Club — Sistema de gestión

**Enfoque:** digitalización de procesos y desarrollo de herramientas para una organización local.

Presentar:

- Contexto del club.
- Necesidad de organizar asistencias.
- Sistema de registro mediante PIN.
- Gestión de información.
- Métricas y consultas.
- Usuarios y contexto real de utilización.

Se puede indicar que el sistema llegó a utilizarse en un contexto de aproximadamente 60 usuarios, siempre que esa cifra siga siendo correcta y se explique qué representa.

Tecnologías: Python, FastAPI y las herramientas efectivamente utilizadas.

### C. Automatización SENADE

**Enfoque:** automatización de tareas administrativas.

Este proyecto tiene un resultado especialmente comunicable.

Presentar:

- Proceso manual original.
- Problema de tiempo y repetición.
- Automatización mediante Python.
- Integración con archivos Excel.
- Resultado observado.

Dato disponible para comunicar: un proceso que llevaba aproximadamente cinco horas pasó a realizarse en unos dos minutos.

No transformar esta cifra en un porcentaje de productividad sin explicar la metodología de medición.

### D. QRLY

**Enfoque:** producto digital para compartir fotografías de eventos.

Presentar:

- Problema de compartir fotografías después de un evento.
- Propuesta de álbum digital.
- Acceso mediante QR.
- Gestión de archivos.
- Manejo de límites de subida y restricciones.
- Soluciones aplicadas durante el lanzamiento.

Tecnologías: Supabase y las herramientas realmente utilizadas.

## 5.3. Otros proyectos

Mantener como proyectos secundarios:

- Qubik Timer.
- NEZT / NeztLabs.
- LS Acondicionadores.
- Telegram Lead Bot.
- Landing page de Suárez Vóley.
- Otros proyectos que ya figuren en el sitio.

No dar a todos el mismo peso visual.

NEZT debe mostrarse como iniciativa o colaboración de desarrollo, no como un producto consolidado si todavía no lo es.

## 5.4. Plantilla para cada caso de estudio

Todos los proyectos destacados deben utilizar una estructura coherente:

1. **Overview:** nombre, categoría, estado y descripción breve.
2. **Contexto:** quién necesitaba la solución y por qué.
3. **Problema:** qué situación se buscaba resolver.
4. **Objetivo:** qué debía conseguir el producto.
5. **Mi participación:** responsabilidades individuales y colaboración.
6. **Solución:** qué se construyó.
7. **Decisiones técnicas:** arquitectura, herramientas y decisiones relevantes.
8. **Resultado:** qué cambió y qué se consiguió.
9. **Aprendizajes:** desafíos técnicos o decisiones que permitieron mejorar la solución.
10. **Evidencia:** capturas, enlaces, repositorios o demostraciones disponibles.

No inventar testimonios, resultados, usuarios, métricas, responsabilidades ni funcionalidades.

Cuando falte información, dejar el campo pendiente de completar.

## 5.5. Diseño de las tarjetas

Cada tarjeta debería incluir:

- Imagen o captura real del proyecto.
- Nombre.
- Descripción orientada al problema.
- Rol o participación.
- Categoría.
- Tecnologías principales.
- Estado real.
- Enlace a caso de estudio, demo o repositorio cuando exista.

Evitar que las tarjetas sean solamente una colección de logos tecnológicos.

---

# 6. Sección — Enfoque de trabajo

**Objetivo:** demostrar cómo se aborda el desarrollo de software.

Esta sección es importante para conectar el perfil técnico con la filosofía de producto.

Título sugerido:

**El software empieza antes del código.**

Descripción:

Cada solución comienza con una necesidad. Antes de implementar, es necesario entender el problema, evaluar alternativas y definir qué tiene sentido construir.

### Pilares

**01 — Entender**

- Identificar necesidades.
- Comprender el contexto.
- Definir el problema.
- Establecer objetivos y alcance.

**02 — Diseñar**

- Definir estructura y arquitectura.
- Evaluar tecnologías.
- Pensar en experiencia de usuario.
- Considerar mantenibilidad y escalabilidad.

**03 — Construir**

- Desarrollo frontend y backend.
- Integraciones y automatizaciones.
- Gestión de datos.
- Implementación de funcionalidades.

**04 — Validar y evolucionar**

- Testing y control de calidad.
- Corrección de errores.
- Despliegue.
- Mantenimiento y mejora continua.

No presentar estos pasos como un proceso rígido o una metodología certificada. Son principios de trabajo.

### Requisito visual

Representar los cuatro pilares mediante una composición visual simple. Evitar diagramas complejos, exceso de texto o animaciones innecesarias.

---

# 7. Sección — Trayectoria

**Objetivo:** mostrar evolución y experiencia sin generar confusión sobre la situación profesional actual.

## 7.1. Correcciones necesarias

- Revisar todas las fechas.
- Ordenar cronológicamente.
- Diferenciar proyectos freelance, colaboraciones y proyectos propios.
- No confundir participación en una organización con empleo formal.
- No presentar formación autodidacta como experiencia laboral.
- No presentar proyectos en desarrollo como productos terminados.

## 7.2. Formato recomendado

Cada entrada debe incluir:

- Fecha o período.
- Nombre del proyecto o experiencia.
- Tipo de participación.
- Responsabilidad.
- Breve descripción.

Ejemplo de categorías:

- Freelance.
- Colaboración.
- Proyecto propio.
- Formación.
- Open source.

La trayectoria debe ser honesta y fácil de entender.

---

# 8. Sección — Sobre mí

**Objetivo:** humanizar el portfolio y explicar la identidad profesional.

No debe convertirse en una autobiografía extensa.

Contenido recomendado:

- Desarrollador de software autodidacta.
- Interés en ingeniería de software.
- Interés en arquitectura, calidad y desarrollo full stack.
- Filosofía orientada al producto y a la resolución de problemas.
- Aprendizaje continuo.
- Participación en proyectos reales y colaboraciones.

Transmitir una personalidad profesional, curiosa y comprometida.

No exagerar seniority ni experiencia formal.

---

# 9. Tecnologías y capacidades

## 9.1. Problema actual

La sección de tecnologías ocupa demasiado protagonismo y utiliza una lista extensa que puede generar una impresión de acumulación de herramientas sin demostrar profundidad.

## 9.2. Corrección

Reemplazar el protagonismo del ticker por una sección compacta y organizada.

### Categorías sugeridas

**Backend**
- Go.
- Python.
- FastAPI.
- REST APIs.

**Frontend**
- Astro.
- TypeScript.
- React.
- HTML y CSS.

**Bases de datos**
- PostgreSQL.
- Supabase.
- SQLite, cuando corresponda.

**Calidad**
- Playwright.
- Pytest.
- Postman.

**Infraestructura y herramientas**
- Git.
- Docker, si corresponde a la experiencia demostrable.
- Vercel.
- Servicios cloud e integraciones utilizadas realmente.

### Reglas

- No listar tecnologías que no pueda explicar.
- No atribuir el uso de una tecnología a un proyecto si no fue utilizada allí.
- Diferenciar tecnologías actuales de herramientas utilizadas en proyectos anteriores.
- Evitar barras de progreso de habilidades.
- Evitar porcentajes arbitrarios de conocimiento.
- No utilizar logotipos como sustituto de experiencia demostrable.

Las tecnologías deben aparecer también dentro de los casos de estudio, donde tienen contexto.

---

# 10. Contacto y conversión

**Objetivo:** facilitar que un visitante pueda iniciar una conversación.

El contacto debe ofrecer dos caminos diferenciados.

## 10.1. Proyectos y clientes

Título:

**¿Tenés un proyecto en mente?**

Descripción:

Si necesitás desarrollar una solución digital, mejorar un proceso o llevar una idea a producción, podemos conversar.

CTA: `Hablemos de tu proyecto`

## 10.2. Oportunidades laborales

Título:

**¿Buscás incorporar talento?**

Descripción:

Estoy abierto a oportunidades junior, trainee y entry-level en desarrollo de software, tanto en Uruguay como en modalidad remota.

CTA: `Conocer mi perfil`

## 10.3. Canales

Mantener:

- Correo electrónico.
- LinkedIn.
- GitHub.

Comprobar que todos los enlaces funcionen.

El correo debe utilizar un enlace de contacto válido y no depender exclusivamente de Gmail.

---

# 11. Diseño visual y experiencia de usuario

## 11.1. Dirección visual

Mantener una estética:

- Oscura.
- Minimalista.
- Editorial.
- Tecnológica.
- Profesional.
- Con identidad propia.

No utilizar una plantilla genérica de portfolio.

## 11.2. Jerarquía

La jerarquía visual debe priorizar:

1. Propuesta de valor.
2. Proyectos destacados.
3. Resultados y evidencia.
4. Enfoque de trabajo.
5. Trayectoria.
6. Información personal.
7. Contacto.

Las tecnologías no deben competir con los proyectos.

## 11.3. Animaciones

Mantener únicamente las que aporten valor.

Evitar:

- Animaciones constantes.
- Scroll effects excesivos.
- Elementos que dificulten la lectura.
- Animaciones que retrasen la interacción.
- Efectos visuales que perjudiquen el rendimiento.

Respetar `prefers-reduced-motion`.

## 11.4. Responsive

Revisar especialmente:

- Hero.
- Navegación.
- Tarjetas de proyectos.
- Imágenes.
- Timeline.
- Sección de contacto.

El sitio debe funcionar correctamente en móvil, tablet y escritorio.

No limitarse a reducir el ancho de los componentes. Adaptar la composición.

## 11.5. Accesibilidad

Implementar:

- Contraste suficiente.
- Estados de foco visibles.
- Navegación por teclado.
- Etiquetas semánticas.
- Textos alternativos en imágenes.
- Jerarquía correcta de encabezados.
- Botones y enlaces distinguibles.

---

# 12. SEO, rendimiento y aspectos técnicos

## 12.1. SEO

Revisar:

- Title y meta description.
- Open Graph.
- Favicon.
- Canonical URL.
- Sitemap.
- Robots.txt.
- Estructura semántica.
- Metadatos para compartir en redes sociales.

Propuesta de title:

`Nicolás Pereira — Software Developer`

Propuesta de description:

`Desarrollador de software en Uruguay. Desarrollo soluciones digitales, aplicaciones web y automatizaciones con un enfoque orientado a la resolución de problemas y al producto.`

No realizar keyword stuffing.

## 12.2. Rendimiento

- Optimizar imágenes.
- Utilizar formatos modernos.
- Evitar dependencias innecesarias.
- Lazy loading en imágenes fuera del primer viewport.
- Evitar JavaScript excesivo.
- Reducir layout shifts.
- Optimizar fuentes.
- Mantener una carga rápida en conexiones móviles.

## 12.3. Mantenimiento técnico

Antes de modificar código:

1. Inspeccionar la estructura actual del proyecto.
2. Identificar framework, dependencias y componentes existentes.
3. Revisar estilos y sistema de diseño.
4. Identificar funcionalidades que ya funcionan.
5. Detectar componentes reutilizables.
6. Elaborar un plan de cambios.

No reemplazar el stack actual ni introducir dependencias importantes sin una razón concreta.

No reconstruir componentes que ya cumplen correctamente su función.

---

# 13. Funcionalidades recomendadas

Priorizar funcionalidades útiles y evitar complejidad innecesaria.

| Funcionalidad | Prioridad |
|---|---|
| Navegación por secciones | Alta |
| Tarjetas de proyectos mejoradas | Alta |
| Páginas de casos de estudio | Alta |
| Contacto diferenciado | Alta |
| Responsive completo | Alta |
| SEO y metadatos | Alta |
| Enlaces a demos y repositorios | Alta |
| Descarga de CV | Media |
| Filtros por categoría de proyecto | Media |
| Microinteracciones | Baja |
| Animaciones decorativas complejas | Baja |

No incorporar un backend, CMS o base de datos únicamente para gestionar el portfolio si no existe una necesidad real.

---

# 14. Prioridades de implementación

El trabajo debe dividirse en fases pequeñas y verificables.

## Fase 0 — Auditoría

- Inspeccionar el repositorio.
- Identificar la estructura existente.
- Revisar componentes y estilos.
- Identificar problemas de responsive.
- Revisar enlaces y rutas.
- Registrar las funcionalidades que deben conservarse.

**Resultado esperado:** diagnóstico técnico y plan de cambios.

## Fase 1 — Estructura y posicionamiento

- Actualizar el hero.
- Corregir navegación.
- Definir jerarquía de secciones.
- Reducir protagonismo de tecnologías.
- Organizar los proyectos.
- Definir las dos rutas de contacto.

**Resultado esperado:** una página con narrativa profesional coherente.

## Fase 2 — Proyectos

- Rediseñar tarjetas.
- Crear plantilla de casos de estudio.
- Priorizar los cuatro proyectos principales.
- Incorporar capturas y evidencia.
- Corregir estados y responsabilidades.

**Resultado esperado:** proyectos que demuestren capacidad técnica y resolución de problemas.

## Fase 3 — Contenido profesional

- Mejorar sección de enfoque.
- Corregir trayectoria.
- Actualizar sección personal.
- Organizar tecnologías y capacidades.
- Revisar todos los textos.

**Resultado esperado:** presentación profesional honesta y consistente.

## Fase 4 — Calidad visual y técnica

- Responsive.
- Accesibilidad.
- SEO.
- Rendimiento.
- Enlaces.
- Validación de navegación.
- Testing visual y funcional.

**Resultado esperado:** portfolio listo para producción.

## Fase 5 — Revisión final

- Revisar textos.
- Verificar fechas.
- Verificar contribuciones.
- Verificar capturas.
- Comprobar enlaces.
- Revisar móvil y escritorio.
- Realizar despliegue.

**Resultado esperado:** versión final publicada y funcional.

---

# 15. Criterios de aceptación

El rediseño se considerará satisfactorio cuando cumpla estos criterios:

### Comunicación

- [ ] En los primeros segundos se entiende qué hace el desarrollador.
- [ ] Se identifica su orientación a ingeniería de software.
- [ ] Product Thinking se presenta como filosofía, no como experiencia profesional inventada.
- [ ] Se entiende qué tipo de problemas puede resolver.
- [ ] No existen afirmaciones exageradas de experiencia.

### Proyectos

- [ ] Existen entre tres y cuatro proyectos destacados.
- [ ] Los casos de estudio explican contexto, problema, participación y solución.
- [ ] Las tecnologías están vinculadas a proyectos reales.
- [ ] Las métricas tienen contexto y fundamento.
- [ ] Los estados de los proyectos son correctos.
- [ ] Las imágenes representan los proyectos reales.

### Diseño

- [ ] Se conserva la identidad visual original.
- [ ] La jerarquía visual es clara.
- [ ] El contenido es fácil de escanear.
- [ ] Las animaciones no dificultan el uso.
- [ ] El diseño funciona en móvil, tablet y escritorio.

### Conversión

- [ ] Existe un CTA claro para proyectos.
- [ ] Existe un CTA para oportunidades laborales.
- [ ] El correo funciona.
- [ ] LinkedIn y GitHub funcionan.
- [ ] Los proyectos tienen enlaces válidos cuando corresponda.

### Calidad técnica

- [ ] No hay errores críticos en consola.
- [ ] No hay enlaces rotos.
- [ ] No hay errores de navegación.
- [ ] Se mantiene un buen rendimiento.
- [ ] Los metadatos están configurados.
- [ ] Se respetan las preferencias de movimiento reducido.

---

# 16. Restricciones y decisiones de diseño

Estas reglas deben respetarse durante toda la implementación:

1. No rehacer el proyecto desde cero sin justificarlo.
2. No cambiar el stack tecnológico por preferencia personal.
3. No introducir dependencias innecesarias.
4. No inventar métricas, testimonios ni clientes.
5. No atribuir al autor trabajo realizado por otros integrantes.
6. No presentar proyectos en desarrollo como productos terminados.
7. No eliminar proyectos sin justificar la decisión.
8. No utilizar texto genérico de plantillas de portfolio.
9. No priorizar animaciones sobre contenido y rendimiento.
10. No utilizar tecnologías como decoración.
11. No presentar Product Engineer como cargo profesional consolidado.
12. No sobrecargar la interfaz con información.

---

# 17. Instrucciones de ejecución para Antigravity

Trabajar como un equipo de ingeniería de producto.

No comenzar modificando archivos inmediatamente.

### Primer paso

Realizar una auditoría del proyecto existente y devolver:

- Stack actual.
- Estructura de carpetas.
- Componentes principales.
- Sistema visual.
- Problemas detectados.
- Funcionalidades existentes.
- Riesgos de implementación.
- Plan de ejecución por fases.

### Segundo paso

Implementar la Fase 1 y validar visualmente antes de avanzar.

### Tercer paso

Implementar los proyectos y casos de estudio utilizando componentes reutilizables.

### Cuarto paso

Completar el resto de las secciones y funcionalidades.

### Quinto paso

Ejecutar pruebas funcionales, revisión responsive y optimización.

### Reglas de trabajo

- Mantener componentes pequeños y reutilizables.
- Evitar duplicación de código.
- Mantener consistencia visual.
- Priorizar legibilidad y mantenibilidad.
- No introducir abstracciones innecesarias.
- Mantener el contenido separado de la presentación cuando sea conveniente.
- Validar cada fase antes de continuar.
- Informar los archivos modificados y las decisiones relevantes.
- No dar por terminado un componente sin comprobar su funcionamiento.

Si falta información real sobre un proyecto, solicitarla o dejar un placeholder claramente identificado. Nunca completar información mediante suposiciones.

---

# 18. Resultado esperado

El resultado final debe ser un portfolio que transmita tres cosas:

**Capacidad técnica:** puede desarrollar aplicaciones, integrar servicios, trabajar con datos y automatizar procesos.

**Pensamiento de producto:** comprende que el software debe responder a una necesidad real y generar valor.

**Experiencia práctica:** cuenta con proyectos, colaboraciones y soluciones implementadas que permiten demostrar su evolución.

El portfolio no debe intentar aparentar una trayectoria senior. Debe presentar a un desarrollador en crecimiento con experiencia práctica, criterio técnico, iniciativa y una filosofía clara de trabajo.

**Principio rector:**

No mostrar solamente qué tecnologías se utilizan. Demostrar qué problemas se pueden resolver con ellas.
# SDD — Portfolio Redesign

**Proyecto:** Nicolás Pereira Silvera — Developer Portfolio
**Tipo:** Rediseño estratégico y optimización UX/UI
**Objetivo:** Posicionamiento freelance y profesional
**Enfoque:** Software Engineering · Product Development · Automation

---

## 1. Visión del producto

Rediseñar el portfolio para convertirlo en una herramienta de presentación profesional y captación de oportunidades.

El sitio debe cumplir dos objetivos:

1. **Captación de clientes:** transmitir confianza, explicar los servicios disponibles y demostrar capacidad para resolver problemas reales mediante software.
2. **Captación laboral:** demostrar conocimientos técnicos, experiencia práctica, capacidad de análisis, diseño de sistemas y desarrollo de soluciones.

El resultado debe ser un portfolio profesional, dinámico, claro, responsive y con personalidad propia. No debe limitarse a enumerar tecnologías y proyectos; debe comunicar qué problemas puedo resolver, qué soluciones puedo desarrollar, cómo trabajo, qué resultados puedo demostrar y cómo contactarme.

## 2. Reglas de implementación

Antes de modificar código:

1. Inspeccionar la estructura completa del repositorio.
2. Identificar framework, dependencias, componentes, estilos y arquitectura existentes.
3. Revisar páginas, proyectos, assets y funcionalidades actuales.
4. Identificar componentes reutilizables.
5. Presentar un plan de implementación antes de realizar cambios estructurales.

Conservar la identidad visual reconocible. No reconstruir desde cero sin justificación técnica, introducir dependencias innecesarias, inventar funcionalidades/clientes/métricas/resultados ni presentar proyectos experimentales como productos comerciales terminados. Mantener accesibilidad y rendimiento, evitar animaciones que perjudiquen la navegación y priorizar mobile-first.

## 3. Identidad y posicionamiento

**Título:** Desarrollo soluciones digitales para problemas reales.

**Descripción:** Soy Nicolás, desarrollador de software en Uruguay. Diseño y desarrollo aplicaciones web, sistemas de gestión y automatizaciones para negocios, organizaciones y equipos. Me interesa construir soluciones útiles, mantenibles y pensadas para las necesidades reales de cada proyecto.

La identidad combina Software Development, Backend Engineering, Full Stack Development, Product Thinking, Automation e AI Integrations. Debe reflejar el desarrollo integral de soluciones, no un perfil limitado a una disciplina o tecnología.

**Tono:** profesional, directo, cercano, técnico cuando corresponde y sin exageraciones comerciales. Español como idioma principal. Evitar frases genéricas como «Apasionado por la tecnología», «Transformando ideas en realidad», «Soluciones innovadoras de última generación» y «El futuro comienza aquí».

## 4. Arquitectura de información

1. Hero / Presentación.
2. Servicios / Qué puedo desarrollar.
3. Proyectos destacados.
4. Metodología de trabajo.
5. Sobre mí / Trayectoria.
6. Contacto.

La navegación debe permitir acceder rápidamente a proyectos y contacto.

## 5. Hero — Presentación principal

**Objetivo:** comunicar el perfil profesional y la propuesta de valor en menos de cinco segundos.

**Título:** «Desarrollo soluciones digitales para problemas reales.»
**Descripción:** «Desarrollo aplicaciones web, sistemas de gestión y automatizaciones para negocios y equipos que necesitan resolver problemas concretos.»

**Acciones principales:**

- **Tengo un proyecto:** dirigir a la sección de contacto para clientes.
- **Ver CV:** permitir consultar o descargar el CV actualizado.
- Acción secundaria: **Ver proyectos**.

Mantener la personalidad visual actual, reducir elementos que compitan con el mensaje y evitar que una imagen decorativa ocupe toda la primera pantalla en móviles. Los CTA deben ser visibles sin desplazamiento en pantallas móviles habituales. Las animaciones deben ser ligeras y no bloqueantes.

## 6. Servicios — Qué puedo desarrollar

Traducir las capacidades técnicas en soluciones comprensibles para potenciales clientes. Cada servicio tendrá una descripción breve y entendible; esta sección no será una lista de tecnologías.

1. **Desarrollo web:** aplicaciones web, landing pages y plataformas adaptadas al negocio. Ejemplos: sitios institucionales, landing pages, plataformas web y paneles administrativos.
2. **Sistemas de gestión:** herramientas para organizar información y optimizar operaciones. Ejemplos: sistemas de asistencia, dashboards, gestión de usuarios y administración de información.
3. **Automatización:** digitalización y automatización de tareas repetitivas. Ejemplos: procesamiento de documentos, integración de APIs, automatización de procesos administrativos y herramientas internas.
4. **Backend e integraciones:** servicios y conexiones entre aplicaciones. Ejemplos: APIs REST, integraciones de terceros, autenticación e integraciones con servicios de inteligencia artificial.

## 7. Proyectos destacados

Mostrar cuatro proyectos principales, cada uno representando una capacidad diferente. No usar una misma plantilla narrativa para todos. Presentar contexto/problema, solución, responsabilidades personales, arquitectura/tecnologías, funcionalidades implementadas, estado y demo/repositorio disponibles. Diferenciar el trabajo propio del colaborativo y no presentar trabajos incompletos como productos terminados.

### 7.1 Museo Casa Pulpería Ezequiel Zamora

**Categoría:** Full Stack Development / Dashboard.
Demostrar experiencia práctica con una solución de gestión de múltiples componentes. Destacar backend en Go, integración con frontend, autenticación OAuth, gestión de imágenes con Cloudinary e integración de correo. Identificar claramente responsabilidades individuales frente al trabajo colaborativo y comunicar el estado real de implementación.

### 7.2 Asistencias

**Categoría:** Software Development / Management System.
Presentar el problema que resuelve, usuarios y contexto, arquitectura, funcionalidades verificadas, tecnologías y estado actual. Destacar desarrollo backend y diseño de una solución práctica. No inventar funcionalidades ausentes del repositorio.

### 7.3 SENADE

**Categoría:** Process Automation.
Explicar el proceso administrativo, el problema de procesamiento de información, la automatización y las tecnologías utilizadas. Destacar el procesamiento automatizado de documentación deportiva. Publicar una métrica de resultado solo si está verificada; actualmente hay información contradictoria entre aproximadamente 2 y 20 minutos frente a varias horas, por lo que no se publicará ninguna cifra hasta confirmar el resultado real.

### 7.4 Telegram Lead

**Categoría:** AI Integration / Automation.
Explicar el problema que busca resolver, el flujo, la integración con Telegram y los componentes de inteligencia artificial, la arquitectura y el estado de desarrollo. Incluir demo o repositorio cuando estén disponibles. No afirmar que está en producción ni que genera resultados comerciales sin evidencia.

### 7.5 Diseño y proyectos secundarios

Cada tarjeta mostrará nombre, categoría, descripción breve, imagen/captura real, estado cuando sea relevante y acción para conocer más. Al abrirla, priorizar **Problema → Solución → Implementación → Resultado**. No mostrar notas internas, nombres de ramas Git ni información irrelevante para visitantes.

Los demás proyectos podrán estar en una sección expandible «Otros proyectos» y no competirán visualmente con los cuatro destacados.

## 8. Metodología de trabajo

Explicar brevemente el proceso:

1. **Entender:** comprender el problema, los objetivos y las necesidades.
2. **Diseñar:** definir alcance, funcionalidades y estructura de la solución.
3. **Desarrollar:** implementar, integrar y validar componentes.
4. **Entregar:** probar, documentar y preparar la solución para su utilización.

Transmitir organización y criterio profesional sin prometer procesos empresariales complejos innecesarios para proyectos pequeños.

## 9. Sobre mí y trayectoria

Presentar a **Nicolás Pereira Silvera**, desarrollador de software orientado al diseño y desarrollo de soluciones digitales, con interés en ingeniería de software, desarrollo backend y full stack, arquitectura de aplicaciones, automatización e integración de inteligencia artificial.

Integrar la presentación personal con la trayectoria para evitar duplicaciones. Revisar especialmente Museo Casa Pulpería Ezequiel Zamora, Suárez Vóley Club, formación técnica y experiencias de desarrollo independientes. Mostrar fechas y responsabilidades coherentes; diferenciar experiencia formal, freelance, colaboración y proyectos personales. Evitar inconsistencias entre trayectoria y estado de los proyectos.

## 10. Contacto y conversión

La sección de contacto es prioritaria y separa dos perfiles:

- **Clientes:** «¿Tenés un proceso que podría funcionar mejor o una idea que necesitás desarrollar?» CTA: **Conversemos sobre tu proyecto**.
- **Reclutadores:** «¿Buscás incorporar un desarrollador con experiencia práctica en construcción de soluciones de software?» CTA: **Ver mi perfil profesional**.

Canales: email, LinkedIn, GitHub, WhatsApp si está configurado y descarga del CV actualizado. Evitar formularios complejos si el contacto directo resuelve mejor la necesidad.

## 11. Diseño visual y experiencia de usuario

Conservar los elementos distintivos actuales: paleta de colores, tipografía, credencial colgante, lenguaje gráfico y personalidad de las animaciones. No convertir el sitio en una plantilla SaaS genérica.

Mejorar jerarquía visual, espaciados, contraste y legibilidad; reducir texto innecesario, evitar decoración distractora, utilizar capturas reales y mantener consistencia entre tarjetas y páginas de detalle.

Diseñar y probar especialmente en móvil: tarjetas en una columna cuando haya poco espacio, títulos y descripciones legibles, categorías identificables, CTA visibles, navegación accesible, imágenes optimizadas y sin desplazamiento horizontal accidental.

## 12. Animaciones e interacciones

Mantener las animaciones actuales cuando aporten personalidad. No bloquear la interacción ni provocar saltos de layout o superposiciones persistentes. Respetar `prefers-reduced-motion` y optimizar para dispositivos móviles.

La superposición observada al abrir proyectos fue temporal y correspondía a la transición. No tratarla como un bug permanente sin reproducir el problema fuera de la transición. No eliminar animaciones simplemente por precaución.

## 13. SEO y aspectos técnicos

Revisar title y meta description, Open Graph, favicon, canonical URL, semántica HTML, accesibilidad, optimización de imágenes, lazy loading, enlaces externos, estados de carga, errores de consola y rendimiento móvil. Mantener el dominio actual y comprobar que las variantes de URL funcionen correctamente.

## 14. Plan de implementación

Trabajar en fases independientes:

- **Fase 0 — Auditoría:** inspeccionar repositorio, identificar componentes, documentar problemas actuales y presentar plan de cambios. No modificar código todavía.
- **Fase 1 — Contenido y estructura:** actualizar Hero, crear servicios, reorganizar proyectos, reestructurar presentación personal y mejorar contacto.
- **Fase 2 — Diseño y responsive:** corregir tarjetas, ajustar jerarquía visual, optimizar navegación y revisar experiencia móvil.
- **Fase 3 — Conversión:** integrar CV, revisar enlaces de contacto, optimizar CTA y verificar navegación entre secciones.
- **Fase 4 — QA:** compilar, revisar errores, probar rutas, validar responsive, animaciones, enlaces y recursos, y accesibilidad básica.

## 15. Criterios de aceptación

- [ ] La propuesta de valor se entiende en menos de cinco segundos.
- [ ] Existen CTA diferenciados para clientes y reclutadores.
- [ ] Los servicios son comprensibles para personas no técnicas.
- [ ] Los cuatro proyectos destacados están correctamente presentados.
- [ ] No existen métricas sin verificar.
- [ ] No hay inconsistencias entre trayectoria y proyectos.
- [ ] Se puede acceder al CV.
- [ ] El sitio funciona correctamente en dispositivos móviles.
- [ ] Las animaciones no bloquean la navegación.
- [ ] Los enlaces y demos funcionan.
- [ ] La compilación final no presenta errores.
- [ ] Se conserva la identidad visual original.

## 16. Instrucciones de ejecución

Actuar con criterio de Senior Software Engineer, UX Engineering y Product Development. Primero realizar la auditoría y presentar arquitectura actual, componentes involucrados, problemas detectados, archivos que necesitarían modificaciones, plan de implementación y riesgos técnicos. Esperar aprobación antes de implementar.

Después de la aprobación, trabajar por fases, explicar los cambios de cada fase, mantener componentes reutilizables, evitar duplicación, validar los cambios e informar qué quedó implementado y qué falta.

**Prioridad absoluta:** preservar la personalidad visual, mejorar la comunicación comercial y profesional y conseguir una experiencia clara tanto para clientes como para reclutadores. No sacrificar calidad técnica por velocidad.

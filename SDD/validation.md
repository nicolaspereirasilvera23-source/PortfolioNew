# Validación — Portfolio Redesign

**Fecha:** 2026-12-16

## Resultados

- `cd client/frontend && npm test`: 10/10 pruebas aprobadas.
- `cd client/frontend && npm run build`: build estático correcto.
- Viewports revisados: 320×640, 375×667, 768×1024 y 1440×900. Sin scroll horizontal; el CTA principal del Hero es visible en 320×640 y 375×667.
- Sección de servicios: cuatro tarjetas; proyectos secundarios cerrados por defecto y expandibles por teclado.
- Las cuatro fichas destacadas abren narrativas propias en móvil. Estados, demo/repositorio y `rel="noopener noreferrer"` revisados.
- 10 imágenes de proyecto presentes; todas las imágenes renderizadas tienen `alt`.
- Un `h1`, anchors internos con destino y enlaces externos con `noopener noreferrer`.
- Menú móvil probado con apertura y cierre mediante Escape.
- El soporte de movimiento reducido está en CSS, FluxLines y la física del Lanyard.

## Pendientes y limitaciones

- No hay un CV actualizado en el repositorio; no se añadió un enlace de descarga que no tenga destino.
- El dominio canónico no se estableció: `SDD/change.md` y la URL absoluta de Open Graph indican dominios distintos. Las consultas de red de esta sesión no resolvieron esos hosts, por lo que tampoco se verificaron las variantes de dominio.
- El navegador registró un error de resolución DNS al solicitar Google Fonts. No se pudo confirmar la carga de las tipografías externas ni verificar demos/repositorios externos en vivo.
- Vite advierte que el chunk lazy del Lanyard supera 500 kB minificado (534.25 kB; 139.84 kB gzip). El build termina correctamente.
- La duración de la automatización SENADE se mantiene fuera del contenido público hasta recibir confirmación.

## Descubribilidad para agentes — 2026-12-16

- Dominio configurado como homepage del repositorio GitHub: `https://portfolio-new-lake-ten.vercel.app`. El estado del último deployment exitoso de GitHub apunta a una URL de preview Vercel. No fue posible resolver DNS desde este entorno; el dominio de homepage se usa como canonical configurado, pero su respuesta remota no pudo comprobarse.
- `cd client/frontend && npm test`: 14/14 pruebas aprobadas, incluidas consistencia de archivos generados, inventario de proyectos, métricas y grafo JSON-LD.
- `cd client/frontend && npm run build`: build estático correcto.
- Sitemap analizado como XML válido: 11 URLs absolutas, todas con el dominio configurado.
- JSON-LD extraído y parseado desde `dist/index.html`: 1 `Person`, 1 `WebSite`, 4 `Service` y 9 `CreativeWork`; no declara `Organization`.
- Preview local: HTTP 200 para `/`, `/llms.txt`, `/llms-full.txt`, `/agents.md`, `/robots.txt`, `/sitemap.xml`, `/humans.txt` y los seis `/ai/*.md`. `.md` se sirve como `text/markdown`, `.txt` como `text/plain` y XML como `text/xml`.
- DNS externo no disponible impidió verificar las respuestas remotas, indexación y enlaces de demos/repositorios desde la red.

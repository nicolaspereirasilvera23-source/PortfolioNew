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

## Revisión de DNS — 2026-12-16

- El hero recuperado corresponde a la composición editorial de `3cc3763` (antecesor en la rama que luego se integró antes de `678ae60`): descripción y ubicación en las esquinas, nombre serif detrás de la credencial y línea de especialidad/acciones abajo.
- Se confirmó que `client/frontend/src/hero-editorial.css` ya define el papel y la tinta de esa composición. Para mantener el beige/violeta del diseño original, se aplicaron los tokens presentes en el CSS legado del mismo historial: beige `#EDE3CD`, tinta `#221D26`, violeta `#6A46E5` y violeta profundo `#4F30B8`.
- El resolver configurado (`168.63.129.16`) responde DNS `REFUSED` (RCODE 5) para `google.com`, `fonts.googleapis.com` y los dominios Vercel `portfolio-new-self-zeta.vercel.app` y `portfolio-new-lake-ten.vercel.app`; `github.com` sí resuelve. Las consultas directas a `8.8.8.8` y `1.1.1.1` también reciben `REFUSED`.
- Esto identifica una restricción en la ruta DNS de este entorno; no demuestra que los dominios Vercel carezcan de registros ni que estén mal configurados. La captura muestra `portfolio-new-self-zeta.vercel.app`, mientras que el canonical del repositorio sigue configurado como `portfolio-new-lake-ten.vercel.app`; no se cambió el canonical sin poder validar cuál alias es oficial.
- La petición de Google Fonts falla por la misma limitación de resolución. El sitio conserva fuentes de respaldo del sistema; la conectividad DNS de visitantes y el estado público del dominio siguen sin poder verificarse desde esta sesión.

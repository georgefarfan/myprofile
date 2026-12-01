## Why

El blog necesita un post introductorio sobre OpenSpec, la herramienta de Specification-Driven Development (SDD) que usamos para definir requisitos antes de pedir código a un agente de IA. Como el sitio es bilingüe, el post debe publicarse en español e inglés con el mismo slug y la misma estructura.

## What Changes

- Publicar el post `openspec-primeros-pasos` en `content/blog/es/` y `content/blog/en/`.
- Usar el frontmatter estándar del blog: `title`, `excerpt`, `date`, `tags`, `published` y `cover`.
- Crear un banner propio en `public/images/` para ambos idiomas, siguiendo el estilo de `sdd-starter-banner.svg`, y usarlo como `cover`.
- Asignar los tags `openspec`, `sdd`, `github-copilot` y `ai-engineering`.
- Publicar ambas versiones (`published: true`) para que aparezcan en el listado `/blog` y en `/en/blog`, con acceso a su ruta desde la app.
- Crear la rama `feature/openspec-primeros-pasos` desde `main`.

## Capabilities

### New Capabilities
- `openspec-blog-post`: contenido, tags, cover y estado de publicación del post introductorio sobre OpenSpec en español e inglés.

### Modified Capabilities
<!-- Ninguna: bilingual-blog-post y blog-tags no cambian de requisitos. -->

## Non-goals

- No se modifica código de la aplicación, componentes, traducciones de la UI ni configuración.
- No se modifican las páginas ni la navegación: el listado del blog ya muestra los posts publicados.
- No se hacen commits ni push.

## Impact

- Archivos nuevos: `content/blog/es/openspec-primeros-pasos.mdx` y `content/blog/en/openspec-primeros-pasos.mdx`.
- Archivos nuevos: `public/images/openspec-primeros-pasos-banner.svg` y `public/images/openspec-primeros-pasos-banner-en.svg`.
- Sin impacto en APIs, dependencias ni configuración de Next.js, next-i18next o Vercel.

## Why

El blog necesita un post sobre SDD (Spec-Driven Development) con OpenSpec que explique cuándo y cómo aplicarlo. Como el sitio es bilingüe, el post debe publicarse siempre en español e inglés, con el mismo slug y una estructura idéntica, para que ambas versiones sean equivalentes y no se desincronicen.

## What Changes

- Publicar el post `sdd-starter-pros-and-cons` en `content/blog/es/` y `content/blog/en/`.
- Usar un formato fijo para ambas versiones: frontmatter con `title`, `excerpt`, `date`, `tags`, `published` y `cover`; un único H1 con el título; y secciones de nivel `##` con la misma estructura y emojis en los títulos.
- Asociar el banner `public/images/sdd-starter-banner.svg` como `cover` en ambos idiomas.
- Ambas versiones se publican con `published: true`.
- No se modifica código de la aplicación ni componentes existentes.

## Capabilities

### New Capabilities
- `bilingual-blog-post`: reglas para publicar un post del blog en español e inglés con mismo slug, formato de frontmatter y estructura de secciones equivalentes, y con cover válido.

### Modified Capabilities
<!-- Ninguna: blog-search no cambia de requisitos. -->

## Impact

- Archivos nuevos: `content/blog/es/sdd-starter-pros-and-cons.mdx` y `content/blog/en/sdd-starter-pros-and-cons.mdx` (ya redactados).
- Recurso usado: `public/images/sdd-starter-banner.svg`.
- Sin impacto en APIs, dependencias ni configuración de Next.js, next-i18next o Vercel.

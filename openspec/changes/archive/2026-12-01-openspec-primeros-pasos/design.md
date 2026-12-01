## Context

El blog usa MDX por locale en `content/blog/es/` y `content/blog/en/`, con frontmatter validado por `lib/mdx.ts` y covers SVG en `public/images/`. El post `sdd-starter-pros-and-cons` ya sigue este patrón con banners propios en español e inglés.

## Goals / Non-Goals

- Goals: post equivalente en ambos idiomas, banner propio coherente con el existente y tags alineados con los temas del post.
- Non-Goals: cambios de código, de la UI o de `sitemap.xml`.

## Decisions

- **Frontmatter según el esquema del blog**: se usan `title`, `excerpt`, `date`, `tags`, `published` y `cover`. Los campos `category` y `level` del borrador no forman parte del esquema y se omiten.
- **Tags en minúsculas y kebab-case**: `openspec`, `sdd`, `github-copilot`, `ai-engineering`, siguiendo el estilo de los posts existentes.
- **Banner propio por idioma**: un SVG de 1200×630 con el mismo layout que `sdd-starter-banner.svg`, con un flujo de Explorar, Proponer, Implementar, Verificar y Archivar. Alternativa descartada: reutilizar el banner de SDD Starter, porque el post trata otro tema.
- **`published: true`**: `getAllPosts` (en `lib/mdx.ts`) oculta solo los posts con `published: false`, y `pages/blog/index.tsx` y `[slug].tsx` los usan. Por eso el post aparece en `/blog` y tiene su ruta sin cambios de código. La publicación se hace por solicitud explícita del usuario.
- **Rama `feature/openspec-primeros-pasos`**: creada desde `main`, siguiendo el patrón `feature/<tema>` de las ramas existentes.

## Risks / Trade-offs

- [Contenido del borrador desalineado con la versión oficial de OpenSpec] → el post indica que los comandos pueden variar según la versión; revisar `openspec --version` antes de publicar.
- [Traducción EN divergente de la ES] → mantener la misma estructura de `##` y el mismo orden de secciones.

## Migration Plan

No aplica: son archivos nuevos. Para revertir, basta con eliminar los archivos y la rama.

## Open Questions

- Fecha de publicación: el borrador indica `2026-12-01`, que coincide con la fecha de hoy.

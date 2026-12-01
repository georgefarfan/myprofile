## Context

`pages/blog/index.tsx` mantiene la búsqueda (`query`) y la vista (`view`), y filtra con `filterPostsByKeywords` de `lib/blog-search.ts`. Los posts llegan como `BlogPostSummary[]` con `meta.tags` opcional. Los tags ya se renderizan con `components/blog/Tag.tsx` (rama `feature/blog-tag-colors`). Los textos se traducen con `next-i18next` (`public/locales/{es,en}/common.json`). Los tests usan Vitest con jsdom y `@testing-library/react` en `__tests__/`.

## Goals / Non-Goals

**Goals:**
- Conteo de posts por tag, mostrado como `#N`.
- Panel flotante colapsable con tags seleccionables y chips de filtros aplicados.
- Combinación con la búsqueda por palabras clave.

**Non-Goals:**
- Operador AND, persistencia en URL o localStorage, cambios de frontmatter.

## Decisions

- **Lógica en `lib/blog-tags.ts`, pura y testeable**: `countPostsByTag(posts)` devuelve `{ tag, count }[]` ordenado por conteo descendente y nombre; `filterPostsByTags(posts, selected)` devuelve los posts con al menos un tag seleccionado; sin selección devuelve la lista completa. Alternativa descartada: lógica dentro del componente, difícil de probar.
- **Conteo sobre todos los posts, no sobre los filtrados**: los números no cambian al filtrar, así el usuario siempre ve el total disponible. Alternativa descartada: conteo dinámico, que confunde al cambiar cifras con cada clic.
- **Operador OR entre tags seleccionados**: seleccionar más tags amplía resultados, que es lo esperado en un filtro de temas. Alternativa descartada: AND, que suele dejar la lista vacía.
- **Un único componente `TagFilter`** con props `tags`, `selected`, `onToggle`, `onClear`. Recibe datos ya calculados y no conoce los posts.
- **Panel flotante**: `position: fixed` en la esquina inferior derecha, con `z-index` por encima del contenido y en ancho contenido en móvil. El botón "Filtros" alterna la sección expandida.
- **Orden de aplicación**: primero búsqueda por keywords, luego tags, ambos sobre la misma lista.

## Risks / Trade-offs

- [Panel tapa contenido en móvil] → ancho limitado, colapsado por defecto y cierre al volver a pulsar el botón.
- [Dependencia de `feature/blog-tag-colors` sin mergear] → esta rama se crea desde ella; el PR debe ir después del #10 o incluirlo.
- [Textos sin traducir] → se añaden claves en `es` y `en`, con la misma ruta.

## Migration Plan

Sin migración de datos. Rollback revirtiendo el commit.

## Open Questions

- ¿El panel debe seguir visible al hacer scroll? Por defecto sí (fixed).

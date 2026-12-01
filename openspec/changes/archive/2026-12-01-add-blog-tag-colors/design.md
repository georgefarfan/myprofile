## Context

Los tags se renderizan en tres sitios con markup casi idéntico: `components/blog/BlogCard.tsx` (con `flex flex-wrap gap-1`), `components/blog/BlogListItem.tsx` y el detalle en `pages/blog/[slug].tsx`, que solo pasa `tags` a `SEO`. Todos aplican `slice(0, 3)` y clases grises fijas. El proyecto usa Tailwind CSS y tema oscuro con `dark:`.

## Goals / Non-Goals

**Goals:**
- Un único componente `Tag` usado en los tres lugares.
- Color estable por nombre de tag.

**Non-Goals:**
- Gestión de tags (CRUD, comentarios, notas).
- Cambios en frontmatter, MDX, SEO o búsqueda.

## Decisions

- **Color por hash del nombre**: una función `hash(name) % paleta.length` elige el color. Así no hay que mantener un mapa manual por tag. Alternativa descartada: mapa manual en configuración, que obliga a actualizarlo con cada tag nuevo.
- **Paleta fija de clases Tailwind completas**: las clases se escriben literales en un arreglo, para que Tailwind las detecte en el build. Alternativa descartada: generar clases dinámicas (`bg-${color}-100`), que Tailwind no incluye en el CSS final.
- **Paleta de unos 8 colores** (por ejemplo sky, violet, emerald, amber, rose, teal, orange, indigo), cada uno con variante clara y oscura. Dos tags pueden compartir color; es aceptable mientras la paleta sea corta y legible.
- **Componente en `components/blog/Tag.tsx`**, junto a los otros componentes del blog. Props: `label: string`.

## Risks / Trade-offs

- [Dos tags con el mismo color] → Aceptado con paleta de ~8; se puede ampliar la paleta sin cambiar contratos.
- [Contraste insuficiente en algún color] → Revisar cada par claro/oscuro antes de cerrar el change.
- [Tags de SEO o JSON-LD] → No cambian; solo la presentación visual.

## Migration Plan

No hay migración de datos. Se publica como cambio de UI; rollback revirtiendo el commit.

## Open Questions

- ¿Se quiere que el color del tag en el detalle del post sea igual al de las tarjetas? Por defecto, sí.

## Why

El blog ya muestra tags con color, pero no sirve para encontrar posts por tema. Quiero filtrar la lista por tags y que cada tag indique cuántos posts lo usan, para saber de un vistazo qué filtrar y cuánto contenido hay.

## What Changes

- Agregar un panel flotante de filtros en `/blog`, visible sobre la lista.
- Al hacer clic en el botón "Filtros" del panel, se despliega la sección con los tags disponibles.
- Cada tag disponible muestra su cantidad de posts con el formato `#N` (por ejemplo, `angular #3`).
- Al seleccionar uno o más tags, la lista muestra los posts que tienen al menos uno de ellos.
- Los tags seleccionados se ven como chips dentro del mismo panel flotante, y cada chip se puede quitar.
- El filtro por tags funciona junto con la búsqueda por palabras clave: se aplican ambos a la vez.
- Agregar tests para la lógica de conteo y filtrado, y para el componente del panel.

## Non-Goals

- No hay filtro con operador AND entre tags.
- No se guarda el filtro en la URL ni en almacenamiento local.
- No se cambian los tags de los posts ni el frontmatter.
- No se cambia la búsqueda por palabras clave existente.

## Capabilities

### New Capabilities
- `blog-tag-filter`: filtrado de posts por tags con conteo de ocurrencias y panel flotante de filtros.

### Modified Capabilities
<!-- Ninguna: blog-search no cambia de requisitos; se combina con él sin modificarlo. -->

## Impact

- Nuevos: `components/blog/TagFilter.tsx`, funciones de conteo y filtrado en `lib/blog-tags.ts`, tests en `__tests__/`.
- Modificado: `pages/blog/index.tsx` (estado de tags seleccionados y combinación con la búsqueda).
- Textos nuevos en `public/locales/es/common.json` y `public/locales/en/common.json`.
- Depende de `components/blog/Tag.tsx` de la rama `feature/blog-tag-colors`, todavía sin mergear.

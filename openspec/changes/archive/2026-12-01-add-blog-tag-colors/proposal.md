## Why

Los tags de los posts se muestran hoy como etiquetas grises idénticas en las tarjetas, en la lista y en el detalle. Cuesta distinguir un tema de otro. Quiero que cada tag tenga un color propio para diferenciarlos de un vistazo, y que esa presentación esté en un componente reutilizable.

## What Changes

- Crear un componente `Tag` reutilizable que muestra un tag con un color asignado a partir de su nombre.
- El color es fijo para cada nombre de tag: el mismo tag siempre tiene el mismo color, en cualquier post y en cualquier vista.
- Usar el componente en las tarjetas del blog (`BlogCard`), en la lista (`BlogListItem`) y en el detalle del post.
- Mantener el límite actual de tres tags por tarjeta y por elemento de lista.
- Soportar modo claro y oscuro.

## Non-Goals

- No hay gestión de tags: no se crean, editan ni eliminan desde la interfaz, y no se guardan comentarios ni notas asociados a un tag.
- No se cambia el contenido del frontmatter ni el procesamiento de MDX.
- No se cambia la búsqueda por tags.

## Capabilities

### New Capabilities
- `blog-tags`: presentación de los tags de los posts con color determinístico y componente reutilizable.

### Modified Capabilities
<!-- Ninguna: blog-search y blog-list-view no cambian de requisitos. -->

## Impact

- Nuevo: `components/blog/Tag.tsx` (componente) y la lógica de color en el mismo módulo o en `lib/`.
- Modificados: `components/blog/BlogCard.tsx`, `components/blog/BlogListItem.tsx` y la presentación de tags en `pages/blog/[slug].tsx` si aplica.
- Sin nuevas dependencias. Sin cambios de API pública ni de contenido.

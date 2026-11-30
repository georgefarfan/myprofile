## Context

El blog usa MDX en `content/blog/{es,en}/`, con frontmatter y next-i18next para la interfaz. Hoy los posts en ambos idiomas se mantienen a mano, por lo que pueden desincronizarse en slug, frontmatter o estructura.

## Goals / Non-Goals

**Goals:**
- Publicar `sdd-starter-pros-and-cons` en ES y EN con el mismo slug y estructura.
- Usar `public/images/sdd-starter-banner.svg` como `cover` en ambos idiomas.

**Non-Goals:**
- No cambiar el pipeline del blog, las páginas ni los componentes.
- No añadir validaciones automáticas ni dependencias nuevas.

## Decisions

- **Mismo slug en ambos idiomas**: permite que el enlace de cambio de idioma apunte al mismo recurso. Alternativa descartada: slugs traducidos, que rompen esa correspondencia.
- **Frontmatter y secciones idénticos en estructura**: solo cambian los textos. Alternativa descartada: versiones libres por idioma, que favorecen desincronización.
- **Banner SVG**: escala sin pérdida y pesa poco. Alternativa descartada: JPEG/PNG exportado, que requiere una herramienta de conversión.

## Risks / Trade-offs

- Mantener dos versiones a mano → revisar ambas en cada cambio.
- El SVG no tiene un texto alternativo de imagen en el frontmatter → el alt lo gestiona el componente existente.

## Migration Plan

Los archivos ya están escritos. Basta con revisar el frontmatter y el `cover`, y mantener `published: true` en ambos idiomas. Rollback: poner `published: false` en ambos.

## Open Questions

- ¿El componente de portada usa `cover` como imagen Open Graph? Verificar al publicar.

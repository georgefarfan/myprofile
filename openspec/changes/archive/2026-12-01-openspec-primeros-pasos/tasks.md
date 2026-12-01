## 1. Contenido

- [x] 1.1 Crear `content/blog/es/openspec-primeros-pasos.mdx` con el frontmatter estándar y el cuerpo en español
- [x] 1.2 Crear `content/blog/en/openspec-primeros-pasos.mdx` como traducción con la misma estructura de secciones
- [x] 1.3 Verificar que ambas versiones tengan un único H1 y los mismos `##` en el mismo orden

## 2. Banners

- [x] 2.1 Crear `public/images/openspec-primeros-pasos-banner.svg` (español) con el estilo de `sdd-starter-banner.svg`
- [x] 2.2 Crear `public/images/openspec-primeros-pasos-banner-en.svg` (inglés)
- [x] 2.3 Asociar cada SVG como `cover` en su versión de idioma

## 3. Validación

- [x] 3.1 Ejecutar `npx tsc --noEmit`
- [x] 3.2 Ejecutar `npm run build` y confirmar que el post aparece en las rutas de ambos idiomas (con `published: false` no debe generar página pública)
- [x] 3.3 Revisar que los banners se ven correctamente en móvil y escritorio

## 4. Cierre

- [x] 4.1 Publicar ambas versiones con `published: true` y confirmar que aparecen en el listado `/blog` y en `/en/blog`
- [x] 4.2 Revisar que no haya cambios fuera de los archivos listados

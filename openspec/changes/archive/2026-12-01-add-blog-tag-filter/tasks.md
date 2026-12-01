## 1. Lógica de tags

- [x] 1.1 Crear `lib/blog-tags.ts` con `countPostsByTag` y `filterPostsByTags`
- [x] 1.2 Crear `__tests__/blog-tags.test.ts` que cubra conteo, tags repetidos, OR entre tags y lista completa sin selección

## 2. Componente de filtros

- [x] 2.1 Crear `components/blog/TagFilter.tsx` con botón "Filtros", sección desplegable de tags con `#N` y chips de aplicados
- [x] 2.2 Crear `__tests__/tag-filter.test.tsx` que cubra expandir, seleccionar, quitar chip y el texto del conteo

## 3. Integración en la página

- [x] 3.1 Integrar `TagFilter` en `pages/blog/index.tsx` con estado de tags seleccionados
- [x] 3.2 Combinar el filtro de tags con `filterPostsByKeywords`
- [x] 3.3 Añadir textos en `public/locales/es/common.json` y `public/locales/en/common.json` en la misma ruta

## 4. Validación

- [x] 4.1 Ejecutar `npm test`, `npx tsc --noEmit` y `npm run build`
- [x] 4.2 Revisar el panel en móvil y escritorio, en claro y oscuro

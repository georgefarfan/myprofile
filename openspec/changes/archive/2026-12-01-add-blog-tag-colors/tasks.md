## 1. Componente y color

- [x] 1.1 Crear `components/blog/Tag.tsx` con la paleta de clases Tailwind completas (claro y oscuro)
- [x] 1.2 Implementar la función de hash estable por nombre de tag y exportarla para pruebas
- [x] 1.3 Verificar que el mismo nombre siempre devuelve el mismo color

## 2. Uso en la interfaz

- [x] 2.1 Reemplazar los spans de tags en `components/blog/BlogCard.tsx` por `Tag`, manteniendo `slice(0, 3)`
- [x] 2.2 Reemplazar los spans de tags en `components/blog/BlogListItem.tsx` por `Tag`, manteniendo `slice(0, 3)`
- [x] 2.3 Mostrar los tags del post en `pages/blog/[slug].tsx` con `Tag` si hoy no se muestran en el cuerpo

## 3. Validación

- [x] 3.1 Revisar contraste en claro y oscuro en tarjetas, lista y detalle
- [x] 3.2 Ejecutar `npx tsc --noEmit`, `npm run build` y revisar que no haya errores nuevos de lint en los archivos tocados

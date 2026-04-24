# TODO: Fix Catálogo Page (showing blank + some images not loading)

## Plan Steps:

- [x] Step 1: Update `public/data/products.json` - Corregidas rutas de imágenes (sin barra inicial)
- [x] Step 2: Update `src/app/components/catalogo/catalogo.component.ts` - Añadidos `cargando`, `error`, `onImageError`
- [x] Step 3: Update `src/app/components/catalogo/catalogo.component.html` - Skeleton de carga, mensaje error, fallback imagen
- [ ] Step 4: Test - Run `ng serve`, navegar a `/catalogo`, verificar que carga productos e imágenes
- [ ] Step 5: Revisar otras páginas con imágenes locales si es necesario

**Current Status:** Steps 1-3 done. Proceeding to Step 4 (testing)

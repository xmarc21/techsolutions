# TODO - Orden de Actividad – Semana 3

- [x] Verificar/ajustar ProductService para consumir `public/data/products.json` con HttpClient (Observable) en lugar de importar el JSON directo.

- [x] Asegurar que `CatalogoComponent` use el método del servicio (no requiere cambios funcionales si ya consume Observable).

- [x] Ajustar `ProductoDetalleComponent` si fuera necesario para que muestre siempre vista Bootstrap y botón de volver.

- [x] Crear `NotFoundComponent` (404) con plantilla Bootstrap.
- [x] Actualizar `src/app/app.routes.ts` para que `{ path: '**', component: NotFoundComponent }` (sin redirect).

- [x] Verificar estilos responsivos en catálogo y detalle.

- [x] Probar rutas: `/catalogo`, `/producto/:id` y una ruta inexistente (404).

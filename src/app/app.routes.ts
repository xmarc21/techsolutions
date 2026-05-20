import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  {
    path: 'home',
    loadComponent: () => import('./components/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'servicios',
    loadComponent: () =>
      import('./components/servicios/servicios.component').then((m) => m.ServiciosComponent),
  },
  {
    path: 'catalogo',
    loadComponent: () =>
      import('./components/catalogo/catalogo.component').then((m) => m.CatalogoComponent),
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./components/contacto/contacto.component').then((m) => m.ContactoComponent),
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./components/register/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'producto/:id',
    loadComponent: () =>
      import('./components/producto-detalle/producto-detalle.component').then(
        (m) => m.ProductoDetalleComponent,
      ),
  },
  {
    path: 'pago',
    loadComponent: () => import('./components/pago/pago.component').then((m) => m.PagoComponent),
  },
  {
    path: 'about',
    loadComponent: () => import('./components/about/about.component').then((m) => m.AboutComponent),
  },

  {
    path: '**',
    loadComponent: () =>
      import('./components/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];

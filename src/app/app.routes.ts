import { Routes } from '@angular/router';
import { MainLayoutComponent } from './shared/components/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'productos' },

      {
        path: 'productos',
        loadChildren: () =>
          import('./shared/Productos/productos.routes').then(m => m.PRODUCTOS_ROUTES)
      },

      {
        path: 'about',
        loadComponent: () =>
          import('./shared/components/about.component').then(m => m.AboutComponent)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
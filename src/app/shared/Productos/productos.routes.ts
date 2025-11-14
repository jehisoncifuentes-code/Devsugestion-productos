import { Routes } from '@angular/router';
import { ListaProductosComponent } from './lista-productos.component';

export const PRODUCTOS_ROUTES: Routes = [
  { path: '', component: ListaProductosComponent },
  {
    path: 'agregar',
    loadComponent: () => import('./agregar-producto.component').then(m => m.AgregarProductoComponent)
  },
  {
    path: 'editar/:id',
    loadComponent: () => import('./editar-producto.component').then(m => m.EditarProductoComponent)
  }
];
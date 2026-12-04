
import { Routes } from '@angular/router';

import { InicioComponent } from './pages/inicio/inicio';
import { DetalleComponent } from './pages/detalle/detalle';
import { LoginComponent } from './pages/login/login';
import { NoEncontradoComponent } from './pages/no-encontrado/no-encontrado';

import { ListaComponent } from './components/lista/lista';

import { authGuard } from './guards/auth-guard';
import { cambiosGuard } from './guards/cambios-guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },

  {
    path: 'inicio',
    component: InicioComponent,
    title: 'Inicio'
  },

  {
    path: 'catalogo',
    component: ListaComponent,
    title: 'Catálogo'
  },

  {
    path: 'catalogo/:id',
    component: DetalleComponent,
    title: 'Detalle del personaje'
  },

  {
    path: 'login',
    component: LoginComponent,
    title: 'Iniciar sesión'
  },

  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin')
        .then(m => m.AdminComponent),
    canActivate: [authGuard],
    canDeactivate: [cambiosGuard],
    title: 'Administración'
  },

  {
    path: '**',
    component: NoEncontradoComponent,
    title: 'Página no encontrada'
  }

];

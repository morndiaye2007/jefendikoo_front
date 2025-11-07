import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./home/home.component').then(m => m.HomeComponent) },
  { path: 'auth', loadComponent: () => import('./auth/auth.component').then(m => m.AuthComponent) },
  { path: 'objets', loadComponent: () => import('./objets/list-objet/list-objet.component').then(m => m.ListObjetComponent) },
  { path: 'objets/add', loadComponent: () => import('./objets/add-objet/add-objet.component').then(m => m.AddObjetComponent) },
  { path: 'objets/:id', loadComponent: () => import('./objets/detail-objet/detail-objet.component').then(m => m.DetailObjetComponent) },
  { path: 'profile', loadComponent: () => import('./profile/profile.component').then(m => m.ProfileComponent) },
  { path: 'messages', loadComponent: () => import('./messages/messages.component').then(m => m.MessagesComponent) },
  { path: '**', redirectTo: '/home' }
];
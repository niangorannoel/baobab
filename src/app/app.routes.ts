import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home').then((m) => m.HomePage), title: 'Baobab Technology | Intégrateur industriel' },
  { path: 'expertises', loadComponent: () => import('./pages/expertises').then((m) => m.ExpertisesPage), title: 'Expertises | Baobab Technology' },
  { path: 'realisations', loadComponent: () => import('./pages/realisations').then((m) => m.RealisationsPage), title: 'Réalisations | Baobab Technology' },
  { path: 'a-propos', loadComponent: () => import('./pages/a-propos').then((m) => m.AProposPage), title: 'À propos | Baobab Technology' },
  { path: 'contact', loadComponent: () => import('./pages/contact').then((m) => m.ContactPage), title: 'Contact | Baobab Technology' },
  { path: '**', redirectTo: '' },
];

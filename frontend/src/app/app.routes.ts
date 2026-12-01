import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'excursions' },
  {
    path: 'excursions',
    title: 'Excursions à Djerba',
    loadComponent: () => import('./excursions/excursion-list').then((m) => m.ExcursionList),
  },
  {
    path: 'excursions/:id',
    title: 'Détail de l’excursion',
    loadComponent: () => import('./excursions/excursion-detail').then((m) => m.ExcursionDetail),
  },
  {
    path: '**',
    title: 'Page introuvable',
    loadComponent: () => import('./not-found').then((m) => m.NotFound),
  },
];

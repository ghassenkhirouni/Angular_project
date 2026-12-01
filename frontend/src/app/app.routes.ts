import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'excursions' },
  {
    path: 'excursions',
    title: 'Excursions à Djerba',
    loadComponent: () => import('./excursions/excursion-list').then((m) => m.ExcursionList),
  },
  {
    path: '**',
    title: 'Page introuvable',
    loadComponent: () => import('./not-found').then((m) => m.NotFound),
  },
];

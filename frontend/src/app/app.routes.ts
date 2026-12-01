import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'excursions' },
  {
    path: 'excursions',
    title: 'Excursions à Djerba',
    loadComponent: () => import('./excursions/excursion-list').then((m) => m.ExcursionList),
  },
  // « nouvelle » doit être déclarée avant « :id », sinon elle serait prise pour un identifiant.
  {
    path: 'excursions/nouvelle',
    title: 'Nouvelle excursion',
    loadComponent: () => import('./excursions/excursion-form').then((m) => m.ExcursionForm),
  },
  {
    path: 'excursions/:id',
    title: 'Détail de l’excursion',
    loadComponent: () => import('./excursions/excursion-detail').then((m) => m.ExcursionDetail),
  },
  {
    path: 'excursions/:id/modifier',
    title: 'Modifier l’excursion',
    loadComponent: () => import('./excursions/excursion-form').then((m) => m.ExcursionForm),
  },
  {
    path: 'reservations',
    title: 'Réservations',
    loadComponent: () => import('./reservations/reservation-list').then((m) => m.ReservationList),
  },
  {
    path: '**',
    title: 'Page introuvable',
    loadComponent: () => import('./not-found').then((m) => m.NotFound),
  },
];

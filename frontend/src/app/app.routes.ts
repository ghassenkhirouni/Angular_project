import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'excursions' },
  // Pages de gestion : routes enfants affichées dans un cadre commun (PageShell).
  {
    path: '',
    loadComponent: () => import('./page-shell').then((m) => m.PageShell),
    children: [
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
        loadComponent: () =>
          import('./reservations/reservation-list').then((m) => m.ReservationList),
      },
      {
        path: 'reservations/nouvelle',
        title: 'Nouvelle réservation',
        loadComponent: () =>
          import('./reservations/reservation-form').then((m) => m.ReservationForm),
      },
      {
        path: 'reservations/:id/modifier',
        title: 'Modifier la réservation',
        loadComponent: () =>
          import('./reservations/reservation-form').then((m) => m.ReservationForm),
      },
      {
        path: '**',
        title: 'Page introuvable',
        loadComponent: () => import('./not-found').then((m) => m.NotFound),
      },
    ],
  },
];

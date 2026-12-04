import { Routes } from '@angular/router';
import { identifiantValide, quitterSansEnregistrer } from './core/guards';
import { SITES } from './tourisme/core/data';

export const routes: Routes = [
  // Pages de découverte, en pleine largeur.
  {
    path: '',
    pathMatch: 'full',
    title: 'Visit Tunisia — Découvrir la Tunisie',
    loadComponent: () => import('./tourisme/pages/home/home').then((m) => m.Home),
  },
  {
    path: 'carte',
    title: 'Carte de la Tunisie',
    loadComponent: () => import('./tourisme/pages/map/map').then((m) => m.TunisiaMap),
  },
  {
    path: 'destinations/djerba',
    title: 'Djerba',
    loadComponent: () => import('./tourisme/pages/djerba/djerba').then((m) => m.Djerba),
  },
  // Les autres destinations de la carte (Djerba a sa propre page, déclarée juste au-dessus).
  {
    path: 'destinations/:id',
    // Les données des zones sont chargées à la demande : elles sont volumineuses (photos, textes).
    title: async (route) =>
      (await import('./tourisme/core/zones')).ZONES.find((z) => z.id === route.paramMap.get('id'))?.name ?? 'Destination',
    loadComponent: () => import('./tourisme/pages/destination/destination').then((m) => m.Destination),
  },
  {
    path: 'budget-djerba',
    title: 'Budget Djerba',
    loadComponent: () => import('./tourisme/pages/budget/budget').then((m) => m.Budget),
  },
  {
    path: 'sites',
    title: 'À visiter',
    loadComponent: () => import('./tourisme/pages/sites').then((m) => m.Sites),
  },
  {
    path: 'sites/:id',
    title: (route) => SITES.find((s) => s.id === route.paramMap.get('id'))?.name ?? 'Site',
    loadComponent: () => import('./tourisme/pages/site-detail').then((m) => m.SiteDetail),
  },
  {
    path: 'gastronomie',
    title: 'Gastronomie',
    loadComponent: () => import('./tourisme/pages/gastronomy').then((m) => m.Gastronomy),
  },
  {
    path: 'agenda',
    title: 'Agenda',
    loadComponent: () => import('./tourisme/pages/agenda').then((m) => m.Agenda),
  },
  {
    path: 'infos',
    title: 'Infos pratiques',
    loadComponent: () => import('./tourisme/pages/infos').then((m) => m.Infos),
  },
  {
    path: 'contact',
    title: 'Contact',
    loadComponent: () => import('./tourisme/pages/contact').then((m) => m.Contact),
  },
  {
    path: 'mon-voyage',
    title: 'Mon voyage',
    loadComponent: () => import('./tourisme/pages/my-trip').then((m) => m.MyTrip),
  },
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
        canDeactivate: [quitterSansEnregistrer],
        loadComponent: () => import('./excursions/excursion-form').then((m) => m.ExcursionForm),
      },
      {
        path: 'excursions/:id',
        title: 'Détail de l’excursion',
        canActivate: [identifiantValide],
        loadComponent: () => import('./excursions/excursion-detail').then((m) => m.ExcursionDetail),
      },
      {
        path: 'excursions/:id/modifier',
        title: 'Modifier l’excursion',
        canActivate: [identifiantValide],
        canDeactivate: [quitterSansEnregistrer],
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
        canDeactivate: [quitterSansEnregistrer],
        loadComponent: () =>
          import('./reservations/reservation-form').then((m) => m.ReservationForm),
      },
      {
        path: 'reservations/:id/modifier',
        title: 'Modifier la réservation',
        canActivate: [identifiantValide],
        canDeactivate: [quitterSansEnregistrer],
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

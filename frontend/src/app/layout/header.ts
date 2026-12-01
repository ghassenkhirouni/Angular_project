import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { FavoritesService } from '../tourisme/core/favorites.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly favorites = inject(FavoritesService);
  /** Menu ouvert sur petit écran. */
  protected readonly open = signal(false);
  private readonly more = viewChild<ElementRef<HTMLDetailsElement>>('more');

  private readonly router = inject(Router);
  /** Adresse courante, sans paramètres ni ancre. */
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );
  private readonly path = computed(() => this.url().split(/[?#]/)[0]);

  /** Visit Tunisia : le menu principal couvre toute la Tunisie. */
  protected readonly links = [
    { path: '/', label: 'Accueil' },
    { path: '/carte', label: 'Carte' },
    { path: '/destinations/djerba', label: 'Djerba' },
  ];

  /** Djerba est une destination de Visit Tunisia : ses outils n'apparaissent qu'une fois entré à Djerba. */
  protected readonly djerbaLinks = [
    { path: '/destinations/djerba', label: 'Présentation' },
    { path: '/excursions', label: 'Excursions' },
    { path: '/reservations', label: 'Réservations' },
    { path: '/budget-djerba', label: 'Budget' },
  ];
  private readonly djerbaAreas = ['/destinations/djerba', '/excursions', '/reservations', '/budget-djerba'];

  protected readonly inDjerba = computed(() =>
    this.djerbaAreas.some((area) => this.path() === area || this.path().startsWith(area + '/')),
  );

  protected isActive(link: string): boolean {
    if (link === '/destinations/djerba') return this.inDjerba();
    return link === '/' ? this.path() === '/' : this.path() === link || this.path().startsWith(link + '/');
  }

  protected readonly moreLinks = [
    { path: '/sites', label: 'À visiter' },
    { path: '/gastronomie', label: 'Gastronomie' },
    { path: '/agenda', label: 'Agenda' },
    { path: '/infos', label: 'Infos pratiques' },
    { path: '/contact', label: 'Contact' },
  ];

  protected closeMenus(): void {
    this.open.set(false);
    const details = this.more()?.nativeElement;
    if (details) details.open = false;
  }
}

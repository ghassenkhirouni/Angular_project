import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritesService } from '../core/favorites.service';
import { SiteCard } from '../shared/site-card';

@Component({
  selector: 'app-my-trip',
  imports: [RouterLink, SiteCard],
  template: `
    <section class="page-head">
      <div class="container">
        <p class="eyebrow">Mon voyage</p>
        <h1>Mes lieux favoris</h1>
        <p>Votre sélection est enregistrée dans ce navigateur.</p>
      </div>
    </section>

    <section class="container section section--tight">
      @if (favorites.count()) {
        <div class="bar">
          <p class="muted">{{ favorites.count() }} lieu(x) dans votre voyage</p>
          <button type="button" class="chip" (click)="favorites.clear()">Tout retirer</button>
        </div>
        <div class="grid grid--3">
          @for (site of favorites.sites(); track site.id) {
            <app-site-card [site]="site" />
          }
        </div>
      } @else {
        <div class="empty">
          <p class="empty__icon">♡</p>
          <h2>Votre voyage est encore vide</h2>
          <p>Ajoutez des lieux avec le cœur présent sur chaque fiche.</p>
          <a routerLink="/sites" class="btn btn--primary">Explorer les sites</a>
        </div>
      }
    </section>
  `,
  styles: `
    .bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
    .empty { text-align: center; padding: 48px 0; }
    .empty__icon { font-size: 4rem; color: var(--red); margin: 0; }
    .empty p { color: var(--text-soft); }
  `,
})
export class MyTrip {
  protected readonly favorites = inject(FavoritesService);
}

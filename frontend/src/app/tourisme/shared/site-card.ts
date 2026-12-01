import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritesService } from '../core/favorites.service';
import { CATEGORY_LABELS, Site } from '../core/models';

@Component({
  selector: 'app-site-card',
  imports: [RouterLink],
  template: `
    @let s = site();
    <article class="card">
      <a [routerLink]="['/sites', s.id]" class="card__media">
        <img [src]="s.image" [alt]="s.name" loading="lazy" />
        <span class="badge">{{ labels[s.category] }}</span>
        @if (s.unesco) {
          <span class="badge badge--unesco">UNESCO</span>
        }
      </a>
      <div class="card__body">
        <h3><a [routerLink]="['/sites', s.id]">{{ s.name }}</a></h3>
        <p>{{ s.tagline }}</p>
        <div class="card__footer">
          <span class="muted">⏱ {{ s.duration }}</span>
          <button
            type="button"
            class="fav"
            [class.fav--on]="favorites.has(s.id)"
            (click)="favorites.toggle(s.id)"
            [attr.aria-pressed]="favorites.has(s.id)"
            [attr.aria-label]="(favorites.has(s.id) ? 'Retirer ' : 'Ajouter ') + s.name + ' à mon voyage'"
          >
            {{ favorites.has(s.id) ? '♥' : '♡' }}
          </button>
        </div>
      </div>
    </article>
  `,
  styles: `
    :host { display: block; }
    .card {
      height: 100%; display: flex; flex-direction: column;
      background: var(--surface); border-radius: var(--radius); overflow: hidden;
      box-shadow: var(--shadow); transition: transform .25s ease, box-shadow .25s ease;
    }
    .card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
    .card__media { position: relative; display: block; aspect-ratio: 4 / 3; overflow: hidden; }
    .card__media img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s ease; }
    .card:hover .card__media img { transform: scale(1.06); }
    .badge {
      position: absolute; top: 12px; left: 12px; padding: 4px 10px; border-radius: 999px;
      background: rgba(255,255,255,.92); color: var(--blue-dark); font-size: .75rem; font-weight: 600;
    }
    .badge--unesco { left: auto; right: 12px; background: var(--red); color: #fff; }
    .card__body { padding: 18px 20px 20px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
    h3 { margin: 0; font-size: 1.25rem; }
    h3 a { color: inherit; text-decoration: none; }
    p { margin: 0; color: var(--text-soft); flex: 1; }
    .card__footer { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; }
    .fav {
      border: 1px solid var(--border); background: transparent; color: var(--red);
      width: 40px; height: 40px; border-radius: 50%; font-size: 1.2rem; cursor: pointer;
      transition: background .2s;
    }
    .fav:hover, .fav--on { background: var(--red-soft); }
  `,
})
export class SiteCard {
  readonly site = input.required<Site>();
  protected readonly favorites = inject(FavoritesService);
  protected readonly labels = CATEGORY_LABELS;
}

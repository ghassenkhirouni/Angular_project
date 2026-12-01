import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritesService } from '../core/favorites.service';
import { CATEGORY_LABELS } from '../core/models';
import { TourismService } from '../core/tourism.service';
import { SiteCard } from '../shared/site-card';

@Component({
  selector: 'app-site-detail',
  imports: [RouterLink, SiteCard],
  template: `
    @if (site(); as s) {
      <section class="banner" [style.background-image]="'url(' + s.image + ')'">
        <div class="banner__overlay"></div>
        <div class="container banner__content">
          <a routerLink="/sites" class="back">← Tous les sites</a>
          <p class="eyebrow">{{ labels[s.category] }} @if (s.unesco) { · Patrimoine mondial UNESCO }</p>
          <h1>{{ s.name }}</h1>
          <p class="lead">{{ s.tagline }}</p>
        </div>
      </section>

      <section class="container section section--tight layout">
        <div>
          <h2>Présentation</h2>
          <p class="text">{{ s.description }}</p>

          <h2>À ne pas manquer</h2>
          <ul class="checks">
            @for (h of s.highlights; track h) {
              <li>{{ h }}</li>
            }
          </ul>
        </div>

        <aside class="info">
          <h3>Infos pratiques</h3>
          <dl>
            <dt>⏱ Durée conseillée</dt>
            <dd>{{ s.duration }}</dd>
            <dt>📍 Accès</dt>
            <dd>{{ s.access }}</dd>
          </dl>
          <button type="button" class="btn btn--primary btn--block" (click)="favorites.toggle(s.id)">
            {{ favorites.has(s.id) ? '♥ Dans mon voyage' : '♡ Ajouter à mon voyage' }}
          </button>
        </aside>
      </section>

      <section class="container section section--tight">
        <h2>À découvrir aussi</h2>
        <div class="grid grid--3">
          @for (r of related(); track r.id) {
            <app-site-card [site]="r" />
          }
        </div>
      </section>
    } @else {
      <section class="container section center">
        <h1>Lieu introuvable</h1>
        <p>Ce site n’existe pas ou a été déplacé.</p>
        <a routerLink="/sites" class="btn btn--primary">Voir tous les sites</a>
      </section>
    }
  `,
  styles: `
    .banner { position: relative; background-size: cover; background-position: center; color: #fff; min-height: 420px; display: flex; align-items: flex-end; }
    .banner__overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(8,37,77,.9), rgba(8,37,77,.25)); }
    .banner__content { position: relative; padding-top: 48px; padding-bottom: 48px; }
    .banner h1 { color: #fff; font-size: clamp(2rem, 5vw, 3.5rem); margin: 8px 0; }
    .banner .eyebrow { color: #ffd27a; }
    .lead { font-size: 1.2rem; margin: 0; color: rgba(255,255,255,.9); }
    .back { color: #fff; text-decoration: none; display: inline-block; margin-bottom: 24px; opacity: .85; }
    .back:hover { opacity: 1; }
    .layout { display: grid; grid-template-columns: 2fr 1fr; gap: 48px; align-items: start; }
    .text { font-size: 1.1rem; line-height: 1.8; color: var(--text-soft); margin-bottom: 32px; }
    .checks { list-style: none; padding: 0; margin: 0; display: grid; gap: 12px; }
    .checks li { padding-left: 32px; position: relative; }
    .checks li::before { content: '✓'; position: absolute; left: 0; top: 0; width: 22px; height: 22px; border-radius: 50%; background: var(--blue-soft); color: var(--blue); font-weight: 700; font-size: .8rem; display: grid; place-items: center; }
    .info { background: var(--surface); border-radius: var(--radius); padding: 28px; box-shadow: var(--shadow); position: sticky; top: 92px; }
    .info h3 { margin: 0 0 16px; }
    dt { font-weight: 600; margin-top: 14px; }
    dd { margin: 4px 0 0; color: var(--text-soft); }
    .btn--block { width: 100%; margin-top: 24px; }
    @media (max-width: 860px) { .layout { grid-template-columns: 1fr; } .info { position: static; } }
  `,
})
export class SiteDetail {
  /** Paramètre de route `:id` (withComponentInputBinding). */
  readonly id = input.required<string>();

  private readonly tourism = inject(TourismService);
  protected readonly favorites = inject(FavoritesService);
  protected readonly labels = CATEGORY_LABELS;

  protected readonly site = computed(() => this.tourism.getSite(this.id()));
  protected readonly related = computed(() => {
    const s = this.site();
    return s ? this.tourism.related(s) : [];
  });
}

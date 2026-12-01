import { Component, computed, inject, signal } from '@angular/core';
import { CATEGORY_LABELS, SiteCategory } from '../core/models';
import { TourismService } from '../core/tourism.service';
import { SiteCard } from '../shared/site-card';

const normalize = (text: string) =>
  text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

@Component({
  selector: 'app-sites',
  imports: [SiteCard],
  template: `
    <section class="page-head">
      <div class="container">
        <p class="eyebrow">À visiter</p>
        <h1>Sites & monuments de Tunis</h1>
        <p>Patrimoine antique, musées, villages et plages : filtrez selon vos envies.</p>
      </div>
    </section>

    <section class="container section section--tight">
      <div class="toolbar">
        <div class="chips" role="group" aria-label="Filtrer par catégorie">
          <button type="button" class="chip" [class.chip--on]="category() === null" (click)="category.set(null)">
            Tous
          </button>
          @for (cat of categories; track cat) {
            <button type="button" class="chip" [class.chip--on]="category() === cat" (click)="category.set(cat)">
              {{ labels[cat] }}
            </button>
          }
        </div>
        <input
          type="search"
          class="input search"
          placeholder="Rechercher un lieu…"
          aria-label="Rechercher un lieu"
          [value]="query()"
          (input)="query.set($any($event.target).value)"
        />
      </div>

      <p class="muted">{{ results().length }} lieu(x) trouvé(s)</p>

      <div class="grid grid--3">
        @for (site of results(); track site.id) {
          <app-site-card [site]="site" />
        } @empty {
          <p class="empty">Aucun lieu ne correspond à votre recherche.</p>
        }
      </div>
    </section>
  `,
  styles: `
    .toolbar { display: flex; gap: 16px; justify-content: space-between; align-items: center; flex-wrap: wrap; margin-bottom: 16px; }
    .search { max-width: 280px; }
    .empty { grid-column: 1 / -1; text-align: center; padding: 48px 0; color: var(--text-soft); }
    @media (max-width: 640px) { .search { max-width: none; width: 100%; } }
  `,
})
export class Sites {
  private readonly tourism = inject(TourismService);
  protected readonly labels = CATEGORY_LABELS;
  protected readonly categories = Object.keys(CATEGORY_LABELS) as SiteCategory[];

  protected readonly category = signal<SiteCategory | null>(null);
  protected readonly query = signal('');

  protected readonly results = computed(() => {
    const cat = this.category();
    const q = normalize(this.query().trim());
    return this.tourism.sites.filter(
      (s) =>
        (cat === null || s.category === cat) &&
        (q === '' || normalize(`${s.name} ${s.tagline} ${s.description}`).includes(q)),
    );
  });
}

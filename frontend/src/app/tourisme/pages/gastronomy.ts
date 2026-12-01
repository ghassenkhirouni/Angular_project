import { Component, computed, inject, signal } from '@angular/core';
import { Dish } from '../core/models';
import { TourismService } from '../core/tourism.service';

const TYPE_LABELS: Record<Dish['type'], string> = {
  plat: 'Plats',
  'street-food': 'Street food',
  douceur: 'Douceurs',
  boisson: 'Boissons',
};

@Component({
  selector: 'app-gastronomy',
  template: `
    <section class="page-head">
      <div class="container">
        <p class="eyebrow">Gastronomie</p>
        <h1>Les saveurs de Tunis</h1>
        <p>Une cuisine méditerranéenne relevée, parfumée à l’huile d’olive, à la harissa et aux épices.</p>
      </div>
    </section>

    <section class="container section section--tight">
      <div class="chips" role="group" aria-label="Filtrer par type">
        <button type="button" class="chip" [class.chip--on]="type() === null" (click)="type.set(null)">Tout</button>
        @for (t of types; track t) {
          <button type="button" class="chip" [class.chip--on]="type() === t" (click)="type.set(t)">
            {{ labels[t] }}
          </button>
        }
      </div>

      <div class="grid grid--3 dishes">
        @for (dish of results(); track dish.name) {
          <article class="dish">
            @if (dish.image) {
              <img [src]="dish.image" [alt]="dish.name" loading="lazy" />
            } @else {
              <div class="dish__placeholder" aria-hidden="true">🍽️</div>
            }
            <div class="dish__body">
              <span class="tag">{{ labels[dish.type] }}</span>
              <h3>{{ dish.name }}</h3>
              <p>{{ dish.description }}</p>
            </div>
          </article>
        }
      </div>

      <div class="note">
        <h3>🌶️ Le saviez-vous ?</h3>
        <p>
          La harissa, pâte de piments séchés, d’ail et d’épices, accompagne presque tous les repas tunisiens.
          Les savoir-faire liés à la harissa sont inscrits au patrimoine culturel immatériel de l’UNESCO depuis 2022.
        </p>
      </div>
    </section>
  `,
  styles: `
    .dishes { margin-top: 24px; }
    .dish { background: var(--surface); border-radius: var(--radius); overflow: hidden; box-shadow: var(--shadow); }
    .dish img, .dish__placeholder { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; }
    .dish__placeholder { display: grid; place-items: center; font-size: 3rem; background: linear-gradient(135deg, var(--sand), #f6d9a8); }
    .dish__body { padding: 20px; }
    .dish h3 { margin: 8px 0 6px; }
    .dish p { margin: 0; color: var(--text-soft); }
    .tag { font-size: .75rem; font-weight: 700; color: var(--red); text-transform: uppercase; letter-spacing: .06em; }
    .note { margin-top: 48px; background: var(--red-soft); border-left: 4px solid var(--red); border-radius: var(--radius); padding: 24px 28px; }
    .note h3 { margin: 0 0 8px; }
    .note p { margin: 0; }
  `,
})
export class Gastronomy {
  private readonly tourism = inject(TourismService);
  protected readonly labels = TYPE_LABELS;
  protected readonly types = Object.keys(TYPE_LABELS) as Dish['type'][];
  protected readonly type = signal<Dish['type'] | null>(null);
  protected readonly results = computed(() => {
    const t = this.type();
    return this.tourism.dishes.filter((d) => t === null || d.type === t);
  });
}

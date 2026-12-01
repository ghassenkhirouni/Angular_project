import { Component, inject } from '@angular/core';
import { TourismService } from '../core/tourism.service';

@Component({
  selector: 'app-agenda',
  template: `
    <section class="page-head">
      <div class="container">
        <p class="eyebrow">Agenda</p>
        <h1>Festivals & événements</h1>
        <p>Musique, cinéma, théâtre : Tunis vit au rythme de ses grands rendez-vous culturels.</p>
      </div>
    </section>

    <section class="container section section--tight">
      <div class="events">
        @for (event of events; track event.name) {
          <article class="event">
            <div class="event__date">{{ event.period }}</div>
            <div>
              <h3>{{ event.name }}</h3>
              <p class="muted">📍 {{ event.place }}</p>
              <p>{{ event.description }}</p>
            </div>
          </article>
        }
      </div>
      <p class="muted center">Les dates exactes varient chaque année : consultez le programme officiel avant de réserver.</p>
    </section>
  `,
  styles: `
    .events { display: grid; gap: 16px; margin-bottom: 32px; }
    .event { display: grid; grid-template-columns: 180px 1fr; gap: 24px; align-items: center; background: var(--surface); border-radius: var(--radius); padding: 24px; box-shadow: var(--shadow); }
    .event__date { background: var(--blue); color: #fff; border-radius: 12px; padding: 18px 12px; text-align: center; font-family: var(--font-title); font-size: 1.15rem; }
    .event h3 { margin: 0 0 4px; }
    .event p { margin: 0 0 6px; }
    @media (max-width: 640px) { .event { grid-template-columns: 1fr; gap: 14px; } }
  `,
})
export class Agenda {
  protected readonly events = inject(TourismService).events;
}

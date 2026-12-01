import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Excursion } from '../../core/models';
import { DureePipe } from '../../shared/duree.pipe';

/** Liste compacte d'excursions avec un bouton « Réserver » (carte et fenêtre d'un point). */
@Component({
  selector: 'app-bookable-excursions',
  imports: [RouterLink, DureePipe],
  template: `
    <ul class="bookable">
      @for (e of excursions(); track e.id) {
        <li>
          <div>
            <strong>{{ e.titre }}</strong>
            <span class="muted">{{ e.lieu }} · {{ e.dureeHeures | duree }} · {{ e.prix }} TND par personne</span>
          </div>
          <div class="bookable__actions">
            <a class="btn" [routerLink]="['/excursions', e.id]" (click)="chosen.emit()">Détail</a>
            <a
              class="btn btn-primary"
              routerLink="/reservations/nouvelle"
              [queryParams]="{ excursionId: e.id }"
              (click)="chosen.emit()"
              [attr.aria-label]="'Réserver : ' + e.titre"
              >Réserver</a
            >
          </div>
        </li>
      }
    </ul>
  `,
  styles: `
    .bookable { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
    li { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; padding: 12px 14px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface); }
    strong { display: block; color: var(--navy); }
    .muted { display: block; font-size: 0.85rem; }
    .bookable__actions { display: flex; gap: 8px; }
    .btn { padding: 6px 14px; font-size: 0.9rem; }
  `,
})
export class BookableExcursions {
  readonly excursions = input.required<readonly Excursion[]>();
  /** Signale qu'un lien a été suivi (la fenêtre parente peut alors se fermer). */
  readonly chosen = output<void>();
}

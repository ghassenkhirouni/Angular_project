import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Excursion } from '../core/models';
import { DureePipe } from '../shared/duree.pipe';

/**
 * Composant d'affichage réutilisable : il reçoit une excursion (entrée)
 * et signale les actions au parent (sorties). Il n'appelle aucun service.
 */
@Component({
  selector: 'app-excursion-card',
  imports: [RouterLink, DureePipe],
  template: `
    @let e = excursion();
    <article class="panel card">
      <h2>{{ e.titre }}</h2>
      <p class="muted">{{ e.lieu }} · {{ e.dureeHeures | duree }}</p>
      <p>
        <strong>{{ e.prix }} TND</strong> par personne
      </p>
      <p class="muted">{{ e.placesMax }} places par date</p>
      <div class="actions">
        <a class="btn" [routerLink]="['/excursions', e.id]">Détail</a>
        <button type="button" class="btn btn-primary" (click)="reserve.emit(e)">Réserver</button>
        @if (showRemove()) {
          <button type="button" class="btn btn-danger" (click)="remove.emit(e)">Supprimer</button>
        }
      </div>
    </article>
  `,
  styles: `
    :host { display: block; }
    .card { height: 100%; display: flex; flex-direction: column; }
    h2 { margin: 0; font-size: 1.2rem; color: var(--navy); }
    p { margin: 6px 0 0; }
    .actions { margin-top: auto; padding-top: 16px; }
  `,
})
export class ExcursionCard {
  /** Équivalent moderne de @Input() obligatoire. */
  readonly excursion = input.required<Excursion>();

  /** Les pages de découverte masquent la suppression. */
  readonly showRemove = input(true);

  /** Équivalents modernes de @Output(). */
  readonly reserve = output<Excursion>();
  readonly remove = output<Excursion>();
}

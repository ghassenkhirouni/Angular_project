import { Component, OnInit, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { errorMessage } from '../core/error-message';
import { ExcursionService } from '../core/excursion.service';
import { Excursion } from '../core/models';
import { DureePipe } from '../shared/duree.pipe';

@Component({
  selector: 'app-excursion-detail',
  imports: [RouterLink, DureePipe],
  template: `
    <p><a routerLink="/excursions">‹ Retour à la liste</a></p>

    @if (error()) {
      <p class="alert" role="alert">{{ error() }}</p>
    }

    @if (excursion(); as e) {
      <article class="panel">
        <h1>{{ e.titre }}</h1>
        <p class="muted">
          {{ e.lieu }} · {{ e.dureeHeures | duree }} · {{ e.prix }} TND par personne ·
          {{ e.placesMax }} places par date
        </p>
        <p>{{ e.description }}</p>
        <div class="actions">
          <a class="btn btn-primary" routerLink="/reservations/nouvelle" [queryParams]="{ excursionId: e.id }">
            Réserver
          </a>
          <a class="btn" [routerLink]="['/excursions', e.id, 'modifier']">Modifier</a>
          <button type="button" class="btn btn-danger" (click)="remove(e)">Supprimer</button>
        </div>
      </article>
    } @else if (!error()) {
      <p class="state" role="status">Chargement…</p>
    }
  `,
})
export class ExcursionDetail implements OnInit {
  /** Paramètre de route « :id », fourni par withComponentInputBinding(). */
  readonly id = input.required<string>();

  private readonly service = inject(ExcursionService);
  private readonly router = inject(Router);

  protected readonly excursion = signal<Excursion | null>(null);
  protected readonly error = signal<string | null>(null);

  // Les entrées sont disponibles à partir de ngOnInit.
  ngOnInit(): void {
    this.service.getById(Number(this.id())).subscribe({
      next: (excursion) => this.excursion.set(excursion),
      error: (error: unknown) => this.error.set(errorMessage(error)),
    });
  }

  protected remove(excursion: Excursion): void {
    if (!confirm(`Supprimer l’excursion « ${excursion.titre} » ?`)) return;
    this.error.set(null);
    this.service.remove(excursion.id).subscribe({
      next: () => this.router.navigate(['/excursions']),
      error: (error: unknown) => this.error.set(errorMessage(error)),
    });
  }
}

import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { errorMessage } from '../core/error-message';
import { ExcursionService } from '../core/excursion.service';
import { Excursion } from '../core/models';
import { ExcursionCard } from './excursion-card';

/** Ignore les majuscules et les accents pour la recherche. */
const normalize = (text: string) =>
  text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

@Component({
  selector: 'app-excursion-list',
  imports: [RouterLink, ExcursionCard],
  template: `
    <h1>Excursions à Djerba</h1>
    <p class="muted">Choisissez une sortie et réservez vos places.</p>

    <div class="toolbar">
      <input
        class="control search"
        type="search"
        placeholder="Rechercher par titre ou lieu"
        aria-label="Rechercher par titre ou lieu"
        [value]="search()"
        (input)="search.set($any($event.target).value)"
      />
      <a class="btn btn-primary" routerLink="/excursions/nouvelle">+ Nouvelle excursion</a>
    </div>

    @if (actionError()) {
      <p class="alert" role="alert">{{ actionError() }}</p>
    }

    @if (service.loading()) {
      <p class="state" role="status">Chargement…</p>
    } @else if (service.error()) {
      <div class="alert" role="alert">
        {{ service.error() }}
        <button type="button" class="btn" (click)="service.load()">Réessayer</button>
      </div>
    } @else {
      <div class="grid grid--auto">
        @for (excursion of filtered(); track excursion.id) {
          <app-excursion-card [excursion]="excursion" (reserve)="onReserve($event)" (remove)="onRemove($event)" />
        } @empty {
          <p class="state">
            {{ search() ? 'Aucune excursion ne correspond à la recherche.' : 'Aucune excursion pour le moment.' }}
          </p>
        }
      </div>
    }
  `,
})
export class ExcursionList {
  protected readonly service = inject(ExcursionService);
  private readonly router = inject(Router);

  protected readonly search = signal('');
  protected readonly actionError = signal<string | null>(null);

  // computed : recalculé seulement quand la liste ou la recherche change.
  protected readonly filtered = computed(() => {
    const query = normalize(this.search().trim());
    return this.service.excursions().filter((e) => normalize(`${e.titre} ${e.lieu}`).includes(query));
  });

  constructor() {
    this.service.load();
  }

  protected onReserve(excursion: Excursion): void {
    this.router.navigate(['/reservations/nouvelle'], { queryParams: { excursionId: excursion.id } });
  }

  protected onRemove(excursion: Excursion): void {
    if (!confirm(`Supprimer l’excursion « ${excursion.titre} » ?`)) return;
    this.actionError.set(null);
    this.service.remove(excursion.id).subscribe({
      error: (error: unknown) => this.actionError.set(errorMessage(error)),
    });
  }
}

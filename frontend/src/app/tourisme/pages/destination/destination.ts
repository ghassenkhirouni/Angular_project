import { Component, computed, inject, input, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ExcursionService } from '../../../core/excursion.service';
import { Excursion } from '../../../core/models';
import { ExcursionCard } from '../../../excursions/excursion-card';
import { excursionsDuPoint } from '../../core/point-excursions';
import { ZONES } from '../../core/zones';
import { PointsMap } from '../../shared/points-map';

/**
 * Page d'une destination de la carte (toutes sauf Djerba, qui a sa propre page).
 * Elle est bâtie à partir des données de la zone : descriptif, carte des points, photos, conseils.
 */
@Component({
  selector: 'app-destination',
  imports: [RouterLink, PointsMap, ExcursionCard],
  templateUrl: './destination.html',
  styleUrl: './destination.css',
})
export class Destination {
  private readonly router = inject(Router);
  private readonly pointsMap = viewChild(PointsMap);
  protected readonly excursions = inject(ExcursionService);

  /** Identifiant de la zone, lu dans l'adresse (`/destinations/:id`). */
  readonly id = input.required<string>();

  protected readonly zone = computed(() => ZONES.find((z) => z.id === this.id()));
  protected readonly points = computed(() => this.zone()?.points ?? []);
  protected readonly hero = computed(() => this.points()[0]?.media?.photos[0]?.src);

  /** Toutes les photos des points, avec le lieu et l'auteur. */
  protected readonly photos = computed(() =>
    this.points().flatMap((point) => (point.media?.photos ?? []).map((photo) => ({ ...photo, place: point.name }))),
  );

  /** Excursions réservables qui concernent un des points de la destination. */
  protected readonly bookable = computed(() => {
    const found = new Map<number, Excursion>();
    for (const point of this.points()) {
      for (const excursion of excursionsDuPoint(this.excursions.excursions(), point.name)) {
        found.set(excursion.id, excursion);
      }
    }
    return [...found.values()];
  });

  constructor() {
    this.excursions.load();
  }

  protected reserve(excursion: Excursion): void {
    this.router.navigate(['/reservations/nouvelle'], { queryParams: { excursionId: excursion.id } });
  }

  protected focusPoint(index: number): void {
    this.pointsMap()?.focus(index);
  }
}

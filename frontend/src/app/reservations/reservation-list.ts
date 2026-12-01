import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { errorMessage } from '../core/error-message';
import { Reservation } from '../core/models';
import { ReservationService } from '../core/reservation.service';

@Component({
  selector: 'app-reservation-list',
  imports: [RouterLink, DatePipe],
  template: `
    <h1>Réservations</h1>

    <div class="toolbar">
      <span class="muted">{{ service.reservations().length }} réservation(s)</span>
      <a class="btn btn-primary" routerLink="/reservations/nouvelle">+ Nouvelle réservation</a>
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
    } @else if (service.reservations().length === 0) {
      <p class="state">Aucune réservation pour le moment.</p>
    } @else {
      <div class="table-wrap panel">
        <table>
          <thead>
            <tr>
              <th>Excursion</th>
              <th>Client</th>
              <th>Date</th>
              <th>Personnes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (r of service.reservations(); track r.id) {
              <tr>
                <td>
                  <a [routerLink]="['/excursions', r.excursionId]">{{ r.excursionTitre }}</a>
                </td>
                <td>
                  {{ r.nomClient }}<br /><span class="muted">{{ r.email }}</span>
                </td>
                <td>{{ r.date | date: 'dd/MM/yyyy' }}</td>
                <td>{{ r.nbPersonnes }}</td>
                <td>
                  <div class="actions">
                    <a class="btn" [routerLink]="['/reservations', r.id, 'modifier']">Modifier</a>
                    <button type="button" class="btn btn-danger" (click)="remove(r)">Supprimer</button>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
  `,
})
export class ReservationList {
  protected readonly service = inject(ReservationService);
  protected readonly actionError = signal<string | null>(null);

  constructor() {
    this.service.load();
  }

  protected remove(reservation: Reservation): void {
    if (!confirm(`Supprimer la réservation de ${reservation.nomClient} ?`)) return;
    this.actionError.set(null);
    this.service.remove(reservation.id).subscribe({
      error: (error: unknown) => this.actionError.set(errorMessage(error)),
    });
  }
}

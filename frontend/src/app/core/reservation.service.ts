import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { errorMessage } from './error-message';
import { Reservation, ReservationInput } from './models';

/** Accès à l'API des réservations et état partagé de la liste (Signals). */
@Injectable({ providedIn: 'root' })
export class ReservationService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/reservations';

  private readonly _reservations = signal<Reservation[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly reservations = this._reservations.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  load(): void {
    this._loading.set(true);
    this._error.set(null);
    this.http.get<Reservation[]>(this.url).subscribe({
      next: (list) => {
        this._reservations.set(list);
        this._loading.set(false);
      },
      error: (error: unknown) => {
        this._error.set(errorMessage(error));
        this._loading.set(false);
      },
    });
  }

  getById(id: number): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.url}/${id}`);
  }

  create(data: ReservationInput): Observable<Reservation> {
    return this.http
      .post<Reservation>(this.url, data)
      .pipe(tap((created) => this._reservations.update((list) => [...list, created])));
  }

  update(id: number, data: ReservationInput): Observable<Reservation> {
    return this.http
      .put<Reservation>(`${this.url}/${id}`, data)
      .pipe(
        tap((updated) => this._reservations.update((list) => list.map((r) => (r.id === id ? updated : r)))),
      );
  }

  remove(id: number): Observable<void> {
    return this.http
      .delete<void>(`${this.url}/${id}`)
      .pipe(tap(() => this._reservations.update((list) => list.filter((r) => r.id !== id))));
  }
}

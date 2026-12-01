import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { errorMessage } from './error-message';
import { Excursion, ExcursionInput } from './models';

/** Accès à l'API des excursions et état partagé de la liste (Signals). */
@Injectable({ providedIn: 'root' })
export class ExcursionService {
  private readonly http = inject(HttpClient);
  private readonly url = '/api/excursions';

  // L'état est modifiable ici seulement ; les composants le lisent.
  private readonly _excursions = signal<Excursion[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly excursions = this._excursions.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  load(): void {
    this._loading.set(true);
    this._error.set(null);
    this.http.get<Excursion[]>(this.url).subscribe({
      next: (list) => {
        this._excursions.set(list);
        this._loading.set(false);
      },
      error: (error: unknown) => {
        this._error.set(errorMessage(error));
        this._loading.set(false);
      },
    });
  }

  getById(id: number): Observable<Excursion> {
    return this.http.get<Excursion>(`${this.url}/${id}`);
  }

  // L'état local change seulement après la réponse positive du serveur.
  create(data: ExcursionInput): Observable<Excursion> {
    return this.http
      .post<Excursion>(this.url, data)
      .pipe(tap((created) => this._excursions.update((list) => [...list, created])));
  }

  update(id: number, data: ExcursionInput): Observable<Excursion> {
    return this.http
      .put<Excursion>(`${this.url}/${id}`, data)
      .pipe(
        tap((updated) => this._excursions.update((list) => list.map((e) => (e.id === id ? updated : e)))),
      );
  }

  remove(id: number): Observable<void> {
    return this.http
      .delete<void>(`${this.url}/${id}`)
      .pipe(tap(() => this._excursions.update((list) => list.filter((e) => e.id !== id))));
  }
}

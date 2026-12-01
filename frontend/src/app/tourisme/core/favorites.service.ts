import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { TourismService } from './tourism.service';

const STORAGE_KEY = 'excursions-djerba:favorites';

/** Liste « Mon voyage » : sites favoris, sauvegardés dans le navigateur. */
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly tourism = inject(TourismService);
  private readonly ids = signal<string[]>(this.load());

  readonly count = computed(() => this.ids().length);
  readonly sites = computed(() =>
    this.ids()
      .map((id) => this.tourism.getSite(id))
      .filter((s) => s !== undefined),
  );

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.ids()));
      } catch {
        /* stockage indisponible : on garde la liste en mémoire */
      }
    });
  }

  has(id: string): boolean {
    return this.ids().includes(id);
  }

  toggle(id: string): void {
    this.ids.update((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  }

  clear(): void {
    this.ids.set([]);
  }

  private load(): string[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  }
}

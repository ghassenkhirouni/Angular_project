import { Injectable } from '@angular/core';
import { DISHES, EVENTS, FAQS, SEASONS, SITES, TIPS } from './data';
import { Site } from './models';

@Injectable({ providedIn: 'root' })
export class TourismService {
  readonly sites = SITES;
  readonly dishes = DISHES;
  readonly events = EVENTS;
  readonly tips = TIPS;
  readonly seasons = SEASONS;
  readonly faqs = FAQS;

  getSite(id: string): Site | undefined {
    return this.sites.find((s) => s.id === id);
  }

  /** Sites similaires (même catégorie d'abord), hors site courant. */
  related(site: Site, count = 3): Site[] {
    const others = this.sites.filter((s) => s.id !== site.id);
    return [
      ...others.filter((s) => s.category === site.category),
      ...others.filter((s) => s.category !== site.category),
    ].slice(0, count);
  }
}

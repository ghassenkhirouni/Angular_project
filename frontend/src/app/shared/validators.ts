import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Excursion, Reservation } from '../core/models';

/** Longueur minimale sans compter les espaces au début et à la fin (comme l'API). */
export function longueurUtile(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (typeof value !== 'string' || value === '') return null; // « required » s'en charge
    return value.trim().length >= min ? null : { longueurUtile: { min } };
  };
}

/** Refuse les nombres qui ont plus de `max` décimales (3 pour le dinar tunisien). */
export function decimalesMax(max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (typeof value !== 'number') return null;
    const factor = 10 ** max;
    return Math.round(value * factor) / factor === value ? null : { decimalesMax: { max } };
  };
}

/** Refuse les nombres à virgule. */
export const entier: ValidatorFn = (control) =>
  typeof control.value === 'number' && !Number.isInteger(control.value) ? { entier: true } : null;

/** Refuse zéro et les nombres négatifs. */
export const strictementPositif: ValidatorFn = (control) =>
  typeof control.value === 'number' && control.value <= 0 ? { strictementPositif: true } : null;

/** Date du jour en Tunisie au format AAAA-MM-JJ (même règle que l'API). */
export function today(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Tunis' }).format(new Date());
}

/**
 * Refuse une date passée. `unchangedDate` retourne la date d'une réservation existante :
 * elle reste acceptée tant que l'utilisateur ne la change pas.
 */
export function dateNonPassee(unchangedDate: () => string | null = () => null): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value: unknown = control.value;
    if (typeof value !== 'string' || value === '') return null;
    // Le format AAAA-MM-JJ permet de comparer les dates comme du texte.
    return value < today() && value !== unchangedDate() ? { datePassee: true } : null;
  };
}

export interface PlacesContext {
  excursions: readonly Excursion[];
  reservations: readonly Reservation[];
  /** Identifiant de la réservation modifiée : ses places ne sont pas comptées deux fois. */
  currentId: number | null;
}

/** Places encore libres pour une excursion à une date, ou null si l'excursion est inconnue. */
export function placesRestantes(context: PlacesContext, excursionId: number, date: string): number | null {
  const excursion = context.excursions.find((e) => e.id === excursionId);
  if (!excursion) return null;
  const reserved = context.reservations
    .filter((r) => r.excursionId === excursionId && r.date === date && r.id !== context.currentId)
    .reduce((sum, r) => sum + r.nbPersonnes, 0);
  return Math.max(excursion.placesMax - reserved, 0);
}

/**
 * Validateur de formulaire (plusieurs champs) : le nombre de personnes ne doit pas dépasser
 * les places libres. L'API refait ce contrôle, car les données affichées peuvent être anciennes.
 */
export function placesDisponibles(context: () => PlacesContext): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const { excursionId, date, nbPersonnes } = group.value ?? {};
    if (!excursionId || !date || !nbPersonnes) return null;

    const restantes = placesRestantes(context(), excursionId, date);
    if (restantes === null || nbPersonnes <= restantes) return null;
    return { placesInsuffisantes: { restantes } };
  };
}

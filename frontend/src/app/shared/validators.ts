import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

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

import { inject } from '@angular/core';
import { CanActivateFn, CanDeactivateFn, Router } from '@angular/router';

/**
 * Garde d'accès (CanActivateFn) : l'identifiant de l'adresse doit être un entier positif.
 * Sinon (`/excursions/abc`), on redirige vers la page « introuvable » sans même charger la page.
 */
export const identifiantValide: CanActivateFn = (route) => {
  const id = route.paramMap.get('id') ?? '';
  return /^[1-9]\d*$/.test(id) ? true : inject(Router).createUrlTree(['/introuvable']);
};

/** Ce que doit offrir un composant pour être protégé par `quitterSansEnregistrer`. */
export interface FormulaireProtege {
  formulaireModifie(): boolean;
}

/**
 * Garde de sortie (CanDeactivateFn) : demande confirmation avant de quitter un formulaire
 * dont des modifications ne sont pas enregistrées.
 */
export const quitterSansEnregistrer: CanDeactivateFn<FormulaireProtege> = (composant) =>
  !composant.formulaireModifie() ||
  confirm('Des modifications ne sont pas enregistrées. Voulez-vous quitter la page ?');

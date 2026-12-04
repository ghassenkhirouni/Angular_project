import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, convertToParamMap, provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { FormulaireProtege, identifiantValide, quitterSansEnregistrer } from './guards';

describe('Gardes de route', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));
  afterEach(() => vi.restoreAllMocks());

  describe('identifiantValide', () => {
    const verifier = (id: string | null) => {
      const route = { paramMap: convertToParamMap(id === null ? {} : { id }) } as ActivatedRouteSnapshot;
      return TestBed.runInInjectionContext(() => identifiantValide(route, {} as RouterStateSnapshot));
    };

    it('laisse passer un entier positif', () => {
      expect(verifier('1')).toBe(true);
      expect(verifier('42')).toBe(true);
    });

    it('redirige vers « introuvable » pour un identifiant qui n’est pas un entier positif', () => {
      for (const id of ['abc', '0', '-3', '1.5', '12abc', '', null]) {
        const resultat = verifier(id);
        expect(resultat, String(id)).toBeInstanceOf(UrlTree);
        expect(String(resultat)).toBe('/introuvable');
      }
    });
  });

  describe('quitterSansEnregistrer', () => {
    const composant = (modifie: boolean): FormulaireProtege => ({ formulaireModifie: () => modifie });
    const quitter = (c: FormulaireProtege) =>
      TestBed.runInInjectionContext(() =>
        quitterSansEnregistrer(c, {} as ActivatedRouteSnapshot, {} as RouterStateSnapshot, {} as RouterStateSnapshot),
      );

    it('laisse quitter sans question quand le formulaire n’a pas été modifié', () => {
      const confirmation = vi.spyOn(window, 'confirm');

      expect(quitter(composant(false))).toBe(true);
      expect(confirmation).not.toHaveBeenCalled();
    });

    it('demande confirmation quand des modifications ne sont pas enregistrées', () => {
      const confirmation = vi.spyOn(window, 'confirm').mockReturnValue(false);
      expect(quitter(composant(true))).toBe(false);
      expect(confirmation).toHaveBeenCalledOnce();

      confirmation.mockReturnValue(true);
      expect(quitter(composant(true))).toBe(true);
    });
  });
});

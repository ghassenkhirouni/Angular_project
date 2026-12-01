import { Excursion } from '../../core/models';

/** Ignore les majuscules, les accents et la forme des apostrophes. */
const normalize = (text: string) =>
  text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replaceAll('’', "'");

/**
 * Excursions liées à un point de la carte : elles ont ce lieu,
 * ou leur titre ou leur description le citent.
 */
export function excursionsDuPoint(excursions: readonly Excursion[], pointName: string): Excursion[] {
  // « Erriadh — Djerbahood » désigne un seul point sous deux noms.
  const names = pointName.split('—').map((name) => normalize(name.trim()));
  return excursions.filter((excursion) => {
    const place = normalize(excursion.lieu.trim());
    const text = normalize(`${excursion.titre} ${excursion.description}`);
    return names.some((name) => place === name || text.includes(name));
  });
}

import { Excursion } from '../../core/models';
import { excursionsDuPoint } from './point-excursions';

const make = (id: number, titre: string, lieu: string, description = ''): Excursion => ({
  id, titre, lieu, description, prix: 10, dureeHeures: 1, placesMax: 5,
});

const excursions = [
  make(1, 'Île aux flamants roses', 'Houmt Souk', 'Sortie en bateau vers la presqu’île de Ras R’mel.'),
  make(2, 'Poteries de Guellala', 'Guellala'),
  make(3, 'Street art à Djerbahood', 'Erriadh'),
];
const ids = (point: string) => excursionsDuPoint(excursions, point).map((e) => e.id);

describe('excursionsDuPoint', () => {
  it('relie un point au lieu de départ', () => expect(ids('Houmt Souk')).toEqual([1]));

  it('relie un point cité dans la description, quelle que soit l’apostrophe', () => {
    expect(ids('Ras R’mel')).toEqual([1]);
    expect(ids("Ras R'mel")).toEqual([1]);
  });

  it('accepte les deux noms d’un point composé', () => expect(ids('Erriadh — Djerbahood')).toEqual([3]));

  it('retourne une liste vide pour un point sans excursion', () => expect(ids('Phare de Taguermess')).toEqual([]));
});

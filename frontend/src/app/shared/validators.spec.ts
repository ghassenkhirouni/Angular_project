import { FormControl, FormGroup } from '@angular/forms';
import { Excursion, Reservation } from '../core/models';
import { dateNonPassee, decimalesMax, longueurUtile, placesDisponibles, today } from './validators';

describe('longueurUtile', () => {
  it('ne compte pas les espaces autour du texte', () => {
    expect(longueurUtile(3)(new FormControl('  a  '))).toEqual({ longueurUtile: { min: 3 } });
    expect(longueurUtile(3)(new FormControl(' abc '))).toBeNull();
  });
});

describe('decimalesMax', () => {
  it('accepte 3 décimales et refuse la quatrième', () => {
    expect(decimalesMax(3)(new FormControl(35.125))).toBeNull();
    expect(decimalesMax(3)(new FormControl(35.1255))).toEqual({ decimalesMax: { max: 3 } });
  });
});

describe('dateNonPassee', () => {
  it('refuse une date passée', () => {
    expect(dateNonPassee()(new FormControl('2020-01-01'))).toEqual({ datePassee: true });
  });

  it('accepte aujourd’hui et une date future', () => {
    expect(dateNonPassee()(new FormControl(today()))).toBeNull();
    expect(dateNonPassee()(new FormControl('2999-12-31'))).toBeNull();
  });

  it('accepte l’ancienne date inchangée d’une réservation modifiée', () => {
    expect(dateNonPassee(() => '2020-01-01')(new FormControl('2020-01-01'))).toBeNull();
  });
});

describe('placesDisponibles', () => {
  const excursions = [{ id: 1, placesMax: 10 } as Excursion];
  const reservations = [
    { id: 1, excursionId: 1, date: '2999-05-01', nbPersonnes: 7 } as Reservation,
    { id: 2, excursionId: 1, date: '2999-05-02', nbPersonnes: 10 } as Reservation,
  ];

  function validate(nbPersonnes: number, currentId: number | null = null, date = '2999-05-01') {
    const group = new FormGroup({
      excursionId: new FormControl(1),
      date: new FormControl(date),
      nbPersonnes: new FormControl(nbPersonnes),
    });
    return placesDisponibles(() => ({ excursions, reservations, currentId }))(group);
  }

  it('accepte exactement les places restantes', () => expect(validate(3)).toBeNull());

  it('refuse un dépassement et indique les places restantes', () => {
    expect(validate(4)).toEqual({ placesInsuffisantes: { restantes: 3 } });
  });

  it('ne compte pas deux fois la réservation modifiée', () => expect(validate(10, 1)).toBeNull());

  it('traite chaque date séparément', () => expect(validate(10, null, '2999-05-03')).toBeNull());
});

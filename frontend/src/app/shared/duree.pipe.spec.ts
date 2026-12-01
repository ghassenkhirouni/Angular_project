import { DureePipe } from './duree.pipe';

describe('DureePipe', () => {
  const pipe = new DureePipe();

  it('affiche des heures entières', () => expect(pipe.transform(3)).toBe('3 h'));
  it('ajoute les minutes sur deux chiffres', () => expect(pipe.transform(2.5)).toBe('2 h 30'));
  it('affiche seulement les minutes sous une heure', () => expect(pipe.transform(0.75)).toBe('45 min'));
  it('affiche un tiret pour une valeur absente ou négative', () => {
    expect(pipe.transform(null)).toBe('—');
    expect(pipe.transform(-1)).toBe('—');
  });
});

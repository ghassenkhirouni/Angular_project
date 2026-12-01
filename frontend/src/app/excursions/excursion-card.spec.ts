import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Excursion } from '../core/models';
import { ExcursionCard } from './excursion-card';

const excursion: Excursion = {
  id: 7,
  titre: 'Île aux flamants roses',
  description: 'Sortie en bateau.',
  lieu: 'Houmt Souk',
  prix: 60,
  dureeHeures: 2.5,
  placesMax: 30,
};

describe('ExcursionCard', () => {
  async function createCard() {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(ExcursionCard);
    // On donne la valeur de l'entrée comme le ferait le composant parent.
    fixture.componentRef.setInput('excursion', excursion);
    await fixture.whenStable();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  function button(element: HTMLElement, label: string): HTMLButtonElement {
    return [...element.querySelectorAll('button')].find((b) => b.textContent?.trim() === label)!;
  }

  it('affiche les informations reçues en entrée, avec la durée formatée', async () => {
    const { element } = await createCard();

    expect(element.querySelector('h2')?.textContent).toContain('Île aux flamants roses');
    expect(element.textContent).toContain('2 h 30');
    expect(element.textContent).toContain('60 TND');
  });

  it('pointe vers la page de détail de la bonne excursion', async () => {
    const { element } = await createCard();

    expect(element.querySelector('a')?.getAttribute('href')).toBe('/excursions/7');
  });

  it('masque la suppression quand showRemove est faux', async () => {
    const { fixture, element } = await createCard();
    expect(button(element, 'Supprimer')).toBeDefined();

    fixture.componentRef.setInput('showRemove', false);
    await fixture.whenStable();

    expect(button(element, 'Supprimer')).toBeUndefined();
    expect(button(element, 'Réserver')).toBeDefined();
  });

  it('émet « reserve » quand on clique sur Réserver', async () => {
    const { fixture, element } = await createCard();
    const received: Excursion[] = [];
    fixture.componentInstance.reserve.subscribe((value) => received.push(value));

    button(element, 'Réserver').click();

    expect(received).toEqual([excursion]);
  });

  it('émet « remove » quand on clique sur Supprimer, sans émettre « reserve »', async () => {
    const { fixture, element } = await createCard();
    let removed = 0;
    let reserved = 0;
    fixture.componentInstance.remove.subscribe(() => removed++);
    fixture.componentInstance.reserve.subscribe(() => reserved++);

    button(element, 'Supprimer').click();

    expect([removed, reserved]).toEqual([1, 0]);
  });
});

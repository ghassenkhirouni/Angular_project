import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Destination } from './destination';

const excursion = (id: number, titre: string, lieu: string) => ({
  id, titre, lieu, description: 'Description de test.', prix: 35, dureeHeures: 3, placesMax: 12,
});

describe('Destination', () => {
  async function ouvrir(id: string, excursions: unknown[] = []) {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(Destination);
    fixture.componentRef.setInput('id', id);
    await fixture.whenStable();
    TestBed.inject(HttpTestingController).expectOne('/api/excursions').flush(excursions);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('présente la destination : descriptif, lieux, photos avec leur auteur et conseils de voyage', async () => {
    const page = await ouvrir('kairouan');

    expect(page.querySelector('h1')?.textContent).toContain('Kairouan');
    expect(page.querySelectorAll('.dest-places li').length).toBe(3);
    expect(page.querySelectorAll('.dest-gallery figure').length).toBe(9);
    expect(page.querySelector('.dest-gallery figcaption')?.textContent).toMatch(/Grande Mosquée de Kairouan · .+ · CC/);
    expect(page.textContent).toContain('Quand partir');
    expect(page.querySelectorAll('.dest-card').length).toBe(5);
  });

  it('renvoie vers Djerba quand aucune excursion réservable ne concerne la destination', async () => {
    const page = await ouvrir('tunis', [excursion(1, 'Île aux flamants roses', 'Houmt Souk')]);

    expect(page.querySelector('app-excursion-card')).toBeNull();
    expect(page.querySelector('.dest-book a')?.getAttribute('href')).toBe('/destinations/djerba');
  });

  it('propose de réserver une excursion qui cite un lieu de la destination', async () => {
    const page = await ouvrir('tunis', [excursion(7, 'Journée à Sidi Bou Saïd', 'Sidi Bou Saïd')]);

    expect(page.querySelectorAll('app-excursion-card').length).toBe(1);
    expect(page.querySelector('.dest-book')?.textContent).toContain('Journée à Sidi Bou Saïd');
  });

  it('signale une destination inconnue', async () => {
    const page = await ouvrir('atlantide');

    expect(page.querySelector('h1')?.textContent).toContain('introuvable');
  });
});

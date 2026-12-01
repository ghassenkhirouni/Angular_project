import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PointDialog } from './point-dialog';

const excursion = (id: number, titre: string, lieu: string) => ({
  id, titre, lieu, description: 'Description de test.', prix: 35, dureeHeures: 3, placesMax: 12,
});

describe('PointDialog (réservation depuis la carte)', () => {
  beforeAll(() => {
    // jsdom n'implémente pas showModal : on simule l'ouverture.
    HTMLDialogElement.prototype.showModal = function () {
      this.open = true;
    };
  });

  async function openPoint(name: string) {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(PointDialog);
    await fixture.whenStable();

    fixture.componentInstance.open({ name, lat: 0, lng: 0, text: 'Un lieu de Djerba.' });
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('/api/excursions').flush([excursion(1, 'Île aux flamants', 'Houmt Souk'), excursion(2, 'Poteries', 'Guellala')]);
    await fixture.whenStable();
    http.verify();
    return fixture.nativeElement as HTMLElement;
  }

  it('propose de réserver seulement les excursions du lieu choisi', async () => {
    const element = await openPoint('Guellala');
    const links = [...element.querySelectorAll('a')].map((a) => a.getAttribute('href'));

    expect(links).toContain('/reservations/nouvelle?excursionId=2');
    expect(links).not.toContain('/reservations/nouvelle?excursionId=1');
  });

  it('renvoie vers le catalogue quand le lieu n’a pas d’excursion', async () => {
    const element = await openPoint('Midoun');

    expect(element.textContent).toContain('Pas d’excursion pour ce lieu précis');
    expect(element.querySelector('a[href="/excursions"]')).not.toBeNull();
  });
});

import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ExcursionService } from './excursion.service';
import { Excursion } from './models';

const excursion: Excursion = {
  id: 1,
  titre: 'Poteries de Guellala',
  description: 'Visite du village des potiers.',
  lieu: 'Guellala',
  prix: 35,
  dureeHeures: 3,
  placesMax: 12,
};

describe('ExcursionService', () => {
  let service: ExcursionService;
  let http: HttpTestingController;

  beforeEach(() => {
    // Aucune requête réelle : HttpTestingController intercepte les appels.
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ExcursionService);
    http = TestBed.inject(HttpTestingController);
  });

  // Échoue si une requête inattendue est restée sans réponse.
  afterEach(() => http.verify());

  /** Remplit l'état du service avec une excursion. */
  function loadOne(): void {
    service.load();
    http.expectOne('/api/excursions').flush([excursion]);
  }

  it('charge la liste avec GET et met à jour les signals', () => {
    service.load();
    expect(service.loading()).toBe(true);

    const request = http.expectOne('/api/excursions');
    expect(request.request.method).toBe('GET');
    request.flush([excursion]);

    expect(service.excursions()).toEqual([excursion]);
    expect(service.loading()).toBe(false);
    expect(service.error()).toBeNull();
  });

  it('affiche le message de l’API quand le chargement échoue', () => {
    service.load();
    http
      .expectOne('/api/excursions')
      .flush({ message: 'Erreur interne du serveur', details: [] }, { status: 500, statusText: 'Erreur' });

    expect(service.error()).toBe('Erreur interne du serveur');
    expect(service.loading()).toBe(false);
  });

  it('demande une excursion par son identifiant', () => {
    let received: Excursion | undefined;
    service.getById(1).subscribe((value) => (received = value));
    http.expectOne('/api/excursions/1').flush(excursion);

    expect(received).toEqual(excursion);
  });

  it('crée avec POST et ajoute le résultat à la liste', () => {
    const { id, ...data } = excursion;
    service.create(data).subscribe();

    const request = http.expectOne('/api/excursions');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(data);
    request.flush(excursion);

    expect(service.excursions()).toEqual([excursion]);
  });

  it('modifie avec PUT et remplace l’élément de la liste', () => {
    loadOne();
    const { id, ...data } = { ...excursion, prix: 40 };
    service.update(1, data).subscribe();

    const request = http.expectOne('/api/excursions/1');
    expect(request.request.method).toBe('PUT');
    request.flush({ id: 1, ...data });

    expect(service.excursions()[0].prix).toBe(40);
  });

  it('supprime avec DELETE et retire l’élément de la liste', () => {
    loadOne();
    service.remove(1).subscribe();

    const request = http.expectOne('/api/excursions/1');
    expect(request.request.method).toBe('DELETE');
    request.flush(null, { status: 204, statusText: 'No Content' });

    expect(service.excursions()).toEqual([]);
  });

  it('garde la liste intacte si la suppression est refusée', () => {
    loadOne();
    let status = 0;
    service.remove(1).subscribe({ error: (error) => (status = error.status) });
    http
      .expectOne('/api/excursions/1')
      .flush({ message: 'Suppression impossible', details: [] }, { status: 409, statusText: 'Conflict' });

    expect(status).toBe(409);
    expect(service.excursions()).toEqual([excursion]);
  });
});

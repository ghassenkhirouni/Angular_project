import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ApiRequestError, errorMessage } from './error-message';
import { erreurApiInterceptor } from './http-error.interceptor';

describe('Intercepteur d’erreurs HTTP', () => {
  let http: HttpClient;
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([erreurApiInterceptor])), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
  });

  afterEach(() => backend.verify());

  function erreurDe(requete: () => void): unknown {
    let recue: unknown;
    http.get('/api/test').subscribe({ error: (e: unknown) => (recue = e) });
    requete();
    return recue;
  }

  it('transforme une erreur de l’API en ApiRequestError avec son message', () => {
    const erreur = erreurDe(() =>
      backend.expectOne('/api/test').flush({ message: 'Données invalides', details: ['Titre obligatoire'] }, { status: 400, statusText: 'Bad Request' }),
    );

    expect(erreur).toBeInstanceOf(ApiRequestError);
    expect((erreur as ApiRequestError).status).toBe(400);
    expect(errorMessage(erreur)).toBe('Données invalides — Titre obligatoire');
  });

  it('indique que le serveur est injoignable quand il ne répond pas', () => {
    const erreur = erreurDe(() => backend.expectOne('/api/test').error(new ProgressEvent('error')));

    expect(erreur).toBeInstanceOf(ApiRequestError);
    expect(errorMessage(erreur)).toContain('injoignable');
  });

  it('laisse passer une réponse réussie', () => {
    let reponse: unknown;
    http.get('/api/test').subscribe((r) => (reponse = r));
    backend.expectOne('/api/test').flush({ ok: true });

    expect(reponse).toEqual({ ok: true });
  });
});

import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ApiRequestError, errorMessage } from './error-message';

/**
 * Gestion centralisée des erreurs HTTP : pour toute requête de l'application, une réponse en erreur
 * devient une `ApiRequestError` dont le message est déjà lisible (message de l'API, ou serveur injoignable).
 * Les composants n'ont plus qu'à afficher `error.message`.
 *
 * (Cette application n'a pas d'authentification : cet intercepteur n'ajoute donc pas de jeton.
 * Avec un login, c'est ici qu'on ajouterait l'en-tête `Authorization`.)
 */
export const erreurApiInterceptor: HttpInterceptorFn = (request, next) =>
  next(request).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        return throwError(() => new ApiRequestError(errorMessage(error), error.status));
      }
      return throwError(() => error);
    }),
  );

import { HttpErrorResponse } from '@angular/common/http';
import { ApiError } from './models';

/** Erreur d'une requête à l'API, déjà traduite en message lisible (voir l'intercepteur). */
export class ApiRequestError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = 'ApiRequestError';
  }
}

/** Transforme une erreur en message lisible par l'utilisateur. */
export function errorMessage(error: unknown): string {
  if (error instanceof ApiRequestError) {
    return error.message;
  }
  if (error instanceof HttpErrorResponse) {
    const body = error.error as Partial<ApiError> | null;
    if (body?.message) {
      return [body.message, ...(body.details ?? [])].join(' — ');
    }
    // Aucun message de l'API : serveur arrêté, proxy en échec ou réseau coupé.
    return `Le serveur est injoignable ou a rencontré une erreur (code ${error.status}).`;
  }
  return 'Une erreur inattendue est survenue.';
}

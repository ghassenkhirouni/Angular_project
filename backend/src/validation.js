import { isRealDate } from './dates.js';

/** Erreur qui porte un code HTTP ; elle est transformée en réponse JSON dans app.js. */
export class HttpError extends Error {
  constructor(status, message, details = []) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

/** Convertit le paramètre :id en entier positif, sinon erreur 400. */
export function parseId(value) {
  if (!/^[1-9]\d*$/.test(value)) {
    throw new HttpError(400, 'Identifiant invalide', ['id doit être un entier positif']);
  }
  return Number(value);
}

/** Refuse un corps qui n'est pas annoncé en JSON (req.is retourne false dans ce cas). */
export function requireJson(req, res, next) {
  if (req.is('application/json') === false) {
    throw new HttpError(415, 'Le corps doit être au format application/json');
  }
  next();
}

function isText(value, min, max) {
  return typeof value === 'string' && value.trim().length >= min && value.trim().length <= max;
}

/** Vérifie le corps d'une requête et retourne uniquement les champs attendus. */
export function validateExcursion(body = {}) {
  const { titre, description, lieu, prix, dureeHeures, placesMax } = body;
  const details = [];

  if (!isText(titre, 3, 100)) details.push('titre : texte de 3 à 100 caractères');
  if (!isText(description, 10, 1000)) details.push('description : texte de 10 à 1000 caractères');
  if (!isText(lieu, 2, 100)) details.push('lieu : texte de 2 à 100 caractères');
  // Le dinar tunisien se divise en 1000 millimes : 3 décimales au maximum.
  if (!Number.isFinite(prix) || prix < 0 || prix > 10000 || Math.round(prix * 1000) / 1000 !== prix) {
    details.push('prix : nombre de 0 à 10000, avec 3 décimales au maximum');
  }
  if (!Number.isFinite(dureeHeures) || dureeHeures <= 0 || dureeHeures > 72) {
    details.push('dureeHeures : nombre supérieur à 0, au maximum 72');
  }
  if (!Number.isInteger(placesMax) || placesMax < 1 || placesMax > 100) {
    details.push('placesMax : entier de 1 à 100');
  }

  if (details.length) throw new HttpError(400, 'Données invalides', details);

  return {
    titre: titre.trim(),
    description: description.trim(),
    lieu: lieu.trim(),
    prix,
    dureeHeures,
    placesMax,
  };
}

/** Contrôle la forme des champs d'une réservation (les règles liées à la base sont dans la route). */
export function validateReservation(body = {}) {
  const { excursionId, nomClient, email, date, nbPersonnes } = body;
  const details = [];

  if (!Number.isInteger(excursionId) || excursionId < 1) details.push('excursionId : entier positif');
  if (!isText(nomClient, 2, 100)) details.push('nomClient : texte de 2 à 100 caractères');
  if (!isText(email, 5, 150) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    details.push('email : adresse e-mail valide');
  }
  if (!isRealDate(date)) details.push('date : date réelle au format AAAA-MM-JJ');
  if (!Number.isInteger(nbPersonnes) || nbPersonnes < 1 || nbPersonnes > 100) {
    details.push('nbPersonnes : entier de 1 à 100');
  }

  if (details.length) throw new HttpError(400, 'Données invalides', details);

  return { excursionId, nomClient: nomClient.trim(), email: email.trim(), date, nbPersonnes };
}

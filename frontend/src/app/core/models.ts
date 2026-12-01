export interface Excursion {
  id: number;
  titre: string;
  description: string;
  lieu: string;
  /** Prix par personne en dinars tunisiens. */
  prix: number;
  dureeHeures: number;
  /** Nombre de places disponibles pour une date. */
  placesMax: number;
}

/** Données envoyées à l'API : l'identifiant est choisi par le serveur. */
export type ExcursionInput = Omit<Excursion, 'id'>;

export interface Reservation {
  id: number;
  excursionId: number;
  nomClient: string;
  email: string;
  /** Date au format AAAA-MM-JJ. */
  date: string;
  nbPersonnes: number;
  /** Ajouté par l'API pour l'affichage. */
  excursionTitre: string;
}

export type ReservationInput = Omit<Reservation, 'id' | 'excursionTitre'>;

/** Format commun des erreurs de l'API. */
export interface ApiError {
  message: string;
  details: string[];
}

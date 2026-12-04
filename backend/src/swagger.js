import swaggerJsdoc from 'swagger-jsdoc';
import { fileURLToPath } from 'node:url';

// Les chemins des routes sont lus dans les commentaires @openapi (barres obliques même sous Windows).
const routes = fileURLToPath(new URL('./routes/', import.meta.url)).replaceAll('\\', '/') + '*.js';

const errorResponse = (description, example) => ({
  description,
  content: {
    'application/json': { schema: { $ref: '#/components/schemas/Erreur' }, example },
  },
});

const excursionFields = {
  titre: { type: 'string', minLength: 3, maxLength: 100, example: 'Poteries de Guellala' },
  description: { type: 'string', minLength: 10, maxLength: 1000, example: 'Visite du village des potiers.' },
  lieu: { type: 'string', minLength: 2, maxLength: 100, example: 'Guellala' },
  prix: { type: 'number', minimum: 0, maximum: 10000, description: 'Prix par personne en TND (3 décimales au maximum)', example: 35 },
  dureeHeures: { type: 'number', minimum: 0, exclusiveMinimum: true, maximum: 72, example: 3 },
  placesMax: { type: 'integer', minimum: 1, maximum: 100, example: 12 },
};

const reservationFields = {
  excursionId: { type: 'integer', minimum: 1, example: 1 },
  nomClient: { type: 'string', minLength: 2, maxLength: 100, example: 'Client Exemple' },
  email: { type: 'string', format: 'email', maxLength: 150, example: 'client@example.com' },
  date: { type: 'string', format: 'date', description: 'AAAA-MM-JJ, non passée', example: '2027-06-15' },
  nbPersonnes: { type: 'integer', minimum: 1, maximum: 100, example: 2 },
};

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'API Visit Tunisia : excursions de Djerba',
      version: '1.0.0',
      description: 'Gestion des excursions et des réservations touristiques à Djerba.',
    },
    servers: [{ url: '/' }],
    tags: [
      { name: 'Excursions', description: 'Catalogue des excursions' },
      { name: 'Réservations', description: 'Réservations des excursions' },
    ],
    components: {
      parameters: {
        Id: {
          name: 'id',
          in: 'path',
          required: true,
          description: 'Identifiant (entier positif)',
          schema: { type: 'integer', minimum: 1 },
          example: 1,
        },
      },
      schemas: {
        ExcursionInput: {
          type: 'object',
          required: Object.keys(excursionFields),
          properties: excursionFields,
        },
        Excursion: {
          type: 'object',
          required: ['id', ...Object.keys(excursionFields)],
          properties: { id: { type: 'integer', example: 1 }, ...excursionFields },
        },
        ReservationInput: {
          type: 'object',
          required: Object.keys(reservationFields),
          properties: reservationFields,
        },
        Reservation: {
          type: 'object',
          required: ['id', ...Object.keys(reservationFields), 'excursionTitre'],
          properties: {
            id: { type: 'integer', example: 1 },
            ...reservationFields,
            excursionTitre: { type: 'string', example: 'Île aux flamants roses' },
          },
        },
        Erreur: {
          type: 'object',
          required: ['message', 'details'],
          properties: {
            message: { type: 'string' },
            details: { type: 'array', items: { type: 'string' } },
          },
        },
      },
      responses: {
        BadRequest: errorResponse('Identifiant ou données invalides', {
          message: 'Données invalides',
          details: ['prix : nombre de 0 à 10000, avec 3 décimales au maximum'],
        }),
        NotFound: errorResponse('Ressource introuvable', { message: 'Excursion introuvable', details: [] }),
        Conflict: errorResponse('Conflit avec les données existantes', {
          message: 'Places insuffisantes',
          details: ['3 place(s) disponible(s) le 2027-06-15'],
        }),
        PayloadTooLarge: errorResponse('Corps de requête trop volumineux (plus de 100 Ko)', {
          message: 'Requête trop volumineuse',
          details: [],
        }),
        UnsupportedMediaType: errorResponse('Format du corps non pris en charge', {
          message: 'Le corps doit être au format application/json',
          details: [],
        }),
        ServerError: errorResponse('Erreur interne du serveur', { message: 'Erreur interne du serveur', details: [] }),
      },
    },
  },
  apis: [routes],
});

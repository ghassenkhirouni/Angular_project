import { Router } from 'express';
import { today } from '../dates.js';
import { db } from '../db.js';
import { HttpError, parseId, requireJson, validateReservation } from '../validation.js';

export const reservationsRouter = Router();

// Le titre de l'excursion est ajouté par une jointure pour l'affichage.
const SELECT = `
  SELECT r.*, e.titre AS excursionTitre
  FROM reservations r
  JOIN excursions e ON e.id = r.excursionId
`;

/** Retourne la réservation ou lève une erreur 404. */
function findReservation(id) {
  const reservation = db.prepare(`${SELECT} WHERE r.id = ?`).get(id);
  if (!reservation) throw new HttpError(404, 'Réservation introuvable');
  return reservation;
}

/**
 * Règles de gestion qui demandent la base (voir docs/conception.md).
 * `current` est la réservation en cours de modification, absente à la création.
 * node:sqlite est synchrone : aucune autre requête ne s'intercale entre ce contrôle et l'écriture.
 */
function checkRules(data, current) {
  const excursion = db.prepare('SELECT placesMax FROM excursions WHERE id = ?').get(data.excursionId);
  if (!excursion) {
    throw new HttpError(400, 'Données invalides', ['excursionId : cette excursion n’existe pas']);
  }

  // Une ancienne réservation peut être corrigée tant que sa date ne change pas.
  if (data.date < today() && data.date !== current?.date) {
    throw new HttpError(400, 'Données invalides', ['date : la date ne doit pas être passée']);
  }

  // Les places de la réservation modifiée ne sont pas comptées deux fois.
  const { reserved } = db
    .prepare(
      'SELECT COALESCE(SUM(nbPersonnes), 0) AS reserved FROM reservations WHERE excursionId = ? AND date = ? AND id != ?',
    )
    .get(data.excursionId, data.date, current?.id ?? 0);

  if (reserved + data.nbPersonnes > excursion.placesMax) {
    const remaining = Math.max(excursion.placesMax - reserved, 0);
    throw new HttpError(409, 'Places insuffisantes', [`${remaining} place(s) disponible(s) le ${data.date}`]);
  }
}

/**
 * @openapi
 * /api/reservations:
 *   get:
 *     tags: [Réservations]
 *     summary: Liste des réservations
 *     description: Retourne toutes les réservations, triées par date.
 *     responses:
 *       200:
 *         description: Liste des réservations (vide s'il n'y en a aucune)
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Reservation' }
 *       500: { $ref: '#/components/responses/ServerError' }
 */
reservationsRouter.get('/', (req, res) => {
  res.json(db.prepare(`${SELECT} ORDER BY r.date, r.id`).all());
});

/**
 * @openapi
 * /api/reservations/{id}:
 *   get:
 *     tags: [Réservations]
 *     summary: Détail d'une réservation
 *     description: Retourne la réservation qui correspond à l'identifiant.
 *     parameters:
 *       - { $ref: '#/components/parameters/Id' }
 *     responses:
 *       200:
 *         description: Réservation trouvée
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Reservation' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       500: { $ref: '#/components/responses/ServerError' }
 */
reservationsRouter.get('/:id', (req, res) => {
  res.json(findReservation(parseId(req.params.id)));
});

/**
 * @openapi
 * /api/reservations:
 *   post:
 *     tags: [Réservations]
 *     summary: Créer une réservation
 *     description: Réserve des places pour une excursion existante, à une date non passée, dans la limite des places disponibles.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ReservationInput' }
 *     responses:
 *       201:
 *         description: Réservation créée (son adresse est dans l'en-tête Location)
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Reservation' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       409: { $ref: '#/components/responses/Conflict' }
 *       413: { $ref: '#/components/responses/PayloadTooLarge' }
 *       415: { $ref: '#/components/responses/UnsupportedMediaType' }
 *       500: { $ref: '#/components/responses/ServerError' }
 */
reservationsRouter.post('/', requireJson, (req, res) => {
  const data = validateReservation(req.body);
  checkRules(data);

  const result = db
    .prepare('INSERT INTO reservations (excursionId, nomClient, email, date, nbPersonnes) VALUES (?, ?, ?, ?, ?)')
    .run(data.excursionId, data.nomClient, data.email, data.date, data.nbPersonnes);

  const created = findReservation(Number(result.lastInsertRowid));
  res.status(201).location(`/api/reservations/${created.id}`).json(created);
});

/**
 * @openapi
 * /api/reservations/{id}:
 *   put:
 *     tags: [Réservations]
 *     summary: Modifier une réservation
 *     description: Remplace toutes les valeurs. Une date passée n'est acceptée que si elle reste inchangée.
 *     parameters:
 *       - { $ref: '#/components/parameters/Id' }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ReservationInput' }
 *     responses:
 *       200:
 *         description: Réservation modifiée
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Reservation' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       409: { $ref: '#/components/responses/Conflict' }
 *       413: { $ref: '#/components/responses/PayloadTooLarge' }
 *       415: { $ref: '#/components/responses/UnsupportedMediaType' }
 *       500: { $ref: '#/components/responses/ServerError' }
 */
reservationsRouter.put('/:id', requireJson, (req, res) => {
  const current = findReservation(parseId(req.params.id));
  const data = validateReservation(req.body);
  checkRules(data, current);

  db.prepare(
    'UPDATE reservations SET excursionId = ?, nomClient = ?, email = ?, date = ?, nbPersonnes = ? WHERE id = ?',
  ).run(data.excursionId, data.nomClient, data.email, data.date, data.nbPersonnes, current.id);

  res.json(findReservation(current.id));
});

/**
 * @openapi
 * /api/reservations/{id}:
 *   delete:
 *     tags: [Réservations]
 *     summary: Supprimer une réservation
 *     description: Supprime définitivement la réservation et libère ses places.
 *     parameters:
 *       - { $ref: '#/components/parameters/Id' }
 *     responses:
 *       204:
 *         description: Réservation supprimée (aucun contenu)
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       500: { $ref: '#/components/responses/ServerError' }
 */
reservationsRouter.delete('/:id', (req, res) => {
  const { id } = findReservation(parseId(req.params.id));
  db.prepare('DELETE FROM reservations WHERE id = ?').run(id);
  res.status(204).end();
});

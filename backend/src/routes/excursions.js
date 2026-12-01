import { Router } from 'express';
import { today } from '../dates.js';
import { db } from '../db.js';
import { HttpError, parseId, requireJson, validateExcursion } from '../validation.js';

export const excursionsRouter = Router();

/** Retourne l'excursion ou lève une erreur 404. */
function findExcursion(id) {
  const excursion = db.prepare('SELECT * FROM excursions WHERE id = ?').get(id);
  if (!excursion) throw new HttpError(404, 'Excursion introuvable');
  return excursion;
}

/**
 * @openapi
 * /api/excursions:
 *   get:
 *     tags: [Excursions]
 *     summary: Liste des excursions
 *     description: Retourne toutes les excursions, triées par identifiant.
 *     responses:
 *       200:
 *         description: Liste des excursions (vide s'il n'y en a aucune)
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Excursion' }
 *       500: { $ref: '#/components/responses/ServerError' }
 */
excursionsRouter.get('/', (req, res) => {
  res.json(db.prepare('SELECT * FROM excursions ORDER BY id').all());
});

/**
 * @openapi
 * /api/excursions/{id}:
 *   get:
 *     tags: [Excursions]
 *     summary: Détail d'une excursion
 *     description: Retourne l'excursion qui correspond à l'identifiant.
 *     parameters:
 *       - { $ref: '#/components/parameters/Id' }
 *     responses:
 *       200:
 *         description: Excursion trouvée
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Excursion' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       500: { $ref: '#/components/responses/ServerError' }
 */
excursionsRouter.get('/:id', (req, res) => {
  res.json(findExcursion(parseId(req.params.id)));
});

/**
 * @openapi
 * /api/excursions:
 *   post:
 *     tags: [Excursions]
 *     summary: Créer une excursion
 *     description: Ajoute une excursion. Tous les champs sont obligatoires.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ExcursionInput' }
 *     responses:
 *       201:
 *         description: Excursion créée (son adresse est dans l'en-tête Location)
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Excursion' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       413: { $ref: '#/components/responses/PayloadTooLarge' }
 *       415: { $ref: '#/components/responses/UnsupportedMediaType' }
 *       500: { $ref: '#/components/responses/ServerError' }
 */
excursionsRouter.post('/', requireJson, (req, res) => {
  const data = validateExcursion(req.body);
  const result = db
    .prepare(
      'INSERT INTO excursions (titre, description, lieu, prix, dureeHeures, placesMax) VALUES (?, ?, ?, ?, ?, ?)',
    )
    .run(data.titre, data.description, data.lieu, data.prix, data.dureeHeures, data.placesMax);

  const created = findExcursion(Number(result.lastInsertRowid));
  res.status(201).location(`/api/excursions/${created.id}`).json(created);
});

/**
 * @openapi
 * /api/excursions/{id}:
 *   put:
 *     tags: [Excursions]
 *     summary: Modifier une excursion
 *     description: Remplace toutes les valeurs de l'excursion. Tous les champs sont obligatoires.
 *     parameters:
 *       - { $ref: '#/components/parameters/Id' }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ExcursionInput' }
 *     responses:
 *       200:
 *         description: Excursion modifiée
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Excursion' }
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       409: { $ref: '#/components/responses/Conflict' }
 *       413: { $ref: '#/components/responses/PayloadTooLarge' }
 *       415: { $ref: '#/components/responses/UnsupportedMediaType' }
 *       500: { $ref: '#/components/responses/ServerError' }
 */
excursionsRouter.put('/:id', requireJson, (req, res) => {
  const { id } = findExcursion(parseId(req.params.id));
  const data = validateExcursion(req.body);

  // R7 : le nombre de places ne peut pas passer sous ce qui est déjà réservé à une date à venir.
  const busiest = db
    .prepare(
      `SELECT date, SUM(nbPersonnes) AS reserved FROM reservations
       WHERE excursionId = ? AND date >= ? GROUP BY date ORDER BY reserved DESC LIMIT 1`,
    )
    .get(id, today());
  if (busiest && data.placesMax < busiest.reserved) {
    throw new HttpError(409, 'Nombre de places trop faible', [
      `${busiest.reserved} place(s) déjà réservée(s) le ${busiest.date}`,
    ]);
  }

  db.prepare(
    'UPDATE excursions SET titre = ?, description = ?, lieu = ?, prix = ?, dureeHeures = ?, placesMax = ? WHERE id = ?',
  ).run(data.titre, data.description, data.lieu, data.prix, data.dureeHeures, data.placesMax, id);

  res.json(findExcursion(id));
});

/**
 * @openapi
 * /api/excursions/{id}:
 *   delete:
 *     tags: [Excursions]
 *     summary: Supprimer une excursion
 *     description: Supprime définitivement l'excursion. Refusé si elle possède des réservations.
 *     parameters:
 *       - { $ref: '#/components/parameters/Id' }
 *     responses:
 *       204:
 *         description: Excursion supprimée (aucun contenu)
 *       400: { $ref: '#/components/responses/BadRequest' }
 *       404: { $ref: '#/components/responses/NotFound' }
 *       409: { $ref: '#/components/responses/Conflict' }
 *       500: { $ref: '#/components/responses/ServerError' }
 */
excursionsRouter.delete('/:id', (req, res) => {
  const { id } = findExcursion(parseId(req.params.id));
  // R6 : une excursion réservée ne peut pas être supprimée.
  const { total } = db.prepare('SELECT COUNT(*) AS total FROM reservations WHERE excursionId = ?').get(id);
  if (total > 0) {
    throw new HttpError(409, 'Suppression impossible', [`Cette excursion possède ${total} réservation(s)`]);
  }
  db.prepare('DELETE FROM excursions WHERE id = ?').run(id);
  res.status(204).end();
});

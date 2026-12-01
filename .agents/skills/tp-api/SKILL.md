---
name: tp-api
description: Créer l'API REST du projet (Node.js, Express, SQLite) avec 2 entités en CRUD complet, documentée avec Swagger UI sur /swagger. Utiliser pour tout travail dans backend/.
---

# API REST + Swagger

Lire les règles et les choix par défaut de `../tp-suivi/SKILL.md`.

## Structure (dans `backend/`)
```
src/server.js          démarrage (PORT depuis l'environnement)
src/app.js             Express, CORS, JSON, routes, Swagger, gestion d'erreurs
src/db.js              node:sqlite, création des tables, données d'exemple
src/validation.js      HttpError, parseId, requireJson, validation des corps
src/routes/excursions.js
src/routes/reservations.js
src/swagger.js         configuration swagger-jsdoc + schémas
```
Dépendances : `express`, `cors`, `swagger-ui-express`, `swagger-jsdoc`. Pas d'ORM. `node:sqlite` demande Node 24 (le même dans l'image Docker) ; il peut afficher un avertissement « experimental ».

## Modèle (à confirmer)
- `Excursion` : id, titre, description, lieu, prix (≥ 0), dureeHeures (> 0), placesMax (≥ 1)
- `Reservation` : id, excursionId (clé étrangère), nomClient, email, date, nbPersonnes (≥ 1)

## Endpoints, pour chaque entité
`GET /api/x`, `GET /api/x/:id`, `POST /api/x`, `PUT /api/x/:id`, `DELETE /api/x/:id`.

Codes : 200, 201 (création), 204 (suppression), 400 (validation), 404 (introuvable), 409 (conflit, ex. suppression d'une excursion réservée ou plus de places), 413 et 415 (routes avec corps), 500.

Règles de gestion des réservations : `docs/conception.md` du projet (R1 à R7).

- Valider les entrées côté serveur, même si Angular valide déjà.
- Requêtes SQL **paramétrées** uniquement.
- Format d'erreur unique : `{ "message": "...", "details": [] }`.

## Documentation (exigée pour chaque endpoint)
Un bloc `@openapi` au-dessus de chaque route : `summary`, `description`, `parameters`, `requestBody` (POST/PUT) et **tous** les codes de réponse avec leur schéma. Schémas partagés dans `components.schemas`, avec des exemples. UI sur `/swagger`.

Si le bonus Guards/Interceptors est retenu : ajouter `POST /api/auth/login` (comptes de démonstration, secret lu dans `.env`, jeton signé), protéger les écritures, déclarer `bearerAuth` et documenter 401/403. Ne le faire qu'après le CRUD.

## Vérification avant de dire « fini »
1. Démarrer l'API et tester les 5 opérations de chaque entité avec `curl`, y compris un cas 400 et un cas 404. Montrer les codes obtenus.
2. Ouvrir `/swagger` dans le navigateur, exécuter un « Try it out ».
3. Comparer la liste des routes à celle de Swagger : aucune absente.
4. Enregistrer la capture dans `docs/swagger.png` et l'insérer dans le README (si la capture ne peut pas être enregistrée en fichier, demander à l'étudiant de la faire).
5. Expliquer et questionner (règle 3).

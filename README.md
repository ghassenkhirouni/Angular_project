# Excursions et réservations touristiques à Djerba

Projet individuel du module Développement Angular : une application Angular connectée à une API REST pour gérer des excursions et leurs réservations.

## État d'avancement

| Partie | État |
|---|---|
| Conception ([cahier des charges](docs/cahier-des-charges.md), [conception](docs/conception.md), [maquettes](docs/maquettes.md)) | version de travail |
| API des excursions et Swagger | réalisée |
| API des réservations | à faire |
| Application Angular et tests | à faire |
| Docker | à faire |

## Prérequis

- Node.js 24 ou plus récent (l'API utilise `node:sqlite`)
- npm

## Lancer l'API

```bash
cd backend
npm ci
npm start
```

| Adresse | Contenu |
|---|---|
| http://localhost:5000/swagger | documentation Swagger UI |
| http://localhost:5000/api/excursions | liste des excursions |

Au premier lancement, la base `backend/data/app.db` est créée avec trois excursions d'exemple (prix fictifs). `npm run dev` redémarre l'API à chaque modification du code.

Variables d'environnement facultatives : `PORT` (5000), `DB_PATH`, `CORS_ORIGIN` (`http://localhost:4200`).

## Structure

- `backend/` : API REST (Express, SQLite)
- `frontend/` : application Angular (à venir)
- `docs/` : analyse et conception
- `rapport/`, `presentation/` : livrables de fin de projet

## Sources et assistance

- Bibliothèques : [Express](https://expressjs.com/), [cors](https://github.com/expressjs/cors), [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc), [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express).
- Assistant IA (Claude Code) : organisation du projet, premières versions de l'API des excursions et des documents de conception, essais de l'API.
- Skills tierces installées pour l'assistant : [angular/skills](https://github.com/angular/skills) et [docker/skills](https://github.com/docker/skills).

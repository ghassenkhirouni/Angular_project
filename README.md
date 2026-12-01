# Excursions et réservations touristiques à Djerba

Projet individuel du module Développement Angular : une application Angular connectée à une API REST documentée avec Swagger UI, pour gérer des excursions et leurs réservations.

## Prérequis

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (ou Docker Engine) avec Docker Compose v2, démarré
- Les ports **4200** et **5000** libres
- Une connexion Internet au premier lancement (téléchargement des images et des paquets)

Aucun fichier `.env` n'est nécessaire.

## Lancement

```bash
docker compose up --build
```

| Adresse | Contenu |
|---|---|
| http://localhost:4200 | application |
| http://localhost:5000/swagger | documentation Swagger UI |
| http://localhost:5000/api/excursions | API |

Arrêt : `Ctrl+C`, puis `docker compose down`. Les données restent dans le volume `donnees`.

Pour changer un port, copiez `.env.example` en `.env`. Si vous changez le port de l'application, adaptez aussi `CORS_ORIGIN`.

## Fonctionnalités

- Liste des excursions avec recherche (sans tenir compte des accents), détail, création, modification, suppression
- Liste des réservations, création, modification, suppression
- Contrôles métier : date non passée, places disponibles par date, suppression impossible d'une excursion réservée
- Messages d'erreur clairs, états « chargement » et « vide », bouton « Réessayer »

## Technologies et architecture

Angular 22 · Node.js 24 · Express 5 · SQLite (`node:sqlite`) · Swagger UI · Vitest · Docker et Nginx

```mermaid
flowchart LR
  U[Navigateur] --> N[Nginx : fichiers Angular]
  N -->|/api| A[API Express]
  A --> D[(SQLite, volume Docker)]
  A --> S[Swagger UI]
```

## Documentation de l'API

![Capture de Swagger UI](docs/swagger.png)

## Principes Angular : où les trouver

Les chemins partent de `frontend/src/app/`.

| Principe | Fichier |
|---|---|
| Composant réutilisable, entrée `input()` et sorties `output()` (formes actuelles de `@Input` / `@Output`) | `excursions/excursion-card.ts`, utilisé par `excursions/excursion-list.ts` |
| `@if`, `@for` (avec `track`), `@empty` | `excursions/excursion-list.ts`, `reservations/reservation-list.ts` |
| Pipe personnalisé | `shared/duree.pipe.ts` |
| Services et injection de dépendances | `core/excursion.service.ts`, `core/reservation.service.ts` |
| Routage et paramètres de route | `app.routes.ts`, `excursions/excursion-detail.ts` |
| Formulaires réactifs | `excursions/excursion-form.ts`, `reservations/reservation-form.ts` |
| Validateurs personnalisés (champ et formulaire) | `shared/validators.ts` |
| HttpClient, CRUD complet | les deux services de `core/` |
| Gestion d'état avec Signals (`signal`, `computed`) | services de `core/`, `excursions/excursion-list.ts` |
| Tests unitaires de services, composants, pipe et validateurs | fichiers `*.spec.ts` |

Les guards et les interceptors (bonus) ne sont pas réalisés.

## Développement sans Docker

Node.js 24 ou plus récent est nécessaire. Dans un premier terminal :

```bash
cd backend
npm ci
npm start
```

Dans un second terminal :

```bash
cd frontend
npm ci
npm start
```

Le proxy Angular (`frontend/proxy.conf.json`) redirige `/api` vers le port 5000.

## Tests

```bash
cd frontend
npm test -- --watch=false
```

## Structure du dépôt

```
backend/        API Express et son Dockerfile
frontend/       application Angular, Nginx et son Dockerfile
docs/           cahier des charges, conception, maquettes, captures
rapport/        rapport (PDF et source HTML)
presentation/   support de soutenance (PDF et source HTML)
docker-compose.yml, .env.example
```

Documents : [cahier des charges](docs/cahier-des-charges.md) · [conception](docs/conception.md) · [maquettes](docs/maquettes.md)

## Limites connues

- Pas d'authentification : toute personne qui accède à l'application peut tout modifier et lire les réservations. N'utiliser que des données fictives.
- Pas de pagination.
- SQLite convient à une seule instance de l'API.

## Sources et assistance

- Documentation et bibliothèques : [Angular](https://angular.dev), [Express](https://expressjs.com/), [cors](https://github.com/expressjs/cors), [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc), [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express), [Node.js `node:sqlite`](https://nodejs.org/api/sqlite.html), [Docker](https://docs.docker.com/).
- **Assistant IA (Claude Code)** : il a écrit la majeure partie du code, des tests, de la configuration Docker et des documents, puis a exécuté les vérifications.
- Skills tierces utilisées par l'assistant : [angular/skills](https://github.com/angular/skills) et [docker/skills](https://github.com/docker/skills).
- Les données d'exemple (excursions, prix, clients) sont fictives.

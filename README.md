# Visit Tunisia — excursions et réservations à Djerba

**Visit Tunisia** fait découvrir la Tunisie (carte, sites, gastronomie, agenda, infos pratiques). **Djerba** en est une destination : une fois à Djerba, un menu dédié donne accès aux excursions, aux réservations et à l'estimation du budget.

Projet individuel du module Développement Angular (IGL3, 2026/2027) : une application Angular connectée à une API REST documentée avec Swagger UI, pour gérer des excursions et leurs réservations.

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

**Découvrir puis réserver**

- Carte de la Tunisie (`/carte`) : choisir Djerba affiche les excursions à réserver ; chaque point rouge ouvre photos, vidéo éventuelle et les excursions liées à ce lieu
- Une page par destination de la carte (`/destinations/:id`, par exemple `/destinations/kairouan`) : descriptif, carte des lieux, photos avec leur auteur, conseils de voyage ; elle propose les excursions réservables qui citent un de ses lieux (à Djerba, pour l'instant)
- Page Djerba avec réservation, assistant d'estimation du budget (`/budget-djerba`, prix indicatifs)
- Pages sur la Tunisie : accueil, sites à visiter et favoris, gastronomie, agenda, infos pratiques, contact (démonstration : rien n'est envoyé)

**Gérer**

- Liste des excursions avec recherche (sans tenir compte des accents), détail, création, modification, suppression
- Liste des réservations, création, modification, suppression
- Contrôles métier : date non passée, places disponibles par date, suppression impossible d'une excursion réservée
- Messages d'erreur clairs, états « chargement » et « vide », bouton « Réessayer »

## Technologies et architecture

Angular 22 · Leaflet · Node.js 24 · Express 5 · SQLite (`node:sqlite`) · Swagger UI · Vitest · Docker et Nginx

La carte, la plupart des photos et les polices viennent d'Internet : une connexion est nécessaire pour les afficher.

```mermaid
flowchart LR
  U[Navigateur] --> N[Nginx : fichiers Angular]
  N -->|/api| A[API Express]
  A --> D[(SQLite, volume Docker)]
  A --> S[Swagger UI]
```

![Carte et réservation](docs/captures/carte.png)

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
| Routage, paramètres de route, routes enfants | `app.routes.ts`, `page-shell.ts`, `excursions/excursion-detail.ts` |
| Formulaires réactifs | `excursions/excursion-form.ts`, `reservations/reservation-form.ts` |
| Validateurs personnalisés (champ et formulaire) | `shared/validators.ts` |
| HttpClient, CRUD complet | les deux services de `core/` |
| Gestion d'état avec Signals (`signal`, `computed`) | services de `core/`, `excursions/excursion-list.ts` |
| Tests unitaires de services, composants, pipe, validateurs et liaison carte-réservation | fichiers `*.spec.ts` |
| **Bonus** : intercepteur HTTP (gestion centralisée des erreurs) | `core/http-error.interceptor.ts`, déclaré dans `app.config.ts` |
| **Bonus** : guards (identifiant valide ; confirmation avant de quitter un formulaire modifié) | `core/guards.ts`, utilisés dans `app.routes.ts` |
| Lien entre la carte et les réservations | `tourisme/core/point-excursions.ts`, `tourisme/shared/point-dialog.ts` |

Bonus partiel : il n'y a pas d'authentification, donc ni guard de rôle ni jeton ajouté aux requêtes.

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
  src/app/excursions, reservations   gestion (CRUD)
  src/app/tourisme                   carte, Djerba, budget et pages de découverte
docs/           cahier des charges, conception, maquettes, captures
rapport/        rapport (PDF et source HTML)
presentation/   support de soutenance (PDF et source HTML)
.agents/        skills des assistants de code (voir .agents/README.md)
docker-compose.yml, .env.example
```

Documents : [cahier des charges](docs/cahier-des-charges.md) · [conception](docs/conception.md) · [maquettes](docs/maquettes.md)

## Limites connues

- Pas d'authentification : toute personne qui accède à l'application peut tout modifier et lire les réservations. N'utiliser que des données fictives.
- Pas de pagination.
- Les pages de découverte ont leurs contenus dans le code (`tourisme/core/`), pas dans l'API.
- Les coordonnées des lieux des destinations autres que Djerba sont approximatives, et seules les excursions de Djerba existent dans les données d'exemple.
- Un point de la carte est relié à une excursion par son lieu ou par le texte de l'excursion.
- Sur l'accueil, la liste des sites et la page Djerba, l'auteur de chaque photo n'est pas encore affiché (à ajouter pour respecter les licences).
- La provenance et les droits des photos locales de `public/images/gastronomie/` restent à préciser.
- SQLite convient à une seule instance de l'API.

## Sources et assistance

- **Pages de découverte** : reprises d'un prototype antérieur du même auteur, [visit_tunisia](https://github.com/ghassenkhirouni/visit_tunisia), écrit lui aussi avec l'aide d'un assistant IA.
- Carte : [Leaflet](https://leafletjs.com/) et fond © contributeurs [OpenStreetMap](https://www.openstreetmap.org/copyright). Photos et vidéo des lieux : [Wikimedia Commons](https://commons.wikimedia.org/) (licences libres ; auteur affiché dans la fenêtre de chaque point). Polices : Google Fonts (Inter, Playfair Display).
- Photos de gastronomie du dossier local : ajoutées par l'auteur, provenance à préciser.
- Documentation et bibliothèques : [Angular](https://angular.dev), [Express](https://expressjs.com/), [cors](https://github.com/expressjs/cors), [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc), [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express), [Node.js `node:sqlite`](https://nodejs.org/api/sqlite.html), [Docker](https://docs.docker.com/).
- **Assistant IA (Claude Code)** : il a écrit la majeure partie du code, des tests, de la configuration Docker et des documents, puis a exécuté les vérifications.
- Skills tierces utilisées par l'assistant : [angular/skills](https://github.com/angular/skills) et [docker/skills](https://github.com/docker/skills). Elles sont copiées avec les skills propres au projet dans [`.agents/`](.agents/README.md).
- Les données d'exemple (excursions, prix, clients) et le barème du budget sont fictifs ou indicatifs.

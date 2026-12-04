# Conception

> Les règles et les choix ci-dessous sont ceux appliqués dans le code.

## 1. Architecture

```mermaid
flowchart LR
  U[Navigateur] --> F[Frontend Angular servi par Nginx]
  F -->|/api| A[API Node.js et Express]
  A --> D[(SQLite)]
  A --> S[Swagger UI /swagger]
```

En développement, le proxy Angular redirige `/api` vers `http://localhost:5000`. Avec Docker, Nginx assure cette redirection.

## 2. Modèle de données

```mermaid
erDiagram
  EXCURSION ||--o{ RESERVATION : "reçoit"
  EXCURSION {
    int id PK
    string titre
    string description
    string lieu
    real prix "TND par personne"
    real dureeHeures
    int placesMax "par date"
  }
  RESERVATION {
    int id PK
    int excursionId FK
    string nomClient
    string email
    string date "AAAA-MM-JJ"
    int nbPersonnes
  }
```

## 3. Règles de gestion des réservations 

| N° | Règle | Réponse de l'API si elle n'est pas respectée |
|---|---|---|
| R1 | L'excursion indiquée existe | 400 |
| R2 | `nomClient` : 2 à 100 caractères ; `email` au bon format | 400 |
| R3 | `date` est une date réelle, au format `AAAA-MM-JJ`, aujourd'hui ou plus tard (heure de Tunis). En modification, une date passée est acceptée si elle ne change pas | 400 |
| R4 | `nbPersonnes` est un entier d'au moins 1 | 400 |
| R5 | Pour une excursion et une date, la somme des personnes ne dépasse pas `placesMax` | 409 |
| R6 | Une excursion qui a des réservations ne peut pas être supprimée | 409 |
| R7 | `placesMax` ne peut pas descendre sous le nombre de places déjà réservées à une date à venir | 409 |

Pour R5, la modification d'une réservation ne doit pas compter ses propres places deux fois.

R6 et R7 s'appliquent aux routes `DELETE` et `PUT` des excursions.

## 4. API

Format d'erreur commun : `{ "message": "...", "details": [] }`.

| Méthode | Adresse | Rôle | Codes | État |
|---|---|---|---|---|
| GET | `/api/excursions` | Liste | 200, 500 | Réalisé |
| GET | `/api/excursions/{id}` | Détail | 200, 400, 404, 500 | Réalisé |
| POST | `/api/excursions` | Création | 201, 400, 413, 415, 500 | Réalisé |
| PUT | `/api/excursions/{id}` | Modification | 200, 400, 404, 409, 413, 415, 500 | Réalisé |
| DELETE | `/api/excursions/{id}` | Suppression | 204, 400, 404, 409, 500 | Réalisé |
| GET | `/api/reservations` | Liste | 200, 500 | Réalisé |
| GET | `/api/reservations/{id}` | Détail | 200, 400, 404, 500 | Réalisé |
| POST | `/api/reservations` | Création | 201, 400, 409, 413, 415, 500 | Réalisé |
| PUT | `/api/reservations/{id}` | Modification | 200, 400, 404, 409, 413, 415, 500 | Réalisé |
| DELETE | `/api/reservations/{id}` | Suppression | 204, 400, 404, 500 | Réalisé |

## 5. Frontend

| Route | Page |
|---|---|
| `/` | accueil de découverte |
| `/carte` | carte de la Tunisie, réservation quand Djerba est choisie |
| `/destinations/djerba` | page Djerba avec réservation |
| `/destinations/:id` | page d'une autre destination de la carte (déclarée **après** `djerba`) |
| `/budget-djerba` | assistant budget |
| `/sites`, `/sites/:id`, `/gastronomie`, `/agenda`, `/infos`, `/contact`, `/mon-voyage` | pages de découverte |
| `/excursions` | liste et recherche |
| `/excursions/:id` | détail |
| `/excursions/nouvelle` | formulaire de création (déclarée **avant** `:id`) |
| `/excursions/:id/modifier` | formulaire de modification |
| `/reservations` | liste |
| `/reservations/nouvelle` et `/reservations/:id/modifier` | formulaire |
| `**` | page introuvable |

| Élément | Responsabilité |
|---|---|
| `ExcursionService`, `ReservationService` | appels HttpClient et état avec Signals |
| `ExcursionList` | page : charge et filtre les excursions |
| `ExcursionCard` | affiche une excursion reçue en entrée et émet les actions en sortie |
| `ExcursionForm`, `ReservationForm` | formulaires réactifs |
| `DureePipe` | `2.5` devient `2 h 30` |
| `dateNonPassee`, `placesDisponibles` | validateurs personnalisés |

### De la carte à la réservation

```mermaid
flowchart LR
  C[Carte : choisir Djerba] --> L[Liste des excursions]
  P[Point rouge] --> F[excursionsDuPoint] --> L
  L -->|Réserver, excursionId| R[Formulaire de réservation]
```

## 6. Choix techniques

| Choix | Raison |
|---|---|
| Express | peu de fichiers et même langage de base que le frontend |
| SQLite avec `node:sqlite` | base relationnelle sans serveur ni conteneur supplémentaire ; demande Node.js 24 |
| Requêtes paramétrées | empêchent l'injection SQL |
| Validation côté API | l'API peut être appelée sans passer par l'interface |

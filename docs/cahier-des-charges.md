# Cahier des charges

> Version de travail (proposition à relire et à ajuster).

## 1. Contexte et objectif

Djerba est une destination touristique qui propose de nombreuses excursions. L'application permet de **présenter les excursions** et de **gérer les réservations** : consulter le catalogue, réserver des places à une date donnée et administrer les données.

## 2. Acteurs

| Acteur | Besoins |
|---|---|
| Visiteur | Consulter les excursions, voir un détail, réserver des places |
| Administrateur | Gérer les excursions et les réservations |

La distinction entre les deux acteurs repose sur l'authentification, non réalisée (voir F8). Sans elle, toutes les actions sont ouvertes : à utiliser uniquement avec des données fictives.

## 3. Besoins fonctionnels

| Réf. | Besoin | Priorité |
|---|---|---|
| F1 | Afficher la liste des excursions, avec recherche par titre ou lieu | Obligatoire |
| F2 | Afficher le détail d'une excursion à partir de son identifiant | Obligatoire |
| F3 | Créer, modifier et supprimer une excursion | Obligatoire |
| F4 | Afficher la liste des réservations et le détail d'une réservation | Obligatoire |
| F5 | Créer, modifier et supprimer une réservation | Obligatoire |
| F6 | Refuser une réservation à une date passée ou qui dépasse les places disponibles | Obligatoire |
| F7 | Afficher des messages clairs en cas d'erreur de saisie ou de serveur | Obligatoire |
| F8 | Connexion administrateur, pages protégées, jeton ajouté aux requêtes | Bonus, non réalisé |
| F11 | Intercepteur HTTP des erreurs, guard d'identifiant valide, guard de sortie d'un formulaire modifié | Bonus, réalisé (sans authentification) |
| F9 | Carte de la Tunisie avec Djerba, réservation depuis la carte, estimation du budget d'un séjour | Réalisé (complément) |
| F10 | Une page par destination de la carte (lieux, photos avec auteur, conseils de voyage) ; menu « Djerba » regroupant excursions, réservations et budget | Réalisé (complément) |

## 4. Besoins non fonctionnels

- Le projet démarre avec la seule commande `docker compose up --build`.
- L'API est documentée avec Swagger UI sur `/swagger`.
- L'interface est en français et utilisable sur téléphone.
- Les données sont validées dans l'interface **et** dans l'API.
- Les réservations contiennent des noms et des adresses e-mail : n'utiliser que des données fictives.
- Aucun secret dans le dépôt.

## 5. Hors périmètre

Paiement en ligne, envoi d'e-mails, application mobile native.

## 6. Principes Angular et besoins concernés

| Principe exigé | Où il sera utilisé |
|---|---|
| Composants et communication entrée/sortie | Carte d'excursion dans la liste (F1) |
| `@if` / `@for` | Listes, états vide, chargement et erreur (F1, F4, F7) |
| Pipe personnalisé | Affichage de la durée (F1, F2) |
| Services et injection de dépendances | Accès aux excursions et aux réservations (F1 à F5) |
| Routage avec paramètre | Détail `excursions/:id` (F2) |
| Formulaires réactifs et validateur personnalisé | Saisie d'une réservation (F5, F6) |
| HttpClient, CRUD complet | F3 à F5 |
| Signals | État des listes dans les services |
| Tests unitaires | Service des excursions et carte d'excursion |

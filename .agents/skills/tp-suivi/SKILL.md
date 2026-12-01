---
name: tp-suivi
description: Chef d'orchestre du projet Angular individuel (API REST + Swagger + Docker + GitHub). Utiliser pour savoir où en est le projet, quoi faire ensuite, « continue le projet », « fais le travail », ou vérifier la conformité avec les exigences du professeur.
---

# Suivi du projet Angular

Exigences officielles : `references/cahier-des-charges.md` (à relire avant toute décision).

## Règles de travail (valables pour toutes les skills `tp-*`)

1. **Rester simple.** C'est un projet universitaire défendu à l'oral : le moins de pièces possible pour couvrir l'exigence. Demander avant d'ajouter un extra.
2. **Une fonctionnalité à la fois** : issue → branche → code → vérification → explication → commit → Pull Request.
3. **L'étudiant doit comprendre.** Après chaque fonctionnalité, expliquer en 5 à 10 lignes (quels fichiers, quel concept Angular, pourquoi ce choix) et poser 2 questions de vérification. Attendre les réponses avant le commit.
4. **Historique Git honnête.** Ne jamais antidater un commit, modifier des dates, simuler une activité ou créer des commits vides. La régularité se construit à partir d'aujourd'hui.
5. **Sources citées.** Tenir à jour la section « Sources et assistance » du README (bibliothèques, médias, tutoriels, assistant IA et ce qu'il a fait).
6. **Actions visibles par d'autres** (push, Pull Request, merge, création de dépôt ou d'issue, invitation) : dire ce qui va être fait et attendre un oui.
7. **Ne pas annoncer « terminé » sans preuve** : build, tests ou `docker compose up` réellement exécutés, avec leur résultat.
8. Ne pas écraser les modifications non commitées de l'étudiant (`git status` avant de commencer).

## Skills importées et priorité

Ordre de priorité : **cahier des charges du professeur > skills `tp-*` > skills importées** (voir `../SOURCES.md`).

| Étape | Skill importée à consulter |
|---|---|
| Frontend et tests | `angular-developer` |
| Docker | `docker-project-foundations`, `docker-build-strategies`, `docker-compose-patterns` |
| Avant toute commande Docker destructive | `docker-destructive-guardrails` |

Conflits connus, à résoudre en faveur du professeur :
- `angular-developer` préfère les Signal Forms (v22+) → utiliser les **formulaires réactifs**.
- `angular-developer` propose `resource`/`httpResource` → le CRUD passe par **HttpClient**.
- Les skills Docker préfèrent `compose.yaml` → le fichier s'appelle **`docker-compose.yml`**.
- Les skills Docker proposent des raffinements (cache BuildKit, sidecar, override, watch) → ne rien ajouter sans besoin (règle 1).

## État du projet

- Réalisé : API (2 entités) et Swagger, application Angular avec tests, fichiers Docker, README, rapport et présentation, carte et pages de découverte.
- À vérifier après chaque changement important : `npm test` et `docker compose up --build` depuis un clone neuf. L'état réel se contrôle avec l'audit et l'historique Git, pas avec cette liste.
- L'auteur doit pouvoir expliquer chaque branche avant son push et sa Pull Request.
- Branches empilées, à fusionner dans l'ordre avec « Create a merge commit » : api-excursions, api-reservations, frontend-socle, front-excursions, front-reservations, docker, livrables, integration-prototype (la dernière seulement si la reprise du prototype est acceptée).
- Reste à faire : organisation GitHub, Pull Requests, Kanban et issues, zones à compléter du rapport, auteurs des photos hors de la fenêtre des points, droits des photos de gastronomie.
- Bonus (guards, interceptors) non réalisés.

## Procédure

1. Lancer l'audit sur le dépôt du projet :
   `node .agents/skills/tp-suivi/scripts/audit.mjs .` (depuis la racine du dépôt)
   L'audit cherche des fichiers et des motifs dans le code : un ✅ signifie « présent », pas « correct ». Confirmer par lecture et exécution.
2. Présenter les manques dans l'ordre des étapes ci-dessous.
3. Proposer **une seule** prochaine étape et la skill à utiliser.

## Étapes

| # | Étape | Skill | Fini quand |
|---|---|---|---|
| 0 | Sujet validé par le prof (unique) | — | réponse du prof |
| 1 | Compte, organisation, dépôt, Kanban, issues | `tp-github` | tableau et issues créés |
| 2 | API Express + Swagger, 2 entités CRUD | `tp-api` | `/swagger` complet, CRUD testé |
| 3 | Fonctionnalités Angular obligatoires, puis bonus | `tp-angular` | CRUD depuis l'interface |
| 4 | Tests d'un service et d'un composant (au fil de l'étape 3) | `tp-tests` | `npm test` passe |
| 5 | Docker (commencer tôt, dès que l'API répond) | `tp-docker` | `docker compose up --build` depuis un clone neuf |
| 6 | README, rapport PDF, présentation | `tp-livrables` | livrables dans le dépôt |
| 7 | Préparation orale | `tp-soutenance` | l'étudiant explique chaque principe sans aide |

## Choix du projet

- **Sujet** : « Gestion des excursions et réservations touristiques à Djerba », validé par le professeur.
- **Entités** : `Excursion` (1) → (N) `Reservation`.
- **API** : Node.js + Express en JavaScript. **Base** : SQLite via `node:sqlite` (pas de conteneur supplémentaire).
- **Ports** : application `http://localhost:4200`, Swagger `http://localhost:5000/swagger`.
- **Pages de découverte** (`frontend/src/app/tourisme/`) : issues d'un prototype antérieur du même auteur, comme indiqué dans le README.

Noter ici tout changement décidé, pour que les autres skills restent cohérentes.

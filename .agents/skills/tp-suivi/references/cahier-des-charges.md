# Cahier des charges (annonce du professeur, résumé fidèle)

Module Développement Angular. Application web Angular **individuelle**, connectée à une API REST documentée avec Swagger UI, déployée avec Docker.

## 1. Organisation
- Strictement individuel ; deux étudiants ne peuvent pas avoir le même sujet.
- Un sujet qui ne couvre pas les principes obligatoires est refusé.
- Exemples : bibliothèque, réservation de salles, e-commerce simplifié, stock, événements, formations.

## 2. Principes Angular
Obligatoires :
- Composants réutilisables, communication `@Input` / `@Output`
- Directives structurelles (`*ngIf`/`*ngFor` ou `@if`/`@for`) et **au moins un pipe personnalisé**
- Services et injection de dépendances (logique métier et accès aux données)
- Routage : navigation, **paramètres de route**
- Formulaires réactifs avec validation, **dont un validateur personnalisé**
- HttpClient : consommation de **votre** API, **CRUD complet**
- Gestion d'état : au minimum services + Signals
- **Tests unitaires d'au moins un service et un composant**

Bonus valorisés : Guards (authentification / rôles), Interceptors (token, gestion centralisée des erreurs).

## 3. API REST et Swagger
- Technologie au choix (ASP.NET Core, Node/Express, Spring Boot…).
- Swagger UI sur `/swagger` ou `/api-docs`.
- **Chaque endpoint** : description, paramètres, corps de requête, codes de réponse.
- Minimum **2 entités avec CRUD complet**.
- **Capture de Swagger UI dans README.md**.

## 4. Docker
- Tout démarre avec la seule commande `docker compose up --build`.
- Dockerfile frontend **multi-étapes (Node puis Nginx)** ; Dockerfile API ; `docker-compose.yml` (frontend, API, base si utilisée) ; `.dockerignore` ; `.env.example` (**aucun secret dans le dépôt**).
- README : prérequis, commande de lancement, URL d'accès.

## 5. GitHub
- Organisation du cours : https://github.com/Angluar-ICE4 (orthographe telle que fournie).
- Dépôt : `nom-prenom-projet-angular` (ex. `benali-sarra-gestion-biblio`).
- Structure : `README.md`, `docker-compose.yml`, `.env.example`, `frontend/` (+ Dockerfile), `backend/` (+ Dockerfile), `docs/`, `rapport/`, `presentation/`.
- Une branche par fonctionnalité (`feature/...`), commits réguliers et clairs, Pull Requests, pas de commit massif avant la remise.
- Ordre : envoyer son identifiant GitHub via Classroom → recevoir l'invitation → l'accepter → créer le dépôt → ajouter le prof comme collaborateur.

## 6. Kanban GitHub Projects
- Nom : `Suivi du projet - [Nom du projet]`.
- Colonnes : 📌 Backlog, 📝 À faire, 🔄 En cours, 👀 En revue, ✅ Terminé.
- Chaque tâche = une Issue (responsable, description, date limite, état).
- Tâches types : cahier des charges, maquettes, conception, développement, tests, conteneurisation, rapport, soutenance.

## 7. Livrables
Dépôt complet ; application lancée par `docker compose up --build` ; rapport PDF ; support de présentation ; soutenance individuelle avec démonstration.

## 8. Évaluation
Principes obligatoires ; bonus ; qualité du code et de l'architecture ; Swagger ; Docker (doit démarrer sur la machine du prof) ; Kanban/Issues/PR ; **régularité des commits sur le semestre** ; README, rapport, soutenance ; **maîtrise personnelle du code**.

Plagiat : tout code copié d'un autre étudiant **ou généré sans compréhension** est sanctionné. Les sources externes sont citées dans le README.

> L'annonce ne donne ni date de remise ni règle précise sur l'usage de l'IA : à demander au professeur.

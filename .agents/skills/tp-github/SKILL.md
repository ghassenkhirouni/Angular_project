---
name: tp-github
description: Organisation GitHub du projet Angular - dépôt nom-prenom-projet-angular, structure des dossiers, Kanban GitHub Projects, issues, branches feature/, commits et Pull Requests. Utiliser pour préparer le dépôt, démarrer une fonctionnalité, commiter ou ouvrir une PR.
---

# GitHub et suivi

Lire d'abord les règles de `../tp-suivi/SKILL.md`.

## Ce que l'étudiant fait lui-même (ne pas le faire à sa place)
1. Envoyer son identifiant GitHub via Classroom.
2. Accepter l'invitation et rejoindre l'organisation `Angluar-ICE4`.
3. Se connecter à GitHub (mot de passe, 2FA).
4. Ajouter le professeur comme collaborateur.

`gh` n'est pas forcément installé : vérifier avec `gh --version`. Sinon, fournir le texte des issues et les clics à faire dans l'interface web.

## Mise en place du dépôt
- Nom : `nom-prenom-projet-angular` (demander l'orthographe voulue).
- Structure : `README.md`, `docker-compose.yml`, `.env.example`, `.gitignore`, `frontend/`, `backend/`, `docs/`, `rapport/`, `presentation/`. Git ne garde pas les dossiers vides : y mettre un court `README.md`.
- `.gitignore` : `node_modules/`, `dist/`, `.angular/`, `.env`, fichiers SQLite.
- Le dépôt Git doit être le dossier du projet lui-même. Vérifier `git rev-parse --show-toplevel` avant tout `git add` (le dossier personnel de cette machine est lui aussi un dépôt Git).

## Reprise du code existant (`visit-tunis/`)
L'import ne doit pas ressembler à un travail fait sur le semestre :
- dire clairement dans le premier message de commit et dans le README qu'il s'agit d'un prototype existant, avec un lien vers son dépôt d'origine ;
- importer par modules (squelette, puis carte, Djerba, budget…), chacun sur sa branche, après que l'étudiant l'a relu et peut l'expliquer ;
- ne retirer que ce qu'il ne veut pas défendre ;
- conseiller de prévenir le professeur de ce point de départ et de l'aide IA.

## Kanban
Projet `Suivi du projet - [Nom du projet]`, champ Status avec : 📌 Backlog, 📝 À faire, 🔄 En cours, 👀 En revue, ✅ Terminé. Ajouter un champ « Date limite » de type Date.

Chaque issue : titre, responsable (l'étudiant), description, critères d'acceptation, date limite, statut. Couvrir : cahier des charges, maquettes, conception (modèle de données + endpoints), une issue par fonctionnalité, tests, conteneurisation, rapport, soutenance. Demander la date de remise avant de proposer des échéances, et ne pas les inventer.

## Cycle d'une fonctionnalité
```bash
git switch main
git pull
git switch -c feature/nom-court
```
Petits commits au format `type(portée): message` (`feat`, `fix`, `test`, `docs`, `chore`). Avant chaque commit : `git status`, `git diff`, aucun secret, build OK.

PR : titre clair, description (quoi, pourquoi, comment tester), `Closes #N`. L'étudiant relit le diff et fait lui-même le merge. Carte : En cours → En revue → Terminé.

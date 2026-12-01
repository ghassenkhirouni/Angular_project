# Skills des assistants de code

Une *skill* est un dossier avec un fichier `SKILL.md` : des instructions qu'un assistant de code lit pour une tâche donnée. Elles ne font pas partie de l'application et ne sont pas nécessaires pour la lancer.

## Skills du projet

| Skill | Quand l'utiliser |
|---|---|
| [tp-suivi](skills/tp-suivi/SKILL.md) | Point d'entrée : exigences, état, audit, prochaine étape |
| [tp-github](skills/tp-github/SKILL.md) | Dépôt, Kanban, issues, branches, Pull Requests |
| [tp-api](skills/tp-api/SKILL.md) | API Express, SQLite et Swagger |
| [tp-angular](skills/tp-angular/SKILL.md) | Frontend Angular et principes exigés |
| [tp-tests](skills/tp-tests/SKILL.md) | Tests unitaires |
| [tp-docker](skills/tp-docker/SKILL.md) | Docker et vérification du démarrage |
| [tp-livrables](skills/tp-livrables/SKILL.md) | README, rapport, présentation |
| [tp-soutenance](skills/tp-soutenance/SKILL.md) | Révision et entraînement à la soutenance |

## Skills tierces

| Skill | Quand l'utiliser |
|---|---|
| [angular-developer](skills/angular-developer/SKILL.md) | Bonnes pratiques Angular |
| [docker-project-foundations](skills/docker-project-foundations/SKILL.md) | Mise en place de Docker |
| [docker-build-strategies](skills/docker-build-strategies/SKILL.md) | Écriture des Dockerfiles |
| [docker-compose-patterns](skills/docker-compose-patterns/SKILL.md) | Docker Compose |
| [docker-destructive-guardrails](skills/docker-destructive-guardrails/SKILL.md) | Avant toute commande Docker qui supprime des données |

Origine, versions et licences : [SOURCES.md](skills/SOURCES.md). Les dossiers `scripts/` et `agents/` des skills Docker n'ont pas été copiés ; les passages qui les mentionnent ne s'appliquent donc pas.

**Priorité en cas de conflit :** exigences du professeur, puis skills `tp-*`, puis skills tierces. Par exemple, ce projet utilise les formulaires réactifs et `docker-compose.yml`.

## Audit des exigences

Depuis la racine du dépôt :

```bash
node .agents/skills/tp-suivi/scripts/audit.mjs .
```

Il cherche des fichiers et des motifs dans le code : un résultat positif signifie « présent », pas « correct ».

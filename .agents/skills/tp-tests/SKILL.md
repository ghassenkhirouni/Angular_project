---
name: tp-tests
description: Écrire et exécuter les tests unitaires Angular exigés (au moins un service et un composant). Utiliser pour configurer le lanceur de tests, écrire des fichiers .spec.ts ou corriger des tests qui échouent.
---

# Tests unitaires

## Mise en place
Le projet a été généré avec `--skip-tests`. Vérifier dans `angular.json` qu'une cible `test` existe et dans `package.json` que le lanceur est installé. Sinon, ajouter la configuration par défaut de la version Angular installée (Vitest avec le builder `@angular/build:unit-test` pour les versions récentes), puis confirmer que `npm test -- --watch=false` s'exécute. S'appuyer sur la documentation ou les messages du CLI, pas sur la mémoire.

## Minimum à livrer
**Service** (`ExcursionService`) avec `provideHttpClient()`, `provideHttpClientTesting()` et `HttpTestingController` :
- la liste appelle `GET /api/excursions` et met à jour le signal ;
- la création envoie un POST avec le bon corps ;
- la suppression retire l'élément ;
- une erreur HTTP est traitée ;
- `http.verify()` après chaque test.

**Composant** (la carte excursion) :
- affiche le titre reçu par `input` ;
- émet l'`output` au clic.

**Utiles et courts** : le pipe et le validateur personnalisé.

## Règles
- Un test vérifie un comportement observable, pas seulement « le composant est créé ».
- Jamais d'appel réseau réel.
- Prouver qu'un test sert : casser le code un instant, constater l'échec, restaurer.
- Ne pas affaiblir ou supprimer un test pour le faire passer.
- Montrer la sortie réelle de `npm test`.
- Expliquer chaque test à l'étudiant (préparation, action, vérification).

---
name: tp-soutenance
description: Préparer l'étudiant à la soutenance et à la maîtrise personnelle du code - explications, questions d'examen blanc, petites modifications en direct. Utiliser pour « explique-moi ce code », « teste-moi », « prépare la soutenance ».
---

# Soutenance et maîtrise du code

But : que l'étudiant explique et modifie son code **sans aide**.

## Méthode
1. Choisir un thème et lire le code réel du projet (pas d'exemple générique).
2. Poser **une seule question à la fois** et attendre. Ne pas donner la réponse avec la question.
3. Corriger : ce qui est juste, ce qui manque, puis une formulation courte avec le fichier et la ligne.
4. Tenir dans un fichier personnel, hors du dépôt rendu, un suivi par thème : acquis / à revoir.
5. Revenir sur les points faibles.

## Thèmes
Composants et `input`/`output` (et `@Input`/`@Output`) ; `@if`/`@for` et `track` ; pipe (pur ou impur) ; injection de dépendances et `providedIn: 'root'` ; routes, paramètres, lazy loading ; formulaires réactifs et validateur personnalisé ; HttpClient, Observables, gestion d'erreurs ; `signal`, `computed`, `effect` ; guards et interceptors ; tests et `HttpTestingController` ; REST et codes HTTP ; Swagger ; image, conteneur, build multi-étapes, rôle de Nginx, Compose, volumes ; branches et PR.

Questions « pourquoi » : pourquoi Express ? SQLite ? un service plutôt qu'un appel dans le composant ? Nginx ?

## Épreuve en direct (5 à 10 minutes)
Donner une petite tâche et laisser l'étudiant coder : ajouter un champ validé, une route avec paramètre, un paramètre au pipe, un endpoint documenté, ou réparer une erreur introduite sur une branche jetable. Aider par indices progressifs, sans écrire la solution.

## Bilan
Dire franchement quels thèmes ne sont pas prêts. Une réponse apprise par cœur que l'étudiant ne peut pas relier à son code compte comme « à revoir ».

---
name: tp-livrables
description: Produire les livrables du projet - README.md, capture Swagger, documentation docs/, rapport PDF et support de présentation de soutenance. Utiliser pour rédiger la documentation, le rapport ou les diapositives.
---

# Livrables

N'écrire que ce qui existe dans le code. Vérifier chaque commande et chaque URL avant de l'écrire. N'inventer ni résultats de tests, ni captures, ni planning.

## README.md
Titre et résumé ; fonctionnalités ; technologies ; architecture (court schéma) ; **prérequis** ; **`docker compose up --build`** ; **URL** (application, Swagger) ; développement sans Docker ; tests ; **capture Swagger** (`docs/swagger.png`) ; tableau « principe Angular → fichier » (aide le correcteur) ; **Sources et assistance** (bibliothèques, OpenStreetMap, Wikimedia Commons avec licences, tutoriels, aide IA et sa nature) ; auteur.

Vérifier les droits des images : retirer ou remplacer celles dont la licence est inconnue (la photo du lablabi porte un filigrane).

## docs/
Cahier des charges (besoins, acteurs, fonctionnalités), maquettes, modèle de données, liste des endpoints. Diagrammes simples (Mermaid accepté par GitHub). Une maquette tirée de l'application finie doit être présentée comme une capture, pas comme une conception préalable.

## rapport/ (PDF)
Introduction et contexte ; analyse des besoins ; conception (cas d'utilisation, modèle de données, architecture) ; réalisation Angular, principe par principe avec un court extrait ; API et Swagger ; Docker ; tests ; gestion de projet (captures réelles du Kanban et des PR) ; difficultés et choix ; conclusion ; références. Demander au préalable la longueur, le modèle de l'université et la page de garde. Les « difficultés » viennent de l'étudiant : lui poser la question. Utiliser la skill `docx` ou `pdf` si disponible, puis relire le rendu page par page.

## presentation/
Environ 10 diapositives : problème, sujet, démonstration, architecture, principes Angular, API, Docker, organisation Git, difficultés, conclusion. Mots courts et visuels : le discours reste à l'oral. Prévoir un scénario de démo de 3 à 5 minutes et des captures de secours (la carte et les photos exigent Internet). Utiliser la skill `pptx` si disponible.

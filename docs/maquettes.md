# Maquettes (croquis avant développement du frontend)

> Proposition à ajuster. Disposition sur ordinateur ; sur téléphone, les cartes et les champs s'empilent.

## Liste des excursions : `/excursions`

```
+------------------------------------------------------------+
| Visit Tunisia                    Accueil | Carte | Djerba  |
+------------------------------------------------------------+
| Djerba :  Présentation | Excursions | Réservations | Budget |
+------------------------------------------------------------+
| [ Rechercher par titre ou lieu ]      [+ Nouvelle excursion]|
|                                                            |
| +----------------+  +----------------+  +----------------+ |
| | Titre          |  | Titre          |  | Titre          | |
| | Lieu · durée   |  | Lieu · durée   |  | Lieu · durée   | |
| | Prix TND       |  | Prix TND       |  | Prix TND       | |
| | [Détail]       |  | [Détail]       |  | [Détail]       | |
| | [Réserver] [x] |  | [Réserver] [x] |  | [Réserver] [x] | |
| +----------------+  +----------------+  +----------------+ |
+------------------------------------------------------------+
```

## Détail : `/excursions/:id`

```
+------------------------------------------------------------+
| < Retour                                                   |
| Titre de l'excursion                                       |
| Lieu · durée · prix par personne · places par date         |
| Description                                                |
| [Réserver]   [Modifier]   [Supprimer]                      |
+------------------------------------------------------------+
```

## Formulaire de réservation : `/reservations/nouvelle`

```
+------------------------------------------------------------+
| Nouvelle réservation                                       |
| Excursion           [ liste déroulante            v ]      |
| Nom                 [                               ]      |
| E-mail              [                               ]      |
| Date                [ jj/mm/aaaa ]  (message si passée)    |
| Nombre de personnes [ 1 ]  (message si pas assez de places)|
|                              [Annuler]  [Enregistrer]      |
+------------------------------------------------------------+
```

## Liste des réservations : `/reservations`

```
+------------------------------------------------------------+
| Réservations                       [+ Nouvelle réservation] |
| Excursion     | Client     | Date       | Pers. | Actions  |
| ------------- | ---------- | ---------- | ----- | -------- |
| ...           | ...        | ...        | ...   | [m] [x]  |
+------------------------------------------------------------+
```

Chaque liste prévoit trois états : chargement, liste vide, erreur avec bouton « Réessayer ». Chaque suppression demande une confirmation.

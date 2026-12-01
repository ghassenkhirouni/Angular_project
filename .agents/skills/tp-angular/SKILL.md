---
name: tp-angular
description: Développer le frontend Angular en couvrant les principes exigés - composants input/output, @if/@for, pipe personnalisé, services, routage avec paramètres, formulaires réactifs et validateur personnalisé, HttpClient CRUD, Signals, guards et interceptors. Utiliser pour tout travail dans frontend/.
---

# Frontend Angular

Lire les règles de `../tp-suivi/SKILL.md`. Vérifier la version dans `package.json` et suivre le style du code existant (composants standalone, Signals, fichiers sans suffixe `.component`).

## Une branche par ligne

| Branche | Contenu | Principe couvert |
|---|---|---|
| `feature/api-services` | modèles, `ExcursionService`, `ReservationService`, `provideHttpClient()`, `proxy.conf.json` (`/api` → `http://localhost:5000`) | services, DI, HttpClient |
| `feature/excursions-liste` | page liste + carte enfant : `input()` pour recevoir, `output()` pour « supprimer » / « réserver » ; états chargement, vide, erreur | composants, @Input/@Output, @if/@for, Signals |
| `feature/excursion-detail` | route `excursions/:id`, lecture du paramètre, id inconnu | routage |
| `feature/excursion-form` | création et modification dans un même formulaire réactif | formulaires, POST/PUT |
| `feature/reservations` | CRUD des réservations avec validateurs personnalisés | validation |
| `feature/pipe` | pipe personnalisé utilisé dans un template (ex. `duree` : 2.5 → « 2 h 30 ») | pipes |
| `feature/auth-guards` (bonus) | login, `CanActivateFn` sur les pages d'administration | guards |
| `feature/interceptors` (bonus) | `HttpInterceptorFn` : jeton + traitement central des erreurs | interceptors |

## Points d'attention
- L'URL de l'API est relative (`/api/...`) : proxy en développement, Nginx dans Docker.
- Les composants n'appellent pas `HttpClient` : ils passent par un service.
- Le service garde l'état dans des signals privés, exposés en lecture seule, mis à jour après la réponse du serveur.
- Validateurs dans `shared/validators.ts` : par exemple `dateFuture` (champ) et `placesDisponibles` (dépend de l'excursion). Afficher un message pour chaque erreur. `Validators.required` seul ne compte pas comme validateur personnalisé.
- `input()` / `output()` sont les formes actuelles de `@Input` / `@Output`. L'étudiant doit connaître les deux ; en cas de doute sur la forme attendue, demander au professeur.
- Chaque guard rappelle que la vraie protection est côté API.

## Terminer chaque branche
1. `npm run build` sans erreur.
2. Tester dans le navigateur avec l'API réelle ; vérifier la console et les requêtes réseau.
3. Ajouter les tests utiles (`tp-tests`).
4. Expliquer et questionner (règle 3), puis commit et PR (`tp-github`).

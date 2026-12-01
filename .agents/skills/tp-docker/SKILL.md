---
name: tp-docker
description: Conteneuriser le projet pour qu'il démarre avec docker compose up --build - Dockerfile Angular multi-étapes (Node puis Nginx), Dockerfile API, docker-compose.yml, .dockerignore, .env.example. Utiliser pour Docker, le déploiement ou un conteneur qui ne démarre pas.
---

# Docker

Exigence la plus risquée : **le projet doit démarrer sur la machine du professeur**.

## Fichiers
- `frontend/Dockerfile` : étape `node:24-alpine` (`npm ci`, `npm run build`), puis `nginx:alpine`. Copier le dossier réellement produit (généralement `dist/<nom>/browser`, vérifier `angular.json`).
- `frontend/nginx.conf` : `try_files $uri $uri/ /index.html;` (rafraîchir une route ne doit pas donner 404) et `location /api/ { proxy_pass http://api:5000; }` sans barre finale, pour conserver le préfixe `/api`.
- `backend/Dockerfile` : `node:24-alpine`, `npm ci --omit=dev`, utilisateur non root, `CMD ["node","src/server.js"]`. Le dossier de la base doit appartenir à cet utilisateur.
- `docker-compose.yml` : services `frontend` (`4200:80`) et `api` (`5000:5000`), volume nommé pour SQLite, healthcheck sur l'API et `depends_on` avec `condition: service_healthy`.
- `.dockerignore` dans `frontend/` et `backend/` (chaque contexte de build a le sien) : `node_modules`, `dist`, `.angular`, `.env`, `*.db`.
- `.env.example` à la racine avec des valeurs factices. `.env` est ignoré par Git.

Le démarrage doit réussir **sans créer de `.env` à la main** : une seule commande est demandée. Donner dans Compose des valeurs par défaut réservées à la démonstration (`${VAR:-valeur-demo}`), jamais un vrai secret.

## Vérification obligatoire
1. Docker Desktop doit être lancé (`docker info` répond). Sinon, demander à l'étudiant de l'ouvrir et ne rien déclarer vérifié.
2. Test « machine du prof » : cloner le dépôt dans un dossier temporaire vide, puis
```bash
docker compose build --no-cache
docker compose up -d
docker compose ps
```
3. Vérifier : application sur 4200, `/swagger` sur 5000, `/api/excursions` à travers Nginx, rafraîchissement d'une route profonde, CRUD depuis l'interface, données conservées après `docker compose restart`.
4. En cas d'échec : lire `docker compose logs <service>`.
5. `docker compose down` à la fin. Ne pas utiliser `down -v` ni `docker system prune` sans accord : ils effacent des données.

Pièges Windows : casse des noms de fichiers (Linux la respecte), fins de ligne CRLF dans les scripts shell, ports déjà occupés (arrêter `ng serve` avant de lancer Compose).

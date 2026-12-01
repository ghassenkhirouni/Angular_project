# Frontend Angular

```bash
npm ci
npm start      # http://localhost:4200 (l'API doit tourner sur le port 5000)
npm test       # tests unitaires (Vitest) ; ajoutez -- --watch=false pour une seule exécution
npm run build
```

En développement, `proxy.conf.json` redirige `/api` vers `http://localhost:5000`.

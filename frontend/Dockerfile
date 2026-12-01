# Étape 1 : construire l'application Angular avec Node.
FROM node:24-alpine AS build
WORKDIR /app
# Les dépendances sont copiées en premier : Docker réutilise ce cache tant qu'elles ne changent pas.
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Étape 2 : l'image finale ne contient que Nginx et les fichiers construits.
FROM nginx:1.28-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/excursions-djerba/browser /usr/share/nginx/html
EXPOSE 80

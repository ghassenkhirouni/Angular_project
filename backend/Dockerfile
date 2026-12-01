FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY src ./src

# Le dossier de la base doit appartenir à l'utilisateur non root qui exécute l'API.
RUN mkdir -p /app/data && chown node:node /app/data
USER node

EXPOSE 5000
CMD ["node", "src/server.js"]

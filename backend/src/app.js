import cors from 'cors';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { excursionsRouter } from './routes/excursions.js';
import { reservationsRouter } from './routes/reservations.js';
import { swaggerSpec } from './swagger.js';
import { HttpError } from './validation.js';

export const app = express();

app.disable('x-powered-by');
app.use(cors({ origin: process.env.CORS_ORIGIN ?? 'http://localhost:4200' }));
app.use(express.json());

app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/excursions', excursionsRouter);
app.use('/api/reservations', reservationsRouter);

app.use((req, res) => {
  res.status(404).json({ message: 'Route introuvable', details: [] });
});

// Messages en français pour les erreurs levées par Express lui-même.
const expressMessages = {
  400: 'Requête invalide',
  413: 'Requête trop volumineuse',
  415: 'Format de requête non pris en charge',
};

// Gestion centralisée des erreurs : même format de réponse partout.
// Express reconnaît un gestionnaire d'erreurs à ses quatre paramètres.
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'JSON invalide', details: [] });
  }
  const status = err.status ?? 500;
  if (status >= 500) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur interne du serveur', details: [] });
  }
  if (err instanceof HttpError) {
    return res.status(status).json({ message: err.message, details: err.details });
  }
  res.status(status).json({ message: expressMessages[status] ?? 'Requête invalide', details: [] });
});

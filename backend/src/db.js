import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { today } from './dates.js';

// Le chemin peut être changé avec DB_PATH (utile avec Docker).
const path = process.env.DB_PATH ?? fileURLToPath(new URL('../data/app.db', import.meta.url));
mkdirSync(dirname(path), { recursive: true });

export const db = new DatabaseSync(path);
db.exec('PRAGMA foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS excursions (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    titre       TEXT    NOT NULL,
    description TEXT    NOT NULL,
    lieu        TEXT    NOT NULL,
    prix        REAL    NOT NULL CHECK (prix >= 0),
    dureeHeures REAL    NOT NULL CHECK (dureeHeures > 0),
    placesMax   INTEGER NOT NULL CHECK (placesMax >= 1)
  )
`);

db.exec(`
  CREATE TABLE IF NOT EXISTS reservations (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    excursionId INTEGER NOT NULL REFERENCES excursions(id),
    nomClient   TEXT    NOT NULL,
    email       TEXT    NOT NULL,
    date        TEXT    NOT NULL,
    nbPersonnes INTEGER NOT NULL CHECK (nbPersonnes >= 1)
  )
`);

// Données d'exemple fictives, ajoutées seulement si le catalogue est vide.
const { total } = db.prepare('SELECT COUNT(*) AS total FROM excursions').get();

if (total === 0) {
  const insert = db.prepare(
    'INSERT INTO excursions (titre, description, lieu, prix, dureeHeures, placesMax) VALUES (?, ?, ?, ?, ?, ?)',
  );
  insert.run('Île aux flamants roses', 'Sortie en bateau vers la presqu’île de Ras R’mel, avec baignade.', 'Houmt Souk', 60, 6, 30);
  insert.run('Poteries de Guellala', 'Visite du village des potiers et initiation au tour.', 'Guellala', 35, 3, 12);
  insert.run('Street art à Djerbahood', 'Visite guidée des fresques dans les ruelles d’Erriadh.', 'Erriadh', 25, 2, 15);

  // Dates calculées à partir d'aujourd'hui pour que les exemples restent à venir.
  const inDays = (n) => new Date(Date.parse(`${today()}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
  const book = db.prepare(
    'INSERT INTO reservations (excursionId, nomClient, email, date, nbPersonnes) VALUES (?, ?, ?, ?, ?)',
  );
  book.run(1, 'Client Exemple', 'client@example.com', inDays(7), 4);
  book.run(2, 'Famille Démo', 'famille@example.com', inDays(10), 3);
}

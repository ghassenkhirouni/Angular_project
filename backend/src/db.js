import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';

// Le chemin peut être changé avec DB_PATH (utile avec Docker).
const path = process.env.DB_PATH ?? fileURLToPath(new URL('../data/app.db', import.meta.url));
mkdirSync(dirname(path), { recursive: true });

export const db = new DatabaseSync(path);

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

// Données d'exemple (prix fictifs), ajoutées seulement si la table est vide.
const { total } = db.prepare('SELECT COUNT(*) AS total FROM excursions').get();

if (total === 0) {
  const insert = db.prepare(
    'INSERT INTO excursions (titre, description, lieu, prix, dureeHeures, placesMax) VALUES (?, ?, ?, ?, ?, ?)',
  );
  insert.run('Île aux flamants roses', 'Sortie en bateau vers la presqu’île de Ras R’mel, avec baignade.', 'Houmt Souk', 60, 6, 30);
  insert.run('Poteries de Guellala', 'Visite du village des potiers et initiation au tour.', 'Guellala', 35, 3, 12);
  insert.run('Street art à Djerbahood', 'Visite guidée des fresques dans les ruelles d’Erriadh.', 'Erriadh', 25, 2, 15);
}

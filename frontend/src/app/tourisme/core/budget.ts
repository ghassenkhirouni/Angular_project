/**
 * Barème et calcul du budget d'un séjour à Djerba.
 *
 * ⚠️ Tous les prix sont des ORDRES DE GRANDEUR en dinars tunisiens (TND), à ajuster
 * selon vos propres relevés de prix. Modifiez simplement les tableaux ci-dessous.
 */

/** Taux indicatif utilisé uniquement pour l'affichage en euros. */
export const EUR_RATE = 3.4;

export interface Answers {
  adults: number;
  children: number;
  nights: number;
  month: number; // 1-12
  origin: string;
  lodging: string;
  meals: string;
  local: string;
  activities: string[];
}

export interface Option {
  value: string;
  label: string;
  hint?: string;
}

export type Step =
  | { id: 'adults' | 'children' | 'nights'; type: 'number'; question: string; min: number; max: number; default: number; unit: string; format: (n: number) => string }
  | { id: 'month' | 'origin' | 'lodging' | 'meals' | 'local'; type: 'choice'; question: string; options: Option[] }
  | { id: 'activities'; type: 'multi'; question: string; options: Option[] };

const MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

// --- Prix unitaires (TND) ---------------------------------------------------

/** Aller-retour par adulte. `seasonal` : le prix varie avec la saison. */
const ORIGINS: Record<string, { label: string; price: number; seasonal: boolean; hint: string }> = {
  'tn-road': { label: 'Je pars de Tunisie, par la route', price: 140, seasonal: false, hint: 'bus / louage + bac' },
  'tn-plane': { label: 'Je pars de Tunisie, en avion', price: 320, seasonal: true, hint: 'vol intérieur' },
  france: { label: 'De France', price: 650, seasonal: true, hint: 'vol A/R' },
  europe: { label: 'D’un autre pays d’Europe', price: 800, seasonal: true, hint: 'vol A/R' },
  other: { label: 'D’ailleurs', price: 1100, seasonal: true, hint: 'vol A/R' },
};

/** Prix d'une chambre double par nuit. */
const LODGING: Record<string, { label: string; price: number; hint: string }> = {
  eco: { label: 'Économique', price: 90, hint: 'maison d’hôtes ou petit hôtel, ≈ 90 TND/nuit' },
  comfort: { label: 'Confort', price: 220, hint: 'hôtel 3-4★, ≈ 220 TND/nuit' },
  premium: { label: 'Premium', price: 520, hint: 'hôtel 5★ ou riad de charme, ≈ 520 TND/nuit' },
};

/** Repas par personne et par jour. */
const MEALS: Record<string, { label: string; price: number; hint: string }> = {
  street: { label: 'Simple', price: 40, hint: 'street food, sandwichs, cuisine locale, ≈ 40 TND/jour' },
  mixed: { label: 'Équilibré', price: 75, hint: 'un restaurant par jour, ≈ 75 TND/jour' },
  gourmet: { label: 'Gourmand', price: 140, hint: 'restaurants de poisson et tables soignées, ≈ 140 TND/jour' },
};

/** Déplacements sur l'île (par jour). */
const LOCAL: Record<string, { label: string; perDay: number; perAdult: boolean; hint: string }> = {
  taxi: { label: 'Taxis à la demande', perDay: 45, perAdult: false, hint: '≈ 45 TND/jour pour le groupe' },
  car: { label: 'Voiture de location', perDay: 140, perAdult: false, hint: '≈ 140 TND/jour, carburant inclus' },
  bike: { label: 'Vélo ou scooter', perDay: 45, perAdult: true, hint: '≈ 45 TND/jour/adulte' },
  none: { label: 'À pied / navettes de l’hôtel', perDay: 10, perAdult: true, hint: 'peu de déplacements' },
};

/** Activités, prix par adulte (50 % pour un enfant). */
const ACTIVITIES: Record<string, { label: string; price: number }> = {
  kite: { label: 'Kitesurf (initiation)', price: 150 },
  flamingo: { label: 'Bateau vers l’île aux flamants', price: 70 },
  sahara: { label: 'Excursion Matmata & ksour du Sud', price: 120 },
  thalasso: { label: 'Journée de thalassothérapie', price: 220 },
  pottery: { label: 'Atelier de poterie à Guellala', price: 40 },
  camel: { label: 'Balade à cheval ou dromadaire', price: 60 },
  guide: { label: 'Visite guidée (Houmt Souk, Ghriba…)', price: 60 },
};

/** Variation de prix selon le mois : [hébergement, vols]. */
function season(month: number): { name: string; lodging: number; flights: number } {
  if (month === 7 || month === 8) return { name: 'haute saison', lodging: 1.4, flights: 1.35 };
  if ([4, 5, 6, 9, 10].includes(month)) return { name: 'moyenne saison', lodging: 1.15, flights: 1.1 };
  return { name: 'basse saison', lodging: 1, flights: 1 };
}

// --- Questions posées par le chatbot ------------------------------------------

export const STEPS: Step[] = [
  {
    id: 'adults', type: 'number', question: 'Pour commencer : combien d’adultes voyagent ?',
    min: 1, max: 12, default: 2, unit: 'adulte(s)', format: (n) => `${n} adulte${n > 1 ? 's' : ''}`,
  },
  {
    id: 'children', type: 'number', question: 'Et combien d’enfants de moins de 12 ans ?',
    min: 0, max: 8, default: 0, unit: 'enfant(s)', format: (n) => (n === 0 ? 'Pas d’enfant' : `${n} enfant${n > 1 ? 's' : ''}`),
  },
  {
    id: 'nights', type: 'number', question: 'Combien de nuits comptez-vous passer sur l’île ?',
    min: 1, max: 30, default: 7, unit: 'nuit(s)', format: (n) => `${n} nuit${n > 1 ? 's' : ''}`,
  },
  {
    id: 'month', type: 'choice', question: 'À quelle période partez-vous ? Les prix montent en été.',
    options: MONTHS.map((label, i) => ({ value: String(i + 1), label })),
  },
  {
    id: 'origin', type: 'choice', question: 'D’où partez-vous ? (pour estimer le voyage aller-retour)',
    options: Object.entries(ORIGINS).map(([value, o]) => ({ value, label: o.label, hint: o.hint })),
  },
  {
    id: 'lodging', type: 'choice', question: 'Quel type d’hébergement préférez-vous ?',
    options: Object.entries(LODGING).map(([value, o]) => ({ value, label: o.label, hint: o.hint })),
  },
  {
    id: 'meals', type: 'choice', question: 'Et pour les repas ?',
    options: Object.entries(MEALS).map(([value, o]) => ({ value, label: o.label, hint: o.hint })),
  },
  {
    id: 'local', type: 'choice', question: 'Comment comptez-vous vous déplacer sur l’île ?',
    options: Object.entries(LOCAL).map(([value, o]) => ({ value, label: o.label, hint: o.hint })),
  },
  {
    id: 'activities', type: 'multi', question: 'Dernière question : quelles activités vous tentent ? (plusieurs choix possibles)',
    options: Object.entries(ACTIVITIES).map(([value, o]) => ({ value, label: o.label, hint: `≈ ${o.price} TND/pers.` })),
  },
];

// --- Calcul -------------------------------------------------------------------

export interface Line {
  label: string;
  detail: string;
  amount: number;
}

export interface Estimate {
  lines: Line[];
  subtotal: number;
  contingency: number;
  total: number;
  low: number;
  high: number;
  perPerson: number;
  perDay: number;
  seasonName: string;
  tips: string[];
}

const round10 = (n: number) => Math.round(n / 10) * 10;

export function estimate(a: Answers): Estimate {
  const s = season(a.month);
  const people = a.adults + a.children;
  const days = a.nights + 1;
  const kids = (price: number, ratio: number) => price * (a.adults + a.children * ratio);
  const rooms = Math.max(1, Math.ceil(a.adults / 2), Math.ceil(people / 4));

  const origin = ORIGINS[a.origin];
  const lodging = LODGING[a.lodging];
  const meals = MEALS[a.meals];
  const local = LOCAL[a.local];

  const lines: Line[] = [
    {
      label: 'Voyage aller-retour',
      detail: `${origin.label.toLowerCase()} · ${origin.hint}`,
      amount: kids(origin.price * (origin.seasonal ? s.flights : 1), 0.75),
    },
    {
      label: 'Hébergement',
      detail: `${rooms} chambre${rooms > 1 ? 's' : ''} × ${a.nights} nuit${a.nights > 1 ? 's' : ''} · ${lodging.label.toLowerCase()} (${s.name})`,
      amount: lodging.price * s.lodging * rooms * a.nights,
    },
    {
      label: 'Repas',
      detail: `${days} jours · formule ${meals.label.toLowerCase()}`,
      amount: kids(meals.price * days, 0.5),
    },
    {
      label: 'Déplacements sur l’île',
      detail: `${local.label.toLowerCase()} · ${days} jours`,
      amount: local.perDay * days * (local.perAdult ? a.adults : 1),
    },
  ];

  const chosen = a.activities.filter((id) => ACTIVITIES[id]);
  if (chosen.length) {
    lines.push({
      label: 'Activités',
      detail: chosen.map((id) => ACTIVITIES[id].label).join(', '),
      amount: chosen.reduce((sum, id) => sum + kids(ACTIVITIES[id].price, 0.5), 0),
    });
  }

  for (const l of lines) l.amount = round10(l.amount);
  const subtotal = lines.reduce((sum, l) => sum + l.amount, 0);
  const contingency = round10(subtotal * 0.1);
  const total = subtotal + contingency;

  const tips: string[] = [];
  if (s.name === 'haute saison') tips.push('En juillet-août, réservez hôtel et vols 2 à 3 mois à l’avance : c’est là que les prix montent le plus.');
  else if (s.name === 'basse saison') tips.push('Hors été, les tarifs sont plus bas, mais la baignade est plus fraîche : voyez ça comme une bonne affaire pour la culture et le calme.');
  if (a.local === 'car' && a.adults + a.children >= 3) tips.push('À partir de 3 personnes, la voiture de location revient souvent moins cher que les taxis.');
  if (a.lodging === 'eco') tips.push('Les maisons d’hôtes d’Erriadh et de Houmt Souk offrent un très bon rapport qualité-prix.');
  if (a.meals === 'street') tips.push('Brik, fricassé et lablabi : manger local est bon marché et fait partie du voyage.');
  tips.push('Négociez le prix du taxi avant de monter s’il n’y a pas de compteur.');

  return {
    lines,
    subtotal,
    contingency,
    total,
    low: round10(total * 0.85),
    high: round10(total * 1.2),
    perPerson: round10(total / people),
    perDay: round10(total / days),
    seasonName: s.name,
    tips: tips.slice(0, 4),
  };
}

/** Texte lisible d'une réponse, affiché comme message de l'utilisateur. */
export function answerLabel(step: Step, value: number | string | string[]): string {
  if (step.type === 'number') return step.format(value as number);
  if (step.type === 'multi') {
    const ids = value as string[];
    return ids.length ? ids.map((id) => ACTIVITIES[id]?.label ?? id).join(', ') : 'Aucune activité pour l’instant';
  }
  return step.options.find((o) => o.value === value)?.label ?? String(value);
}

import { POINT_MEDIA } from './point-media';
import { ZONE_DETAILS } from './zone-details';
import { ZONE_POINTS } from './zone-points';

export interface PointPhoto {
  src: string;
  alt: string;
  /** Auteur et licence (Wikimedia Commons). */
  credit: string;
}

export interface PointVideo {
  src: string;
  poster?: string;
  title: string;
  credit: string;
}

export interface MapPoint {
  name: string;
  lat: number;
  lng: number;
  text: string;
  media?: { photos: PointPhoto[]; video?: PointVideo };
}

export interface Experience {
  icon: string;
  title: string;
  text: string;
}

export interface Zone {
  id: string;
  name: string;
  region: 'Nord' | 'Sahel & Centre' | 'Sud';
  lat: number;
  lng: number;
  /** Niveau de zoom quand la zone est sélectionnée. */
  zoom: number;
  tagline: string;
  description: string;
  highlights: string[];
  unesco?: boolean;
  /** Zone mise en avant sur la carte. */
  featured?: boolean;
  /** Points d'intérêt détaillés (affichés quand la zone est sélectionnée). */
  points?: MapPoint[];
  access?: string;
  /** Meilleure période pour y aller. */
  bestTime?: string;
  experiences?: Experience[];
}

/** Coordonnées approximatives, suffisantes pour situer les lieux sur la carte. */
export const ZONES: Zone[] = [
  {
    id: 'djerba',
    name: 'Djerba',
    region: 'Sud',
    lat: 33.8076,
    lng: 10.8451,
    zoom: 11,
    featured: true,
    unesco: true,
    tagline: 'L’île des rêves, entre plages, palmiers et villages blancs',
    description:
      'Plus grande île d’Afrique du Nord, Djerba séduit par ses longues plages de sable fin, ses menzels (domaines agricoles traditionnels), ' +
      'ses mosquées blanches fortifiées et son art de vivre paisible. L’île, où cohabitent depuis des siècles plusieurs communautés, ' +
      'est inscrite au patrimoine mondial de l’UNESCO depuis 2023.',
    highlights: [
      'Les souks et les fondouks de Houmt Souk',
      'Djerbahood, le musée de street art à ciel ouvert d’Erriadh',
      'La synagogue de la Ghriba, haut lieu de pèlerinage',
      'Les potiers de Guellala',
      'Les plages de Sidi Mahrez et de la Séguia',
      'Les flamants roses de Ras R’mel',
    ],
    access:
      'Aéroport international Djerba-Zarzis (DJE), bac entre Jorf et Ajim, ou chaussée romaine depuis Zarzis.',
    points: [
      { name: 'Houmt Souk', lat: 33.8758, lng: 10.8575, text: 'Capitale de l’île : souks, fondouks, marché aux poissons et port de pêche.' },
      { name: 'Borj El Kebir', lat: 33.8835, lng: 10.8598, text: 'Forteresse du bord de mer, aussi appelée Borj Ghazi Mustapha.' },
      { name: 'Erriadh — Djerbahood', lat: 33.8208, lng: 10.854, text: 'Village transformé en galerie de street art par des artistes du monde entier.' },
      { name: 'Synagogue de la Ghriba', lat: 33.8139, lng: 10.8594, text: 'L’une des plus anciennes synagogues d’Afrique, lieu d’un pèlerinage annuel.' },
      { name: 'Guellala', lat: 33.7294, lng: 10.8589, text: 'Village de potiers et musée du patrimoine sur la colline.' },
      { name: 'Midoun', lat: 33.8081, lng: 10.9925, text: 'Deuxième ville de l’île, connue pour son marché et son animation.' },
      { name: 'Plage de Sidi Mahrez', lat: 33.858, lng: 10.975, text: 'Longue plage de sable fin bordée par la zone touristique.' },
      { name: 'Phare de Taguermess', lat: 33.8225, lng: 11.0458, text: 'Phare dominant la côte est et la plage de la Séguia.' },
      { name: 'Ras R’mel', lat: 33.905, lng: 10.9, text: 'Presqu’île sauvage, dite « île aux flamants roses », accessible en bateau.' },
      { name: 'Chaussée romaine', lat: 33.667, lng: 10.92, text: 'Route de 7 km sur la mer reliant El Kantara au continent.' },
    ],
  },
  {
    id: 'tunis',
    name: 'Tunis & Carthage',
    region: 'Nord',
    lat: 36.8065,
    lng: 10.1815,
    zoom: 11,
    unesco: true,
    tagline: 'La capitale, sa Médina et les ruines de Carthage',
    description:
      'Médina classée, musée du Bardo, site antique de Carthage et village bleu et blanc de Sidi Bou Saïd : la porte d’entrée du pays.',
    highlights: ['Médina de Tunis', 'Carthage', 'Sidi Bou Saïd', 'Musée du Bardo'],
  },
  {
    id: 'bizerte',
    name: 'Bizerte',
    region: 'Nord',
    lat: 37.2744,
    lng: 9.8739,
    zoom: 11,
    tagline: 'Le vieux port et le cap le plus au nord de l’Afrique',
    description: 'Ville portuaire au charme tranquille, entre vieux port, kasbah, plages et lac Ichkeul tout proche.',
    highlights: ['Vieux port et kasbah', 'Cap Angela', 'Parc national de l’Ichkeul'],
  },
  {
    id: 'tabarka',
    name: 'Tabarka & Aïn Draham',
    region: 'Nord',
    lat: 36.9544,
    lng: 8.758,
    zoom: 10,
    tagline: 'Côte de corail et forêts de chênes-lièges',
    description: 'Le nord-ouest verdoyant : plongée sur la côte de corail, fort génois et montagnes de Kroumirie.',
    highlights: ['Fort génois', 'Les Aiguilles', 'Forêts d’Aïn Draham'],
  },
  {
    id: 'dougga',
    name: 'Dougga',
    region: 'Nord',
    lat: 36.4225,
    lng: 9.2203,
    zoom: 12,
    unesco: true,
    tagline: 'La cité romaine la mieux conservée d’Afrique du Nord',
    description: 'Sur une colline entourée d’oliviers, Dougga dévoile capitole, théâtre et temples dans un cadre intact.',
    highlights: ['Capitole', 'Théâtre romain', 'Mausolée libyco-punique'],
  },
  {
    id: 'hammamet',
    name: 'Hammamet & Nabeul',
    region: 'Nord',
    lat: 36.4,
    lng: 10.6167,
    zoom: 11,
    tagline: 'La station balnéaire du Cap Bon',
    description: 'Plages, médina au bord de l’eau, jasmin et poteries de Nabeul : le grand classique des vacances au soleil.',
    highlights: ['Médina et fort de Hammamet', 'Yasmine Hammamet', 'Poteries de Nabeul'],
  },
  {
    id: 'sousse',
    name: 'Sousse & Monastir',
    region: 'Sahel & Centre',
    lat: 35.8256,
    lng: 10.6369,
    zoom: 10,
    unesco: true,
    tagline: 'La perle du Sahel et ses ribats',
    description: 'Médina classée de Sousse, port El Kantaoui et ribat de Monastir face à la mer.',
    highlights: ['Médina et ribat de Sousse', 'Port El Kantaoui', 'Ribat de Monastir'],
  },
  {
    id: 'kairouan',
    name: 'Kairouan',
    region: 'Sahel & Centre',
    lat: 35.6781,
    lng: 10.0963,
    zoom: 12,
    unesco: true,
    tagline: 'La ville sainte et sa Grande Mosquée',
    description: 'Première ville sainte du Maghreb, célèbre pour sa Grande Mosquée, ses bassins aghlabides et ses tapis.',
    highlights: ['Grande Mosquée', 'Bassins des Aghlabides', 'Makroudh et tapis'],
  },
  {
    id: 'el-jem',
    name: 'El Jem',
    region: 'Sahel & Centre',
    lat: 35.2964,
    lng: 10.7069,
    zoom: 13,
    unesco: true,
    tagline: 'L’un des plus grands amphithéâtres romains',
    description: 'Un colisée monumental surgissant de la plaine, remarquablement conservé.',
    highlights: ['Amphithéâtre', 'Musée archéologique et ses mosaïques'],
  },
  {
    id: 'mahdia',
    name: 'Mahdia',
    region: 'Sahel & Centre',
    lat: 35.5047,
    lng: 11.0622,
    zoom: 12,
    tagline: 'Presqu’île fatimide aux eaux turquoise',
    description: 'Ancienne capitale fatimide posée sur un cap, réputée pour ses plages et sa médina paisible.',
    highlights: ['Skifa El Kahla', 'Borj El Kebir', 'Plages de sable blanc'],
  },
  {
    id: 'tozeur',
    name: 'Tozeur & Chott el-Jérid',
    region: 'Sud',
    lat: 33.9197,
    lng: 8.1335,
    zoom: 10,
    tagline: 'Palmeraies, oasis de montagne et lac salé',
    description: 'Aux portes du désert : immense palmeraie, architecture de briques, oasis de Chebika et Tamerza, chott miroitant.',
    highlights: ['Palmeraie de Tozeur', 'Oasis de Chebika et Tamerza', 'Chott el-Jérid'],
  },
  {
    id: 'douz',
    name: 'Douz',
    region: 'Sud',
    lat: 33.4572,
    lng: 9.0203,
    zoom: 11,
    tagline: 'La porte du Sahara',
    description: 'Point de départ des méharées dans les dunes du Grand Erg oriental.',
    highlights: ['Dunes et méharées', 'Festival international du Sahara'],
  },
  {
    id: 'tataouine',
    name: 'Matmata & Tataouine',
    region: 'Sud',
    lat: 33.1,
    lng: 10.25,
    zoom: 9,
    tagline: 'Maisons troglodytiques et ksour berbères',
    description: 'Paysages lunaires, habitations creusées dans la terre et greniers fortifiés du sud-est — à moins de deux heures de Djerba.',
    highlights: ['Maisons troglodytiques de Matmata', 'Ksar Ouled Soltane', 'Chenini'],
  },
];

// Points, informations de voyage, photos et vidéo : voir zone-points.ts, zone-details.ts et point-media.ts.
for (const zone of ZONES) {
  zone.points ??= ZONE_POINTS[zone.id];
  Object.assign(zone, ZONE_DETAILS[zone.id]);
  for (const point of zone.points ?? []) {
    point.media ??= POINT_MEDIA[point.name];
  }
}

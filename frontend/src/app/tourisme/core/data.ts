import { Dish, Faq, Site, Tip, TunisEvent } from './models';

/** Photos : Wikimedia Commons (licences libres). */
const wm = (path: string) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}`;

export const IMAGES = {
  hero: wm('6/69/Sidi_Bou_Said%2C_Tunis_Governorate%2C_Tunisia_-_Gate_wtih_blue_doors.jpg/1280px-Sidi_Bou_Said%2C_Tunis_Governorate%2C_Tunisia_-_Gate_wtih_blue_doors.jpg'),
  panorama: wm('2/20/Panorama_de_Tunis_%28Tunisie%29_06.jpg/1280px-Panorama_de_Tunis_%28Tunisie%29_06.jpg'),
  sunset: wm('6/69/Marsa_beach_sunset.jpg/1280px-Marsa_beach_sunset.jpg'),
};

export const SITES: Site[] = [
  {
    id: 'medina',
    name: 'La Médina de Tunis',
    tagline: 'Un labyrinthe de souks classé par l’UNESCO',
    category: 'histoire',
    unesco: true,
    image: wm('5/57/Souk_Esserairia_%2C_la_m%C3%A9dina_de_Tunis.jpg/1280px-Souk_Esserairia_%2C_la_m%C3%A9dina_de_Tunis.jpg'),
    description:
      'Cœur historique de la capitale, la Médina rassemble plusieurs centaines de monuments : palais, mosquées, médersas et fontaines. ' +
      'Ses ruelles couvertes abritent des souks spécialisés où artisans et commerçants perpétuent des savoir-faire séculaires.',
    highlights: [
      'Souk El Attarine, le souk des parfumeurs',
      'Souk Ech-Chaouachia et ses fabricants de chéchias',
      'Dar Ben Abdallah, musée des arts et traditions',
      'Tourbet El Bey, mausolée des beys husseinites',
      'Les terrasses panoramiques au-dessus des souks',
    ],
    duration: '½ journée à 1 journée',
    access: 'À pied depuis l’avenue Habib Bourguiba par Bab El Bhar (Porte de France)',
  },
  {
    id: 'zitouna',
    name: 'Mosquée Zitouna',
    tagline: 'La grande mosquée, âme spirituelle de la Médina',
    category: 'histoire',
    unesco: true,
    image: wm('0/09/Tunis_Zitouna_Mosque_%288320932363%29.jpg/1280px-Tunis_Zitouna_Mosque_%288320932363%29.jpg'),
    description:
      'Fondée au VIIIe siècle, la mosquée Zitouna (« de l’olivier ») est l’un des plus anciens monuments de Tunis. ' +
      'Elle fut aussi l’un des grands centres d’enseignement du monde arabo-musulman. Sa cour et son minaret dominent la Médina.',
    highlights: [
      'La salle de prière aux colonnes antiques réemployées',
      'Le minaret, visible depuis les terrasses voisines',
      'Les souks qui l’entourent sur ses quatre côtés',
    ],
    duration: '1 heure',
    access: 'Au centre de la Médina — accès à la cour pour les visiteurs selon les horaires, tenue correcte exigée',
  },
  {
    id: 'carthage',
    name: 'Carthage',
    tagline: 'Les vestiges de la cité punique et romaine',
    category: 'histoire',
    unesco: true,
    image: wm('a/a0/01996_01434_Ruins_of_Antonine_Baths_at_Carthage.jpg/1280px-01996_01434_Ruins_of_Antonine_Baths_at_Carthage.jpg'),
    description:
      'Fondée selon la tradition en 814 av. J.-C. par la princesse phénicienne Élyssa, Carthage fut la rivale de Rome avant de renaître comme grande cité romaine d’Afrique. ' +
      'Ses sites archéologiques s’étendent face à la mer, à quelques kilomètres du centre de Tunis.',
    highlights: [
      'Les thermes d’Antonin, au bord de la Méditerranée',
      'La colline de Byrsa et le musée de Carthage',
      'Les ports puniques et le Tophet',
      'L’amphithéâtre et les villas romaines',
    ],
    duration: '1 journée',
    access: 'Train TGM depuis Tunis Marine — stations « Carthage Hannibal » ou « Carthage Dermech »',
  },
  {
    id: 'sidi-bou-said',
    name: 'Sidi Bou Saïd',
    tagline: 'Le village blanc et bleu suspendu au-dessus de la mer',
    category: 'culture',
    image: wm('2/29/Sidi_Bou_Said_Street_scene.JPG/1280px-Sidi_Bou_Said_Street_scene.JPG'),
    description:
      'Perché sur une falaise dominant le golfe de Tunis, Sidi Bou Saïd est célèbre pour ses maisons blanches, ses portes bleues cloutées et ses moucharabiehs. ' +
      'Peintres et écrivains y ont séjourné : c’est l’endroit idéal pour flâner, boire un thé aux pignons et admirer le coucher de soleil.',
    highlights: [
      'Le Café des Délices et sa vue sur le golfe',
      'Le palais Ennejma Ezzahra, centre des musiques arabes et méditerranéennes',
      'Les bambalouni, beignets sucrés vendus dans la rue',
      'Le port de plaisance en contrebas',
    ],
    duration: '½ journée',
    access: 'Train TGM — station « Sidi Bou Saïd », puis 10 minutes de montée à pied',
  },
  {
    id: 'bardo',
    name: 'Musée national du Bardo',
    tagline: 'L’une des plus grandes collections de mosaïques romaines au monde',
    category: 'culture',
    image: wm('2/2f/GiorcesBardo43_-_Mosa%C3%AFque_des_jours_et_du_zodiaque.jpg/1280px-GiorcesBardo43_-_Mosa%C3%AFque_des_jours_et_du_zodiaque.jpg'),
    description:
      'Installé dans un ancien palais beylical, le Bardo retrace des millénaires d’histoire tunisienne, de la préhistoire à l’époque islamique. ' +
      'Ses salles abritent des mosaïques exceptionnelles, dont le célèbre portrait de Virgile entouré des Muses.',
    highlights: [
      'La mosaïque de Virgile et des Muses',
      'Les salles du palais aux plafonds sculptés',
      'Les collections puniques et paléochrétiennes',
    ],
    duration: '2 à 3 heures',
    access: 'Métro léger ligne 4 — station « Le Bardo ». Vérifiez les horaires d’ouverture avant votre visite.',
  },
  {
    id: 'bourguiba',
    name: 'Avenue Habib Bourguiba',
    tagline: 'Les « Champs-Élysées » de Tunis',
    category: 'ville',
    image: wm('6/66/01996_030_Avenue_Habib_Bourguiba_of_Tunis.jpg/1280px-01996_030_Avenue_Habib_Bourguiba_of_Tunis.jpg'),
    description:
      'Grande artère bordée de ficus, l’avenue relie la Médina au lac de Tunis. Cafés en terrasse, architecture coloniale et Art nouveau : ' +
      'c’est le lieu de promenade favori des Tunisois, de jour comme de nuit.',
    highlights: [
      'Le Théâtre municipal, joyau Art nouveau',
      'La cathédrale Saint-Vincent-de-Paul',
      'La tour de l’Horloge, place du 14 Janvier',
      'Les cafés et pâtisseries historiques',
    ],
    duration: '1 à 2 heures',
    access: 'Centre-ville — métro léger, station « Place Barcelone » ou « République »',
  },
  {
    id: 'la-marsa',
    name: 'La Marsa & Gammarth',
    tagline: 'Plages, corniche et douceur de vivre',
    category: 'mer',
    image: wm('e/e2/Corniche_La_Marsa_Plage.jpg/1280px-Corniche_La_Marsa_Plage.jpg'),
    description:
      'Au nord de Tunis, La Marsa et Gammarth offrent de longues plages de sable fin, une corniche animée et de nombreux restaurants de poisson. ' +
      'Une escapade balnéaire parfaite après une matinée de visites culturelles.',
    highlights: [
      'La plage et la corniche de La Marsa',
      'Le café Saf-Saf et son puits traditionnel',
      'Les restaurants de fruits de mer de Gammarth',
      'Les couchers de soleil sur le golfe',
    ],
    duration: '½ journée à 1 journée',
    access: 'Train TGM — terminus « La Marsa Plage »',
  },
  {
    id: 'belvedere',
    name: 'Parc du Belvédère',
    tagline: 'Le poumon vert de la capitale',
    category: 'ville',
    image: wm('4/4c/Panorama_de_Tunis_02.jpg/1280px-Panorama_de_Tunis_02.jpg'),
    description:
      'Plus grand parc de Tunis, le Belvédère s’étend sur une colline offrant une vue dégagée sur la ville et le lac. ' +
      'On y trouve un parc zoologique, des allées ombragées et un ancien café maure.',
    highlights: [
      'Le point de vue panoramique sur Tunis',
      'Le parc zoologique',
      'La koubba, pavillon d’inspiration andalouse',
    ],
    duration: '1 à 2 heures',
    access: 'Au nord du centre-ville, accessible en taxi ou en métro léger',
  },
];

export const DISHES: Dish[] = [
  {
    name: 'Couscous',
    type: 'plat',
    image: wm('5/5a/Tunisian_couscous_with_Chabtya.JPG/1280px-Tunisian_couscous_with_Chabtya.JPG'),
    description: 'Plat national, servi avec agneau, poisson ou légumes et relevé d’une sauce tomate épicée.',
  },
  {
    name: 'Brik à l’œuf',
    type: 'street-food',
    image: wm('d/dc/Tunisian_Briks.JPG/1280px-Tunisian_Briks.JPG'),
    description: 'Feuille de malsouka croustillante garnie d’un œuf coulant, de thon, de câpres et de persil.',
  },
  {
    name: 'Lablabi',
    type: 'street-food',
    description: 'Soupe de pois chiches à l’ail et au cumin, servie sur du pain rassis avec harissa et huile d’olive.',
  },
  {
    name: 'Ojja',
    type: 'plat',
    image: '/images/gastronomie/ojja.jpg',
    description: 'Œufs pochés dans une sauce tomate-poivron pimentée, souvent avec merguez ou fruits de mer.',
  },
  {
    name: 'Fricassé',
    type: 'street-food',
    image: '/images/gastronomie/fricasse.jpg',
    description: 'Petit pain frit garni de thon, olives, pomme de terre, œuf et harissa.',
  },
  {
    name: 'Bambalouni',
    type: 'douceur',
    image: '/images/gastronomie/bambalouni.webp',
    description: 'Beignet sucré emblématique de Sidi Bou Saïd, à déguster chaud.',
  },
  {
    name: 'Makroudh',
    type: 'douceur',
    image: '/images/gastronomie/makroudh.jpeg',
    description: 'Losange de semoule fourré aux dattes, frit puis trempé dans le miel.',
  },
  {
    name: 'Thé aux pignons',
    type: 'boisson',
    image: '/images/gastronomie/the-aux-pignons.webp',
    description: 'Thé à la menthe très sucré, servi avec des pignons de pin flottant à la surface.',
  },
];

export const EVENTS: TunisEvent[] = [
  {
    name: 'Foire internationale du livre de Tunis',
    period: 'Avril – mai',
    month: 4,
    place: 'Le Kram',
    description: 'Le grand rendez-vous des lecteurs et des éditeurs du monde arabe et méditerranéen.',
  },
  {
    name: 'Festival international de Carthage',
    period: 'Juillet – août',
    month: 7,
    place: 'Théâtre antique de Carthage',
    description: 'Concerts et spectacles en plein air dans un théâtre romain, depuis 1964.',
  },
  {
    name: 'Festival de la Médina',
    period: 'Pendant le Ramadan',
    month: 3,
    place: 'Médina de Tunis',
    description: 'Soirées musicales, malouf et chants soufis dans les palais et places de la vieille ville.',
  },
  {
    name: 'Journées cinématographiques de Carthage (JCC)',
    period: 'Automne',
    month: 11,
    place: 'Salles de Tunis',
    description: 'Le plus ancien festival de cinéma d’Afrique et du monde arabe, créé en 1966.',
  },
  {
    name: 'Journées théâtrales de Carthage (JTC)',
    period: 'Fin d’année',
    month: 12,
    place: 'Théâtres de Tunis',
    description: 'Une semaine de création théâtrale tunisienne, arabe et africaine.',
  },
];

export const TIPS: Tip[] = [
  { icon: '✈️', title: 'Arriver', text: 'L’aéroport international Tunis-Carthage (TUN) se trouve à environ 8 km du centre-ville.' },
  { icon: '🚆', title: 'Se déplacer', text: 'Le train TGM relie Tunis Marine à Carthage, Sidi Bou Saïd et La Marsa. Le métro léger dessert la ville ; les taxis jaunes roulent au compteur.' },
  { icon: '💰', title: 'Monnaie', text: 'Le dinar tunisien (TND). Il ne peut pas être exporté : changez sur place et conservez vos reçus de change.' },
  { icon: '🗣️', title: 'Langues', text: 'L’arabe tunisien est la langue courante ; le français est très largement parlé, l’anglais de plus en plus.' },
  { icon: '🔌', title: 'Électricité', text: 'Prises de type C et E, 230 V — les mêmes qu’en France.' },
  { icon: '🛂', title: 'Formalités', text: 'De nombreuses nationalités sont dispensées de visa pour un court séjour : vérifiez les conditions selon votre pays.' },
];

export const SEASONS = [
  { name: 'Printemps', months: 'Mars – mai', temp: '18 – 26 °C', text: 'Idéal pour les visites : nature en fleurs et températures douces.', best: true },
  { name: 'Été', months: 'Juin – août', temp: '30 – 34 °C', text: 'Saison des plages et des festivals, chaleur marquée l’après-midi.', best: false },
  { name: 'Automne', months: 'Sept. – nov.', temp: '21 – 30 °C', text: 'Mer encore chaude et moins de monde : un excellent compromis.', best: true },
  { name: 'Hiver', months: 'Déc. – fév.', temp: '15 – 17 °C', text: 'Doux et parfois pluvieux, parfait pour les musées et la Médina.', best: false },
];

export const FAQS: Faq[] = [
  {
    question: 'Combien de jours faut-il pour visiter Tunis ?',
    answer: 'Trois jours permettent de voir l’essentiel : une journée pour la Médina et le centre, une pour Carthage et Sidi Bou Saïd, une pour le Bardo et La Marsa.',
  },
  {
    question: 'Tunis est-elle adaptée à un voyage en famille ?',
    answer: 'Oui : plages de la banlieue nord, parc du Belvédère, sites archéologiques en plein air… et une cuisine qui plaît aux enfants comme aux parents.',
  },
  {
    question: 'Comment s’habiller pour visiter la Médina et les mosquées ?',
    answer: 'Une tenue couvrant les épaules et les genoux est recommandée dans la Médina et obligatoire pour accéder aux lieux de culte.',
  },
  {
    question: 'Peut-on payer par carte bancaire ?',
    answer: 'Dans les hôtels, grands restaurants et boutiques, oui. Dans les souks et les petits cafés, prévoyez des espèces en dinars.',
  },
];

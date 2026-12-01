import type { Zone } from './zones';

/** Informations de voyage des zones autres que Djerba (Djerba a sa propre page). */
export const ZONE_DETAILS: Record<string, Pick<Zone, 'access' | 'bestTime' | 'experiences'>> = {
  tunis: {
    access: 'Aéroport Tunis-Carthage (TUN) ; métro léger et train TGM jusqu’à Carthage et Sidi Bou Saïd.',
    bestTime: 'De mars à mai et de septembre à novembre ; l’été, évitez les heures chaudes de l’après-midi.',
    experiences: [
      { icon: '🧭', title: 'Se perdre dans la médina', text: 'Souks, portes sculptées et cours de palais à pied.' },
      { icon: '🏛️', title: 'Carthage au coucher du soleil', text: 'Les thermes d’Antonin et la mer en toile de fond.' },
      { icon: '☕', title: 'Café à Sidi Bou Saïd', text: 'Une pause sur les terrasses du village bleu et blanc.' },
    ],
  },
  bizerte: {
    access: 'Environ une heure de route depuis Tunis ; l’aéroport le plus proche est celui de Tunis-Carthage.',
    bestTime: 'De mai à octobre pour la mer ; de novembre à mars pour observer les oiseaux de l’Ichkeul.',
    experiences: [
      { icon: '🎣', title: 'Balade sur le vieux port', text: 'Pêcheurs, cafés et kasbah au bord de l’eau.' },
      { icon: '🦆', title: 'Observer les oiseaux', text: 'Flamants, canards et rapaces autour du lac de l’Ichkeul.' },
      { icon: '🌅', title: 'Coucher de soleil au cap Angela', text: 'La pointe la plus au nord de l’Afrique.' },
    ],
  },
  tabarka: {
    access: 'Aéroport de Tabarka-Aïn Draham (TBJ), ou environ trois heures de route depuis Tunis.',
    bestTime: 'De juin à septembre pour la mer et la plongée ; au printemps et à l’automne pour les randonnées.',
    experiences: [
      { icon: '🤿', title: 'Plongée sur la côte de corail', text: 'Fonds rocheux et faune marine à explorer avec un club agréé.' },
      { icon: '🥾', title: 'Randonnée en Kroumirie', text: 'Sentiers de chênes-lièges autour d’Aïn Draham.' },
      { icon: '🏰', title: 'Visite du fort génois', text: 'Vue sur le port et sur les Aiguilles.' },
    ],
  },
  dougga: {
    access: 'Environ 1 h 45 de route depuis Tunis, près de Téboursouk.',
    bestTime: 'De mars à mai et d’octobre à novembre ; le site est très exposé au soleil, partez tôt.',
    experiences: [
      { icon: '🏛️', title: 'Visite du site antique', text: 'Capitole, théâtre, temples et rues de la cité romaine.' },
      { icon: '🫒', title: 'Balade dans les oliveraies', text: 'Paysage de collines autour du site.' },
      { icon: '📸', title: 'Lever du jour sur le théâtre', text: 'La meilleure lumière pour photographier les ruines.' },
    ],
  },
  hammamet: {
    access: 'Aéroport d’Enfidha-Hammamet (NBE), ou environ une heure de route depuis Tunis.',
    bestTime: 'De mai à octobre pour la plage ; le marché de Nabeul a lieu le vendredi.',
    experiences: [
      { icon: '🏖️', title: 'Plage et sports nautiques', text: 'Longues plages de sable et activités en mer.' },
      { icon: '🏺', title: 'Atelier de poterie à Nabeul', text: 'Observez les artisans ou essayez le tour.' },
      { icon: '🌼', title: 'Jasmin et fleur d’oranger', text: 'Parfums et eaux florales du Cap Bon.' },
    ],
  },
  sousse: {
    access: 'Aéroport de Monastir Habib-Bourguiba (MIR), à une vingtaine de minutes ; trains depuis Tunis.',
    bestTime: 'De mai à octobre pour la mer ; au printemps pour les visites.',
    experiences: [
      { icon: '🕌', title: 'Visiter la médina', text: 'Remparts, souks et ribat au cœur de la vieille ville.' },
      { icon: '⛵', title: 'Sortie en bateau', text: 'Promenade en mer depuis Port El Kantaoui.' },
      { icon: '🏰', title: 'Monter sur le ribat de Monastir', text: 'Vue sur la mer depuis la tour de guet.' },
    ],
  },
  kairouan: {
    access: 'Environ deux heures de route depuis Tunis ou Sousse.',
    bestTime: 'D’octobre à avril ; l’été y est très chaud.',
    experiences: [
      { icon: '🥮', title: 'Goûter le makroudh', text: 'La pâtisserie de semoule et de dattes, spécialité de la ville.' },
      { icon: '🧶', title: 'Voir les tapis', text: 'Ateliers et boutiques de tapis de la médina.' },
      { icon: '🕌', title: 'Découvrir la Grande Mosquée', text: 'À visiter selon les horaires d’ouverture ; tenue respectueuse exigée.' },
    ],
  },
  'el-jem': {
    access: 'Environ 2 h 30 de route depuis Tunis et une heure depuis Sousse ; gare d’El Jem sur la ligne du Sahel.',
    bestTime: 'D’octobre à avril ; en été, visitez tôt le matin.',
    experiences: [
      { icon: '🏟️', title: 'Parcourir les gradins', text: 'Montez jusqu’aux étages supérieurs de l’amphithéâtre.' },
      { icon: '🎼', title: 'Concerts en été', text: 'Un festival de musique symphonique s’y tient certaines années.' },
      { icon: '🖼️', title: 'Mosaïques du musée', text: 'Scènes de la vie romaine trouvées sur place.' },
    ],
  },
  mahdia: {
    access: 'Environ 2 h 30 de route depuis Tunis ; l’aéroport de Monastir est à 45 minutes.',
    bestTime: 'De juin à septembre pour la plage.',
    experiences: [
      { icon: '🏖️', title: 'Plages de sable blanc', text: 'Eau claire et corniche aménagée.' },
      { icon: '🐟', title: 'Port de pêche', text: 'Retour des barques et poisson frais à proximité.' },
      { icon: '🧵', title: 'Tissage dans la médina', text: 'Ateliers de tissage dans les ruelles de la vieille ville.' },
    ],
  },
  tozeur: {
    access: 'Aéroport de Tozeur-Nefta (TOE) ; environ 450 km de route depuis Tunis.',
    bestTime: 'D’octobre à avril ; l’été est brûlant.',
    experiences: [
      { icon: '🌴', title: 'Calèche dans la palmeraie', text: 'Promenade à l’ombre des dattiers.' },
      { icon: '🚙', title: 'Circuit 4x4', text: 'Chebika, Tamerza et les gorges de la montagne.' },
      { icon: '🌅', title: 'Traverser le chott', text: 'Lumière et mirages sur le lac salé, avec un guide.' },
    ],
  },
  douz: {
    access: 'Environ une heure et demie depuis l’aéroport de Tozeur-Nefta (TOE) ; route depuis Tozeur ou Gabès.',
    bestTime: 'D’octobre à avril ; un festival du Sahara y a lieu en fin d’année.',
    experiences: [
      { icon: '🐪', title: 'Méharée dans les dunes', text: 'Quelques heures ou plusieurs jours à dos de dromadaire.' },
      { icon: '🌌', title: 'Nuit sous les étoiles', text: 'Bivouac dans le désert avec un guide.' },
      { icon: '🛍️', title: 'Marché de Douz', text: 'Dattes, artisanat et produits du désert.' },
    ],
  },
  tataouine: {
    access: 'Excursion d’une journée depuis Djerba (environ deux heures de route) ; Tataouine est la grande ville du sud-est.',
    bestTime: 'D’octobre à avril.',
    experiences: [
      { icon: '🏠', title: 'Visiter une maison troglodyte', text: 'Habitation creusée dans la terre, autour d’une cour.' },
      { icon: '🏰', title: 'Route des ksour', text: 'Greniers fortifiés et villages berbères du sud-est.' },
      { icon: '🎬', title: 'Sur les traces de Star Wars', text: 'Des décors du film ont été tournés dans la région.' },
    ],
  },
};

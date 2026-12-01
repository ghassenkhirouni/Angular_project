import type { PointPhoto, PointVideo } from './zones';

/** Photos et vidéos libres de droits (Wikimedia Commons), indexées par nom de point d'intérêt. */
export const POINT_MEDIA: Record<string, { photos: PointPhoto[]; video?: PointVideo }> = {
  "Houmt Souk": {
    photos: [
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Houmt_Souk_bazar-kleche.jpg/1280px-Houmt_Souk_bazar-kleche.jpg",
        alt: "Le bazar de Houmt Souk",
        credit: "Philippe HECKEL · CC BY 2.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Houmt_Souk-ceramics-katinalynn.jpg/1280px-Houmt_Souk-ceramics-katinalynn.jpg",
        alt: "Céramiques au souk de Houmt Souk",
        credit: "Katina Rogers · CC BY 2.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Traditional_Weaving_Workshops_in_Houmt_Souk%2C_Djerba.jpg/1280px-Traditional_Weaving_Workshops_in_Houmt_Souk%2C_Djerba.jpg",
        alt: "Atelier de tissage traditionnel",
        credit: "Noland architect · CC BY-SA 4.0"
      }
    ]
  },
  "Borj El Kebir": {
    photos: [
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Borj_El_Ghazi_Mustapha_-_Houmt_El_Souk%2C_Djerba_01.jpg/1280px-Borj_El_Ghazi_Mustapha_-_Houmt_El_Souk%2C_Djerba_01.jpg",
        alt: "La forteresse Borj Ghazi Mustapha",
        credit: "Rawen Ab · CC BY-SA 4.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Borj_Ghazi_Mustapha%2C_2018-34.jpg/1280px-Borj_Ghazi_Mustapha%2C_2018-34.jpg",
        alt: "Remparts du Borj El Kebir",
        credit: "Mohatatou · CC BY-SA 4.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Borj_Ghazi_Moustafa.jpg/1280px-Borj_Ghazi_Moustafa.jpg",
        alt: "Le fort vu du port",
        credit: "Amine Ben Hariz · CC BY-SA 4.0"
      }
    ]
  },
  "Erriadh — Djerbahood": {
    photos: [
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Djerbahood-Cameleon-ROA.jpg/1280px-Djerbahood-Cameleon-ROA.jpg",
        alt: "Fresque « Caméléon » à Djerbahood",
        credit: "Galerie Itinerrance · CC BY-SA 4.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Djerba_Er_Riadh_Street_Art_13.JPG/1280px-Djerba_Er_Riadh_Street_Art_13.JPG",
        alt: "Street art dans les ruelles d’Erriadh",
        credit: "Rani777- Baha-Eddine MKD · CC BY-SA 4.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Djerbahood_sunset.jpg/1280px-Djerbahood_sunset.jpg",
        alt: "Djerbahood au coucher du soleil",
        credit: "Rahma026 · CC BY-SA 4.0"
      }
    ]
  },
  "Synagogue de la Ghriba": {
    photos: [
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/El_Ghriba_Synagogue%2C_Djerba%2C_Tunisia%2C_Africa.jpg/1280px-El_Ghriba_Synagogue%2C_Djerba%2C_Tunisia%2C_Africa.jpg",
        alt: "Façade de la synagogue de la Ghriba",
        credit: "Dr. Ondřej Havelka · CC BY 4.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/El_Ghriba_Synagogue%2C_Djerba%2C_Tunisia.jpg/1280px-El_Ghriba_Synagogue%2C_Djerba%2C_Tunisia.jpg",
        alt: "Intérieur aux faïences bleues",
        credit: "Dr. Ondřej Havelka · CC BY 4.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Synagogue_de_la_Ghriba_Djerba_11.jpg/1280px-Synagogue_de_la_Ghriba_Djerba_11.jpg",
        alt: "La Ghriba, vue d’ensemble",
        credit: "IssamBarhoumi · CC BY-SA 4.0"
      }
    ]
  },
  "Guellala": {
    photos: [
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Poterie_de_guellala_djerba.JPG/1280px-Poterie_de_guellala_djerba.JPG",
        alt: "Poteries de Guellala",
        credit: "Noomen9 · CC BY-SA 4.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Mod%C3%A9le_de_poterie_de_guellala_djerba.JPG/1280px-Mod%C3%A9le_de_poterie_de_guellala_djerba.JPG",
        alt: "Modèle de poterie de Guellala",
        credit: "Noomen9 · CC BY-SA 4.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Poterie_de_guellala_...djerba.JPG/1280px-Poterie_de_guellala_...djerba.JPG",
        alt: "Étals de poterie à Guellala",
        credit: "Noomen9 · CC BY-SA 4.0"
      }
    ],
    video: {
      src: "https://upload.wikimedia.org/wikipedia/commons/7/73/Gellala_V1.webm",
      poster: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Gellala_V1.webm/1280px--Gellala_V1.webm.jpg",
      title: "Visite du musée du patrimoine de Guellala",
      credit: "Ranim Zguem, a school girl · CC BY-SA 3.0"
    }
  },
  "Midoun": {
    photos: [
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Al-Hidayah_Mosque%2C_Djerba_Midoun_01.jpg/1280px-Al-Hidayah_Mosque%2C_Djerba_Midoun_01.jpg",
        alt: "Mosquée Al-Hidayah à Midoun",
        credit: "Ovva olfa · CC BY-SA 4.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Midoun_markt.JPG",
        alt: "Le marché de Midoun",
        credit: "Philip Klever alias User:Killerwal · Public domain"
      }
    ]
  },
  "Plage de Sidi Mahrez": {
    photos: [
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Djerba_plage.jpg/1280px-Djerba_plage.jpg",
        alt: "Plage de sable fin à Djerba",
        credit: "Khemirasameh · CC BY-SA 4.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Djerba-beach_hut-kleche.jpg/1280px-Djerba-beach_hut-kleche.jpg",
        alt: "Paillote sur la plage",
        credit: "Philippe HECKEL · CC BY 2.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Djerba_beach-katinalynn.jpg/1280px-Djerba_beach-katinalynn.jpg",
        alt: "Plage de Djerba",
        credit: "Katina Rogers · CC BY 2.0"
      }
    ]
  },
  "Phare de Taguermess": {
    photos: [
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/PhareTourguenessDec2012.JPG/1280px-PhareTourguenessDec2012.JPG",
        alt: "Le phare de Taguermess (Ras Tourgueness)",
        credit: "Citizen59 · CC BY 3.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Lighthouse_on_cape_Ras_Tourgueness-sky_walker.jpg/1280px-Lighthouse_on_cape_Ras_Tourgueness-sky_walker.jpg",
        alt: "Le phare sur le cap",
        credit: "Henning Leweke · CC BY-SA 2.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Jerba_Seguia.jpg/1280px-Jerba_Seguia.jpg",
        alt: "La plage de la Séguia",
        credit: "YayaKaufen · CC BY-SA 3.0"
      }
    ]
  },
  "Ras R’mel": {
    photos: [
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Pecheur_dans_leur_barques_avec_des_flamants_roses_-_djerba_tunisie.jpg/1280px-Pecheur_dans_leur_barques_avec_des_flamants_roses_-_djerba_tunisie.jpg",
        alt: "Pêcheurs et flamants roses",
        credit: "Skander zarrad · CC BY-SA 4.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Un_groupe_de_flamants_roses_en_plein_d%C3%A9collage_-_Djerba_tunisie.jpg/1280px-Un_groupe_de_flamants_roses_en_plein_d%C3%A9collage_-_Djerba_tunisie.jpg",
        alt: "Envol de flamants roses",
        credit: "Skander zarrad · CC BY-SA 4.0"
      }
    ]
  },
  "Chaussée romaine": {
    photos: [
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Djerba_-_Romanic_stone_bridge.JPG/1280px-Djerba_-_Romanic_stone_bridge.JPG",
        alt: "La chaussée romaine d’El Kantara",
        credit: "Jalo · Public domain"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Tunesien_Roemerdamm_1.jpg/1280px-Tunesien_Roemerdamm_1.jpg",
        alt: "Digue romaine",
        credit: "Big · CC BY-SA 3.0"
      },
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/d/d3/El_kantara-stegop-03.jpg",
        alt: "El Kantara",
        credit: "Stegop · CC BY-SA 3.0"
      }
    ]
  }
};

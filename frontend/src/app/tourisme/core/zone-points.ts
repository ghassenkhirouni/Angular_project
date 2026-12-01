import type { MapPoint } from './zones';

/**
 * Points d’intérêt des zones autres que Djerba, avec leurs photos (Wikimedia Commons, licences libres).
 * Les coordonnées sont approximatives ; l’auteur et la licence de chaque photo sont affichés avec elle.
 */
export const ZONE_POINTS: Record<string, MapPoint[]> = {
  "tunis": [
    {
      name: "Médina de Tunis",
      lat: 36.7986,
      lng: 10.172,
      text: "Labyrinthe de ruelles, de souks et de palais autour de la mosquée Zitouna, classé à l’UNESCO.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Souq_in_the_Medina_of_Tunis_01.jpg/1280px-Souq_in_the_Medina_of_Tunis_01.jpg",
            alt: "Le souk de la médina",
            credit: "Kritzolina · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/View_over_the_Medina_of_Tunis_01.jpg/1280px-View_over_the_Medina_of_Tunis_01.jpg",
            alt: "Vue sur les toits de la médina",
            credit: "Kritzolina · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/View_over_the_Medina_of_Tunis_02.jpg/1280px-View_over_the_Medina_of_Tunis_02.jpg",
            alt: "Panorama de la médina de Tunis",
            credit: "Kritzolina · CC BY-SA 4.0",
          },
        ],
      },
    },
    {
      name: "Sidi Bou Saïd",
      lat: 36.8698,
      lng: 10.341,
      text: "Village blanc et bleu perché sur la falaise, avec ses cafés et ses vues sur le golfe de Tunis.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/L%E2%80%99arc_de_Sidi_bou_said.jpg/1280px-L%E2%80%99arc_de_Sidi_bou_said.jpg",
            alt: "Ancre et façade de Sidi Bou Saïd",
            credit: "Elh Katcha · CC BY 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Sidi_Bou_Said%2C_Tunisia%2C_19_March_2018_DSC_8004.jpg/1280px-Sidi_Bou_Said%2C_Tunisia%2C_19_March_2018_DSC_8004.jpg",
            alt: "Vue de Sidi Bou Saïd",
            credit: "Habib M'henni · CC BY 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Sidi_Bou_Said_Roundabout_Fountain_2010.jpg/1280px-Sidi_Bou_Said_Roundabout_Fountain_2010.jpg",
            alt: "La fontaine du rond-point de Sidi Bou Saïd",
            credit: "Cayambe · CC BY-SA 3.0",
          },
        ],
      },
    },
    {
      name: "Site archéologique de Carthage",
      lat: 36.8528,
      lng: 10.325,
      text: "Ruines de la cité punique puis romaine, dont les thermes d’Antonin au bord de la mer.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/01996_Ruins_of_Antonine_Baths_at_Carthage.jpg/1280px-01996_Ruins_of_Antonine_Baths_at_Carthage.jpg",
            alt: "Ruines des thermes d’Antonin",
            credit: "Silar · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Antonine_Baths.jpg/1280px-Antonine_Baths.jpg",
            alt: "Les thermes d’Antonin",
            credit: "Bernard Gagnon · CC BY-SA 3.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Antonine_Baths%2C_Carthage.jpg",
            alt: "Thermes d’Antonin à Carthage",
            credit: "upyernoz · CC BY 2.0",
          },
        ],
      },
    },
    {
      name: "Musée national du Bardo",
      lat: 36.809,
      lng: 10.134,
      text: "L’une des plus riches collections de mosaïques romaines au monde, dans un ancien palais beylical.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Tunis%2C_Museum_Bardo.jpg/1280px-Tunis%2C_Museum_Bardo.jpg",
            alt: "Le musée du Bardo à Tunis",
            credit: "Herbert Frank · CC BY 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/BAR_-_Main_interior_gallery_of_the_Bardo_National_Museum%2C_Tunis%2C_2018.jpg/1280px-BAR_-_Main_interior_gallery_of_the_Bardo_National_Museum%2C_Tunis%2C_2018.jpg",
            alt: "Grande galerie du musée du Bardo",
            credit: "Josep M. Gracia · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Bardo_National_Museum_%28Tunis%29_04.jpg/1280px-Bardo_National_Museum_%28Tunis%29_04.jpg",
            alt: "Intérieur du musée national du Bardo",
            credit: "Houss 2020 · CC0",
          },
        ],
      },
    },
  ],
  "bizerte": [
    {
      name: "Vieux port de Bizerte",
      lat: 37.2745,
      lng: 9.8745,
      text: "Port bordé de maisons colorées et de pêcheurs, au pied de la kasbah.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/The_old_port_of_Bizerte_01.jpg/1280px-The_old_port_of_Bizerte_01.jpg",
            alt: "Le vieux port de Bizerte",
            credit: "Kritzolina · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/The_old_port_of_Bizerte_05.jpg/1280px-The_old_port_of_Bizerte_05.jpg",
            alt: "Quais du vieux port de Bizerte",
            credit: "Kritzolina · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Old_port_of_Bizerte_%28132040767%29.jpg/1280px-Old_port_of_Bizerte_%28132040767%29.jpg",
            alt: "Vue du vieux port de Bizerte",
            credit: "David Ollier · CC BY 3.0",
          },
        ],
      },
    },
    {
      name: "Cap Angela",
      lat: 37.3473,
      lng: 9.745,
      text: "Pointe la plus septentrionale de l’Afrique : falaises et criques sauvages.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Les_c%C3%B4tes_du_Cap_Angela.jpg/1280px-Les_c%C3%B4tes_du_Cap_Angela.jpg",
            alt: "Les côtes du cap Angela",
            credit: "Smailtn · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Cap_Angela_beach.jpg/1280px-Cap_Angela_beach.jpg",
            alt: "Plage du cap Angela",
            credit: "Smailtn · CC0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Cap_Angela_beach_-_bizerte.jpg/1280px-Cap_Angela_beach_-_bizerte.jpg",
            alt: "Plage du cap Angela près de Bizerte",
            credit: "Bill.pix · CC BY-SA 4.0",
          },
        ],
      },
    },
    {
      name: "Parc national de l’Ichkeul",
      lat: 37.1234,
      lng: 9.6554,
      text: "Lac et marais classés à l’UNESCO, étape de milliers d’oiseaux migrateurs en hiver.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Flamants_roses_Ichkeul.jpg/1280px-Flamants_roses_Ichkeul.jpg",
            alt: "Flamants roses à l’Ichkeul",
            credit: "El Golli Mohamed · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Bluethroat_%28Luscinia_svecica%29_at_Ichkeul_NP.jpg/1280px-Bluethroat_%28Luscinia_svecica%29_at_Ichkeul_NP.jpg",
            alt: "Gorgebleue à miroir à l’Ichkeul",
            credit: "El Golli Mohamed · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/European_Bee-eater_%28Merops_apiaster%29_at_Ichkeul_NP.jpg/1280px-European_Bee-eater_%28Merops_apiaster%29_at_Ichkeul_NP.jpg",
            alt: "Guêpier d’Europe à l’Ichkeul",
            credit: "El Golli Mohamed · CC BY-SA 4.0",
          },
        ],
      },
    },
  ],
  "tabarka": [
    {
      name: "Fort génois de Tabarka",
      lat: 36.9653,
      lng: 8.7587,
      text: "Forteresse du XVIe siècle sur l’îlot relié à la ville par une jetée.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Genoese_Fort_of_Tabarka.jpg/1280px-Genoese_Fort_of_Tabarka.jpg",
            alt: "Le fort génois de Tabarka",
            credit: "Bilel Sbai · CC0",
          },
        ],
      },
    },
    {
      name: "Les Aiguilles de Tabarka",
      lat: 36.955,
      lng: 8.755,
      text: "Rochers pointus dressés au bord de la mer, emblème de la ville.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Tabarka_aiguille1.JPG",
            alt: "Les Aiguilles de Tabarka",
            credit: "Asram · CC BY-SA 3.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Les_Aiguilles_Tabarka.jpg/1280px-Les_Aiguilles_Tabarka.jpg",
            alt: "Les Aiguilles, rochers de Tabarka",
            credit: "T-Houda86 · CC BY-SA 4.0",
          },
        ],
      },
    },
    {
      name: "Aïn Draham",
      lat: 36.776,
      lng: 8.6846,
      text: "Station de montagne au cœur des forêts de chênes-lièges de la Kroumirie.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/AinDrahamPanoramic2.JPG/1280px-AinDrahamPanoramic2.JPG",
            alt: "Panorama d’Aïn Draham",
            credit: "Citizen59 · CC BY-SA 3.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/For%C3%AAt_de_Ain_Draham_par_un_jour_brumeux.jpg/1280px-For%C3%AAt_de_Ain_Draham_par_un_jour_brumeux.jpg",
            alt: "Forêt d’Aïn Draham dans la brume",
            credit: "Eyakaddour · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/A%C3%AFn_Draham%2C_d%C3%A9cembre_2014_%2803%29.jpg/1280px-A%C3%AFn_Draham%2C_d%C3%A9cembre_2014_%2803%29.jpg",
            alt: "Aïn Draham en décembre",
            credit: "Habib M’henni · CC BY 3.0",
          },
        ],
      },
    },
  ],
  "dougga": [
    {
      name: "Théâtre romain de Dougga",
      lat: 36.4237,
      lng: 9.2185,
      text: "Théâtre du IIe siècle adossé à la colline, pour environ 3 500 spectateurs.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Dougga_-_Theatre_view_from_above.jpg/1280px-Dougga_-_Theatre_view_from_above.jpg",
            alt: "Le théâtre de Dougga vu d’en haut",
            credit: "Elena Tatiana Chis · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Roman_Theatre_Dougga.jpg/1280px-Roman_Theatre_Dougga.jpg",
            alt: "Le théâtre romain de Dougga",
            credit: "Tony Hisgett · CC BY 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/The_Theatre_of_Dougga%2C_Tunisia.jpg/1280px-The_Theatre_of_Dougga%2C_Tunisia.jpg",
            alt: "Gradins du théâtre de Dougga",
            credit: "Monaam Ben Fredj · CC BY-SA 4.0",
          },
        ],
      },
    },
    {
      name: "Capitole de Dougga",
      lat: 36.4231,
      lng: 9.2205,
      text: "Temple du IIe siècle dédié à Jupiter, Junon et Minerve, qui domine la place du forum.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Dougga_capitol_from_theatre.jpg/1280px-Dougga_capitol_from_theatre.jpg",
            alt: "Le Capitole vu depuis le théâtre",
            credit: "damian entwistle · CC BY-SA 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Wall_of_Dougga_Capitol.jpg/1280px-Wall_of_Dougga_Capitol.jpg",
            alt: "Mur du Capitole de Dougga",
            credit: "Dennis G. Jarvis · CC BY-SA 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Dougga_Capitol.jpg/1280px-Dougga_Capitol.jpg",
            alt: "Le Capitole de Dougga",
            credit: "Mohamed Amine ABASSI · CC BY 2.0",
          },
        ],
      },
    },
    {
      name: "Mausolée libyco-punique",
      lat: 36.4203,
      lng: 9.2202,
      text: "Tombeau monumental d’époque numide, l’un des rares monuments libyco-puniques conservés.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Libyco-Punic_Mausoleum-_Dougga.jpg/1280px-Libyco-Punic_Mausoleum-_Dougga.jpg",
            alt: "Le mausolée libyco-punique de Dougga",
            credit: "IssamBarhoumi · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Mausol%C3%A9e_libyco-punique_de_Dougga_123.jpg/1280px-Mausol%C3%A9e_libyco-punique_de_Dougga_123.jpg",
            alt: "Le mausolée vu de face",
            credit: "IssamBarhoumi · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Site_archeologique_de_Dougga_-_Mausol%C3%A9e_libyco-punique.jpg/1280px-Site_archeologique_de_Dougga_-_Mausol%C3%A9e_libyco-punique.jpg",
            alt: "Le mausolée sur le site archéologique",
            credit: "Skander zarrad · CC BY-SA 4.0",
          },
        ],
      },
    },
  ],
  "hammamet": [
    {
      name: "Médina et fort de Hammamet",
      lat: 36.4,
      lng: 10.6135,
      text: "Médina blanche et kasbah du XVe siècle, face à la mer.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Medina_of_Hammamet_%28Hammamet%29.JPG/1280px-Medina_of_Hammamet_%28Hammamet%29.JPG",
            alt: "La médina de Hammamet",
            credit: "Георгий Долгопский · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Medina%2CHammamet_-_panoramio_%282%29.jpg",
            alt: "Remparts de la médina de Hammamet",
            credit: "Antun Švaganović · CC BY 3.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/7/77/HammametKasba01%28js%29.jpg",
            alt: "La kasbah de Hammamet",
            credit: "Jerzy Strzelecki · CC BY-SA 3.0",
          },
        ],
      },
    },
    {
      name: "Yasmine Hammamet",
      lat: 36.372,
      lng: 10.547,
      text: "Station moderne avec marina, plages et médina récente.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Hammamet_Yasmine_R02.jpg/1280px-Hammamet_Yasmine_R02.jpg",
            alt: "Yasmine Hammamet",
            credit: "Marc Ryckaert · CC BY 3.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Hammamet_Yasmine_R01.jpg/1280px-Hammamet_Yasmine_R01.jpg",
            alt: "Yasmine Hammamet, front de mer",
            credit: "Marc Ryckaert (MJJR) · CC BY 3.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Yasmine_Hammamet_2022_%283%29.jpg/1280px-Yasmine_Hammamet_2022_%283%29.jpg",
            alt: "Yasmine Hammamet en 2022",
            credit: "Mathieu BROSSAIS · CC BY-SA 4.0",
          },
        ],
      },
    },
    {
      name: "Poteries de Nabeul",
      lat: 36.4513,
      lng: 10.7358,
      text: "Capitale tunisienne de la poterie et de la céramique, aux ateliers ouverts aux visiteurs.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Ceramist_in_Nabeul_painting_a_plate.jpg/1280px-Ceramist_in_Nabeul_painting_a_plate.jpg",
            alt: "Céramiste peignant une assiette à Nabeul",
            credit: "SouthAngel:) · CC BY-SA 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Potter_in_Nabeul.jpg/1280px-Potter_in_Nabeul.jpg",
            alt: "Potier à Nabeul",
            credit: "SouthAngel:) · CC BY-SA 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Potteries_in_Nabeul.jpg/1280px-Potteries_in_Nabeul.jpg",
            alt: "Poteries de Nabeul",
            credit: "SouthAngel:) · CC BY-SA 2.0",
          },
        ],
      },
    },
  ],
  "sousse": [
    {
      name: "Médina et ribat de Sousse",
      lat: 35.8277,
      lng: 10.6388,
      text: "Médina classée à l’UNESCO, dominée par le ribat du IXe siècle.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Medina_of_Sousse-130323.jpg/1280px-Medina_of_Sousse-130323.jpg",
            alt: "La médina de Sousse",
            credit: "Christian Manhart · CC BY-SA 3.0 igo",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Ribat_de_Sousse_2.jpg/1280px-Ribat_de_Sousse_2.jpg",
            alt: "Le ribat de Sousse",
            credit: "Noomen9 · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Ribat_de_Sousse_3.jpg/1280px-Ribat_de_Sousse_3.jpg",
            alt: "Le ribat de Sousse, autre vue",
            credit: "Noomen9 · CC BY-SA 4.0",
          },
        ],
      },
    },
    {
      name: "Port El Kantaoui",
      lat: 35.8942,
      lng: 10.5982,
      text: "Marina et station balnéaire au nord de Sousse.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Port_El_Kantaoui_Marina%2C_Sousse.jpg/1280px-Port_El_Kantaoui_Marina%2C_Sousse.jpg",
            alt: "La marina de Port El Kantaoui",
            credit: "Tony Hisgett · CC BY 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Port_El_Kantaoui_-_panoramio_%2828%29.jpg/1280px-Port_El_Kantaoui_-_panoramio_%2828%29.jpg",
            alt: "Port El Kantaoui",
            credit: "Jorge Franganillo · CC BY 3.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Port_El_Kantaoui_-_panoramio_%2822%29.jpg/1280px-Port_El_Kantaoui_-_panoramio_%2822%29.jpg",
            alt: "Quais de Port El Kantaoui",
            credit: "Jorge Franganillo · CC BY 3.0",
          },
        ],
      },
    },
    {
      name: "Ribat de Monastir",
      lat: 35.7762,
      lng: 10.8329,
      text: "Forteresse monastique du VIIIe siècle, face à la mer.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Ribat_de_Monastir_111.jpg/1280px-Ribat_de_Monastir_111.jpg",
            alt: "Le ribat de Monastir",
            credit: "IssamBarhoumi · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Ribat_of_Monastir%2C_April_3%2C_2025_%2803%29.jpg/1280px-Ribat_of_Monastir%2C_April_3%2C_2025_%2803%29.jpg",
            alt: "Le ribat de Monastir en 2025",
            credit: "Habib M'henni · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Ribat_de_Monastir_08.JPG/1280px-Ribat_de_Monastir_08.JPG",
            alt: "Le ribat de Monastir, autre vue",
            credit: "Fehmi bouguezzi · CC BY-SA 3.0",
          },
        ],
      },
    },
  ],
  "kairouan": [
    {
      name: "Grande Mosquée de Kairouan",
      lat: 35.6814,
      lng: 10.1042,
      text: "Fondée au VIIe siècle, l’un des plus anciens lieux de culte du Maghreb, au minaret massif.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Great_Mosque_of_Kairouan_mihrab_view.jpg/1280px-Great_Mosque_of_Kairouan_mihrab_view.jpg",
            alt: "Le mihrab de la Grande Mosquée",
            credit: "IssamBarhoumi · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Great_Mosque_of_Kairouan_minaret_view_01.jpg/1280px-Great_Mosque_of_Kairouan_minaret_view_01.jpg",
            alt: "Le minaret de la Grande Mosquée",
            credit: "IssamBarhoumi · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/The_Minaret_of_the_Great_Mosque_Okba_of_Kairouan%2C_Tunisia.jpg/1280px-The_Minaret_of_the_Great_Mosque_Okba_of_Kairouan%2C_Tunisia.jpg",
            alt: "Le minaret de la mosquée Okba",
            credit: "Monaam Ben Fredj · CC BY-SA 4.0",
          },
        ],
      },
    },
    {
      name: "Bassins des Aghlabides",
      lat: 35.6865,
      lng: 10.0956,
      text: "Grands réservoirs du IXe siècle qui alimentaient la ville en eau.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Aghlabid_Pools_%285026620148%29.jpg/1280px-Aghlabid_Pools_%285026620148%29.jpg",
            alt: "Les bassins des Aghlabides",
            credit: "Keith Roper · CC BY 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Aghlabid_Basins.jpg/1280px-Aghlabid_Basins.jpg",
            alt: "Un bassin aghlabide",
            credit: "Alan Lew · CC BY-SA 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Aghlabid_Basin.jpg/1280px-Aghlabid_Basin.jpg",
            alt: "Bassin aghlabide à Kairouan",
            credit: "Nadja Varga · CC BY-SA 2.0",
          },
        ],
      },
    },
    {
      name: "Mosquée des Trois Portes",
      lat: 35.677,
      lng: 10.1029,
      text: "Mosquée du IXe siècle à la façade ornée d’inscriptions coufiques.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Three_Doors_Mosque_minaret.jpg/1280px-Three_Doors_Mosque_minaret.jpg",
            alt: "Le minaret de la mosquée des Trois Portes",
            credit: "damian entwistle · CC BY-SA 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Three_Doors_Mosque_at_Kairouan.jpg/1280px-Three_Doors_Mosque_at_Kairouan.jpg",
            alt: "La mosquée des Trois Portes",
            credit: "Rusty Clark · CC BY 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Three_doors_mosque.jpg/1280px-Three_doors_mosque.jpg",
            alt: "Façade de la mosquée des Trois Portes",
            credit: "Alexandre Moreau · CC BY-SA 2.0",
          },
        ],
      },
    },
  ],
  "el-jem": [
    {
      name: "Amphithéâtre d’El Jem",
      lat: 35.2964,
      lng: 10.7069,
      text: "Amphithéâtre du IIIe siècle pouvant accueillir environ 30 000 spectateurs.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Anfiteatro%2C_El_Jem%2C_T%C3%BAnez%2C_2016-09-04%2C_DD_38-40_HDR.jpg/1280px-Anfiteatro%2C_El_Jem%2C_T%C3%BAnez%2C_2016-09-04%2C_DD_38-40_HDR.jpg",
            alt: "L’amphithéâtre d’El Jem",
            credit: "Diego Delso · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Amphitheater_at_El_Djem.jpg/1280px-Amphitheater_at_El_Djem.jpg",
            alt: "L’amphithéâtre d’El Jem, vue d’ensemble",
            credit: "Agnieszka Wolska · CC BY-SA 3.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Amphith%C3%A9%C3%A2tre_d%E2%80%99El_Jem_vue_aerienne_%282023%29_1.jpg/1280px-Amphith%C3%A9%C3%A2tre_d%E2%80%99El_Jem_vue_aerienne_%282023%29_1.jpg",
            alt: "L’amphithéâtre d’El Jem vu du ciel",
            credit: "Skander zarrad · CC BY-SA 4.0",
          },
        ],
      },
    },
    {
      name: "Musée archéologique d’El Jem",
      lat: 35.2897,
      lng: 10.7047,
      text: "Mosaïques romaines trouvées dans les villas de l’antique Thysdrus.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/El_Jem_Museum_mosaic_dionysos_detail.jpg/1280px-El_Jem_Museum_mosaic_dionysos_detail.jpg",
            alt: "Mosaïque de Dionysos au musée d’El Jem",
            credit: "damian entwistle · CC BY-SA 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/El_Jem_Museum_dionysos_procession_mosaics.jpg/1280px-El_Jem_Museum_dionysos_procession_mosaics.jpg",
            alt: "Procession dionysiaque, mosaïque d’El Jem",
            credit: "damian entwistle · CC BY-SA 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/El_Jem_Museum_mosaics.jpg/1280px-El_Jem_Museum_mosaics.jpg",
            alt: "Mosaïques du musée d’El Jem",
            credit: "damian entwistle · CC BY-SA 2.0",
          },
        ],
      },
    },
  ],
  "mahdia": [
    {
      name: "Skifa El Kahla",
      lat: 35.5046,
      lng: 11.064,
      text: "Porte fortifiée fatimide du Xe siècle, entrée de la vieille ville.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Skifa_ElKahla_12.jpg/1280px-Skifa_ElKahla_12.jpg",
            alt: "La Skifa El Kahla",
            credit: "IssamBarhoumi · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Skifa_Kahla%2C_Mahdia%2C_Tunisie%2C_20260329_161919.jpg/1280px-Skifa_Kahla%2C_Mahdia%2C_Tunisie%2C_20260329_161919.jpg",
            alt: "Skifa El Kahla, Mahdia",
            credit: "Habib M'henni · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Skifa_El_Kahla_by_night%2C_Mahdia_Tunisia%2C_20260827_232241.jpg/1280px-Skifa_El_Kahla_by_night%2C_Mahdia_Tunisia%2C_20260827_232241.jpg",
            alt: "Skifa El Kahla de nuit",
            credit: "Habib M'henni · CC BY-SA 4.0",
          },
        ],
      },
    },
    {
      name: "Vieux port de Mahdia",
      lat: 35.503,
      lng: 11.0645,
      text: "Petit port de pêche creusé dans la roche, au pied de la médina.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Antiguo_puerto%2C_Mahdia%2C_T%C3%BAnez%2C_2016-09-03%2C_DD_15.jpg/1280px-Antiguo_puerto%2C_Mahdia%2C_T%C3%BAnez%2C_2016-09-03%2C_DD_15.jpg",
            alt: "Le vieux port de Mahdia",
            credit: "Diego Delso · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Antiguo_puerto%2C_Mahdia%2C_T%C3%BAnez%2C_2016-09-03%2C_DD_17.jpg/1280px-Antiguo_puerto%2C_Mahdia%2C_T%C3%BAnez%2C_2016-09-03%2C_DD_17.jpg",
            alt: "Le vieux port de Mahdia, autre vue",
            credit: "Diego Delso · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Mahdia_bordj_port.JPG",
            alt: "Le port et le fort de Mahdia",
            credit: "Asram · CC BY-SA 3.0",
          },
        ],
      },
    },
    {
      name: "Plage de Mahdia",
      lat: 35.496,
      lng: 11.07,
      text: "Longue plage de sable blanc et sa corniche, au sud de la presqu’île.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Mahdia_Beach_-_Plage_Mahdia_-_El_Skala_6.jpg/1280px-Mahdia_Beach_-_Plage_Mahdia_-_El_Skala_6.jpg",
            alt: "La plage de Mahdia",
            credit: "Jihed M'hamed · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Mahdia_Beach_-_Plage_Mahdia_-_El_Skala_1.jpg/1280px-Mahdia_Beach_-_Plage_Mahdia_-_El_Skala_1.jpg",
            alt: "Plage et corniche de Mahdia",
            credit: "Jihed M'hamed · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Mahdia_Beach_-_Plage_Mahdia_-_El_Skala_4.jpg/1280px-Mahdia_Beach_-_Plage_Mahdia_-_El_Skala_4.jpg",
            alt: "La plage d’El Skala à Mahdia",
            credit: "Jihed M'hamed · CC BY-SA 4.0",
          },
        ],
      },
    },
  ],
  "tozeur": [
    {
      name: "Palmeraie de Tozeur",
      lat: 33.92,
      lng: 8.14,
      text: "Immense palmeraie de dattiers, célèbre pour ses dattes deglet nour.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Inside_Tozeur_Oasis_04.jpg/1280px-Inside_Tozeur_Oasis_04.jpg",
            alt: "Sous les palmiers de l’oasis de Tozeur",
            credit: "Houss 2020 · CC0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Inside_Tozeur_Oasis_02.jpg/1280px-Inside_Tozeur_Oasis_02.jpg",
            alt: "L’oasis de Tozeur",
            credit: "Houss 2020 · CC0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Inside_Tozeur_Oasis_03.jpg/1280px-Inside_Tozeur_Oasis_03.jpg",
            alt: "Palmiers de l’oasis de Tozeur",
            credit: "Houss 2020 · CC0",
          },
        ],
      },
    },
    {
      name: "Oasis de Chebika",
      lat: 34.3167,
      lng: 7.9333,
      text: "Oasis de montagne avec source et petite cascade, au pied d’un village berbère abandonné.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Chebika_oasis_de_tunisie.jpg/1280px-Chebika_oasis_de_tunisie.jpg",
            alt: "L’oasis de Chebika",
            credit: "Amirmogaadi · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Oasis_Chebika_1.jpg/1280px-Oasis_Chebika_1.jpg",
            alt: "Palmiers de l’oasis de Chebika",
            credit: "Krabaa.anis · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Chebika_%282%29.JPG/1280px-Chebika_%282%29.JPG",
            alt: "Chebika",
            credit: "Remi Jouan · CC BY-SA 3.0",
          },
        ],
      },
    },
    {
      name: "Oasis de Tamerza",
      lat: 34.38,
      lng: 7.95,
      text: "Oasis et vieux village abandonné, avec une cascade dans les gorges.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Old_Tamerza.jpg/1280px-Old_Tamerza.jpg",
            alt: "Le vieux village de Tamerza",
            credit: "Dennis G. Jarvis · CC BY-SA 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Tunisia-4044_-_Old_Tamerza_%288046657721%29.jpg/1280px-Tunisia-4044_-_Old_Tamerza_%288046657721%29.jpg",
            alt: "Ruines du vieux village de Tamerza",
            credit: "Dennis G. Jarvis · CC BY-SA 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/A_waterfall_in_the_Tamaghza_%28Tamerza%29_oasis.jpg/1280px-A_waterfall_in_the_Tamaghza_%28Tamerza%29_oasis.jpg",
            alt: "Cascade de l’oasis de Tamerza",
            credit: "Donnager · CC BY-SA 4.0",
          },
        ],
      },
    },
    {
      name: "Chott el-Jérid",
      lat: 33.7,
      lng: 8.4333,
      text: "Immense lac salé presque toujours asséché, aux mirages et aux couleurs changeantes.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Chott_el_jerid.jpg/1280px-Chott_el_jerid.jpg",
            alt: "Le chott el-Jérid",
            credit: "Benmahjoub mohamed · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Mirage_-_Chott_Jerid_-_Tunisie.jpg/1280px-Mirage_-_Chott_Jerid_-_Tunisie.jpg",
            alt: "Mirage sur le chott el-Jérid",
            credit: "Skander zarrad · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Chott_El_Djerid_Okt1994_%282%29.jpg/1280px-Chott_El_Djerid_Okt1994_%282%29.jpg",
            alt: "Le chott el-Jérid, plaine de sel",
            credit: "Andreas Lippold · CC BY-SA 4.0",
          },
        ],
      },
    },
  ],
  "douz": [
    {
      name: "Dunes de Douz",
      lat: 33.43,
      lng: 8.99,
      text: "Les premières dunes du Grand Erg oriental : départ des méharées à dos de dromadaire.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Tunisia_10-12_-_121_-_Douz_Sahara_Trek_%286609312913%29.jpg/1280px-Tunisia_10-12_-_121_-_Douz_Sahara_Trek_%286609312913%29.jpg",
            alt: "Randonnée dans les dunes de Douz",
            credit: "McKay Savage · CC BY 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Le_d%C3%A9sert_de_Douz.jpg/1280px-Le_d%C3%A9sert_de_Douz.jpg",
            alt: "Le désert de Douz",
            credit: "Smailtn · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Tunisia-3658_-_Here_come_the_rides......_%287847620450%29.jpg/1280px-Tunisia-3658_-_Here_come_the_rides......_%287847620450%29.jpg",
            alt: "Dromadaires à Douz",
            credit: "Dennis G. Jarvis · CC BY-SA 2.0",
          },
        ],
      },
    },
    {
      name: "Marché de Douz",
      lat: 33.458,
      lng: 9.022,
      text: "Marché où se vendent dattes, artisanat et produits du désert.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Douz_market_04.JPG/1280px-Douz_market_04.JPG",
            alt: "Le marché de Douz",
            credit: "Ad Meskens · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Douz_market_03.JPG/1280px-Douz_market_03.JPG",
            alt: "Étal du marché de Douz",
            credit: "Ad Meskens · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Douz_market_01.JPG/1280px-Douz_market_01.JPG",
            alt: "Le marché de Douz, autre vue",
            credit: "Ad Meskens · CC BY-SA 4.0",
          },
        ],
      },
    },
  ],
  "tataouine": [
    {
      name: "Matmata",
      lat: 33.5457,
      lng: 9.9671,
      text: "Village d’habitations troglodytes creusées dans la terre, autour de cours en entonnoir.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Matmata_house.jpg/1280px-Matmata_house.jpg",
            alt: "Maison troglodyte de Matmata",
            credit: "Bernard Gagnon · CC BY-SA 3.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/5/52/Matmata_Berber_kitchen.jpg",
            alt: "Cuisine berbère de Matmata",
            credit: "dearbarbie · CC BY-SA 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Matmata_Berber_room.jpg",
            alt: "Pièce d’une maison de Matmata",
            credit: "dearbarbie · CC BY-SA 2.0",
          },
        ],
      },
    },
    {
      name: "Ksar Ouled Soltane",
      lat: 32.7885,
      lng: 10.5146,
      text: "Ksar fortifié aux greniers voûtés (ghorfas) empilés autour d’une cour.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Ksar_Ouled_Soltane_Vue_3.jpg/1280px-Ksar_Ouled_Soltane_Vue_3.jpg",
            alt: "Le ksar Ouled Soltane",
            credit: "Skander zarrad · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Ksar_Ouled_Soltane_01.jpg/1280px-Ksar_Ouled_Soltane_01.jpg",
            alt: "Cour du ksar Ouled Soltane",
            credit: "Ian Sewell · CC BY 2.5",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Ksar_Ouled_Soltane_26.jpg/1280px-Ksar_Ouled_Soltane_26.jpg",
            alt: "Ghorfas du ksar Ouled Soltane",
            credit: "Ovva olfa · CC BY-SA 4.0",
          },
        ],
      },
    },
    {
      name: "Chenini",
      lat: 32.912,
      lng: 10.25,
      text: "Village berbère perché dont les maisons sont creusées dans la roche.",
      media: {
        photos: [
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Vue_panoramique_du_village_berb%C3%A8re_de_Chenini%2C_Tataouine%2C_Tunisie.jpg/1280px-Vue_panoramique_du_village_berb%C3%A8re_de_Chenini%2C_Tataouine%2C_Tunisie.jpg",
            alt: "Panorama du village de Chenini",
            credit: "Krabaa.anis · CC BY-SA 4.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Village_troglodytique_de_Chenini_-_Tataouine_%285405383855%29.jpg/1280px-Village_troglodytique_de_Chenini_-_Tataouine_%285405383855%29.jpg",
            alt: "Le village troglodytique de Chenini",
            credit: "Ena Tounes · CC BY 2.0",
          },
          {
            src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Village_troglodytique_de_Chenini_-_Tataouine_%285406066810%29.jpg/1280px-Village_troglodytique_de_Chenini_-_Tataouine_%285406066810%29.jpg",
            alt: "Chenini, village berbère",
            credit: "Ena Tounes · CC BY 2.0",
          },
        ],
      },
    },
  ],
};

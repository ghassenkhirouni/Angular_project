import { Component, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ExcursionService } from '../../../core/excursion.service';
import { Excursion } from '../../../core/models';
import { ExcursionCard } from '../../../excursions/excursion-card';
import { ZONES } from '../../core/zones';
import { PointsMap } from '../../shared/points-map';

/** Photos : Wikimedia Commons (licences libres). */
const wm = (path: string) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}`;

@Component({
  selector: 'app-djerba',
  imports: [RouterLink, PointsMap, ExcursionCard],
  templateUrl: './djerba.html',
  styleUrl: './djerba.css',
})
export class Djerba {
  private readonly pointsMap = viewChild(PointsMap);
  private readonly router = inject(Router);
  protected readonly excursions = inject(ExcursionService);

  constructor() {
    this.excursions.load();
  }

  protected reserve(excursion: Excursion): void {
    this.router.navigate(['/reservations/nouvelle'], { queryParams: { excursionId: excursion.id } });
  }

  protected readonly zone = ZONES.find((z) => z.id === 'djerba')!;
  protected readonly hero = wm('8/8e/Djerba_beach-katinalynn.jpg/1280px-Djerba_beach-katinalynn.jpg');

  protected readonly anchors = [
    { id: 'reserver', label: 'Réserver' },
    { id: 'points-forts', label: 'Points forts' },
    { id: 'coup-d-oeil', label: 'En un coup d’œil' },
    { id: 'impressions', label: 'Impressions' },
    { id: 'evenements', label: 'Événements' },
    { id: 'experiences', label: 'Expériences & activités' },
    { id: 'infos', label: 'Infos voyage' },
  ];

  protected readonly highlights = [
    {
      title: 'Houmt Souk',
      text: 'Souks, fondouks et port de pêche de la capitale de l’île',
      image: wm('4/4b/Borj_El_Ghazi_Mustapha_-_Houmt_El_Souk%2C_Djerba_01.jpg/1280px-Borj_El_Ghazi_Mustapha_-_Houmt_El_Souk%2C_Djerba_01.jpg'),
    },
    {
      title: 'Djerbahood',
      text: 'Le village d’Erriadh, musée de street art à ciel ouvert',
      image: wm('1/1d/Djerbahood-Cameleon-ROA.jpg/1280px-Djerbahood-Cameleon-ROA.jpg'),
    },
    {
      title: 'Synagogue de la Ghriba',
      text: 'Un haut lieu de pèlerinage aux faïences bleues',
      image: wm('1/1a/El_Ghriba_Synagogue%2C_Djerba%2C_Tunisia%2C_Africa.jpg/1280px-El_Ghriba_Synagogue%2C_Djerba%2C_Tunisia%2C_Africa.jpg'),
    },
    {
      title: 'Guellala',
      text: 'Le village des potiers, sur les hauteurs du sud',
      image: wm('4/44/Guellala_2001_2.jpg/1280px-Guellala_2001_2.jpg'),
    },
    {
      title: 'Mosquée Fadhloun',
      text: 'L’architecture blanche et fortifiée typique de l’île',
      image: wm('a/a8/Tunisie_Jema%C3%A2_Fadhloun_1.jpg/1280px-Tunisie_Jema%C3%A2_Fadhloun_1.jpg'),
    },
    {
      title: 'Plages de la côte est',
      text: 'Sable fin et eaux calmes de Sidi Mahrez à la Séguia',
      image: wm('4/45/Djerba_plage.jpg/1280px-Djerba_plage.jpg'),
    },
  ];

  protected readonly glance = [
    {
      title: 'Situation',
      text: 'Djerba se trouve dans le golfe de Gabès, au sud-est de la Tunisie. Plus grande île d’Afrique du Nord, elle est reliée au continent par un bac à Ajim et par une chaussée d’origine romaine au sud-est.',
    },
    {
      title: 'Découvrir l’île',
      text: 'Un paysage plat de palmiers, d’oliviers centenaires et de menzels, ces domaines agricoles aux maisons blanches. À vélo, à cheval ou en voiture, on passe en quelques minutes d’un souk animé à une piste silencieuse bordée de figuiers de Barbarie.',
    },
    {
      title: 'Plages & lagunes',
      text: 'La côte nord-est déroule ses longues plages de sable fin. Plus au nord, la presqu’île de Ras R’mel accueille les flamants roses ; les lagunes peu profondes font le bonheur des amateurs de kitesurf.',
    },
    {
      title: 'Patrimoine & traditions',
      text: 'Mosquées fortifiées, synagogue de la Ghriba, ateliers de poterie et de tissage : l’île témoigne d’une cohabitation séculaire entre communautés. Son mode d’occupation du territoire est inscrit au patrimoine mondial de l’UNESCO depuis 2023.',
    },
    {
      title: 'Autour de Djerba',
      text: 'L’île est une base idéale pour explorer le Sud : maisons troglodytiques de Matmata, ksour de Tataouine, village perché de Chenini et, plus loin, les dunes de Douz.',
    },
  ];

  protected readonly gallery = [
    { src: wm('2/2d/Djerba_-_sunset_-_panoramio.jpg/1280px-Djerba_-_sunset_-_panoramio.jpg'), alt: 'Coucher de soleil à Djerba' },
    { src: wm('9/93/Djerba_Island_Palm_Trees.jpg/1280px-Djerba_Island_Palm_Trees.jpg'), alt: 'Palmiers de Djerba' },
    { src: wm('9/94/Sidi_Mahrez_Mosque_%28Djerba%29.jpg/1280px-Sidi_Mahrez_Mosque_%28Djerba%29.jpg'), alt: 'Mosquée Sidi Mahrez' },
    { src: wm('1/1a/Djerbahood_sunset.jpg/1280px-Djerbahood_sunset.jpg'), alt: 'Djerbahood au coucher du soleil' },
    { src: wm('d/d4/Djerba-beach_hut-kleche.jpg/1280px-Djerba-beach_hut-kleche.jpg'), alt: 'Paillote sur une plage de Djerba' },
  ];

  protected readonly events = [
    { period: 'Printemps', name: 'Pèlerinage de la Ghriba', text: 'Chaque année, des pèlerins du monde entier se retrouvent à la synagogue de la Ghriba.' },
    { period: 'Été', name: 'Festival d’Ulysse', text: 'Concerts, folklore et spectacles célèbrent l’île où la légende fait accoster Ulysse.' },
    { period: 'Été', name: 'Festival de la poterie de Guellala', text: 'Les artisans de Guellala mettent à l’honneur un savoir-faire millénaire.' },
  ];

  protected readonly experiences = [
    { icon: '🪁', title: 'Kitesurf dans la lagune', text: 'Eaux peu profondes et vent régulier : un spot réputé pour débuter comme pour progresser.' },
    { icon: '🦩', title: 'L’île aux flamants', text: 'Sortie en bateau vers Ras R’mel, baignade et observation des oiseaux.' },
    { icon: '🏺', title: 'Atelier de poterie', text: 'Tournez votre propre pièce avec un potier de Guellala.' },
    { icon: '🚲', title: 'Balade à vélo', text: 'Pistes plates entre palmeraies, menzels et mosquées blanches.' },
    { icon: '🐪', title: 'À cheval ou à dos de dromadaire', text: 'Promenade au coucher du soleil le long de la plage.' },
    { icon: '🎨', title: 'Chasse aux fresques', text: 'Parcourez les ruelles d’Erriadh à la recherche des œuvres de Djerbahood.' },
    { icon: '💆', title: 'Thalassothérapie', text: 'L’île est l’une des grandes destinations bien-être de Méditerranée.' },
    { icon: '🏜️', title: 'Excursion dans le Sud', text: 'Une journée vers Matmata, Tataouine et les ksour berbères.' },
  ];

  protected readonly travel = [
    { icon: '✈️', title: 'Y aller', text: this.zone.access! },
    { icon: '☀️', title: 'Quand partir', text: 'D’avril à juin et de septembre à novembre pour un climat doux ; juillet et août pour la plage, sous une forte chaleur.' },
    { icon: '🚕', title: 'Se déplacer', text: 'Taxis au compteur, location de voiture, de scooter ou de vélo : l’île se traverse en moins d’une heure.' },
    { icon: '🛏️', title: 'Où séjourner', text: 'Hôtels de la zone touristique entre Sidi Mahrez et Midoun, ou maisons d’hôtes dans les houchs traditionnels d’Erriadh et Houmt Souk.' },
  ];

  protected readonly openGlance = signal(0);

  protected scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  protected focusPoint(index: number): void {
    this.pointsMap()?.focus(index);
  }
}

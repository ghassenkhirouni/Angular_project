import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IMAGES } from '../../core/data';
import { TourismService } from '../../core/tourism.service';
import { SiteCard } from '../../shared/site-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, SiteCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly tourism = inject(TourismService);
  protected readonly images = IMAGES;
  protected readonly featured = this.tourism.sites.filter((s) =>
    ['medina', 'carthage', 'sidi-bou-said', 'bardo'].includes(s.id),
  );
  protected readonly dishes = this.tourism.dishes.filter((d) => d.image).slice(0, 4);

  protected readonly stats = [
    { value: '3 000', label: 'ans d’histoire' },
    { value: '2', label: 'sites UNESCO' },
    { value: '300', label: 'jours de soleil par an' },
    { value: '20 min', label: 'de la plage au centre' },
  ];

  protected readonly reasons = [
    { icon: '🏛️', title: 'Un patrimoine unique', text: 'De Carthage la punique à la Médina arabo-musulmane, chaque rue raconte une époque.' },
    { icon: '🌊', title: 'La Méditerranée à deux pas', text: 'Plages de La Marsa et de Gammarth accessibles en train depuis le centre-ville.' },
    { icon: '🍋', title: 'Une cuisine généreuse', text: 'Couscous, brik, harissa et douceurs au miel : une gastronomie à partager.' },
    { icon: '🤝', title: 'L’hospitalité tunisienne', text: 'Un accueil chaleureux et une ville facile à parcourir, en français comme en arabe.' },
  ];

  protected readonly itinerary = [
    { day: 'Jour 1', title: 'Médina & centre-ville', text: 'Souks, mosquée Zitouna, Dar Ben Abdallah, puis promenade sur l’avenue Habib Bourguiba au coucher du soleil.' },
    { day: 'Jour 2', title: 'Carthage & Sidi Bou Saïd', text: 'Matinée parmi les ruines puniques et romaines, après-midi dans le village bleu et blanc, thé aux pignons face à la mer.' },
    { day: 'Jour 3', title: 'Bardo & La Marsa', text: 'Mosaïques du musée du Bardo le matin, déjeuner de poisson et détente sur la plage de La Marsa.' },
  ];
}

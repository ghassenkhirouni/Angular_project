import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="container footer__grid">
        <div>
          <p class="logo">☀ Visit <strong>Tunisia</strong></p>
          <p>Découvrez la Tunisie. À Djerba, réservez aussi vos excursions sur l’île.</p>
        </div>
        <div>
          <h4>Découvrir la Tunisie</h4>
          <a routerLink="/sites">À visiter</a>
          <a routerLink="/carte">Carte de la Tunisie</a>
          <a routerLink="/gastronomie">Gastronomie</a>
          <a routerLink="/agenda">Agenda</a>
        </div>
        <div>
          <h4>Djerba</h4>
          <a routerLink="/destinations/djerba">Présentation</a>
          <a routerLink="/excursions">Excursions à réserver</a>
          <a routerLink="/reservations">Réservations</a>
          <a routerLink="/budget-djerba">Budget</a>
          <h4 class="spaced">Préparer</h4>
          <a routerLink="/infos">Infos pratiques</a>
          <a routerLink="/mon-voyage">Mon voyage</a>
          <a routerLink="/contact">Contact</a>
        </div>
      </div>
      <div class="container footer__bottom">
        <span>© {{ year }} Visit Tunisia — projet universitaire</span>
        <span>Carte : OpenStreetMap · Photos des lieux : Wikimedia Commons</span>
      </div>
    </footer>
  `,
  styles: `
    .footer { background: var(--blue-dark); color: rgba(255,255,255,.8); padding: 56px 0 24px; margin-top: 80px; }
    .footer__grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 40px; }
    .logo { font-family: var(--font-title); font-size: 1.6rem; color: #fff; margin: 0 0 12px; }
    h4 { color: #fff; margin: 0 0 12px; font-size: 1rem; }
    h4.spaced { margin-top: 20px; }
    a { display: block; color: rgba(255,255,255,.8); text-decoration: none; padding: 4px 0; }
    a:hover { color: #fff; }
    .footer__bottom {
      display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px;
      border-top: 1px solid rgba(255,255,255,.15); margin-top: 40px; padding-top: 20px; font-size: .85rem;
    }
    @media (max-width: 720px) { .footer__grid { grid-template-columns: 1fr; gap: 24px; } }
  `,
})
export class Footer {
  protected readonly year = new Date().getFullYear();
}

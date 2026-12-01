import { Component, inject, signal } from '@angular/core';
import { TourismService } from '../core/tourism.service';

@Component({
  selector: 'app-infos',
  template: `
    <section class="page-head">
      <div class="container">
        <p class="eyebrow">Infos pratiques</p>
        <h1>Préparer son séjour à Tunis</h1>
        <p>Transports, monnaie, climat : l’essentiel pour voyager l’esprit léger.</p>
      </div>
    </section>

    <section class="container section section--tight">
      <h2>L’essentiel</h2>
      <div class="grid grid--3">
        @for (tip of tourism.tips; track tip.title) {
          <div class="tip">
            <span class="tip__icon">{{ tip.icon }}</span>
            <h3>{{ tip.title }}</h3>
            <p>{{ tip.text }}</p>
          </div>
        }
      </div>
    </section>

    <section class="section section--sand">
      <div class="container">
        <h2>Quand partir ?</h2>
        <div class="grid grid--4">
          @for (season of tourism.seasons; track season.name) {
            <div class="season" [class.season--best]="season.best">
              @if (season.best) {
                <span class="season__flag">Recommandé</span>
              }
              <h3>{{ season.name }}</h3>
              <p class="muted">{{ season.months }}</p>
              <p class="season__temp">{{ season.temp }}</p>
              <p>{{ season.text }}</p>
            </div>
          }
        </div>
        <p class="muted">Températures maximales moyennes, à titre indicatif.</p>
      </div>
    </section>

    <section class="container section section--tight faq">
      <h2>Questions fréquentes</h2>
      @for (faq of tourism.faqs; track faq.question; let i = $index) {
        <div class="faq__item">
          <button type="button" (click)="toggle(i)" [attr.aria-expanded]="opened() === i">
            <span>{{ faq.question }}</span>
            <span class="faq__sign">{{ opened() === i ? '−' : '+' }}</span>
          </button>
          @if (opened() === i) {
            <p>{{ faq.answer }}</p>
          }
        </div>
      }
    </section>
  `,
  styles: `
    .tip, .season { background: var(--surface); border-radius: var(--radius); padding: 24px; box-shadow: var(--shadow); }
    .tip__icon { font-size: 1.8rem; }
    .tip h3, .season h3 { margin: 10px 0 6px; }
    .tip p, .season p { margin: 0 0 6px; color: var(--text-soft); }
    .season { position: relative; }
    .season--best { outline: 2px solid var(--blue); }
    .season__flag { position: absolute; top: -12px; right: 16px; background: var(--blue); color: #fff; font-size: .72rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; }
    .season__temp { font-family: var(--font-title); font-size: 1.5rem; color: var(--blue-dark) !important; }
    .faq { max-width: 820px; }
    .faq__item { border-bottom: 1px solid var(--border); }
    .faq__item button { width: 100%; display: flex; justify-content: space-between; gap: 16px; padding: 18px 0; background: none; border: 0; font: inherit; font-weight: 600; font-size: 1.05rem; text-align: left; cursor: pointer; color: var(--text); }
    .faq__sign { color: var(--blue); font-size: 1.4rem; line-height: 1; }
    .faq__item p { margin: 0 0 18px; color: var(--text-soft); }
  `,
})
export class Infos {
  protected readonly tourism = inject(TourismService);
  protected readonly opened = signal<number | null>(0);

  protected toggle(index: number): void {
    this.opened.update((current) => (current === index ? null : index));
  }
}

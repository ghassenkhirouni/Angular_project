import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  template: `
    <section class="page-head">
      <div class="container">
        <p class="eyebrow">Contact</p>
        <h1>Une question sur votre séjour ?</h1>
        <p>Écrivez-nous : nous vous aidons à organiser votre visite de Tunis.</p>
      </div>
    </section>

    <section class="container section section--tight layout">
      <div class="panel">
        @if (sent()) {
          <div class="success" role="status">
            <h2>Merci {{ sentName() }} !</h2>
            <p>Démonstration : le formulaire est valide, mais aucun message n’est envoyé.</p>
            <button type="button" class="btn btn--primary" (click)="sent.set(false)">Envoyer un autre message</button>
          </div>
        } @else {
          <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
            <div class="row">
              <label>
                Nom complet *
                <input class="input" type="text" formControlName="name" autocomplete="name" />
                @if (invalid('name')) {
                  <small class="error">Indiquez votre nom (2 caractères minimum).</small>
                }
              </label>
              <label>
                E-mail *
                <input class="input" type="email" formControlName="email" autocomplete="email" />
                @if (invalid('email')) {
                  <small class="error">Adresse e-mail invalide.</small>
                }
              </label>
            </div>

            <div class="row">
              <label>
                Sujet
                <select class="input" formControlName="subject">
                  @for (s of subjects; track s) {
                    <option [value]="s">{{ s }}</option>
                  }
                </select>
              </label>
              <label>
                Nombre de voyageurs
                <input class="input" type="number" min="1" max="50" formControlName="travelers" />
                @if (invalid('travelers')) {
                  <small class="error">Entre 1 et 50 voyageurs.</small>
                }
              </label>
            </div>

            <label>
              Message *
              <textarea class="input" rows="6" formControlName="message"></textarea>
              @if (invalid('message')) {
                <small class="error">Votre message doit contenir au moins 10 caractères.</small>
              }
            </label>

            <button type="submit" class="btn btn--primary">Envoyer le message</button>
          </form>
        }
      </div>

      <aside class="panel aside">
        <h3>Office du tourisme</h3>
        <p>📍 Harra Kbira, Djerba </p>
        <p>🕘 Lundi – samedi, 9h – 17h</p>
        <p class="muted"></p>
      </aside>
    </section>
  `,
  styles: `
    .layout { display: grid; grid-template-columns: 2fr 1fr; gap: 32px; align-items: start; }
    .panel { background: var(--surface); border-radius: var(--radius); padding: 32px; box-shadow: var(--shadow); }
    form { display: grid; gap: 20px; }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    label { display: grid; gap: 6px; font-weight: 600; font-size: .95rem; }
    .error { color: var(--red); font-weight: 500; }
    .btn { justify-self: start; }
    .success h2 { margin-top: 0; color: var(--blue-dark); }
    .aside h3 { margin-top: 0; }
    @media (max-width: 860px) { .layout { grid-template-columns: 1fr; } }
    @media (max-width: 560px) { .row { grid-template-columns: 1fr; } .panel { padding: 22px; } }
  `,
})
export class Contact {
  private readonly fb = inject(FormBuilder);

  protected readonly subjects = ['Informations générales', 'Circuit sur mesure', 'Voyage en groupe', 'Autre'];
  protected readonly sent = signal(false);
  protected readonly sentName = signal('');

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: [this.subjects[0]],
    travelers: [2, [Validators.min(1), Validators.max(50)]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected invalid(control: keyof typeof this.form.controls): boolean {
    const c = this.form.controls[control];
    return c.invalid && (c.touched || c.dirty);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // Démo : aucun envoi réseau. Branchez ici votre API (HttpClient) si besoin.
    this.sentName.set(this.form.getRawValue().name.trim());
    this.sent.set(true);
    this.form.reset();
  }
}

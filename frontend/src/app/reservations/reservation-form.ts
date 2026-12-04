import { Component, OnInit, computed, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { errorMessage } from '../core/error-message';
import { ExcursionService } from '../core/excursion.service';
import { FormulaireProtege } from '../core/guards';
import { ReservationInput } from '../core/models';
import { ReservationService } from '../core/reservation.service';
import { dateNonPassee, entier, longueurUtile, placesDisponibles, today } from '../shared/validators';

@Component({
  selector: 'app-reservation-form',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <h1>{{ isEdit() ? 'Modifier la réservation' : 'Nouvelle réservation' }}</h1>

    @if (error()) {
      <p class="alert" role="alert">{{ error() }}</p>
    }
    @if (excursionService.error() || reservationService.error()) {
      <p class="alert" role="alert">{{ excursionService.error() || reservationService.error() }}</p>
    }

    @if (loading() || excursionService.loading() || reservationService.loading()) {
      <p class="state" role="status">Chargement…</p>
    } @else if (loadFailed()) {
      <a class="btn" routerLink="/reservations">‹ Retour à la liste</a>
    } @else {
      <form class="form panel" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <div class="field">
          <label for="excursionId">Excursion</label>
          <select id="excursionId" class="control" formControlName="excursionId">
            <option [ngValue]="null">— Choisir une excursion —</option>
            @for (e of excursionService.excursions(); track e.id) {
              <option [ngValue]="e.id">{{ e.titre }} ({{ e.prix }} TND)</option>
            }
          </select>
          @if (showError('excursionId')) {
            <span class="error">Choisissez une excursion.</span>
          }
        </div>

        <div class="field">
          <label for="nomClient">Nom du client</label>
          <input id="nomClient" class="control" formControlName="nomClient" maxlength="100" autocomplete="name" />
          @if (showError('nomClient')) {
            <span class="error">Nom obligatoire, de 2 à 100 caractères.</span>
          }
        </div>

        <div class="field">
          <label for="email">E-mail</label>
          <input id="email" class="control" type="email" formControlName="email" maxlength="150" autocomplete="email" />
          @if (showError('email')) {
            <span class="error">Adresse e-mail obligatoire et valide.</span>
          }
        </div>

        <div class="field">
          <label for="date">Date</label>
          <input id="date" class="control" type="date" formControlName="date" [attr.min]="minDate" />
          @if (showError('date')) {
            <span class="error">
              {{ form.controls.date.hasError('datePassee') ? 'La date ne doit pas être passée.' : 'Date obligatoire.' }}
            </span>
          }
        </div>

        <div class="field">
          <label for="nbPersonnes">Nombre de personnes</label>
          <input id="nbPersonnes" class="control" type="number" step="1" formControlName="nbPersonnes" />
          @if (showError('nbPersonnes')) {
            <span class="error">Nombre entier d’au moins 1.</span>
          }
          @if (form.hasError('placesInsuffisantes')) {
            <span class="error" role="alert">
              Pas assez de places : {{ form.getError('placesInsuffisantes').restantes }} disponible(s) à cette date.
            </span>
          }
        </div>

        <div class="actions">
          <button type="submit" class="btn btn-primary" [disabled]="saving()">Enregistrer</button>
          <a class="btn" routerLink="/reservations">Annuler</a>
        </div>
      </form>
    }
  `,
})
export class ReservationForm implements OnInit, FormulaireProtege {
  /** Paramètre de route, présent seulement en modification. */
  readonly id = input<string>();
  /** Paramètre de requête « ?excursionId= » envoyé par le bouton Réserver. */
  readonly excursionId = input<string>();

  protected readonly isEdit = computed(() => this.id() !== undefined);
  protected readonly minDate = today();

  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  protected readonly excursionService = inject(ExcursionService);
  protected readonly reservationService = inject(ReservationService);

  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  /** Élément à modifier introuvable : on n’affiche pas un formulaire vide. */
  protected readonly loadFailed = signal(false);
  protected readonly error = signal<string | null>(null);
  private originalDate: string | null = null;

  readonly form = this.fb.group(
    {
      excursionId: this.fb.control<number | null>(null, Validators.required),
      nomClient: this.fb.nonNullable.control('', [Validators.required, longueurUtile(2), Validators.maxLength(100)]),
      email: this.fb.nonNullable.control('', [Validators.required, Validators.email, Validators.maxLength(150)]),
      date: this.fb.nonNullable.control('', [Validators.required, dateNonPassee(() => this.originalDate)]),
      nbPersonnes: this.fb.control<number | null>(1, [Validators.required, Validators.min(1), entier]),
    },
    {
      validators: placesDisponibles(() => ({
        excursions: this.excursionService.excursions(),
        reservations: this.reservationService.reservations(),
        currentId: this.isEdit() ? Number(this.id()) : null,
      })),
    },
  );

  constructor() {
    this.excursionService.load();
    this.reservationService.load();

    // Les listes arrivent après la création du formulaire : on relance alors la validation.
    effect(() => {
      this.excursionService.excursions();
      this.reservationService.reservations();
      this.form.updateValueAndValidity();
    });
  }

  ngOnInit(): void {
    if (!this.isEdit()) {
      const preselected = Number(this.excursionId());
      if (preselected > 0) this.form.patchValue({ excursionId: preselected });
      return;
    }

    this.loading.set(true);
    this.reservationService.getById(Number(this.id())).subscribe({
      next: (reservation) => {
        this.originalDate = reservation.date;
        this.form.patchValue(reservation);
        this.loading.set(false);
      },
      error: (error: unknown) => {
        this.error.set(errorMessage(error));
        this.loadFailed.set(true);
        this.loading.set(false);
      },
    });
  }

  /** Utilisé par la garde `quitterSansEnregistrer`. */
  formulaireModifie(): boolean {
    return this.form.dirty;
  }

  protected showError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && control.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const data = this.form.getRawValue() as ReservationInput;
    const request = this.isEdit()
      ? this.reservationService.update(Number(this.id()), data)
      : this.reservationService.create(data);

    this.saving.set(true);
    this.error.set(null);
    request.subscribe({
      next: () => {
        this.form.markAsPristine();
        this.router.navigate(['/reservations']);
      },
      error: (error: unknown) => {
        // Par exemple 409 : les places ont été prises entre-temps.
        this.error.set(errorMessage(error));
        this.saving.set(false);
      },
    });
  }
}

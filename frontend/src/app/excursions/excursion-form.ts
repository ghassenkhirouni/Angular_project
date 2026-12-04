import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { errorMessage } from '../core/error-message';
import { ExcursionService } from '../core/excursion.service';
import { FormulaireProtege } from '../core/guards';
import { ExcursionInput } from '../core/models';
import { decimalesMax, entier, longueurUtile, strictementPositif } from '../shared/validators';

/** Un seul formulaire pour la création et la modification. */
@Component({
  selector: 'app-excursion-form',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <h1>{{ isEdit() ? 'Modifier l’excursion' : 'Nouvelle excursion' }}</h1>

    @if (error()) {
      <p class="alert" role="alert">{{ error() }}</p>
    }

    @if (loading()) {
      <p class="state" role="status">Chargement…</p>
    } @else if (loadFailed()) {
      <a class="btn" routerLink="/excursions">‹ Retour à la liste</a>
    } @else {
      <form class="form panel" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <div class="field">
          <label for="titre">Titre</label>
          <input id="titre" class="control" formControlName="titre" maxlength="100" />
          @if (showError('titre')) {
            <span class="error">Titre obligatoire, de 3 à 100 caractères.</span>
          }
        </div>

        <div class="field">
          <label for="description">Description</label>
          <textarea id="description" class="control" rows="4" formControlName="description" maxlength="1000"></textarea>
          @if (showError('description')) {
            <span class="error">Description obligatoire, de 10 à 1000 caractères.</span>
          }
        </div>

        <div class="field">
          <label for="lieu">Lieu</label>
          <input id="lieu" class="control" formControlName="lieu" maxlength="100" />
          @if (showError('lieu')) {
            <span class="error">Lieu obligatoire, de 2 à 100 caractères.</span>
          }
        </div>

        <div class="field">
          <label for="prix">Prix par personne (TND)</label>
          <input id="prix" class="control" type="number" step="0.001" formControlName="prix" />
          @if (showError('prix')) {
            <span class="error">Prix de 0 à 10000, avec 3 décimales au maximum.</span>
          }
        </div>

        <div class="field">
          <label for="dureeHeures">Durée (heures)</label>
          <input id="dureeHeures" class="control" type="number" step="0.25" formControlName="dureeHeures" />
          @if (showError('dureeHeures')) {
            <span class="error">Durée supérieure à 0, au maximum 72 heures.</span>
          }
        </div>

        <div class="field">
          <label for="placesMax">Places par date</label>
          <input id="placesMax" class="control" type="number" step="1" formControlName="placesMax" />
          @if (showError('placesMax')) {
            <span class="error">Nombre entier de 1 à 100.</span>
          }
        </div>

        <div class="actions">
          <button type="submit" class="btn btn-primary" [disabled]="saving()">Enregistrer</button>
          <a class="btn" routerLink="/excursions">Annuler</a>
        </div>
      </form>
    }
  `,
})
export class ExcursionForm implements OnInit, FormulaireProtege {
  /** Absent à la création, présent sur la route « excursions/:id/modifier ». */
  readonly id = input<string>();
  protected readonly isEdit = computed(() => this.id() !== undefined);

  private readonly fb = inject(FormBuilder);
  private readonly service = inject(ExcursionService);
  private readonly router = inject(Router);

  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  /** Élément à modifier introuvable : on n’affiche pas un formulaire vide. */
  protected readonly loadFailed = signal(false);
  protected readonly error = signal<string | null>(null);

  readonly form = this.fb.group({
    titre: this.fb.nonNullable.control('', [Validators.required, longueurUtile(3), Validators.maxLength(100)]),
    description: this.fb.nonNullable.control('', [
      Validators.required,
      longueurUtile(10),
      Validators.maxLength(1000),
    ]),
    lieu: this.fb.nonNullable.control('', [Validators.required, longueurUtile(2), Validators.maxLength(100)]),
    prix: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(0),
      Validators.max(10000),
      decimalesMax(3),
    ]),
    dureeHeures: this.fb.control<number | null>(null, [Validators.required, strictementPositif, Validators.max(72)]),
    placesMax: this.fb.control<number | null>(null, [
      Validators.required,
      Validators.min(1),
      Validators.max(100),
      entier,
    ]),
  });

  ngOnInit(): void {
    if (!this.isEdit()) return;
    this.loading.set(true);
    this.service.getById(Number(this.id())).subscribe({
      next: (excursion) => {
        this.form.patchValue(excursion);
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
    // Le formulaire est valide : les nombres ne sont donc plus nuls.
    const data = this.form.getRawValue() as ExcursionInput;
    const request = this.isEdit() ? this.service.update(Number(this.id()), data) : this.service.create(data);

    this.saving.set(true);
    this.error.set(null);
    request.subscribe({
      next: (excursion) => {
        // Enregistré : plus de modifications à perdre, la garde de sortie laisse passer.
        this.form.markAsPristine();
        this.router.navigate(['/excursions', excursion.id]);
      },
      error: (error: unknown) => {
        this.error.set(errorMessage(error));
        this.saving.set(false);
      },
    });
  }
}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <h1>Page introuvable</h1>
    <p>Cette adresse ne correspond à aucune page.</p>
    <a class="btn btn-primary" routerLink="/">Retour à l’accueil</a>
  `,
})
export class NotFound {}

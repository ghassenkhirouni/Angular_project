import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Cadre à largeur limitée des pages de gestion (les pages de découverte occupent toute la largeur). */
@Component({
  selector: 'app-page-shell',
  imports: [RouterOutlet],
  template: `
    <div class="container shell">
      <router-outlet />
    </div>
  `,
})
export class PageShell {}

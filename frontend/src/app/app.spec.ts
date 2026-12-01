import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { App } from './app';

@Component({ template: '' })
class Vide {}

describe('App', () => {
  async function ouvrir(adresse: string) {
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', component: Vide }])] });
    await TestBed.inject(Router).navigateByUrl(adresse);
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  const liens = (racine: HTMLElement, selecteur: string) =>
    [...racine.querySelectorAll(selecteur)].map((a) => a.getAttribute('href'));

  it('affiche la marque Visit Tunisia et un menu principal sans les outils de Djerba', async () => {
    const racine = await ouvrir('/carte');

    expect(racine.querySelector('app-header .logo')?.textContent).toContain('Visit Tunisia');
    const principal = liens(racine, 'app-header #main-nav a');
    expect(principal).toContain('/carte');
    expect(principal).toContain('/destinations/djerba');
    expect(principal).not.toContain('/excursions');
    expect(principal).not.toContain('/reservations');
    expect(racine.querySelector('.djerba-nav')).toBeNull();
  });

  it('affiche le menu de Djerba (excursions, réservations, budget) une fois entré à Djerba', async () => {
    for (const adresse of ['/destinations/djerba', '/excursions', '/excursions/3/modifier', '/reservations', '/budget-djerba']) {
      TestBed.resetTestingModule();
      const racine = await ouvrir(adresse);
      const djerba = liens(racine, '.djerba-nav a');
      expect(djerba, adresse).toEqual(['/destinations/djerba', '/excursions', '/reservations', '/budget-djerba']);
    }
  });
});

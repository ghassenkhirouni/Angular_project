import { afterNextRender, Component, DestroyRef, ElementRef, inject, input, viewChild, ViewEncapsulation } from '@angular/core';
import * as L from 'leaflet';
import { MapPoint } from '../core/zones';
import { PointDialog } from './point-dialog';

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Petite carte Leaflet affichant une liste de points d'intérêt. */
@Component({
  selector: 'app-points-map',
  imports: [PointDialog],
  template: `<div #map class="pmap" role="application" [attr.aria-label]="label()"></div><app-point-dialog />`,
  styles: `
    app-points-map { display: block; }
    .pmap { height: 100%; min-height: 360px; border-radius: var(--radius); box-shadow: var(--shadow-lg); z-index: 0; background: #cfe3f1; }
  `,
  encapsulation: ViewEncapsulation.None,
})
export class PointsMap {
  readonly points = input.required<MapPoint[]>();
  readonly label = input('Carte');

  private readonly mapEl = viewChild.required<ElementRef<HTMLElement>>('map');
  private readonly dialog = viewChild.required(PointDialog);
  private map?: L.Map;
  private readonly markers: L.CircleMarker[] = [];
  private touched = false;

  constructor() {
    afterNextRender(() => this.init());
    inject(DestroyRef).onDestroy(() => this.map?.remove());
  }

  /** Centre la carte sur un point et ouvre sa fenêtre photos & vidéo. */
  focus(index: number): void {
    const marker = this.markers[index];
    if (!marker || !this.map) return;
    this.touched = true;
    this.map.flyTo(marker.getLatLng(), 13, { duration: 0.8 });
    this.dialog().open(this.points()[index]);
  }

  private init(): void {
    const map = L.map(this.mapEl().nativeElement, { scrollWheelZoom: false, minZoom: 6, maxZoom: 16 });
    this.map = map;
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    map.on('click', () => map.scrollWheelZoom.enable());
    map.on('mouseout', () => map.scrollWheelZoom.disable());

    for (const p of this.points()) {
      this.markers.push(
        L.circleMarker([p.lat, p.lng], { radius: 8, color: '#fff', weight: 2, fillColor: '#c8102e', fillOpacity: 1 })
          .bindTooltip(escapeHtml(p.name), { direction: 'top', offset: [0, -6] })
          .on('click', () => this.dialog().open(p))
          .addTo(map),
      );
    }
    const bounds = L.latLngBounds(this.points().map((p) => [p.lat, p.lng] as L.LatLngTuple)).pad(0.15);
    map.fitBounds(bounds);

    // Recadre la carte quand son conteneur change de taille, tant que le visiteur n'y a pas touché.
    const el = this.mapEl().nativeElement;
    for (const type of ['pointerdown', 'wheel', 'keydown']) {
      el.addEventListener(type, () => (this.touched = true), { passive: true });
    }
    const observer = new ResizeObserver(() => {
      map.invalidateSize();
      if (!this.touched) map.fitBounds(bounds, { animate: false });
    });
    observer.observe(el);
    map.on('unload', () => observer.disconnect());
  }
}

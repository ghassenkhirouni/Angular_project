import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExcursionService } from '../../../core/excursion.service';
import * as L from 'leaflet';
import { MapPoint, Zone, ZONES } from '../../core/zones';
import { BookableExcursions } from '../../shared/bookable-excursions';
import { PointDialog } from '../../shared/point-dialog';

const TUNISIA_BOUNDS: L.LatLngBoundsExpression = [
  [30.2, 7.4],
  [37.6, 11.7],
];

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

@Component({
  selector: 'app-tunisia-map',
  imports: [RouterLink, PointDialog, BookableExcursions],
  templateUrl: './map.html',
  styleUrl: './map.css',
  // Les marqueurs sont créés par Leaflet hors du template : styles non encapsulés (classes préfixées « tmap- »).
  encapsulation: ViewEncapsulation.None,
})
export class TunisiaMap {
  private readonly mapEl = viewChild.required<ElementRef<HTMLElement>>('map');
  private readonly dialog = viewChild.required(PointDialog);

  /** Excursions réservables, affichées quand Djerba est sélectionnée. */
  protected readonly excursions = inject(ExcursionService);
  protected readonly zones = ZONES;
  protected readonly regions = ['Nord', 'Sahel & Centre', 'Sud'] as const;
  protected readonly selectedId = signal('djerba');
  protected readonly selected = computed(() => this.zones.find((z) => z.id === this.selectedId())!);

  private map?: L.Map;
  private readonly markers = new Map<string, L.Marker>();
  private readonly pointsLayer = L.layerGroup();

  constructor() {
    this.excursions.load();
    afterNextRender(() => this.initMap());
    inject(DestroyRef).onDestroy(() => this.map?.remove());
  }

  protected zonesOf(region: string): Zone[] {
    return this.zones.filter((z) => z.region === region);
  }

  /** Sélectionne une zone et y déplace la carte. */
  protected select(zone: Zone, fly = true): void {
    this.selectedId.set(zone.id);
    this.refreshMarkers();
    this.showPoints(zone);
    if (fly) {
      this.map?.flyTo([zone.lat, zone.lng], zone.zoom, { duration: 1.2 });
    }
  }

  /** Amène la liste des excursions à l'écran (elle est sous la carte sur petit écran). */
  protected showBooking(): void {
    document.getElementById('tmap-booking-title')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  protected showAll(): void {
    this.map?.flyToBounds(TUNISIA_BOUNDS, { duration: 1 });
  }

  private initMap(): void {
    const map = L.map(this.mapEl().nativeElement, {
      minZoom: 6,
      maxZoom: 16,
      maxBounds: [
        [28.5, 4.5],
        [39.5, 14.5],
      ],
      scrollWheelZoom: false,
    });
    this.map = map;

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    // Vue d'ensemble : seules les étiquettes de Djerba et de la zone active restent visibles.
    const updateLabels = () => map.getContainer().classList.toggle('tmap--far', map.getZoom() < 8);
    map.on('zoomend', updateLabels);
    map.fitBounds(TUNISIA_BOUNDS);
    updateLabels();
    // Zoom à la molette seulement après un clic sur la carte, pour ne pas bloquer le défilement de la page.
    map.on('click', () => map.scrollWheelZoom.enable());
    map.on('mouseout', () => map.scrollWheelZoom.disable());

    for (const zone of this.zones) {
      const marker = L.marker([zone.lat, zone.lng], {
        icon: this.zoneIcon(zone),
        title: zone.name,
        alt: zone.name,
        zIndexOffset: zone.featured ? 1000 : 0,
      })
        .addTo(map)
        .on('click', () => this.select(zone));
      this.markers.set(zone.id, marker);
    }

    this.pointsLayer.addTo(map);
    this.showPoints(this.selected());
  }

  private zoneIcon(zone: Zone): L.DivIcon {
    const classes = [
      'tmap-pin',
      zone.featured ? 'tmap-pin--featured' : '',
      zone.id === this.selectedId() ? 'tmap-pin--active' : '',
    ].join(' ');
    return L.divIcon({
      className: '',
      html: `<span class="${classes}"><span class="tmap-pin__dot"></span><span class="tmap-pin__label">${escapeHtml(zone.name)}</span></span>`,
      iconSize: [0, 0],
    });
  }

  private refreshMarkers(): void {
    for (const zone of this.zones) {
      this.markers.get(zone.id)?.setIcon(this.zoneIcon(zone));
    }
  }

  /** Affiche les points d'intérêt détaillés de la zone sélectionnée. */
  private showPoints(zone: Zone): void {
    this.pointsLayer.clearLayers();
    for (const point of zone.points ?? []) {
      L.circleMarker([point.lat, point.lng], {
        radius: 7,
        color: '#ffffff',
        weight: 2,
        fillColor: '#c8102e',
        fillOpacity: 1,
      })
        .bindTooltip(escapeHtml(point.name), { direction: 'top', offset: [0, -6] })
        .on('click', () => this.dialog().open(point))
        .addTo(this.pointsLayer);
    }
  }

  /** Centre la carte sur un point d'intérêt et ouvre sa fenêtre photos & vidéo. */
  protected focusPoint(index: number): void {
    const layer = this.pointsLayer.getLayers()[index] as L.CircleMarker | undefined;
    const point: MapPoint | undefined = this.selected().points?.[index];
    if (!layer || !point || !this.map) return;
    this.map.flyTo(layer.getLatLng(), 13, { duration: 0.8 });
    this.dialog().open(point);
  }
}

import { Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import { MapPoint } from '../core/zones';

/** Fenêtre « photos & vidéo » ouverte quand on clique sur un point rouge de la carte. */
@Component({
  selector: 'app-point-dialog',
  template: `
    <dialog #dlg class="pd" (close)="onClosed()" (click)="onBackdrop($event)" aria-labelledby="pd-title">
      @if (point(); as p) {
        <div class="pd__inner">
          <header class="pd__head">
            <div>
              <h2 id="pd-title">{{ p.name }}</h2>
              <p>{{ p.text }}</p>
            </div>
            <button type="button" class="pd__close" (click)="close()" aria-label="Fermer">✕</button>
          </header>

          @if (photos().length) {
            <figure class="pd__stage">
              <img [src]="current()!.src" [alt]="current()!.alt" />
              @if (photos().length > 1) {
                <button type="button" class="pd__nav pd__nav--prev" (click)="step(-1)" aria-label="Photo précédente">‹</button>
                <button type="button" class="pd__nav pd__nav--next" (click)="step(1)" aria-label="Photo suivante">›</button>
              }
              <figcaption>{{ current()!.alt }} · {{ current()!.credit }} · {{ index() + 1 }}/{{ photos().length }}</figcaption>
            </figure>
            @if (photos().length > 1) {
              <div class="pd__thumbs" role="group" aria-label="Choisir une photo">
                @for (ph of photos(); track ph.src; let i = $index) {
                  <button type="button" [class.on]="i === index()" (click)="index.set(i)" [attr.aria-label]="'Photo ' + (i + 1)">
                    <img [src]="ph.src" alt="" loading="lazy" />
                  </button>
                }
              </div>
            }
          }

          @if (p.media?.video; as v) {
            <h3>Vidéo</h3>
            <video class="pd__video" controls preload="none" playsinline [attr.poster]="v.poster ?? null">
              <source [src]="v.src" type="video/webm" />
              Votre navigateur ne peut pas lire cette vidéo.
            </video>
            <p class="pd__credit">{{ v.title }} · {{ v.credit }}</p>
          }

          <div class="pd__links">
            <a [href]="videoSearch()" target="_blank" rel="noopener noreferrer">▶ Chercher des vidéos de {{ p.name }}</a>
            <a [href]="photoSearch()" target="_blank" rel="noopener noreferrer">🖼 Plus de photos (Wikimedia Commons)</a>
          </div>
        </div>
      }
    </dialog>
  `,
  styleUrl: './point-dialog.css',
})
export class PointDialog {
  private readonly dlg = viewChild.required<ElementRef<HTMLDialogElement>>('dlg');

  protected readonly point = signal<MapPoint | null>(null);
  protected readonly index = signal(0);
  protected readonly photos = computed(() => this.point()?.media?.photos ?? []);
  protected readonly current = computed(() => this.photos()[this.index()]);

  protected readonly videoSearch = computed(
    () => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(`${this.point()?.name ?? ''} Djerba Tunisie`),
  );
  protected readonly photoSearch = computed(
    () => 'https://commons.wikimedia.org/w/index.php?ns6=1&search=' + encodeURIComponent(`${this.point()?.name ?? ''} Djerba`),
  );

  private opener: HTMLElement | null = null;

  open(point: MapPoint): void {
    this.opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    this.point.set(point);
    this.index.set(0);
    const el = this.dlg().nativeElement;
    if (!el.open) el.showModal();
  }

  close(): void {
    this.dlg().nativeElement.close();
  }

  protected step(delta: number): void {
    const n = this.photos().length;
    this.index.update((i) => (i + delta + n) % n);
  }

  protected onClosed(): void {
    // Arrête une vidéo éventuellement en lecture et rend le focus.
    this.dlg().nativeElement.querySelector('video')?.pause();
    this.opener?.focus();
  }

  /** Clic sur le fond sombre (en dehors du contenu) : ferme la fenêtre. */
  protected onBackdrop(event: MouseEvent): void {
    if (event.target === this.dlg().nativeElement) this.close();
  }
}

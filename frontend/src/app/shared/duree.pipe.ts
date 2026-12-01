import { Pipe, PipeTransform } from '@angular/core';

/** Pipe personnalisé : 2.5 devient « 2 h 30 », 0.75 devient « 45 min ». */
@Pipe({ name: 'duree' })
export class DureePipe implements PipeTransform {
  transform(hours: number | null | undefined): string {
    if (hours == null || !Number.isFinite(hours) || hours <= 0) return '—';

    const totalMinutes = Math.round(hours * 60);
    const h = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (h === 0) return `${minutes} min`;
    return minutes === 0 ? `${h} h` : `${h} h ${String(minutes).padStart(2, '0')}`;
  }
}

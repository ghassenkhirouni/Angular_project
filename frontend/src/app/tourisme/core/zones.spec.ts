import { ZONES } from './zones';

describe('Zones de la carte', () => {
  const points = ZONES.flatMap((zone) => (zone.points ?? []).map((point) => ({ zone, point })));

  it('donne à chaque zone des points d’intérêt proches de son centre', () => {
    for (const zone of ZONES) {
      expect(zone.points?.length, zone.name).toBeGreaterThanOrEqual(2);
    }
    for (const { zone, point } of points) {
      expect(Math.abs(point.lat - zone.lat), `${point.name} (latitude)`).toBeLessThan(1);
      expect(Math.abs(point.lng - zone.lng), `${point.name} (longitude)`).toBeLessThan(1);
    }
  });

  it('place tous les points en Tunisie, sans doublon de nom', () => {
    for (const { point } of points) {
      expect(point.lat, point.name).toBeGreaterThan(30);
      expect(point.lat, point.name).toBeLessThan(37.6);
      expect(point.lng, point.name).toBeGreaterThan(7.4);
      expect(point.lng, point.name).toBeLessThan(11.7);
    }
    const names = points.map(({ point }) => point.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('associe à chaque point au moins une photo, avec texte alternatif, auteur et licence', () => {
    for (const { point } of points) {
      const photos = point.media?.photos ?? [];
      expect(photos.length, point.name).toBeGreaterThan(0);
      for (const photo of photos) {
        expect(photo.src, point.name).toMatch(/^https:\/\/upload\.wikimedia\.org\//);
        expect(photo.alt.length, point.name).toBeGreaterThan(5);
        expect(photo.credit, point.name).toMatch(/ · (CC|Public domain)/);
      }
    }
  });

  it('fournit aux destinations autres que Djerba de quoi bâtir leur page', () => {
    for (const zone of ZONES.filter((z) => z.id !== 'djerba')) {
      expect(zone.access, zone.name).toBeTruthy();
      expect(zone.bestTime, zone.name).toBeTruthy();
      expect(zone.experiences?.length, zone.name).toBe(3);
    }
  });
});

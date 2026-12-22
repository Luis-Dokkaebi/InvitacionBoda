import { STORY } from './story/content.js';

/**
 * Links para llegar al salón. En el celular, el link de Google Maps abre la app si está
 * instalada (si no, Google Maps en el navegador). Con coordenadas también se ofrecen
 * Waze y Apple Maps, que abren su app y empiezan la ruta.
 */
export function mapLinks() {
  const { url, lat, lng } = STORY.venue.map;
  const links = [{ id: 'google', label: 'Google Maps', href: url }];
  if (Number.isFinite(lat) && Number.isFinite(lng)) {
    links.push(
      { id: 'waze', label: 'Waze', href: `https://waze.com/ul?ll=${lat},${lng}&navigate=yes` },
      {
        id: 'apple',
        label: 'Apple Maps',
        href: `https://maps.apple.com/?daddr=${lat},${lng}&q=${encodeURIComponent(STORY.venue.name)}`,
      }
    );
  }
  return links;
}

import { STORY } from './story/content.js';

/**
 * Links para llegar al salón. En el celular cada link abre su app si está instalada
 * (Google Maps, Waze o Apple Maps); si no, abre el mapa en el navegador.
 * Waze y Apple Maps usan las coordenadas si existen; si no, buscan la dirección.
 */
export function mapLinks() {
  const { url, address, lat, lng } = STORY.venue.map;
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lng);
  const place = encodeURIComponent(`${STORY.venue.name}, ${address}`);
  const links = [{ id: 'google', label: 'Google Maps', href: url }];
  if (hasCoords) {
    links.push(
      { id: 'waze', label: 'Waze', href: `https://waze.com/ul?ll=${lat},${lng}&navigate=yes` },
      { id: 'apple', label: 'Apple Maps', href: `https://maps.apple.com/?daddr=${lat},${lng}&q=${place}` }
    );
  } else if (address) {
    const query = encodeURIComponent(address);
    links.push(
      { id: 'waze', label: 'Waze', href: `https://waze.com/ul?q=${query}&navigate=yes` },
      { id: 'apple', label: 'Apple Maps', href: `https://maps.apple.com/?daddr=${query}` }
    );
  }
  return links;
}

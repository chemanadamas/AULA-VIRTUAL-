// Íconos genéricos en SVG (sin dependencias externas) usados como imágenes
// de ejemplo para cursos, docente y pantallas de pago.

const ICONS = {
  anatomia: '<circle cx="12" cy="4.5" r="2.1"/><path d="M12 6.6v6M8.2 9.2h7.6M12 12.6l-3.4 6.4M12 12.6l3.4 6.4M8.8 9.2 6 6.8M15.2 9.2 18 6.8"/>',
  semiologia: '<path d="M6.5 3v5.2a3 3 0 0 0 6 0V3M12.5 3v5.2a3 3 0 0 0 3 3v1.6a4.2 4.2 0 0 1-8.4 0"/><circle cx="18.3" cy="14.8" r="2"/>',
  ecg: '<rect x="2.2" y="4.5" width="19.6" height="15" rx="2.2"/><path d="M4.5 12.3h3.3l1.6-4.2 2.1 8.4 1.7-6.3 1 2.1h5.8"/>',
  farmaco: '<g transform="rotate(-40 12 12)"><rect x="4.2" y="9" width="15.6" height="6" rx="3"/><line x1="12" y1="9" x2="12" y2="15"/></g>',
  suturas: '<path d="M3 16.5c2.8 0 2.8-3 5.6-3s2.8 3 5.6 3 2.8-3 5.6-3"/><circle cx="19" cy="6.2" r="1.6"/><path d="M19 7.8 9.4 17.4"/>',
  urgencias: '<path d="M12 3.2 19.5 6v6c0 4.6-3.2 7.4-7.5 8.3-4.3-.9-7.5-3.7-7.5-8.3V6z"/><path d="M12 8.4v7.2M8.4 12h7.2"/>',
  guardia: '<circle cx="11" cy="13.2" r="7.8"/><path d="M11 9.2v4l2.8 1.8"/><path d="M8.2 2.4h5.6M11 2.4v2"/><path d="M18.4 5.2l1.6 1.6"/>',
  person: '<circle cx="12" cy="8.2" r="4"/><path d="M4 20c0-4.2 4-6.4 8-6.4s8 2.2 8 6.4"/>',
  play: '<circle cx="12" cy="12" r="9.2"/><path d="M10 8.2 16 12l-6 3.8z"/>',
  qr: '<rect x="3" y="3" width="6.2" height="6.2"/><rect x="14.8" y="3" width="6.2" height="6.2"/><rect x="3" y="14.8" width="6.2" height="6.2"/><rect x="13.6" y="13.6" width="3.4" height="3.4"/><rect x="17.8" y="13.6" width="3.4" height="3.4"/><rect x="13.6" y="17.8" width="3.4" height="3.4"/><rect x="17.8" y="17.8" width="3.4" height="3.4"/>'
};

function iconSvg(key, size) {
  const s = size || 28;
  const body = ICONS[key] || ICONS.person;
  return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
}

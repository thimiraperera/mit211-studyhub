/* ============================================================
   MIT211 STUDY HUB — line-art icon set
   Minimal stroke-based icons (24x24, currentColor), no emoji.
   ============================================================ */

const ICONS = {
  home: '<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v9a1 1 0 0 0 1 1h4v-6h2v6h4a1 1 0 0 0 1-1v-9"/>',
  flame: '<path d="M12 3c1 3-3 4-3 7.5A3 3 0 0 0 12 14a3 3 0 0 0 3-3.5C16.5 12 18 13.5 18 16a6 6 0 1 1-12 0c0-4 2-5 3-7 .3 1 .8 1.6 1.2 2C11.6 6.2 11.2 4.8 12 3Z"/>',
  bolt: '<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/>',
  brain: '<path d="M9.5 4.2A2.7 2.7 0 0 0 7 6.9v.4a3 3 0 0 0-1.3 5.6A3 3 0 0 0 8.5 17a2.7 2.7 0 0 0 2.7-2.7V6.9a2.7 2.7 0 0 0-1.7-2.7Z"/><path d="M14.5 4.2A2.7 2.7 0 0 1 17 6.9v.4a3 3 0 0 1 1.3 5.6A3 3 0 0 1 15.5 17a2.7 2.7 0 0 1-2.7-2.7V6.9a2.7 2.7 0 0 1 1.7-2.7Z"/>',
  moon: '<path d="M20 14.2A8 8 0 1 1 9.8 4a6.5 6.5 0 0 0 10.2 10.2Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.6M12 18.9v2.6M4.2 12H1.6M22.4 12h-2.6M6 6l1.8 1.8M16.2 16.2 18 18M6 18l1.8-1.8M16.2 7.8 18 6"/>',
  target: '<circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="8.7" cy="8.7" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.3" cy="8.7" r="1.1" fill="currentColor" stroke="none"/><circle cx="8.7" cy="15.3" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.3" cy="15.3" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.1" fill="currentColor" stroke="none"/>',
  refresh: '<path d="M4 4.5v5h5"/><path d="M20 19.5v-5h-5"/><path d="M4.7 14.5A8 8 0 0 0 19 15.8"/><path d="M19.3 9.5A8 8 0 0 0 5 8.2"/>',
  award: '<circle cx="12" cy="8.5" r="5"/><path d="M8.7 12.9 7 21l5-3 5 3-1.7-8.1"/>',
  trophy: '<path d="M7 4h10v4a5 5 0 0 1-10 0V4Z"/><path d="M7 5H4a3 3 0 0 0 3 5"/><path d="M17 5h3a3 3 0 0 1-3 5"/><path d="M12 13v3M9 20h6M9.5 20c0-1.7.7-2.5 2.5-3 1.8.5 2.5 1.3 2.5 3"/>',
  bookOpen: '<path d="M12 6.2c-1.6-1.3-4.2-2.1-8-2.1v13c3.8 0 6.4.8 8 2.1 1.6-1.3 4.2-2.1 8-2.1v-13c-3.8 0-6.4.8-8 2.1Z"/><path d="M12 6.2v13"/>',
  book: '<path d="M6 3.5h9a2 2 0 0 1 2 2V21H8a2 2 0 0 1-2-2V3.5Z"/><path d="M6 17.5h11"/>',
  layers: '<path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="M3 12l9 5 9-5"/><path d="M3 16l9 5 9-5"/>',
  helpCircle: '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.7 2.7 0 0 1 5.2.9c0 1.8-2.5 2-2.5 3.7"/><circle cx="12" cy="17" r="0.7" fill="currentColor" stroke="none"/>',
  check: '<path d="M4 12.5 9.5 18 20 6"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M7.3 12.5 10.5 15.7 16.8 8.8"/>',
  xCircle: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  magnet: '<path d="M6.5 3.5h4V13a1.5 1.5 0 0 0 3 0V3.5h4V13a5.5 5.5 0 0 1-11 0V3.5Z"/><path d="M6.5 7.8H2.3M21.7 7.8h-4.2"/>',
  pin: '<path d="M12 21s7-6.7 7-11.8A7 7 0 0 0 5 9.2C5 14.3 12 21 12 21Z"/><circle cx="12" cy="9.3" r="2.3"/>',
  fileText: '<path d="M7 3h7l4 4v14H7Z"/><path d="M14 3v4h4"/><path d="M9.3 12h5.4M9.3 15.5h5.4M9.3 8.5h2.2"/>',
  lightbulb: '<path d="M9.3 18.2h5.4M10.2 21h3.6"/><path d="M12 3.3a6 6 0 0 0-3.5 10.9c.5.4.9 1 1 1.7l.1.4h4.8l.1-.4c.1-.7.5-1.3 1-1.7A6 6 0 0 0 12 3.3Z"/>',
  tag: '<path d="M3 12.3V5.2a2 2 0 0 1 2-2h7.3L21 10.6a2 2 0 0 1 0 2.9l-7.6 7.6a2 2 0 0 1-2.9 0L3 12.3Z"/><circle cx="7.9" cy="7.9" r="1.4" fill="currentColor" stroke="none"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.3l3.8 2.2"/>',
  leaf: '<path d="M5 20c0-8.2 4-14.2 14-15.2C19 14.8 15 18.8 5 20Z"/><path d="M6.3 18.7c3-3 5.2-6 12-13"/>',
  volume: '<path d="M4 9.3v5.4h4l5 4V5.3l-5 4H4Z"/><path d="M17 9a5.2 5.2 0 0 1 0 6"/><path d="M19.6 6.4a9 9 0 0 1 0 11.2"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8"/>',
  chevronLeft: '<path d="M15 5 8 12l7 7"/>',
  chevronRight: '<path d="M9 5l7 7-7 7"/>',
  arrowUp: '<path d="M12 19V6"/><path d="M6 11l6-6 6 6"/>',
  sparkle: '<path d="M12 3.5c.6 3 2 4.4 5 5-3 .6-4.4 2-5 5-.6-3-2-4.4-5-5 3-.6 4.4-2 5-5Z"/><path d="M19 14.5c.3 1.3.9 1.9 2.2 2.2-1.3.3-1.9.9-2.2 2.2-.3-1.3-.9-1.9-2.2-2.2 1.3-.3 1.9-.9 2.2-2.2Z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15 9-4 2-2 4 4-2 2-4Z"/>',
};

function icon(name, cls){
  const inner = ICONS[name];
  if(!inner) return "";
  return `<svg class="icon${cls ? " "+cls : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

if (typeof window !== "undefined") { window.ICONS = ICONS; window.icon = icon; }

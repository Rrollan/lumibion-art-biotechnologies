const shapes = {
  microscope: '<path d="m9 3 5 2-2.2 5.5-5-2L9 3Zm2.8 7.5L10.7 13m-5.2.5h8M8 14v3m8-10a6.2 6.2 0 0 1-1.8 12.1h-3M4 21h16"/>',
  field: '<path d="M3 10h18M8 10a4 4 0 0 1 8 0M12 2v1.5M5 4l1.2 1.2M19 4l-1.2 1.2M3 21l8-9m0 9 3-9m7 9-4-9"/>',
  investment: '<path d="M4 3.5V20h16.5M7.5 16l4.5-4.5 3 2.5L21 7m-4.5 0H21v4.5"/>',
  guide: '<path d="M12 5.5C9 3.7 6 3.7 3 4.6v14.1c3-.9 6-.8 9 1 3-1.8 6-1.9 9-1V4.6c-3-.9-6-.9-9 .9Zm0 0v14.2M6.2 8c1.2 0 2.3.2 3.4.7m-3.4 3c1.2 0 2.3.2 3.4.7"/>',
  envelope: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  sprout: '<path d="M12 21v-9m0 4c0-4-3-7-8-7 0 4.5 3 7 8 7Zm0-4c0-4.5 3-7.5 8-8 0 5-3 8-8 8ZM7 21h10"/>',
  compare: '<path d="M12 3v18M4 7h5m6 0h5M4 17h5m6 0h5m-13-7h2m6 0h2m-2 4h5m-16 0h5"/>',
  sample: '<path d="M8 3h8m-7 0v3l-3.7 8.1a4.4 4.4 0 0 0 4 6.2h5.4a4.4 4.4 0 0 0 4-6.2L15 6V3M7.5 12.5h9M10 16.5h.1m3-2h.1"/>',
  measure: '<path d="m3.5 15 12-12 5 5-12 12-5-5Zm9-8 2 2m-5 1 2 2m-5 1 2 2"/>',
  location: '<path d="M19 9.5c0 5-7 11.5-7 11.5S5 14.5 5 9.5a7 7 0 1 1 14 0Z"/><circle cx="12" cy="9.5" r="2.2"/>',
  send: '<path d="m3 10 18-6-6 17-3.1-7.6L3 10Zm8.9 3.4L21 4"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  arrowRight: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  arrowDown: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
};

export function icon(name) {
  if (!Object.hasOwn(shapes, name)) throw new Error(`Unknown site icon: ${name}`);
  return `<svg class="site-icon" data-icon="${name}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${shapes[name]}</svg>`;
}

/**
 * Text and figures drawn inside the metric phone mockup. Invented sample
 * data; change it freely (it is decoration, hidden from screen readers).
 */
export const phone = {
  time: '9:41',
  title: 'Movement',
  balanceLabel: 'Median day, last 90 days',
  balance: '7,412 steps',
  trend: '+4% against the 12-week baseline',
  tabs: ['90 days', '12 months'],
  sort: 'Weekly',
};

/** Glyphs for the period rows (24 × 24, filled with the current colour). */
export const glyphs = {
  up: 'M12 6l7 10H5z',
  bars: 'M4 20V10h3v10zm6 0V4h3v16zm6 0v-7h3v7z',
  flat: 'M5 11h14v2H5z',
  down: 'M12 18 5 8h14z',
  gap: 'M4 11h4v2H4zm6 0h4v2h-4zm6 0h4v2h-4z',
} as const;

export const rows: { glyph: keyof typeof glyphs; name: string; meta: string; amount: string; date: string; muted?: boolean }[] = [
  { glyph: 'up', name: 'This week', meta: '7 of 7 days recorded', amount: '8,140', date: 'median' },
  { glyph: 'bars', name: 'Last week', meta: '7 of 7 days recorded', amount: '7,390', date: 'median' },
  { glyph: 'down', name: 'Week of 24 Nov', meta: '6 of 7 days recorded', amount: '5,980', date: 'median' },
  { glyph: 'flat', name: 'Week of 17 Nov', meta: '7 of 7 days recorded', amount: '7,210', date: 'median' },
  { glyph: 'gap', name: 'Week of 10 Nov', meta: '2 of 7 days recorded', amount: '—', date: 'too sparse', muted: true },
];

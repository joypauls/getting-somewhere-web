/**
 * Text and figures drawn inside the hero's phone mockup and its floating card.
 * Invented sample data; change it freely (the mockup is decoration, hidden from
 * screen readers).
 */
export const phone = {
  time: '9:41',
  greeting: 'Movement',
  user: 'Last 90 days',
  initials: 'GS',
  card: { label: 'Median day', date: '87 of 90 days recorded', amount: '7,412 steps', trend: '+4% against your 12-week baseline', mark: '90d' },
  nextCard: { label: 'Baseline', date: '12 weeks', amount: '7,120', trend: 'steps / day' },
  listTitle: 'Recent days',
};

/** Glyphs for the day rows (24 × 24, filled with the current colour). */
export const glyphs = {
  up: 'M12 6l7 10H5z',
  bars: 'M4 20V10h3v10zm6 0V4h3v16zm6 0v-7h3v7z',
  flat: 'M5 11h14v2H5z',
  gap: 'M4 11h4v2H4zm6 0h4v2h-4zm6 0h4v2h-4z',
} as const;

export const rows: { glyph: keyof typeof glyphs; name: string; meta: string; amount: string; date: string; muted?: boolean }[] = [
  { glyph: 'up', name: 'Monday', meta: 'Highest day in four weeks', amount: '12,480', date: '8 Dec' },
  { glyph: 'bars', name: 'Sunday', meta: 'Within your usual range', amount: '7,260', date: '7 Dec' },
  { glyph: 'flat', name: 'Saturday', meta: 'Below the rolling mean', amount: '3,910', date: '6 Dec' },
  { glyph: 'gap', name: 'Friday', meta: 'No samples recorded', amount: '—', date: '5 Dec', muted: true },
];

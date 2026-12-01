// Bore & Bend's colours. Two kinds, on purpose:
//  - ACCENTS colour buttons and links. Every one keeps white text readable on
//    it and stays readable as text on the paper and tile backgrounds (WCAG AA,
//    4.5:1 or more; measured in DESIGN.md) — the owner picks one in the
//    dashboard and cannot pick anything else.
//  - The three pipe colours (cold, hot, waste) belong to the pipe map and are
//    fixed in the stylesheet: they mean something (the colours of the lines),
//    so they are not decoration the owner changes.
export const ACCENTS = [
  { value: '#a3441b', label: 'Copper' }, // 6.18:1 with white, 5.66:1 on paper
  { value: '#1d5c9c', label: 'Mains blue' }, // 6.86:1, 6.28:1
  { value: '#0c5c5a', label: 'Deep teal' }, // 7.79:1, 7.15:1
  { value: '#2b6340', label: 'Valve green' }, // 7.09:1, 6.50:1
  { value: '#13232e', label: 'Ink' }, // 16.06:1, 14.72:1
] as const;

export const DEFAULT_ACCENT = ACCENTS[0].value;

/** A darker shade of an approved accent for hover and pressed states. */
export function accentHover(value: string): string {
  const n = parseInt(value.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * 0.82);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
}

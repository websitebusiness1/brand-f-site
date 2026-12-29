const HEX = /^#[0-9a-f]{6}$/i;
const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
  return 0.2126 * c((n >> 16) & 255) + 0.7152 * c((n >> 8) & 255) + 0.0722 * c(n & 255);
};
const ratio = (a: string, b: string) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };

/**
 * The brand's accent color. Filled areas (sale badges, buttons) use exactly what was picked, with black or white
 * text on top. Accent-colored text and outlines sit on black, so very dark colors fall back to off-white there.
 */
export function applyAccent(raw: unknown) {
  const root = document.documentElement.style;
  const accent = typeof raw === 'string' && HEX.test(raw) ? raw.toLowerCase() : '#f4f4f2';
  root.setProperty('--accent', accent);
  root.setProperty('--accent-text', ratio(accent, '#000000') >= 3 ? accent : '#f4f4f2');
  root.setProperty('--on-accent', ratio(accent, '#ffffff') >= ratio(accent, '#000000') ? '#ffffff' : '#000000');
}

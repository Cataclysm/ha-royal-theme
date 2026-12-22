// Gold primary scale for the Royal theme, computed like HA derives --ha-color-primary-* from a theme's primary
// colour (frontend src/common/color/palette.ts: normalizeLuminance, then generateColorPalette in OKLCH).
import { formatHex as fh, oklch, wcagLuminance, clampChroma } from 'culori';
// in-gamut by lowering chroma (keeps the hue); plain clipping, as HA does, turns the darkest golds red-brown
const formatHex = c => fh(clampChroma(c, 'oklch'));

const normalize = color => {
  const base = oklch(color), lum = wcagLuminance(base);
  if (lum >= 0.3 && lum <= 0.6) return color;
  const target = lum < 0.3 ? 0.3 : 0.6;
  let lo = 0, hi = 1, l = 0.5;
  for (let i = 0; i < 10; i++) {
    l = (lo + hi) / 2;
    const t = wcagLuminance({ ...base, l });
    if (Math.abs(t - target) < 0.01) break;
    if (t < target) lo = l; else hi = l;
  }
  return formatHex({ ...base, l });
};

const palette = base => {
  const b = oklch(base);
  return [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95].map(step => {
    const name = `ha-color-primary-${String(step).padStart(2, '0')}`;
    if (step === 50) return [name, formatHex(b)];
    if (step < 50) { const f = step / 50; return [name, formatHex({ ...b, l: b.l * f, c: b.c * (0.9 + 0.1 * f) })]; }
    const f = (step - 50) / 45;
    return [name, formatHex({ ...b, l: Math.min(1, b.l + (1 - b.l) * f), c: b.c * Math.max(0, 1 - f * 0.7) })];
  });
};

const gold = '#e6b84a', base = normalize(gold);
console.log('luminance', wcagLuminance(oklch(gold)).toFixed(3), 'base', base);
for (const [k, v] of palette(base)) console.log(`  --${k}: ${v} !important;`);

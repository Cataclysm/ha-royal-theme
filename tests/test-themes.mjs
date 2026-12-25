// The design rules of the Royal themes: two themes with a dark and a light mode each, readable text and status colours that keep
// their meaning, the same frame around every card.
import fs from 'fs';
import {load} from 'js-yaml';

let failed = 0, passed = 0;
const check = (what, seen, bad = []) => { const ok = seen > 0 && !bad.length; ok ? passed++ : failed++; console.log(`${ok ? 'PASS' : 'FAIL'} ${what} (${seen} checked)${ok ? '' : `\n     ${bad.join('\n     ') || 'nothing to look at'}`}`); };
const dir = new URL('../themes/', import.meta.url), T = Object.assign({}, ...fs.readdirSync(dir).map(f => load(fs.readFileSync(new URL(f, dir), 'utf8'))));
const modes = Object.entries(T).flatMap(([name, t]) => Object.entries(t.modes || {}).map(([mode, v]) => ({at: `${name}, ${mode}`, name, mode, v})));

check('two themes, each dark and light', modes.length, modes.map(m => m.at).join() === 'Royal Glass, dark,Royal Glass, light,Royal, dark,Royal, light' ? [] : [modes.map(m => m.at).join(' | ')]);

// what a light mode sets on top of the dark one belongs to the Cataclysm cards (their dark values are the defaults)
{ const cards = /^(dash|waste-calendar|climate-rooms|status-chips|bambu-cards|area-tiles|power-meter|power-consumers|meter-readings|weather-outlook|unifi)-/, bad = [];
  for (const [name, t] of Object.entries(T)) { const {dark, light} = t.modes, only = (a, b) => Object.keys(a).filter(k => !(k in b) && !cards.test(k)); bad.push(...only(dark, light).map(k => `${name}: ${k} is missing in light mode`), ...only(light, dark).map(k => `${name}: ${k} is missing in dark mode`)); }
  check('both modes set the same variables', modes.length, bad); }

const rgb = c => { const h = /^#([0-9a-f]{6})$/i.exec(c)?.[1]; if (h) return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); const m = /^rgba?\(([\d., ]+)\)$/.exec(c)?.[1].split(',').map(Number); return m && m.slice(0, 3); };
const lum = c => { const [r, g, b] = c.map(x => (x /= 255) <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const [x, y] = [lum(rgb(a)), lum(rgb(b))].sort((p, q) => q - p); return (x + .05) / (y + .05); };
{ const bad = [], text = ['primary-text-color', 'secondary-text-color', 'primary-color', 'error-color', 'warning-color', 'success-color'];
  for (const m of modes) for (const k of text) { const c = contrast(m.v[k], m.v['card-background-color']); if (c < 4.5) bad.push(`${m.at}: ${k} ${m.v[k]} on a card has a contrast of ${c.toFixed(2)}, less than 4.5`); }
  for (const m of modes) { const c = contrast(m.v['text-primary-color'], m.v['primary-color']); if (c < 4.5) bad.push(`${m.at}: text on gold has a contrast of ${c.toFixed(2)}`); }
  check('text and status colours are readable on a card', modes.length * (text.length + 1), bad); }
{ const hue = c => { const [r, g, b] = rgb(c), hi = Math.max(r, g, b), d = hi - Math.min(r, g, b); return ((hi === r ? (g - b) / d : hi === g ? 2 + (b - r) / d : 4 + (r - g) / d) * 60 + 360) % 360; }, bad = [];
  for (const m of modes) for (const [k, from, to, word] of [['error-color', 350, 12, 'red'], ['warning-color', 20, 45, 'orange'], ['success-color', 100, 150, 'green'], ['primary-color', 36, 50, 'gold']]) { const h = hue(m.v[k]); if (!(from < to ? h >= from && h <= to : h >= from || h <= to)) bad.push(`${m.at}: ${k} ${m.v[k]} is not ${word}`); }
  check('one meaning, one colour: red, orange, green, gold', modes.length * 4, bad); }
check('corners of 8 px on every card', modes.length, modes.filter(m => m.v['ha-card-border-radius'] !== '8px').map(m => `${m.at}: ${m.v['ha-card-border-radius']}`));
check('Royal is solid, Royal Glass translucent', modes.length, modes.filter(m => /^rgba\(/.test(m.v['ha-card-background']) !== (m.name === 'Royal Glass')).map(m => `${m.at}: ${m.v['ha-card-background']}`));
check('the background is not fixed (it would repaint on every update and flicker)', modes.length, modes.filter(m => /\bfixed\b/.test(m.v['lovelace-background'])).map(m => m.at));

console.log(`test-themes: ${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;

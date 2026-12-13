// Drawn ornament for the lapis panels: the eight-point star lattice, the surah-name band and the opening shamsa.
// All line work in currentColor, so it follows the theme. Nothing here carries text or meaning.
const pt = (r, deg) => `${(r * Math.cos(deg * Math.PI / 180)).toFixed(2)} ${(r * Math.sin(deg * Math.PI / 180)).toFixed(2)}`;
/** eight-point star outline; its inner radius makes neighbours meet point to point */
const star = (r, turn = 0) => 'M' + Array.from({ length: 16 }, (_, i) => pt(i % 2 ? r * 0.7654 : r, i * 22.5 + turn)).join('L') + 'Z';

/** star-and-cross lattice that fills its panel */
export const lattice = () => `<svg class="lattice" aria-hidden="true"><defs><pattern id="khatam" width="76" height="76" patternUnits="userSpaceOnUse" x="50%" y="-38"><g transform="translate(38 38)" fill="none" stroke="currentColor"><path stroke-width="1.1" d="${star(38)}"/><path stroke-width=".7" opacity=".75" d="${star(23)}"/><path stroke-width=".7" opacity=".75" d="${Array.from({ length: 8 }, (_, i) => `M${pt(17.6, i * 45 + 22.5)}L${pt(29.08, i * 45 + 22.5)}`).join('')}"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#khatam)"/></svg>`;

// each end is drawn at a fixed size and the rules between them stretch with the box
const end = `<svg aria-hidden="true" preserveAspectRatio="xMinYMid slice" viewBox="0 0 400 62"><g fill="none" stroke="currentColor"><path stroke-width="1.4" d="M400 3H44C36 3 38 13 29 14C20 15 23 24 14 25C8 26 6 29 3 31C6 33 8 36 14 37C23 38 20 47 29 48C38 49 36 59 44 59H400"/><path stroke-width=".7" opacity=".65" d="M400 7.500H47C41 8 42 17 33 18C25 19 27 27 18 28.500L12 31L18 33.500C27 35 25 43 33 44C42 45 41 54 47 54.500H400"/></g><path fill="currentColor" transform="translate(33 31)" d="${star(5.5)}"/></svg>`;
export const cartouche = (html, cls = '') => `<div class="cartouche ${cls}"><span class="band" aria-hidden="true"><i>${end}</i><i>${end}</i></span>${html}</div>`;

/** the medallion that opens a manuscript, with the app's star and crescent at its heart */
export const shamsa = () => {
  const ring = (n, r, f) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${(360 / n) * i}) translate(0 ${-r})">${f(i)}</g>`).join('');
  return `<svg class="shamsa" viewBox="-120 -120 240 240" aria-hidden="true"><g fill="none" stroke="currentColor">
    <g stroke-width="1">${ring(16, 88, (i) => `<path d="M-17.300 1.700C-16-9-7-10 0-18C7-10 16-9 17.300 1.700"/><path d="M0-18V${i % 2 ? -24 : -29}"/>`)}</g>
    <g stroke-width=".7" opacity=".7">${ring(16, 84, () => '<path d="M0-12C5-6 5-2 0 3C-5-2-5-6 0-12Z"/>')}</g>
    <circle r="80" stroke-width="1.400"/><circle r="76" stroke-width=".7" opacity=".7"/>
    <g stroke-width="2.600" stroke-linejoin="round"><rect x="-50" y="-50" width="100" height="100" rx="3"/><rect x="-50" y="-50" width="100" height="100" rx="3" transform="rotate(45)"/></g>
    <circle r="43" stroke-width=".7" opacity=".7"/></g>
    <g fill="currentColor">${ring(8, 118, () => '<circle r="1.700"/>')}<path d="M18.500-22.800a27.700 27.700 0 1 0 0 45.600 23.300 23.300 0 1 1 0-45.600z"/><circle cx="23.300" r="4.300"/></g></svg>`;
};

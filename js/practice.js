import { words, plain } from './quran.js';

// Keep stop signs in the displayed text. Ignore them for word alignment.
// The corpus encodes open tanwin separately from its closed form.
const key = w => w.replace(/[ۖ-۞۩]/gu, '').replace(/ٗ/g,'ً').replace(/ٞ/g,'ٌ').replace(/ٖ/g,'ٍ');
export const searchWords = t => words(t).map(w => plain(w).replace(/[ٱأإآ]/g, 'ا').replace(/[ےى]/g,'ي')).filter(Boolean);

// Trace a longest common subsequence, so a word moved to a new position
// is highlighted in both passages. Original tokens are never rewritten.
export function differences(first, second) {
  const a = words(first).map(key), b = words(second).map(key);
  const rows = Array.from({ length: a.length+1 }, () => new Uint16Array(b.length+1));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = a[i-1] === b[j-1] ? rows[i-1][j-1]+1 : Math.max(rows[i-1][j],rows[i][j-1]);
    }
  }
  let i = a.length, j = b.length;
  const left = new Set(), right = new Set();
  while (i || j) {
    if (i && j && a[i-1] === b[j-1]) { i--; j--; }
    else if (i && (!j || rows[i-1][j] >= rows[i][j-1])) { i--; if (a[i]) left.add(i); }
    else { j--; if (b[j]) right.add(j); }
  }
  return [left, right];
}

// Visual windows only. No suggested stops or changes to recitation.
export function windows(t) {
  const ws = words(t);
  const pieces = [];
  for (let i = 0; i < ws.length;) {
    const left = ws.length-i;
    let length = Math.ceil(left / Math.ceil(left/9));
    if (left > 9) {
      const stop = ws.slice(i+3,i+Math.min(10,left-3)).findIndex(w => /[ۖۗۘۚۛ]/u.test(w));
      if (stop >= 0) length = stop+4;
    }
    pieces.push(ws.slice(i,i+length));
    i += length;
  }
  return pieces;
}

// A surah ending has no continuation. Rehearse its final two ayat instead.
export function bridgePair(a2, verses) {
  const to = Math.min(verses.length,a2+1);
  return { from: to-1, to, ending: to === a2,
    nextPage: verses[to-2].p !== verses[to-1].p,
    preview: verses[to] ? words(verses[to].t).filter(key).slice(0,2) : [] };
}

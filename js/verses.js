import { tr } from './locale.js';
// Shared rendering of verified Quran text (display text is never altered, only shown or hidden).
import { esc } from './ui.js';
import { arNum, words, loadTafsir, hafsVersesFor } from './quran.js';

export const mark = (n) => `<span class="am" aria-label="${tr("آية")} ${n}">${arNum(n)}</span>`;

/**
 * hide level: 0 all visible, 1 every 4th word hidden, 2 every other word, 3 only first word shown, 4 all hidden
 * revealed: Set of word indexes the user tapped to peek at
 */
export function verseHTML(t, a, { hide = 0, revealed, cloze, attrs = '' } = {}) {
  const ws = words(t);
  const hidden = (i) => {
    if (revealed?.has(i)) return false;
    if (cloze) return cloze.has(i);
    if (hide === 0) return false;
    if (hide === 1) return i % 4 === 3;
    if (hide === 2) return i % 2 === 1;
    if (hide === 3) return i > 0;
    return true;
  };
  return `<span ${attrs}>${ws.map((w, i) => `<span class="qw ${hidden(i) ? 'hid' : ''}" data-w="${a}:${i}" ${hidden(i) ? `role="button" tabindex="0" aria-label="${tr("كلمة مخفية، اضغط لإظهارها")}"` : ''}>${esc(w)}</span>`).join(' ')} ${mark(a)}</span>`;
}

/** tafsir groups for verses a1..a2: [{verses:[a..], hafs:[h..], text}] */
export async function tafsirGroups(riwaya, s, a1, a2) {
  const taf = await loadTafsir(s);
  const groups = [];
  for (let a = a1; a <= a2; a++) {
    const hs = await hafsVersesFor(riwaya, s, a);
    const last = groups[groups.length - 1];
    if (last && hs.every((h) => last.hafs.includes(h))) { last.verses.push(a); continue; }
    const fresh = last ? hs.filter((h) => !last.hafs.includes(h)) : hs;
    // the source repeats one explanation over a group of verses: show it once for the group
    const texts = [...new Set(fresh.map((h) => taf[h - 1]))].filter((t) => !last || t !== last.text);
    if (last && !texts.length) { last.verses.push(a); last.hafs.push(...fresh); continue; }
    groups.push({ verses: [a], hafs: hs, text: texts.join(' ') });
  }
  return groups;
}

export function tafsirHTML(g, riwaya) {
  const same = g.hafs.length === g.verses.length && g.hafs.every((h, i) => h === g.verses[i]);
  const note = riwaya === 'warsh' && !same
    ? `<span class="tiny muted"> (${tr("بترقيم حفص")}: ${g.hafs.length > 1 ? g.hafs[0] + '–' + g.hafs[g.hafs.length - 1] : g.hafs[0]})</span>` : '';
  return `<div class="tafsir small">${esc(g.text)}${note}</div>`;
}
export const TAFSIR_SRC = tr("التفسير الميسر — مجمع الملك فهد");

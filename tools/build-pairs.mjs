// Build same-reading suggestions from the local corpus, without storing duplicate ayah text.
import { readFileSync, writeFileSync } from 'node:fs';
import { searchWords } from '../js/practice.js';

const path = name => new URL('../data/'+name, import.meta.url);
for (const reading of ['hafs','warsh']) {
  const list = [], pairs = [], index = new Map();
  for (let s=1; s<=114; s++) {
    const verses = JSON.parse(readFileSync(path(reading+'/'+String(s).padStart(3,'0')+'.json')));
    pairs.push([]);
    verses.forEach(({ t }, i) => {
      const w = searchWords(t);
      const grams = new Set(w.slice(1).map((word,j) => w[j]+' '+word));
      const item = { s, a:i+1, w, grams };
      list.push(item);
      for (const gram of grams) {
        if (!index.has(gram)) index.set(gram,[]);
        index.get(gram).push(item);
      }
    });
  }
  for (const item of list) {
    const hits = new Map();
    for (const gram of item.grams) {
      for (const other of index.get(gram)) {
        if (item !== other) hits.set(other,(hits.get(other)||0)+1);
      }
    }
    const ranked = [];
    for (const [other, shared] of hits) {
      const size = item.grams.size + other.grams.size;
      const score = 2*shared / size;
      if (score < 0.25 && shared < 5 || shared < 2 && score < 0.5) continue;
      if (item.w.join(' ') === other.w.join(' ')) continue;
      ranked.push({ s:other.s, a:other.a, score });
    }
    ranked.sort((a,b) => b.score-a.score);
    pairs[item.s-1].push(ranked.slice(0,3).map(({ s,a }) => [s,a]));
  }
  writeFileSync(path('pairs-'+reading+'.json'),JSON.stringify(pairs)+'\n');
  console.log(reading, pairs.flat().filter(x=>x.length).length, 'ayat with suggestions');
}

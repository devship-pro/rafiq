// Run with node tools/check-maps.mjs (Node 22.7+).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mapStops, pageParts } from '../js/memory-map.js';
import { themes } from '../js/themes.js';
import { motifs, miniature } from '../js/miniatures.js';

const data = (r, s) => JSON.parse(readFileSync(new URL(`../data/${r}/${String(s).padStart(3, '0')}.json`, import.meta.url)));
assert.equal(Object.keys(themes).length, 114);
let passages = 0, count = 0;
for (let s = 1; s <= 114; s++) {
  let prev = 0;
  for (const [end, kind, title] of themes[s]) {
    assert.ok(end > prev && title.trim() && motifs.includes(kind), `${s}:${end} ${kind}`);
    assert.ok(!miniature(kind).includes('undefined'));
    prev = end;
  }
  assert.equal(prev, data('hafs',s).length);
  for (const riwaya of ['hafs', 'warsh']) {
    const vs = data(riwaya,s);
    count += vs.length;
    function check(a1,a2) {
      for (const single of [false,true]) {
        let a = a1;
        for (const x of mapStops({ s, riwaya, a1, a2 }, vs, single)) {
          assert.equal(x.a1,a);
          assert.ok(x.a2 >= a && motifs.includes(x.kind) && x.title);
          if (single) {
            assert.equal(x.a2,a);
            assert.ok(vs[a-1].t.includes(x.word.replace(/…$/, '')));
          }
          a = x.a2 + 1;
        }
        assert.equal(a,a2+1);
      }
      passages++;
    }
    for (const { a1, a2 } of pageParts(vs)) check(a1,a2);
    for (let a = 1; a <= vs.length; a++) {
      check(a,a);
      check(a, Math.min(a+2,vs.length));
    }
  }
}
const get = (riwaya,s,a1,a2) => mapStops({riwaya,s,a1,a2},data(riwaya,s));
assert.equal(get('warsh',1,1,1)[0].title, 'الحمد لله');
assert.equal(get('hafs',1,1,1)[0].title, 'البدء باسم الله');
assert.equal(get('warsh',2,1,1)[0].title, 'الكتاب هدى');
assert.equal(get('hafs',2,255,255)[0].title, 'آية الكرسي');
assert.deepEqual(get('hafs',2,18,21).map(x=>x.kind), ['flame','storm','rain']);
console.log(`Verified ${count} ayat in both readings and ${passages} sample ranges in both map modes.`);

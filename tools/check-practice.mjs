// node tools/check-practice.mjs (Node 22.7+)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { words } from '../js/quran.js';
import { bridgePair, differences, windows } from '../js/practice.js';

const json = path => JSON.parse(readFileSync(new URL('../data/'+path+'.json', import.meta.url)));
for (const r of ['hafs','warsh']) {
  const pairs = json('pairs-'+r);
  const data = pairs.map((_,i)=>json(r+'/'+String(i+1).padStart(3,'0')));
  assert.equal(data.length,114);
  let n=0, references=0;
  for (const [i,vs] of data.entries()) {
    assert.equal(pairs[i].length,vs.length);
    for (const [j,v] of vs.entries()) {
      n++;
      const parts = windows(v.t);
      assert.deepEqual(parts.flat(),words(v.t));
      assert.ok(parts.every(x=>x.length && x.length<=10));
      const edge = bridgePair(j+1,vs);
      assert.ok(edge.from>=1 && edge.to<=vs.length && edge.to===edge.from+1);
      assert.equal(edge.ending,j===vs.length-1);
      for (const [s,a] of pairs[i][j]) {
        references++;
        assert.ok(data[s-1]?.[a-1] && (s!==i+1 || a!==j+1));
        const [left,right]=differences(v.t,data[s-1][a-1].t);
        assert.ok(left.size || right.size);
      }
    }
  }
  const ayah = r==='hafs'?173:172;
  assert.deepEqual(pairs[1][ayah-1][0],[16,115]);
  const first = data[1][ayah-1].t, second=data[15][114].t;
  const [left,right]=differences(first,second);
  assert.ok([...left].some(k=>words(first)[k].startsWith('بِهِ')));
  assert.ok([...right].some(k=>words(second)[k].startsWith('بِهِ')));
  assert.ok(!left.has(words(first).length-1) && !right.has(words(second).length-1));
  assert.ok(bridgePair(r==='hafs'?5:4,data[1]).nextPage);
  console.log(r,n,'ayah windows and bridges,',references,'comparison pairs verified');
}

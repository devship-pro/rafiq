// Tells whether a Warsh word is read differently from the Hafs word in the same place.
// Used only by tools/build-english.mjs, to mark word meanings (which follow Hafs) on Warsh words.
// Spelling conventions that do not change the reading are set aside (hamza carriers, naql of the article,
// silat al-mim, tanwin spelling, case endings, pause marks). What remains is a difference of letters or vowels.
// It errs towards marking: a marked word only shows "read differently in Warsh" next to its Hafs meaning.
function canon(w){
 let t=w.replace(/[\u06D6-\u06DC\u06DF-\u06E2\u06E4\u06E8-\u06E9\u06EB-\u06ED\u0653\u0640\u200f\u0654\u0655]/g,'');
 t=t.replace(/\u06ea/g,'\u064e').replace(/[\u064b\u0657]/g,'\u064b').replace(/[\u064c\u065e]/g,'\u064c').replace(/[\u064d\u0656]/g,'\u064d').replace(/\u06e5/g,'\u064fو').replace(/[\u06e6\u06e7]/g,'\u0650ي').replace(/[\u06d2]/g,'ي');
 // dagger alef on a carrier
 t=t.replace(/[وىي]\u0670/g,'\u0670');
 const out=[];
 for(const c of t){
  if(/[ءأإؤئٱآ]/.test(c)){out.push({c:'ء',v:''});continue}
  if(c==='ا'||c==='\u0670'){out.push({c:'A',v:''});continue}
  if(/[\u064b-\u0650]/.test(c)){if(out.length)out.at(-1).v+=({'\u064e':'a','\u064f':'u','\u0650':'i','\u064b':'a','\u064c':'u','\u064d':'i'})[c];continue}
  if(c==='\u0651'){if(out.length)out.at(-1).d=1;continue}
  if(/\p{L}/u.test(c))out.push({c:c==='ى'?'ي':c==='ة'?'ه':c,v:''});
 }
 return out;
}
const key=w=>{

 w=w.replace(/[\u064b\u0657\u064c\u065e\u064d\u0656\u06e2\u06ed][\u06D6-\u06DC\u06e2]*[اى]?[\u06D6-\u06DC\u06e2\u06ed]*$/,'').replace(/\u0651$/,'');let o=canon(w);o=o.map((x,i)=>x.c==='ء'&&!x.v&&i&&o[i-1].v==='a'&&o[i+1]&&o[i+1].c!=='A'?{c:'A',v:''}:x).filter(x=>x.c!=='ء');while(o.length&&o[0].c==='A')o.shift();
 let t=o.map((x,i)=>x.c+(i===o.length-1?'':(x.v[0]||''))+(x.d&&i?'2':'')).join('');
 t=t.replace(/([يو])(?=[يaiu]*(ه|ن|M|2))/g,'$1').replace(/2/g,m=>'2').replace(/[aiu]?A?$/,'').replace(/[aiu]$/,'');                 // case ending
 t=t.replace(/(ه|ك|ت)[iu]مuو?$/,'$1Mم').replace(/(ه|ك|ت)[iu]م$/,'$1Mم');
 t=t.replace(/^([وفبكل](?:[aiu]))?A?ل[aiu]?A?(?=[^ه])/,'$1ل');   // article
 t=t.replace(/uو/g,'u').replace(/iي/g,'i').replace(/لل/g,'ل').replace(/لa2/g,'لa').replace(/^([وفبك][aiu])A/,'$1').replace(/2$/,'');
 t=t.replace(/^لل/,'ل').replace(/([يو])2?$/,'');
 t=t.replace(/ل2/,'ل').replace(/^لiل(?=[ه])/,'ل').replace(/^وaلaه/,'وaله').replace(/^فaلaه/,'فaله').replace(/(ي2?)(ي[aiu]?)(?=ه$)/,'$1').replace(/iي?u?(?=هMم|كMم)/,'i').replace(/iiن$|ii2ين$/,'iن').replace(/([يو])2?$/,'');return t};
const plainForm=w=>w.replace(/[\u0652\u06e1\u06D6-\u06DC\u0653\u06df\u06ec\u0655\u0654\u0640\u200f]/g,'').replace(/^[اٱأإ][\u064e-\u0650\u0652]?/,'ا').replace(/ے/g,'ي').replace(/ل[َُِ]?[اأإ][َُِ]?/,'لا').replace(/[\u064b-\u0650\u0656\u0657\u065e\u0651]+$/,'').replace(/[ئى\u06d3]/g,'ي').replace(/ؤ/g,'و');
const SAME = /^(لبب|ليم|مسم|حم|ستهزي|يتوني|يتن)$/; // checked by hand: the same reading, written another way
export function readsDifferently(warsh, hafs) {
  if (plainForm(warsh) === plainForm(hafs)) return false;
  const a = key(warsh), b = key(hafs);
  if (a === b || SAME.test(a.replace(/[aiuA2]/g, ''))) return false;
  return true;
}

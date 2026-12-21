// Rafiq without internet: shows what already works offline and downloads the rest in one go.
import { label as L, tr } from '../locale.js';
import { settings } from '../plan.js';
import { RECITERS, reciterOf } from '../audio.js';
import { RIWAYA, surahName } from '../quran.js';
import { icon, esc, num, toast } from '../ui.js';
import { inApp, appReady, readingReady, readingMB, voiceReady, VOICE_MB, recitationPlan, surahsFor, space, onMobileData, job, downloadAll } from '../offline.js';

const PREF = 'rafiq-offline';
const loadPref = () => { try { return JSON.parse(localStorage.getItem(PREF)) || {}; } catch { return {}; } };
const size = (b) => (!Number.isFinite(b) ? '?' : b >= 1e9 ? `${num(Math.round(b / 1e8) / 10)} ${L('غ.ب', 'GB', 'Go')}` : `${num(Math.max(1, Math.round(b / 1e6)))} ${L('م.ب', 'MB', 'Mo')}`);
const MB = 1e6;

export async function render(root) {
  const st = settings(), riwaya = st.riwaya;
  const pref = { reading: true, english: true, voice: true, recitation: true, ...loadPref() };
  pref.reciter = RECITERS[riwaya].some((r) => r.id === pref.reciter?.[riwaya]) ? pref.reciter[riwaya] : st.reciter[riwaya];
  if (!pref.scope) pref.scope = 'all';
  if (pref.scope === 'mine' && !surahsFor('mine', riwaya).length) pref.scope = 'juz30';
  const save = () => { const p = loadPref(); localStorage.setItem(PREF, JSON.stringify({ ...pref, reciter: { ...(p.reciter || {}), [riwaya]: pref.reciter } })); };

  const [app, read, voice, rec, room] = await Promise.all([appReady(), readingReady(riwaya, pref.english), voiceReady(), recitationPlan(riwaya, pref.reciter, pref.scope), space()]);
  if (!root.isConnected) return;
  const readLeft = read >= 114 ? 0 : readingMB(riwaya, pref.english) * MB * (1 - read / 114);
  const voiceLeft = voice ? 0 : VOICE_MB * MB;
  const need = (pref.reading ? readLeft : 0) + (pref.voice ? voiceLeft : 0) + (pref.recitation ? (rec.bytes || 0) : 0);
  const tooBig = room && room.free && need > room.free * 0.95;
  const allDone = (!pref.reading || read >= 114) && (!pref.voice || voice) && (!pref.recitation || !rec.missing.length);

  const tick = (ok) => `<span class="off-st ${ok ? 'ok' : ''}" aria-hidden="true">${icon(ok ? 'check' : 'download')}</span>`;
  const toggle = (k, on, text) => `<label class="off-pick"><input type="checkbox" data-part="${k}" ${on ? 'checked' : ''}> ${text}</label>`;
  const SCOPES = [
    ['all', L('القرآن كاملاً', 'The whole Quran', 'Tout le Coran'), 114],
    ['mine', L('ما أحفظه وأراجعه فقط', 'Only what I memorise and review', 'Seulement ce que je mémorise et révise'), surahsFor('mine', riwaya).length],
    ['juz30', L('جزء عمّ', 'Juz ʿAmma (30)', 'Juz ʿAmma (30)'), 37],
  ];
  const surahCount = (n) => L(`${num(n)} سورة`, `${num(n)} surahs`, `${num(n)} sourates`);
  const included = L('مضمَّن في التطبيق', 'Included in the app', 'Inclus dans l’application');

  root.innerHTML = `<div class="page-h"><div><h1>${L('رفيق دون اتصال', 'Rafiq without internet', 'Rafiq sans internet')}</h1>
      <p>${L('نزّل ما تحتاجه مرة واحدة، ثم اقرأ واستمع واحفظ وراجع في أي مكان.', 'Download what you need once, then read, listen, memorise and review anywhere.', 'Téléchargez une fois ce qu’il vous faut, puis lisez, écoutez, mémorisez et révisez partout.')}</p></div></div>
    <div data-prog></div>
    <section class="card off">
      <div class="off-row">${tick(app)}<div class="grow"><b>${L('التطبيق نفسه', 'The app itself', 'L’application elle-même')}</b>
        <p class="tiny muted">${app ? L('محفوظ على هذا الجهاز ويفتح دون اتصال.', 'Kept on this device; it opens without internet.', 'Gardée sur cet appareil ; elle s’ouvre sans internet.')
          : L('يُحفظ تلقائياً بعد أول فتح كامل مع الاتصال. أعد فتح الصفحة مرة مع الاتصال، أو ثبّت التطبيق.', 'It is kept by itself after it has opened once with internet. Reload the page once while online, or install the app.', 'Elle est gardée d’elle-même après une ouverture avec internet. Rechargez la page une fois en ligne, ou installez l’application.')}</p></div></div>

      <div class="off-row">${tick(read >= 114)}<div class="grow">
        ${inApp() ? '' : toggle('reading', pref.reading, '')}<b>${L('القراءة والفهم', 'Reading and understanding', 'Lecture et compréhension')}</b>
        <p class="tiny muted">${L('نص المصحف برواية', 'The Quran text in the narration of', 'Le texte du Coran selon')} ${esc(RIWAYA[riwaya])} · ${L('التفسير الميسر', 'Tafsir al-Muyassar', 'Tafsir al-Muyassar')}${pref.english ? ` · ${L('ترجمة المعاني بالإنجليزية ومعاني الكلمات', 'the English translation and word meanings', 'la traduction anglaise et le sens des mots')}` : ''}. ${L('والبحث في القرآن يعمل عليها.', 'Searching the Quran works on them.', 'La recherche dans le Coran s’en sert.')}</p>
        ${inApp() ? `<p class="small off-ok">${included}</p>` : `${toggle('english', pref.english, L('مع الترجمة الإنجليزية ومعاني الكلمات', 'With the English translation and word meanings', 'Avec la traduction anglaise et le sens des mots'))}
        <p class="small ${read >= 114 ? 'off-ok' : ''}">${read >= 114 ? L('جاهز: كل السور', 'Ready: every surah', 'Prêt : toutes les sourates') : `${L('جاهز', 'Ready', 'Prêt')}: ${num(read)} / ${num(114)} · ${L('يبقى نحو', 'about', 'environ')} ${size(readLeft)}`}</p>`}</div></div>

      <div class="off-row">${tick(voice)}<div class="grow">
        ${inApp() ? '' : toggle('voice', pref.voice, '')}<b>${L('التحقق بالصوت في تسميع ترتيب الآيات', 'Voice check in “verse order”', 'Vérification vocale dans « ordre des versets »')}</b>
        <p class="tiny muted">${L('يعمل على جهازك ولا يُرسل صوتك. لا يحكم على التجويد.', 'It runs on your device and never sends your voice. It does not judge tajweed.', 'Il fonctionne sur l’appareil et n’envoie jamais votre voix. Il ne juge pas le tajwid.')}</p>
        <p class="small ${voice ? 'off-ok' : ''}">${inApp() ? included : voice ? L('جاهز', 'Ready', 'Prêt') : `${L('نحو', 'About', 'Environ')} ${size(voiceLeft)}`}</p></div></div>

      <div class="off-row">${tick(!rec.missing.length)}<div class="grow">
        ${toggle('recitation', pref.recitation, '')}<b>${L('تلاوة القارئ الذي تختاره', 'Recitation by the reciter you choose', 'Récitation du récitateur choisi')}</b>
        <p class="tiny muted">${L('سور كاملة بصوت القارئ، يستعملها الاستماع في الجلسة والمراجعة والمصحف، وتظهر في «تنزيلاتي».', 'Whole surahs in the reciter’s voice, used for listening in sessions, reviews and the Quran tab, and listed in My downloads.', 'Des sourates entières avec la voix du récitateur, utilisées pour l’écoute partout, et listées dans Mes téléchargements.')}</p>
        <label class="field mt-s"><span class="small">${tr("القارئ")}</span><select data-reciter>${RECITERS[riwaya].map((r) => `<option value="${esc(r.id)}" ${r.id === pref.reciter ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label>
        <div class="row wrap gap-s mt-s" role="radiogroup" aria-label="${L('ماذا أنزّل', 'What to download', 'Quoi télécharger')}">${SCOPES.map(([k, l, n]) => `<button type="button" class="chip sm${pref.scope === k ? ' on' : ''}" role="radio" aria-checked="${pref.scope === k}" data-scope="${k}" ${n ? '' : 'disabled'}>${l} <span class="badge">${num(n)}</span></button>`).join('')}</div>
        ${pref.scope === 'mine' ? `<p class="tiny muted mt-s">${rec.want.slice(0, 14).map((s) => esc(surahName(s))).join('، ')}${rec.want.length > 14 ? ' …' : ''}</p>` : ''}
        <p class="small mt-s ${rec.missing.length ? '' : 'off-ok'}">${rec.missing.length
          ? `${L('محفوظ', 'Saved', 'Gardé')}: ${num(rec.kept.length)} / ${surahCount(rec.want.length)} · ${L('يبقى', 'to download', 'à télécharger')} ${size(rec.bytes)}`
          : `${L('جاهز', 'Ready', 'Prêt')}: ${surahCount(rec.want.length)}`}${Number.isNaN(rec.bytes) ? ` · ${L('يُعرف الحجم مع الاتصال', 'the size shows when online', 'la taille s’affiche en ligne')}` : ''}</p>
        <a class="tiny" href="#/downloads">${L('إدارة التلاوات المحفوظة', 'Manage saved recitations', 'Gérer les récitations gardées')}</a></div></div>
    </section>

    <div class="mt">
      <button class="btn primary big wide" data-all ${allDone || job.running || tooBig ? 'disabled' : ''}>${icon(allDone ? 'check' : 'download')} ${allDone ? L('كل ما اخترته جاهز دون اتصال', 'Everything you chose works offline', 'Tout ce que vous avez choisi marche hors ligne') : `${L('نزّل ما اخترته', 'Download what I chose', 'Télécharger ma sélection')} · ${size(need)}`}</button>
      ${room ? `<p class="tiny muted mt-s">${L('المساحة المتاحة لرفيق على هذا الجهاز', 'Space Rafiq may use on this device', 'Espace utilisable par Rafiq sur cet appareil')}: ${size(room.free)}${room.persisted ? ` · ${L('محمية من الحذف التلقائي', 'protected from automatic clearing', 'protégé du nettoyage automatique')}` : ''}</p>` : ''}
      ${tooBig ? `<p class="small warn mt-s">${L('لا تتسع المساحة لكل هذا. اختر جزء عمّ أو ما تحفظه، أو احذف تلاوات من «تنزيلاتي».', 'There is not enough space for all of this. Choose Juz ʿAmma or what you memorise, or remove recitations in My downloads.', 'Pas assez d’espace pour tout cela. Choisissez Juz ʿAmma ou ce que vous mémorisez, ou retirez des récitations.')}</p>` : ''}
      ${onMobileData() && pref.recitation && rec.bytes > 50 * MB ? `<p class="small warn mt-s">${L('يبدو أنك على بيانات الهاتف. التلاوات كبيرة؛ يُفضَّل الانتظار حتى تتصل بشبكة Wi‑Fi.', 'You seem to be on mobile data. Recitations are large; Wi‑Fi is better.', 'Vous semblez être sur les données mobiles. Les récitations sont lourdes ; le Wi‑Fi est préférable.')}</p>` : ''}
      <p class="tiny muted mt-s">${L('أبقِ رفيق مفتوحاً أثناء التنزيل. إن توقف، اضغط الزر مرة أخرى فيكمل من حيث وقف.', 'Keep Rafiq open while it downloads. If it stops, press the button again: it continues where it stopped.', 'Gardez Rafiq ouvert pendant le téléchargement. S’il s’arrête, appuyez de nouveau : il reprend où il s’était arrêté.')}
        ${L('دون اتصال، ينتظر تسجيل الدخول والمزامنة حتى يعود الاتصال، ولا يضيع شيء مما تسجّله.', 'Without internet, signing in and syncing wait until you are back online; nothing you record is lost.', 'Sans internet, la connexion et la synchronisation attendent le retour du réseau ; rien de ce que vous notez n’est perdu.')}</p>
    </div>`;

  // ---------- progress ----------
  const STEP = { reading: L('القراءة والفهم', 'Reading and understanding', 'Lecture et compréhension'), voice: L('التحقق بالصوت', 'Voice check', 'Vérification vocale'), recitation: L('التلاوات', 'Recitations', 'Récitations') };
  const box = root.querySelector('[data-prog]');
  let wasRunning = job.running;
  const paint = () => {
    if (!root.isConnected) return job.subs.delete(paint);
    if (!job.running) {
      if (wasRunning) { wasRunning = false; job.subs.delete(paint); render(root); }
      return;
    }
    wasRunning = true;
    const frac = job.total ? (job.done + (job.step === 'recitation' ? job.part : 0)) / job.total : 0;
    box.innerHTML = `<section class="card off-prog mb" role="status"><div class="row between gap"><div><b>${STEP[job.step] || L('أستعد…', 'Getting ready…', 'Préparation…')}</b>
      <p class="tiny muted">${job.step === 'recitation' && job.s ? `${tr("سورة")} ${esc(surahName(job.s))} · ` : ''}${num(job.done)} / ${num(job.total)}</p></div>
      <button class="btn sm ghost" data-stop ${job.stop ? 'disabled' : ''}>${job.stop ? L('يتوقف…', 'Stopping…', 'Arrêt…') : L('أوقف', 'Stop', 'Arrêter')}</button></div>
      <div class="bar mt-s"><i style="width:${Math.round(frac * 100)}%"></i></div></section>`;
  };
  job.subs.add(paint); paint();
  if (!job.running && job.lastResult) {
    const r = job.lastResult; job.lastResult = null;
    if (r.error === 'offline') toast(L('انقطع الاتصال؛ اضغط مرة أخرى حين يعود ليُكمل.', 'The connection dropped; press again when it is back to continue.', 'La connexion a coupé ; appuyez de nouveau quand elle revient.'));
    else if (r.error === 'full') toast(L('امتلأت المساحة المتاحة. احذف بعض التلاوات أو اختر أقل.', 'The space ran out. Remove some recitations or choose less.', 'L’espace est plein. Retirez des récitations ou choisissez moins.'));
    else if (r.failed) toast(L('تعذّر تنزيل بعض الملفات؛ اضغط مرة أخرى ليُكمل.', 'Some files could not be downloaded; press again to continue.', 'Certains fichiers n’ont pas pu être téléchargés ; appuyez de nouveau.'));
    else if (!r.stopped) toast(L('تم. ما اخترته يعمل الآن دون اتصال.', 'Done. What you chose now works without internet.', 'Terminé. Votre sélection marche maintenant sans internet.'), 'gold');
  }

  // ---------- actions ----------
  root.onchange = (e) => {
    const t = e.target;
    if (t.dataset.part) { pref[t.dataset.part] = t.checked; save(); return render(root); }
    if (t.dataset.reciter !== undefined) { pref.reciter = t.value; save(); return render(root); }
  };
  root.onclick = async (e) => {
    const sc = e.target.closest('[data-scope]'); if (sc) { pref.scope = sc.dataset.scope; save(); return render(root); }
    if (e.target.closest('[data-stop]')) { job.stop = true; return paint(); }
    if (e.target.closest('[data-all]')) {
      if (!navigator.onLine) return toast(L('تحتاج إلى اتصال للتنزيل.', 'You need a connection to download.', 'Il faut une connexion pour télécharger.'));
      const run = downloadAll({ reading: pref.reading, english: pref.english, voice: pref.voice, recitation: pref.recitation ? { reciterId: reciterOf(riwaya, pref.reciter).id, scope: pref.scope } : null });
      root.querySelector('[data-all]').disabled = true;
      await run;
    }
  };
}

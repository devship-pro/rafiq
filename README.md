# رفيق القرآن — Quran Memorization Companion

An Arabic (RTL), local-first web app (PWA) that coaches Quran memorization step by step:
retrieval practice, spaced review, meaning, listening, and progress — for **ورش عن نافع** or **حفص عن عاصم**.

The web client runs directly from static files. IndexedDB keeps your progress locally. Sync is optional. For passwordless sign-in see [Google sign-in setup](GOOGLE-LOGIN.md). See [sync and pairing](SYNC.md) and [native builds](MOBILE.md).

## Two ways to memorize

Pick one in **الإعدادات ← طريقة الحفظ** (or during setup). A session already started keeps its method.

- **الطريقة الثلاثية (triple method):** one mushaf page at a time (the passage runs to the end of the page you're on).
  1. Listen to a reciter N times. Each full pass that plays to the end counts.
  2. Read the page N times.
  3. Recite it N times without looking. Each attempt is checked against the text, with mistakes and hesitations counted.
  
  4. Recite it from memory with the five daily prayers: 6 times with each, 30 in all. The next page stays locked until this is done. The stage can spread over a day or more; the app does not know prayer times, you pick the prayer.

  Listening, reading and reciting default to 3 times and the prayers to 6 each; you can change them all (0 turns the prayer stage off). The previous passage is still reviewed first if that requirement is on.
- **الجلسة الموجّهة (guided):** the 8-step verse-by-verse session: meaning, vocabulary, gradual hiding, comprehension and reflection.

## Amount of one passage

Inside a session, **المقدار … غيّره** sets how much of this surah to memorise now: a few ayat, part of a page, a mushaf page, the whole surah, or up to a chosen ayah. It changes this passage only. A larger range restarts its counts, because the earlier repetitions did not cover the added ayat; a smaller one keeps them.

## Downloads

- **نزّل MP3** (surah page, an ayah's sheet, or the arrow beside a surah in the list) saves any range of a surah as one file, named `سورة النبأ - من 5 إلى 12.mp3`. Inside a session, **نزّل المقطع MP3** saves the current passage in one tap.
- Files are cut from the continuous recordings on whole MP3 frames, without re-encoding, and carry the surah and reciter as their title.
- A copy stays in the app under **المصحف ← تنزيلاتي**, with its own player: in order, repeat all, repeat one, speed. It moves from one part to the next while the page is in the background and uses the lock-screen controls where the browser supports them.

## Illustrated memory maps

Open **خريطة المعاني** from the daily assignment, either session method, a review or the Mushaf reader. In the reader, select a page in the current surah or tap a verse and choose **خريطة معنى الآية**. A session always uses its assigned range, even if it starts mid-page.

- **حسب الموضوع** groups consecutive ayat by topic. Tap a drawing to read the verses and expand التفسير الميسر.
- **معنى كل آية** gives every ayah its own stop: a picture for a literal word in it (or the topic picture when no word matches), with its التفسير الميسر shown directly.
- **اختبر نفسك** hides the text so you can recall the sequence from drawings. During a triple-method recitation attempt, revealing full text counts the ayat you uncovered once each. Looking at a drawing alone leaves the count unchanged.

The Arabic titles and symbolic drawings are editorial memory aids. They describe the broader passage, which can extend beyond the selected ayat. They have not been reviewed by a scholar. Quran text and tafsir stay separate and use the existing reading and alignment data. The drawings and cue index are bundled for offline use.

To check ranges, artwork references and coverage across both readings, run `node tools/check-maps.mjs` with Node.js 22.7+.

## عدسة الحفظ — optional practice

Launch from the daily assignment, study steps or a Mushaf page. Tap an ayah in the reader to start there. These exercises do not mark verses as memorized, count as a graded attempt or unlock a page.

- **التركيز** isolates an ayah, marks the first and last words, and hides the text after a five-second look. Long ayat have optional visual windows. These are study segments only. Follow the printed recitation marks.
- **المتشابهات** suggests up to three passages with shared word sequences, all from the selected riwaya. Choose any other ayah manually, hide or reveal differences, and save a personal cue in **الدفتر ← دفتر المتشابهات**. These are automatic matching suggestions, with no claim of completeness or scholarly classification. A comparison needs both surahs available on the device or a connection.
- **الجسر** practices the last ayah with the next one, with ten optional repetitions and a short preview. At a surah boundary the final two ayat stay together. The counter stays in the current browser tab, separate from synced progress.
- **التسميع** hides the passage for unaided recitation and reveals it for self-checking.

The exercise sequence adapts the [four-part routine presented by ورتلناه ترتيلا](https://www.youtube.com/watch?v=Km-mkwwxS7o&t=1189s). To rebuild the reference lists from the local Quran files, run `node tools/build-pairs.mjs`, then `node tools/check-practice.mjs` (Node.js 22.7+).

## Run it

Requires Node.js 18+ (only to serve the files).

```powershell
node C:\Users\msi\rafiq\tools\serve.mjs
```

Then open **http://localhost:5173**.

Any static server works too (the app is plain HTML/CSS/ES modules). A service worker needs `localhost` or HTTPS.

### Install as an app
Press **«ثبّت التطبيق»** (first screen, home page, or the top of الإعدادات). It needs HTTPS or `localhost`.
- **Chrome / Edge / Samsung Internet:** opens the browser's own install window.
- **iPhone and other browsers:** websites cannot install themselves there, so the button shows the exact steps.
- **iPhone storage:** the installed app does not share data with Safari. Turn on sync first, then link the installed app with the code.

## What works offline
| | Offline |
|---|---|
| App shell, fonts, icons | ✓ after first visit |
| Surahs / tafsir you already opened | ✓ (cached on first open) |
| The whole mushaf (both riwayat) + tafsir, about 7 MB | ✓ after **الإعدادات ← البيانات ← «نزّل الكل»** |
| Recitation audio | every part you downloaded (**المصحف ← تنزيلاتي**) |
| Your progress, notes, settings | ✓ always (IndexedDB) |

## Your data
- Saved automatically on every change.
- **Export / import:** الإعدادات ← البيانات. Backups are JSON with a schema version; older backups are migrated on import, and the last import can be undone.
- Clearing site data in the browser deletes everything — export a backup first.

## Sync between devices (optional, free)
Each person can link their phone and computer: الإعدادات ← المزامنة بين الأجهزة ← «فعّل المزامنة», then scan the QR code on the other device. No account: a random 32-character sync code is the only key to that person's data.

The app uses Cloud Firestore with a bundled SDK listener and conditional REST writes. Leave the API key empty to hide sync.

**One-time setup (owner of the deployment):**
1. console.firebase.google.com → **Add project** (Analytics off).
2. **Build → Firestore Database → Create database** → production mode → pick a region.
3. **Firestore → Rules** → paste the contents of [`firestore.rules`](firestore.rules) → **Publish**.
4. **Project settings → General → Your apps → Web (`</>`)** → register an app → copy `apiKey` and `projectId` into [`js/sync-config.js`](js/sync-config.js) → commit and push.

The API key is public by design; the rules protect the data (documents can be read or written only by exact code, never listed).

Changes queue locally and normally start uploading within 1–3 seconds. See [SYNC.md](SYNC.md) for conflicts, backups, pairing and deployment.

Firestore usage depends on time online, listeners and write frequency. Monitor quotas before a wider rollout.

## Sources (never mixed between riwayat)
- **Quran text:** King Fahd Glorious Quran Printing Complex (KFGQPC) Unicode text — Hafs v18 and Warsh v10 — and their matching fonts, via the `thetruetruth/quran-data-kfgqpc` repository.
- **Tafsir:** التفسير الميسر (King Fahd Complex), via api.alquran.cloud, keyed to Hafs numbering. In Warsh, tafsir is shown through a word-aligned Warsh→Hafs verse map, labelled "(بترقيم حفص …)" where numbering differs.
- **English translation:** Rowwad Translation Center, v1.0.22, from QuranEnc.com, shown unchanged with its notes and a link for remarks to the translators (their republishing terms are in `data/en/NOTICE.txt`). It follows Hafs numbering; in Warsh, verses are grouped with the Hafs verses they cover and labelled.
- **Word by word:** Quranic Arabic Corpus 0.4 (corpus.quran.com, GPL with its terms of use, `data/words/NOTICE.txt`): meaning, transliteration, word type, root and dictionary meaning of verbs. It follows Hafs. For Warsh every word points to the Hafs word in the same place, and words Warsh reads with other letters or vowels are marked; transliteration is not shown for Warsh because it is the Hafs pronunciation.
- **Surah metadata** (Meccan/Medinan, hizb quarters, sajdas): api.alquran.cloud `quran-uthmani`.
- **QR codes:** qrcode-generator by Kazuhiko Arase (MIT), vendored in `js/vendor/qrcode.js`.
- **Audio:** continuous full-surah recordings, so nothing is cut between verses. Warsh: mp3quran.net (Al-Kazabri, Al-Kouchi, Al-Husary, Yassin, Al-Dosari) and quranicaudio.com (Abdul Basit). Hafs: mp3quran.net and quran.com. Verse positions are in `data/audio/*.json` (`surahs[s-1] = [first frame byte, bytes per second, [start, length, gap, length…] in 10 ms, own url?]`), built from the mp3quran.net and quran.com timing APIs and checked against each narration's own verse count. These files are cached for good by the service worker: give a changed file a new name. everyayah.com verse files are only the fallback.

## Honest limits
- The app does **not** verify pronunciation or tajweed. Listening and self-grading are no substitute for reciting to a qualified teacher (there is a "teacher check" record for that).
- No speech recognition: recitation tests are self-assessed (mistakes, hesitations, forgotten verses).
- Review intervals (0/1/3/7/14/30/60 days, then periodic) are an adjustable strategy, not a scientific guarantee. Memorized passages are never removed from review.
- Plan suggestions are never applied without your approval.

## Rebuild the data (optional)
`data/` is already built. To regenerate it from the raw sources in `tools/raw/`:

```powershell
node C:\Users\msi\rafiq\tools\build-data.mjs
```

It writes `data/meta.json`, `data/{hafs,warsh,tafsir}/001–114.json`, and `tools/align-report.json` (Warsh↔Hafs alignment coverage).

The English data comes from `tools/raw/en/` (QuranEnc's `english_rwwad` per surah as `rwwad.json`, and the corpus files `word-by-word.txt`, `phonetic.txt`, `morphology.txt`, `lemmas.txt`, `chapters.json` from the `kaisdukes/quranic-corpus-api` repository):

```powershell
node C:\Users\msi\rafiq\tools\build-english.mjs
```

It checks every count, the note numbers of each verse, and the sound of every word against its Arabic letters, and stops on any mismatch. Add `--list` to print the Warsh words that do not line up with a Hafs word.

## Project layout
```
index.html, manifest.webmanifest
sw.js                   opens the app from the device; keeps only files whose fingerprint is right
tools/stamp.mjs         run before every release: writes the file list and fingerprints
js/start.js             first file: loads translations when needed, then main.js
js/net.js               data files with retries; never accepts an empty or cut file
css/app.css             layout and components (no colours of its own), reduced-motion support
css/theme.css           day and night colours, the lapis panel, header controls
js/ornament.js          drawn ornament: star lattice, surah-name band, opening medallion
js/preferences.js       theme (day / night / match device) and language, kept per device
js/passage.js           the open passage: create, resize, move; used by the session, Settings and home
js/main.js              router, prefs, study-time tracking, SW registration
js/db.js                IndexedDB stores + schema/migrations + backup validation
js/views/reader.js      reading a surah: mushaf, Arabic + English, word by word, English; study panel, word details, notes
js/english.js           English translation and word meanings, Warsh grouping
js/quran.js             text/tafsir loading, surah/juz helpers, Arabic normalization
js/workshop.js          optional focus, comparison, bridge and recall exercises
js/practice.js          visual windows, word alignment and bridge boundaries
js/memory-map.js        map views, range selection and recall
js/themes.js            Arabic topic cues indexed by surah and last Hafs ayah
js/miniatures.js        reusable symbolic SVG illustrations
js/srs.js               spaced-repetition scheduling
js/plan.js              settings, daily assignment, coverage, stats, advice
js/audio.js             reciters, player, downloaded parts
js/mp3.js               cuts on whole MP3 frames, ID3 title
js/library.js           player of the downloads
js/media.js             lock-screen controls, one sound at a time
js/download-sheet.js    choose a range and download it
js/sync.js              device sync (Firestore SDK and REST), merge rules
js/sync-config.js       Firebase apiKey + projectId (empty = sync hidden)
firestore.rules         security rules to publish in the Firebase console
js/views/*.js           onboarding, home, session (8 steps), review, mushaf, progress, notebook, settings
tools/                  data build script + dev server
```

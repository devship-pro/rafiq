# رفيق القرآن — Quran Memorization Companion

An Arabic (RTL), local-first web app (PWA) that coaches Quran memorization step by step:
retrieval practice, spaced review, meaning, listening, and progress — for **ورش عن نافع** or **حفص عن عاصم**.

No account, no backend, no paid API, no build step, no npm dependencies. All your data stays in your browser (IndexedDB).

## Run it

Requires Node.js 18+ (only to serve the files).

```powershell
node C:\Users\msi\rafiq\tools\serve.mjs
```

Then open **http://localhost:5173**.

Any static server works too (the app is plain HTML/CSS/ES modules). A service worker needs `localhost` or HTTPS.

### Install as an app
- **Desktop (Chrome/Edge):** open the page → install icon in the address bar → "Install".
- **Phone:** host the folder on any HTTPS static host (GitHub Pages, Netlify, Cloudflare Pages…), open it, then "Add to Home screen".

## What works offline
| | Offline |
|---|---|
| App shell, fonts, icons | ✓ after first visit |
| Surahs / tafsir you already opened | ✓ (cached on first open) |
| The whole mushaf (both riwayat) + tafsir, about 7 MB | ✓ after **الإعدادات ← البيانات ← «نزّل الكل»** |
| Recitation audio | only passages you saved with «احفظ الصوت للاستماع دون اتصال» in the listening step |
| Your progress, notes, settings | ✓ always (IndexedDB) |

## Your data
- Saved automatically on every change.
- **Export / import:** الإعدادات ← البيانات. Backups are JSON with a schema version; older backups are migrated on import, and the last import can be undone.
- Clearing site data in the browser deletes everything — export a backup first.

## Sources (never mixed between riwayat)
- **Quran text:** King Fahd Glorious Quran Printing Complex (KFGQPC) Unicode text — Hafs v18 and Warsh v10 — and their matching fonts, via the `thetruetruth/quran-data-kfgqpc` repository.
- **Tafsir:** التفسير الميسر (King Fahd Complex), via api.alquran.cloud, keyed to Hafs numbering. In Warsh, tafsir is shown through a word-aligned Warsh→Hafs verse map, labelled "(بترقيم حفص …)" where numbering differs.
- **Surah metadata** (Meccan/Medinan, hizb quarters, sajdas): api.alquran.cloud `quran-uthmani`.
- **Audio:** everyayah.com verse-by-verse recitations. Warsh: Abdul Basit (Warsh numbering); Ibrahim Al-Dosary and Yassin Al-Jazaery (Hafs-numbered files, played through the verse map).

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

## Project layout
```
index.html, manifest.webmanifest, sw.js
css/app.css             theme (night sky, glass, gold milestones), reduced-motion support
js/main.js              router, prefs, study-time tracking, SW registration
js/db.js                IndexedDB stores + schema/migrations + backup validation
js/quran.js             text/tafsir loading, surah/juz helpers, Arabic normalization
js/srs.js               spaced-repetition scheduling
js/plan.js              settings, daily assignment, coverage, stats, advice
js/audio.js             reciters, player, offline audio cache
js/views/*.js           onboarding, home, session (8 steps), review, mushaf, progress, notebook, settings
tools/                  data build script + dev server
```

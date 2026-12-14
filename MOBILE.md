# Rafiq on web, Android and iOS

For version 1.1 see [SYNC.md](SYNC.md). The HTML, styles, JS modules, fonts and Quran data at the repository root are the application. Both native builds package those same files. Edit them once and regenerate the builds. Android and iOS bundle both readings and tafsir. Audio needs a connection until downloaded.

## Existing users

Each browser or native app starts with its own private database. Use Settings → Data to export a backup from your old installation before switching. Import the JSON file in the new app or link devices with the existing optional sync code. Keep this code private. Local MP3 downloads and device appearance settings do not transfer through sync.

## Build

- Use Node 24. From the root run `node tools/check-maps.mjs`, `node tools/check-practice.mjs` and `node tools/stamp.mjs`. Check fingerprints with `node tools/stamp.mjs --check`.
- Web runs with `node tools/serve.mjs 5817`. Open http://localhost:5817 for a service worker test. Port 5173 intentionally disables it. Deploy the web ZIP contents to HTTPS. Keep the existing origin and path for returning users. Mobile QR links currently point to https://devship-pro.github.io/rafiq/. If relocating, update js/sync.js and the Android link checks and manifest.
- Android uses JDK 21 and Android SDK platform 37.0. Set JAVA_HOME and ANDROID_HOME, then run `cd android` and `.\gradlew.bat assemblePreview` on Windows. The APK under build/outputs/apk/preview supports Android 10 and later with an up-to-date Android System WebView. The preview uses the local Android debug signing certificate with debugging disabled. For store distribution, sign the release variant with your own permanent key. Export your data before switching signing keys.
- iOS and iPadOS use Capacitor 8 with Swift Package Manager. On a Mac run `cd apple`, `npm ci`, `npm run sync`, then `npx cap open ios`. Choose an Apple signing team and unique bundle ID in Xcode. Run on a device and test the share sheet, offline audio, reminders and pairing before archiving. The generated project has not been compiled on macOS.
- Both mobile shells bypass PWA installation and web updates. Rebuild and install a new binary to refresh native assets. The reminder uses the existing active-app schedule and is not an alarm when the app is closed. External QR links can open the web app. Use the pairing code directly in native settings when needed.

## Verification of the initial 1.0 build

- All 12,450 verses passed the existing memory map and practice checks, including 26,236 sampled map ranges.
- Chrome tested at 320, 360, 390 and 1280 CSS pixels across French, Arabic and English. Checked setup, memory maps, practice, and offline reload of Al-Baqarah after visiting it online.
- Android 15 emulator tested with networking disabled. Checked onboarding, study session, review, Mushaf, progress, notebook, downloads, settings, Back from a map, backup export, chunked file output, background playback and system pause with a synthetic silent MP3. The signed preview was installed over the debug build and reopened the saved session offline.
- No live cloud records were changed. Live audio providers, notifications, physical phones, full backup restore and cross-device sync require further testing. No store upload or web deployment was performed.


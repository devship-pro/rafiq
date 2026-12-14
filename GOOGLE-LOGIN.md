# Rafiq 1.3.4 Google sign-in

Stay on Firebase Spark. This build uses Firebase Authentication and Cloud Firestore directly. No Cloud Functions, email service, payment card or service-account key is required. The Spark quotas apply. Existing sync codes and offline study remain available without these steps.

## Activate web and Android

1. Open [Firebase project settings](https://console.firebase.google.com/project/rafik-alquran/settings/general). Under Your apps, select or register Android package `org.rafiq.quran`. Add this preview APK's SHA-1 fingerprint and save.

   `B9:FC:83:F9:18:17:8A:E1:96:F5:92:FB:60:75:04:B4:B6:8C:70:2E`

   A Play Store release needs the Play signing certificate registered separately. Keep this preview key for local upgrades.
2. Open [Authentication → Sign-in method](https://console.firebase.google.com/project/rafik-alquran/authentication/providers). If prompted, choose Get started. Enable Google, choose a support email and save. Enable Anonymous for temporary guest-device pairing. Under Authentication → Settings → Authorized domains add `devship-pro.github.io` if missing. Add your actual web host if different.
3. In [Firestore rules](https://console.firebase.google.com/project/rafik-alquran/firestore/rules) save a copy of the live rules. Compare with the included firestore.rules, preserving unrelated collections. Ensure there is no broad rule granting public access to private rooms or writes to config. Publish the merged rules. Leave existing sync documents intact.
4. The public Web client ID is bundled in this build. Skip the config/google document. Publish the contents of the repository root at the existing web origin and path. Keep the folder structure. Reload the site to receive the service worker update. Export a backup before migration and sync the old devices first. Sign in on both devices with the same Google account. Check one test note each way, then close and reopen each app. The previous code still opens its separate copy. Anyone with that old code can access that copy.

## iPhone and iPad

Register the iOS bundle org.rafiq.quran in Firebase. On a Mac, run npm ci and npm run sync under apple. In the App target in Xcode set user-defined build settings RAFIQ_IOS_CLIENT_ID and RAFIQ_REVERSED_CLIENT_ID to CLIENT_ID and REVERSED_CLIENT_ID from GoogleService-Info.plist. Resolve Swift packages and select your signing team. Test on iOS before distribution. Safari supports the web version.

## Local validation

Use a disposable demo-rafiq project with Authentication emulator on port 9099, Firestore emulator on 8766 and node tools/serve.mjs 5817. Run npm ci inside tools/sync-build and run node rules.test.mjs, node google.test.mjs and node handoff.test.mjs. Google tests simulate native token delivery. Real account selection needs a registered phone build and enabled provider.

My devices lists additional guest identities approved with a temporary code. Direct Google logins all act as the owner. Sign out separately on shared devices.

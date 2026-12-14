# Rafiq 1.3 sync

## Existing devices

Keep the original web origin and install the new APK over the existing app. Export a JSON backup before switching devices. On a new installation choose Settings → Sync → I have a code. Scan a QR, load a QR image, paste a link, or enter the 32-character code. Choose merge for a device with existing work. Replace saves a local recovery snapshot when there is study data. Undoing a restore replaces data on linked devices.

The app works offline. The shared database keeps a pending marker in the same IndexedDB transaction as ordinary edits. A foreground Firestore listener watches the main record. The writer checks cloud versions and retries concurrent writes. Edits are batched for 1.4 seconds with a 3-second ceiling before a foreground attempt. Actual delivery time depends on connectivity, cloud limits and OS scheduling. A failed listener falls back to periodic checks. Android schedules a network-constrained WorkManager retry. iOS requests a short background execution window on suspension. Reopening either app retries pending changes.

The home screen shows status for linked devices and a shortcut to the last reading position for the current reading. The shortcut tracks the visible verse after scrolling settles. Session steps, counts, prayer practice and notes transfer. Concurrent updates to the same note can produce a labeled copy. Bookmarks merge by reading, surah and verse. Automatic reconciliation is limited to supported fields in the same session. Most other overlapping edits still use timestamps. Keep device clocks accurate. A simultaneous reset or older client can override newer counters. Audio downloads and appearance remain local.

## Optional protected pairing

The shipped configuration keeps the old account-free links active. Anyone with the old code can access its copy. Revoking devices in a protected room does not revoke an old code, erase local copies or sign out an owner account.

1. Review the existing project rules and merge the protected paths in firestore.rules. Test before publishing. Preserve the sync collection for older installations. Enable Anonymous sign-in in Firebase Authentication.
2. Follow [Google setup](GOOGLE-LOGIN.md) to activate login for web and native clients. The same account automatically opens the same protected room.
3. Enable Anonymous only for additional devices using approved temporary codes.
4. Sync the original devices, export a backup, then disconnect the owner locally from its legacy sync. Choose Protected sync to start a separate room from local data. Create an invite on the owner. Enter its six digits or scan it on the second device. Confirm the second number matches on both screens before approving. The rules limit approval to five minutes. Expired invite records cannot be claimed and are reusable. Configure retention and abuse monitoring before a public launch.
5. The owner manages guests under My devices. Removal blocks further cloud access by that guest identity. Devices sharing a Google owner login have the same privileges and cannot be individually revoked here. Test recovery and any migration on disposable data first.

## Development checks

Run a local Firestore emulator on 127.0.0.1 port 8766 with project demo-rafiq and firestore.rules. Run node tools/serve.mjs 5817. In tools/sync-build run npm ci, node rules.test.mjs and node handoff.test.mjs with Chrome installed. The latter uses two isolated browser contexts and injects local-only Firebase configuration. Expected tests include deliberate offline fetch errors, denied requests, and conflicting writes. Run node build.mjs only when refreshing vendored Firebase and jsQR bundles. Run node tools/stamp.mjs in the repo root after web edits.

The Gradle emulator variant has a separate package and an emulator-only loopback network policy. Use assemblePreview for the user build. See MOBILE.md for platform instructions. The Android preview uses a test certificate. No production signing credentials are included.

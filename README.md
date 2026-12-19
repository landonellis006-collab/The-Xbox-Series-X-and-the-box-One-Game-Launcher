# Xbox Home — Launcher Concept

**Repository name:** `The-Xbox-Series-X-and-the-box-One-Game-Launcher`

**Short bio:** A community-made, responsive Xbox-inspired launcher UI concept for exploring a game library.

This repository contains an animated startup screen and a responsive dashboard with 17 sample game tiles, search, favorites, and game-detail dialogs. Android and Windows wrappers package the same UI into installable apps.

> **Important:** This is an independent demo, not an official Xbox or Microsoft product. It does not sign in to Microsoft, stream or install games, grant subscriptions, remove service queues or ads, or bypass payment/access requirements. The “Launch game” action opens Xbox Cloud Gaming so you can check current availability and requirements. Never enter account credentials in this demo. Game titles and availability are illustrative and should be verified with publishers.

## Run the web preview

No dependencies or build step are required. From the repository root:

```sh
python3 -m http.server 4173 --bind 0.0.0.0
```

Then open `http://localhost:4173`.

## Android APK

The native Android WebView wrapper is in `android/`. It needs JDK 17, Android SDK platform 35/build-tools 35.0.0, and Gradle 8.11.1.

```sh
gradle -p android assembleRelease
```

The APK is written to `android/app/build/outputs/apk/release/app-release.apk`. The Android build copies the root web files into the app assets automatically. CI builds the APK for each version tag and attaches it to the matching GitHub Release.

## Windows installer and portable EXE

The Windows desktop wrapper is in `desktop/` and uses Electron with external-link restrictions. Build on Windows with Node.js 22:

```sh
npm ci
npm run desktop:dist -- --x64
```

The `dist/` folder contains a one-click Windows installer (`.exe`) and a portable `.exe`. CI builds both for every `v*` tag and adds them to that tag's GitHub Release alongside the Android APK. The executables are unsigned preview builds, so Windows SmartScreen may show a warning. Obtain them only from this repository's Releases page.

## Releases and package signing

The GitHub Actions workflows build the Android APK and Windows installer/portable packages on version tags such as `v1.0.1`. The Android APK is signed with a CI-generated debug key; each CI build gets a different key, so installing an APK from a later release may require uninstalling the prior one first. The Windows `.exe` files are not code-signed. Configure persistent private Android signing and a Windows code-signing certificate before making production releases.

## Controls

- Wait for startup, or press **A**, **Enter**, or click the prompt to continue.
- Browse game cards, search, or use **Ctrl/⌘ + K** to focus search.
- Click a card for details; use the heart to save favorites locally on the device.
- The profile is a local demo; there is no Microsoft authentication.

## Project files

- `index.html`, `styles.css`, `app.js` — launcher UI and interactions
- `android/` — Android Studio/Gradle WebView wrapper
- `desktop/` — Electron Windows wrapper
- `.github/workflows/android-apk.yml` — Android APK builds/releases
- `.github/workflows/windows-exe.yml` — Windows installer/EXE builds/releases
- `package.json` / `package-lock.json` — desktop packaging dependencies and scripts

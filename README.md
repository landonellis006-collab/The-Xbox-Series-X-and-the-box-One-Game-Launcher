# Xbox Home — Launcher Concept

**Repository name:** `The-Xbox-Series-X-and-the-box-One-Game-Launcher`

**Short bio:** A community-made, responsive Xbox-inspired launcher UI concept for exploring a game library.

This repository contains an animated startup screen and a responsive dashboard with 17 sample game tiles, search, favorites, and game-detail dialogs. An Android WebView wrapper packages the same UI into an installable APK preview.

> **Important:** This is an independent demo, not an official Xbox or Microsoft product. It does not sign in to Microsoft, stream or install games, grant subscriptions, remove service queues or ads, or bypass payment/access requirements. The “Launch game” action opens Xbox Cloud Gaming so you can check current availability and requirements. Never enter account credentials in this demo. Game titles and availability are illustrative and should be verified with publishers.

## Run the web preview

No dependencies or build step are required. From the repository root:

```sh
python3 -m http.server 4173 --bind 0.0.0.0
```

Then open `http://localhost:4173`.

## Build Android APK

The native Android wrapper is in `android/`. It needs JDK 17, Android SDK platform 35/build-tools 35.0.0, and Gradle 8.11.1.

```sh
gradle -p android assembleRelease
```

The APK is written to `android/app/build/outputs/apk/release/app-release.apk`. The Android build copies the root web files into the app assets automatically. This preview APK is signed with the runner's Android debug key so it can be installed for testing; because that key is ephemeral in CI, separate builds cannot be installed as in-place updates. Configure a protected, persistent signing key before distributing production releases.

## GitHub APK releases

The workflow at `.github/workflows/android-apk.yml` builds the APK on branch pushes and manual runs, and saves it as a 30-day Actions artifact. To publish a GitHub Release with the APK attached, push a version tag matching `v*` (for example, `v1.0.1`) after the workflow is installed in the repository. The release APK is a debug-signed preview build, not an official Xbox client or production-signed application.

## Controls

- Wait for the startup animation, or press **A**, **Enter**, or click the prompt to continue.
- Browse the game cards, type in search, or use **Ctrl/⌘ + K** to focus search.
- Click a card for details; use the heart to save favorites locally on the device.
- The profile is a local demo; there is no Microsoft authentication.

## Project files

- `index.html`, `styles.css`, `app.js` — launcher UI and interactions
- `android/` — Android Studio/Gradle WebView wrapper
- `.github/workflows/android-apk.yml` — CI builds and tagged APK releases
- `package.json` — project metadata and web preview scripts

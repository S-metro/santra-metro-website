# Santra Metro Static Website — Placeholder & Verification Audit Report

This audit inspects all files in the standalone **Santra Metro** developer website project:
- `index.html`
- `privacy-policy.html`
- `support.html`
- `app-ads.txt`
- `assets/style.css`
- `assets/main.js`
- `README.md`

No existing website files were modified during this audit.

---

## 1. Complete Placeholder, Missing Asset & Incomplete Link Inventory

### A. `index.html`

| Line(s) | Exact Placeholder / Issue | Required Real Information | Where to Obtain It |
| :--- | :--- | :--- | :--- |
| 38–45, 70–76, 93–103, 113–118 | `href="#google-play-placeholder"`, `data-play-placeholder`, labels `Google Play (Placeholder)` / `Download on Google Play (Placeholder)`, and `[data-play-feedback]` notice box | Published Google Play Store listing URL (`https://play.google.com/store/apps/details?id=<package_id>`), final button text (`Google Play` / `Download on Google Play`), and removal of `data-play-placeholder` + `[data-play-feedback]` | Google Play Console → your Santra Metro app → **Dashboard / Store presence → View on Google Play** |
| 243–246, 251–272 | Wireframe box `[PLACEHOLDER: Screenshot 1 · 1080×1920 PNG]` and HTML comment `assets/screenshots/home-planner.png` (directory/file missing) | Real Android Journey Planner screenshot (`<img>` in `assets/screenshots/`) and updated section subtitle | Capture from your Android app build via Android Studio Emulator or a physical Android device |
| 279–304 | Wireframe box `[PLACEHOLDER: Screenshot 2 · 1080×1920 PNG]` and HTML comment `assets/screenshots/timetable.png` (file missing) | Real Android Schedule & Stops screenshot (`<img>` in `assets/screenshots/`) | Capture from your Android app build via Android Studio Emulator or a physical Android device |
| 311–331 | Wireframe box `[PLACEHOLDER: Screenshot 3 · 1080×1920 PNG]` and HTML comment `assets/screenshots/nearby-map.png` (file missing) | Real Android Route Map & Nearby Stations screenshot (`<img>` in `assets/screenshots/`) | Capture from your Android app build via Android Studio Emulator or a physical Android device |
| 357 | `[PLACEHOLDER: Android Package ID]` | Exact Android `applicationId` (package name) | Android project `app/build.gradle.kts` (`defaultConfig.applicationId`) or Google Play Console |
| 361 | `[PLACEHOLDER: Developer Contact Email]` | Official monitored developer contact email (or `mailto:` link) | Google Play Console → **Store settings → Contact details** |
| 402 | `[PLACEHOLDER: Year & Developer Name]` | Copyright year and legal developer / publisher name | Your Google Play Developer Profile name |

**Additional Fact-Check Note (`index.html`):**
- There are **no fake testimonials, fake star ratings, or fake user statistics** in `index.html`.
- Lines 200–234 describe four app features (`01. Station & Interchange Lookup`, `02. Scheduled Metro Timings`, `03. Nearby Stations & Route Map`, `04. WhatsApp Ticket Redirect`) along with Orange Line / Aqua Line / Sitabuldi corridor names. Verify that all four listed features match the exact APK version you publish.

---

### B. `privacy-policy.html`

| Line(s) | Exact Placeholder | Required Real Information | Where to Obtain It |
| :--- | :--- | :--- | :--- |
| 69 | `[PLACEHOLDER: Effective Date]` | Actual effective date of the published privacy policy | Date you publish the finalized policy |
| 104 | `[PLACEHOLDER: Developer or Legal Entity Name]` | Developer or organization name | Google Play Developer Account profile |
| 114 | `[PLACEHOLDER: Android Application ID / Package Name]` | Exact Android `applicationId` | Android project `app/build.gradle.kts` or Google Play Console |
| 118 | `[PLACEHOLDER: City, State, Country]` | Governing city, state, and country | Your legal/developer location |
| 122 | `[PLACEHOLDER: Contact Email Address]` | Public privacy/support contact email | Google Play Console → **Store settings → Contact details** |
| 136 | `[PLACEHOLDER: List exact verified permissions from AndroidManifest.xml, e.g., INTERNET, ACCESS_COARSE_LOCATION / ACCESS_FINE_LOCATION if used, or state "No sensitive device permissions"]` | Exact `<uses-permission>` declarations (including merged library permissions) and their purpose | Android project `AndroidManifest.xml` and Android Studio **Build → Analyze APK** on the release `.aab`/`.apk` |
| 140 | `[PLACEHOLDER: Confirm whether the app requires accounts/sign-in or collects names, email addresses, or user identifiers]` | Verified statement on authentication/accounts and personal data collection | Android authentication/data-model code and Play Console **Data safety** form |
| 144 | `[PLACEHOLDER: Confirm whether location is accessed, whether it is foreground-only on-device or transmitted to any server, and how users can opt out]` | Verified location permission and coordinate handling behavior | Android location classes (e.g., `FusedLocationProviderClient` / `LocationManager`) and network code |
| 148 | `[PLACEHOLDER: Confirm what preferences or search history are stored locally on the user's device, if any]` | Exact local persistence details (preferences, caches, recent searches) | Android local storage code (Room / DataStore / SharedPreferences) |
| 152 | `[PLACEHOLDER: State whether any analytics or crash reporting SDKs such as Firebase Analytics/Crashlytics are integrated, or state that none are used]` | Exact list of analytics/crash SDKs, or explicit confirmation that none are used | Android `app/build.gradle.kts`, `gradle/libs.versions.toml`, and `google-services.json` |
| 176 | `[PLACEHOLDER: Specify whether ads are personalized or non-personalized, whether Google UMP / consent dialogs are implemented where required, and confirm your AdMob declarations in Google Play Data Safety]` | Verified AdMob personalization/NPA flags, UMP consent flow, and Data Safety answers | Android AdMob/UMP initialization code, AdMob Console, and Play Console **Data safety** |
| 206 | `[PLACEHOLDER: State accurately whether any user data is shared with third parties beyond Google AdMob or state "No personal user data is sold or shared by the Developer"]` | Verified third-party data sharing disclosures | Audit of all outbound HTTP calls and third-party SDKs in your Android APK |
| 210 | `[PLACEHOLDER: Specify how long local or third-party data is retained and how users can clear local app storage or request deletion]` | Accurate data retention windows and user deletion steps | Android storage implementation and any backend retention configuration |
| 214 | `[PLACEHOLDER: Describe only verified security practices actually implemented in the app, e.g., HTTPS/TLS for network connections, no developer-operated remote user database]` | Verified technical security measures actually implemented | Android `network_security_config.xml`, API client setup, and storage implementation |
| 228 | `[PLACEHOLDER: List any specific external services linked inside the app, e.g., WhatsApp ticket chat link, Google Maps directions, or Maha-Metro portal]` | Exact external URLs/apps opened from the Android app | Android `Intent.ACTION_VIEW` / URI-launching code |
| 235 | `[PLACEHOLDER: State the target audience age group of your app, whether it is directed to children under 13 / applicable minimum age under local law, and how AdMob child-directed tagging (if any) is configured in Google Play Console]` | Target audience age group and child-directed AdMob tag status | Google Play Console → **App content → Target audience and content** and AdMob `RequestConfiguration` |
| 248 | `[PLACEHOLDER: Privacy / Support Email Address]` | Privacy & support contact email | Google Play Console → **Store settings → Contact details** |
| 274 | `[PLACEHOLDER: Year & Developer Name]` | Copyright year and legal developer name | Your Google Play Developer Profile name |

---

### C. `support.html`

| Line(s) | Exact Placeholder / Issue | Required Real Information | Where to Obtain It |
| :--- | :--- | :--- | :--- |
| 88 | `[PLACEHOLDER: com.example.santrametro]` | Exact Android `applicationId` | Android project `app/build.gradle.kts` or Google Play Console |
| 92 | `[PLACEHOLDER: 1.0.0]` | Current published `versionName` (and `versionCode` if desired) | Android project `app/build.gradle.kts` (`defaultConfig.versionName`) or Play Console release |
| 96 | `[PLACEHOLDER: Google Play Store URL]` | Published Google Play Store listing link | Google Play Console → **View on Google Play** |
| 106, 153 | `[PLACEHOLDER: YOUR_SUPPORT_EMAIL]` | Monitored developer support email address | Google Play Console → **Store settings → Contact details** |
| 110 | `[PLACEHOLDER: Developer Name]` | Developer or publisher display name | Google Play Developer Account profile |
| 114 | `[PLACEHOLDER: e.g., Within 2–5 business days]` | Actual expected email response timeframe | Your own support policy |
| 216 | `[PLACEHOLDER: Year & Developer Name]` | Copyright year and developer name | Your Google Play Developer Profile name |

*Informational UX Note (`support.html` lines 161, 165, 171, 176):* The `<input placeholder="...">` attributes (`e.g., Pixel 7 / Galaxy A54`, `e.g., Android 14`, `e.g., 1.0.0`, `Describe the route, station, or issue you noticed...`) are intentional UI input hints for app users and do not need to be replaced unless you want different examples.

---

### D. `app-ads.txt`

| Line(s) | Exact Placeholder | Required Real Information | Where to Obtain It |
| :--- | :--- | :--- | :--- |
| 12 | `pub-XXXXXXXXXXXXXXXX` (in `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`) | Your actual 16-digit Google AdMob Publisher ID (`pub-0000000000000000`) | **Google AdMob → Settings → Account Information → Publisher ID** |

---

### E. `assets/style.css`
- **No placeholders, TODOs, fake data, or missing asset URLs found.** All styling is self-contained with zero external image or font URLs.

---

### F. `assets/main.js`

| Line(s) | Item Found | Details & Action Needed |
| :--- | :--- | :--- |
| 25–36 | `[data-play-placeholder]` & `[data-play-feedback]` click handler | Temporary helper that intercepts clicks on `href="#google-play-placeholder"` so users do not hit a dead anchor before launch. Once `href` in `index.html` points to the live Google Play Store URL and `data-play-placeholder` is removed, this handler becomes inactive (can optionally be removed later). |
| 55–59 | `"[Not specified]"` & `"[Describe what happened and steps to reproduce]"` | Intentional runtime fallback text generated when a user submits blank optional fields in the offline Issue Summary Builder (`support.html`). No action needed. |

---

### G. `README.md`

| Line(s) | Exact Placeholder | Required Real Information | Where to Obtain It |
| :--- | :--- | :--- | :--- |
| 44, 54–57 | `<your-username>` | Your GitHub account username when running Git commands or opening your GitHub Pages URLs | Your GitHub profile (`https://github.com/<username>`) |

*(Lines 23–33 in `README.md` document the placeholders located in `index.html`, `privacy-policy.html`, `support.html`, and `app-ads.txt`.)*

---

## 2. Privacy Policy Claims Requiring Android Source Code Verification

Because this static website project is separated from your Android repository, the following statements in `privacy-policy.html` **cannot be verified without inspecting your actual Android codebase and merged APK manifest**:

1. **Line 160–161 — Active Google AdMob Integration Claim:**
   - Exact text: *"Santra Metro integrates Google AdMob (Google Mobile Ads SDK) to display advertisements within the application."*
   - **Why verification is required:** Must be confirmed against `app/build.gradle.kts` (`play-services-ads`), `AndroidManifest.xml` (`APPLICATION_ID` meta-data and `AD_ID` permission), and your actual release APK (whether ads are active or disabled).
2. **Lines 164–173 — Standard AdMob Signal Collection:**
   - Exact text describing automatic collection of `AD_ID`, IP address, device diagnostics, and ad interaction metrics by Google LLC.
   - **Why verification is required:** Accurate only if Google Mobile Ads SDK is active in the published APK and aligns with your Google Play Console **Data safety** declaration and UMP consent settings.
3. **Lines 221–225 — External Links Statement:**
   - Exact text: *"The App may contain links to external services operated by third parties (for example, official transit portals, map applications, or external messaging links)."*
   - **Why verification is required:** Must be cross-checked against all `Intent` / URI destinations present in the compiled app.
4. **All Bracketed Placeholders (Lines 104–248):**
   - Permissions, account/personal data, foreground vs. server-transmitted location, local storage, analytics/crash SDKs, personalization/UMP consent, sharing, retention, security practices, external links, and children's privacy are explicitly marked as placeholders and **must** be replaced only with facts verified directly against `AndroidManifest.xml`, Gradle dependencies, app networking/storage code, and Google Play Console.

---

## 3. Missing Information & Hosting Requirements for AdMob `app-ads.txt`

1. **Missing Publisher ID:**
   - Line 12 currently uses `pub-XXXXXXXXXXXXXXXX`. Replace it with your exact 16-digit Google AdMob Publisher ID (`pub-0000000000000000`) from **AdMob → Settings → Account Information**.
   - Keep `google.com`, `DIRECT`, and Google's Certification Authority TAG ID `f08c47fec0942fa0` unchanged.
2. **Mediation / Additional Ad Networks (If Any):**
   - If your Android app uses AdMob mediation with third-party ad networks, you must append each network's authorized seller line from that network's dashboard.
3. **Critical GitHub Pages Domain Root Requirement:**
   - According to the IAB / Google AdMob `app-ads.txt` specification, Google crawls `app-ads.txt` at the **domain root** derived from your **Developer Website** URL in Google Play Console (e.g., `https://<username>.github.io/app-ads.txt` for GitHub Pages without a custom domain, **not** a project subfolder like `https://<username>.github.io/santra-metro-website/app-ads.txt`).
   - Before relying on `app-ads.txt` verification in AdMob:
     - Either deploy `app-ads.txt` to your user root repository (`<username>.github.io/app-ads.txt`) if your Play Console Developer Website uses `github.io`, **or**
     - Configure a custom domain on your `santra-metro-website` GitHub Pages repository so `https://<your-custom-domain>/app-ads.txt` serves directly from the root.

---

## 4. Internal Navigation Link Check

All internal relative links and fragment anchors were inspected across `index.html`, `privacy-policy.html`, and `support.html`:

| Source File | Link / Asset Reference | Status |
| :--- | :--- | :--- |
| `index.html` | `assets/style.css`, `assets/main.js`, `index.html`, `privacy-policy.html`, `support.html`, `app-ads.txt` | **OK** (all files exist) |
| `index.html` | `#main-content`, `#features`, `#screenshots` | **OK** (all target `id`s exist in `index.html`) |
| `index.html` | `href="#google-play-placeholder"` (3 buttons) | **Placeholder** — no `#google-play-placeholder` `id` exists; intercepted by `assets/main.js` `[data-play-placeholder]`. Must be replaced with live Google Play URL. |
| `index.html` (comments) | `assets/screenshots/home-planner.png`, `timetable.png`, `nearby-map.png` | **Not yet supplied** — commented out intentionally until screenshots are added. |
| `privacy-policy.html` | `assets/style.css`, `assets/main.js`, `index.html`, `index.html#screenshots`, `privacy-policy.html`, `support.html`, `app-ads.txt` | **OK** (all files and cross-page `#screenshots` anchor exist) |
| `privacy-policy.html` | `#main-content`, `#verification-notice`, `#developer-info`, `#permissions-data`, `#admob`, `#sharing-retention`, `#third-party-links`, `#children`, `#contact-updates` | **OK** (all 9 in-page anchors exist) |
| `support.html` | `assets/style.css`, `assets/main.js`, `index.html`, `index.html#screenshots`, `privacy-policy.html`, `support.html`, `app-ads.txt`, `#main-content` | **OK** (all files and anchors exist) |

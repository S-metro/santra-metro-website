# Santra Metro - Indicator — Developer Website (`santra-metro-website`)

Static developer website for the **Santra Metro - Indicator** Android application, ready for hosting on **GitHub Pages** with zero build tools, frameworks, or server-side dependencies.

## Verified Application Details

- **App Name:** Santra Metro - Indicator
- **Android Application ID:** `com.aistudio.santrametro.ngpmet`
- **Developer / Publisher:** Santra-Metro
- **Support Email:** `santra.metro@gmail.com`
- **AdMob Publisher ID:** `pub-5269270490501769`
- **Distribution Country:** India
- **Google Play Status:** Not yet published (website displays a "Coming soon on Google Play" notice)

## Project Structure

```text
santra-metro-website/
├── index.html               # Official homepage, verified features, app screenshots & coming-soon notice
├── information-sources.html # Official Nagpur Metro sources, calculation methodology & disclaimer
├── privacy-policy.html      # Android Privacy Policy & compliance disclosures
├── support.html             # App details, verified contact email & issue-reporting instructions
├── app-ads.txt              # Root AdMob app-ads.txt file with verified Publisher ID
├── .nojekyll             # Ensures GitHub Pages serves static files directly
├── .gitignore            # Ignores OS/editor temporary files
├── README.md             # Deployment instructions for GitHub Pages
├── public/
│   └── assets/aistudio/  # Embedded Android app screenshots
└── assets/
    ├── style.css         # Shared mobile-first orange & white responsive stylesheet
    └── main.js           # Lightweight mobile menu toggle & offline issue summary helper
```

## Remaining Placeholders to Replace Before Final Release

1. **`index.html`**:
   - Replace the `"Coming soon on Google Play"` notice with the live Google Play Store link once the app is published.
2. **`privacy-policy.html`**:
   - Review the **Developer Verification Notice** at the top of the page.
   - Replace `[PLACEHOLDER: Effective Date — Confirm upon final publication]`, `[PLACEHOLDER: City, State for Governing Jurisdiction]`, and every `[PLACEHOLDER: ...]` tag covering verified Android permissions, data collection/retention/security statements, AdMob consent/personalization config, external links, and children's privacy scope so it matches your actual Android APK and Google Play Console Data Safety declaration.
3. **`support.html`**:
   - Replace `[PLACEHOLDER: Google Play Store URL — Add once published]` once the app is live on Google Play.

## How to Upload to GitHub and Enable GitHub Pages

1. **Create or open your GitHub repository** named `santra-metro-website` (ensure visibility is set to **Public** for free GitHub Pages hosting).
2. **Upload these files to the root of the `main` branch** (preserving the `assets/` folder so `assets/style.css` and `assets/main.js` stay inside `assets/`):
   - Via GitHub Web UI: Click **Add file → Upload files**, drag all files and the `assets` folder into the repository root, and commit to `main`.
   - Or via Git CLI:
     ```bash
     git init
     git branch -M main
     git remote add origin https://github.com/<your-username>/santra-metro-website.git
     git add .
     git commit -m "Update Santra Metro - Indicator developer website"
     git push -u origin main
     ```
3. **Enable GitHub Pages**:
   - Open your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. **Verify your live URLs** (usually live within 1–2 minutes at `https://<your-username>.github.io/santra-metro-website/`):
   - Homepage: `https://<your-username>.github.io/santra-metro-website/`
   - Information Sources & Disclaimer: `https://<your-username>.github.io/santra-metro-website/information-sources.html`
   - Privacy Policy: `https://<your-username>.github.io/santra-metro-website/privacy-policy.html`
   - Support: `https://<your-username>.github.io/santra-metro-website/support.html`
   - AdMob verification file: `https://<your-username>.github.io/santra-metro-website/app-ads.txt` *(Note: AdMob crawls `app-ads.txt` at the root of the developer domain listed in Google Play Console—if you use a `github.io` project URL, verify your Developer Website URL setting in Play Console matches AdMob's subdomain crawling requirements).*

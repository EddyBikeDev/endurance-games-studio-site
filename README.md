# Endurance Games Studio — website

Static site for **https://endurancegamesstudio.com**, hosted on GitHub Pages.
Plain HTML/CSS: no build step, no framework, no cookies, no external fonts or trackers.

## Structure
| Path | Page |
|---|---|
| `index.html` | Studio home (EN) |
| `cycling-master/`, `cycling-master/fr/` | Cycling Master game page EN / FR |
| `cycling-master/privacy/` | Privacy policy, EN (URL used in Play Console) |
| `cycling-master/privacy/fr/` | Privacy policy, FR |
| `privacy/` | Short redirect to the Cycling Master privacy policy |
| `legal/`, `legal/fr/` | Legal notice EN / FR (mentions légales) |
| `404.html` | Not-found page |
| `assets/css/style.css` | Site-wide styles: navy / cyan / yellow palette and checkered motif from the studio logo (Dec 2026 refresh) |
| `assets/fonts/` | Barlow (Black Italic, Bold, SemiBold) self-hosted as WOFF2, SIL OFL licence in `OFL.txt` |
| `assets/css/cycling-master.css`, `assets/js/cycling-master.js` | Game page only: hero, feature icons, screenshot carousel |
| `assets/img/` | Studio logo (`logo-studio.svg`, `egs-symbol.svg`), icon, OG image, Cycling Master logo, game screenshots (WebP) |
| `CNAME` | Custom domain for GitHub Pages |

## Edit & publish
1. Edit the HTML/CSS (header and footer are repeated in each page).
2. Preview locally: double-click `preview.bat` (needs Python) — opens http://localhost:8000 with working links.
   Opening `index.html` directly also renders correctly (asset paths are relative), but folder links won't open index pages.
3. Commit and push to `main`: GitHub Pages redeploys in about a minute.

## Hosting
- GitHub Pages: Settings → Pages → Deploy from branch `main` / root, custom domain `endurancegamesstudio.com`, Enforce HTTPS.
- DNS at netcup: apex `A` records to GitHub Pages IPs, `www` CNAME to `eddybikedev.github.io`.

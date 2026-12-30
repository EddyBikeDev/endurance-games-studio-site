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
| `news/`, `news/fr/` | News list EN / FR (announcements, events, videos) |
| `news/<slug>/`, `news/<slug>/fr/` | One news post EN / FR |
| `news/feed.xml` | RSS feed of the news (EN) |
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

## Add a news post
Posts are plain HTML pages like the rest of the site. Easiest way, by hand:
1. Copy an existing post folder, e.g. `news/molten-cobble/` (with its `fr/` subfolder), to `news/<new-slug>/`.
2. In both `index.html` files, change: `<title>`, meta description, `canonical`, the three `hreflang` links, the `og:*` / `twitter:*` tags, the JSON-LD (`headline`, `description`, `datePublished`, `image`, `mainEntityOfPage`, and `video` if any), the tag, the `<time datetime>`, the `<h1>` and the body.
3. Images: a 1280x720 WebP in `assets/img/news-<slug>.webp` (card + article) and a 1200x630 JPG `assets/img/og-news-<slug>.jpg` (share image).
4. Video: keep the `<div class="trailer"><button class="yt" data-id="YOUTUBE_ID">` block and `assets/js/videos.js`; YouTube loads only after a click (youtube-nocookie), so no request to YouTube before that.
5. Add a card at the top of `news/index.html`, `news/fr/index.html` and the home page `#news` section (keep 3 cards on the home page), an `<item>` in `news/feed.xml`, and the two URLs (with hreflang) in `sitemap.xml` between `news:start` and `news:end`.
6. Write "iOS" as `<span class="nc">iOS</span>` inside titles and tags (they are upper-case).

## App Store button
`.store-badge` in `style.css` is a site-made button. When the official Apple "Download on the App Store" badge is downloaded from Apple's marketing site, put the SVG in `assets/img/` (EN and FR) and replace the `<a class="store-badge">` blocks with `<a class="play-badge"><img src=…></a>` like the Google Play badge.

## Hosting
- GitHub Pages: Settings → Pages → Deploy from branch `main` / root, custom domain `endurancegamesstudio.com`, Enforce HTTPS.
- DNS at netcup: apex `A` records to GitHub Pages IPs, `www` CNAME to `eddybikedev.github.io`.

## Credits
- The Android robot is reproduced or modified from work created and shared by Google and used according to terms described in the Creative Commons 3.0 Attribution License (Android head icon on the Google Play buttons).
- Google Play and the Google Play logo are trademarks of Google LLC. Apple, the Apple logo and App Store are trademarks of Apple Inc.

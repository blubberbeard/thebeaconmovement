# The Beacon Movement website

Static site for Vercel. No build step.

## Pages
| URL | File |
| --- | --- |
| / | index.html |
| /about | about.html |
| /rehab | rehab.html |
| /prehab | prehab.html |
| /performance | performance.html |
| /group-classes | group-classes.html |
| /term-pack | term-pack.html |
| /personal-training | personal-training.html |
| /corporate-wellness | corporate-wellness.html |

## Other files
- `*.dc.html` — shared pieces each page loads (header, footer, WhatsApp button, promos, coach profiles, mobile homepage). Keep them in the root folder.
- `support.js` — the small script that renders the pages. Pages also load React from cdn.jsdelivr.net and fonts from Google Fonts.
- `assets/` — all photos and illustrations.
- `vercel.json` — maps the clean URLs above to their files.

## Deploy
Vercel dashboard: put this folder in a GitHub repo, then Add New → Project → import the repo. Framework preset: Other. No build command, output directory: root.
Or with the Vercel CLI from inside this folder: `vercel` (preview) then `vercel --prod`.

## Still to do before launch
- Members login link, FAQ page, Resources page (links currently go nowhere: "#").
- Pup & Pilates and Family bundle "WhatsApp" links, reel links on story tiles.
- Placeholders in copy: Corporate rate "$[XX]", Women 40+ trial price, Family bundle details, opening date.

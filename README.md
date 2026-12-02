# The Beacon Movement website

A static site, ready for Vercel. No build step is needed.

## Pages

| Address | File |
|---|---|
| / | index.html |
| /about | about.html |
| /rehab | rehab.html |
| /prehab | prehab.html |
| /performance | performance.html |
| /group-classes | group-classes.html |
| /term-pack | term-pack.html |
| /personal-training | personal-training.html |
| /corporate-wellness | corporate-wellness.html |
| /faq | faq.html |
| /login | login.html (Vibefam booking widget) |

`vercel.json` maps the short addresses to the files. The `*.dc.html` files are shared parts (header, footer, coach profiles, promos) that the pages load. `assets/` holds every image.

## Updating the live site

1. In the GitHub repository, delete the old files.
2. Choose Add file, then Upload files, and drag in everything inside this folder (not the folder itself).
3. Commit to `main`. Vercel republishes within about a minute.

## Checks after publishing

- Open /login and confirm the Vibefam box loads. If it stays blank, ask Vibefam to allow the site's address (thebeaconmovement.vercel.app, and your own domain later).
- Book a test class from /login on a phone.

## Still to come

- Links for the Pup & Pilates and Family bundle promos, and the Instagram reels.
- Corporate wellness rate ($[XX]).
- "Learn more about loyalty perks" links under the pricing sections (to /faq#perks).

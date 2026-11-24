# The Beacon Movement — Homepage

Static, responsive build of the approved homepage design (desktop and mobile boards). Plain HTML, CSS and JavaScript, so it needs no build step or dependencies.

## Structure

```
index.html              Homepage markup (one page, both layouts)
assets/css/styles.css   All styles. Desktop by default; mobile layout at 860px and below
assets/js/main.js       Mobile menu, tabbed carousels, swipe and scroll carousels
assets/images/          13 JPGs used on the page
.nojekyll               Tells GitHub Pages to serve files as-is
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Publish on GitHub Pages

1. Push this folder to the root of a repository.
2. Go to Settings → Pages → Build and deployment, and choose "Deploy from a branch": `main`, `/ (root)`.
3. The site goes live at `https://<username>.github.io/<repo>/`.

## How the layouts differ

| Section | Desktop (above 860px) | Mobile (860px and below) |
|---|---|---|
| Nav | Full menu + "Book a class" | Logo + menu button |
| Masthead | Centred, wide photo | Bottom-left, portrait photo |
| Our expertise | Three cards side by side | Underlined tabs, one card, dots, swipe |
| Small groups | Copy + stats left, arch photo right | Photo behind copy and stats |
| Four ways to train | Four cards in a row | Two-line tabs, one card, dots, swipe |
| Stories | Six-card collage | One navy card at a time, swipe, dots |
| Inside the studio | Row with arrow buttons | Swipe row |
| Promos | Copy left, photo right, pills | Photo on top, yellow section |

## Brand

- Colours: Beacon Blue `#0B409C`, Deep Navy `#10316B`, Sunlight `#FFE867`, Light blue `#DCE7FB`, Cloud `#F2F7FF` (CSS variables at the top of `styles.css`).
- Type: Figtree for body text. Headlines use **Sora 600 as a stand-in for Rubika Semibold**. To switch, add the licensed Rubika webfont files and change `--display` in `styles.css`.

## Before going live

- **Links:** the sub-pages, booking, WhatsApp, Members login and Resources are `#` placeholders. Swap in real URLs, for example the Vibefam booking link and a `https://wa.me/...` link.
- **Promos:** the carousel has one slide (Pup & Pilates, "02 / 04"). The arrows and pills are in place, but the other three promos still need content.
- **Stories:** the dashed circles are placeholders for client portraits. Use these only with each client's consent.
- **Image rights:** confirm usage rights for these images:
  - `studio-chair-legs.jpg`, which shows a third-party sock brand
  - `studio-chair-lean.jpg`
  - `studio-springs.jpg`
  - `promo-pup-pilates.jpg`, which is AI-generated
- **Image sizes:** the images are the original uploads, about 1.9 MB in total. Compressing them, or adding WebP versions, would speed up mobile loading.

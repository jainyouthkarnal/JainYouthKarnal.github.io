# Jain Youth Karnal website

## Where to fix what
| To change | Edit |
|---|---|
| Menu, footer, address, social links (all pages) | `assets/js/site.js` |
| Colours, fonts, header | `assets/css/site.css` |
| Footer look | `assets/css/footer.css` |
| A single page's look | `assets/css/<page>.css` |
| Calendar events | `calendar-events.json` |
| Trips | `assets/js/trips-data.js` |
| Arghya verses | `assets/js/arghya-data.js` |
| Tithi on the calendar | `assets/js/tithi-data.js` |

## Adding trip photos
1. Open `assets/trips/<place>/` (lowercase, hyphens: `vehlana-ji`).
2. Upload photos named `1.jpg`, `2.jpg`, `3.jpg` ... `.jpeg`, `.png`, `.webp` and `.JPG` also work.
3. Do not skip a number: the gallery stops at the first gap. iPhone `.heic` files will not show.
4. Keep photos around 1600 px wide and under 400 KB so the page stays fast.

For a new place, add a block at the top of `assets/js/trips-data.js` and create its folder.

## Uploading the site
This package is complete apart from your pictures. Upload its contents, then add:
- `logo.png` (optional; the logo in `favicon.svg` is used until then), `darshan.jpg`
- `assets/social/instagram.png`, `assets/social/youtube.png`
- `assets/vedi/god-1.jpg`, `god-5.jpg`, `god-6.png`, `god-8.png`

The old `layout.js`, `app.js`, `styles.css`, `footer.html` and `footer.css` are no longer used.

## Previewing on your computer
The calendar reads a data file, so open it through a local server (`python -m http.server`),
not by double-clicking.

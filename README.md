# Hari's Biryanis

> Biryani so good it should be illegal.

A joke restaurant website for **Hari**, founder, head chef and Head of Washing Up at the
Winterfest biryani stall. Made with love by **Avijit (3DBOSS)** for Hari.

Not a real restaurant. No real orders, no real prices, no real stars. Just one very real
Winterfest legend. It is a static site (Vite + plain HTML, CSS and JavaScript), so it is fast,
self-contained and free to host.

## Run it locally

You need Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # local dev server with hot reload
npm run build     # production build into dist/
npm run preview   # check the production build locally
```

## Deploy to Vercel

1. Go to <https://vercel.com/new> and import the GitHub repo `3dbossprints/haribiryani`.
2. Keep the defaults. Vercel detects Vite and uses:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Click **Deploy**. Every push to `main` deploys again automatically.

No Vercel config file and no environment variables are needed.

## Add Hari's photo (important)

The site is ready for the real photo. Right now it shows a temporary styled placeholder
that says **"Hari — Photo coming soon"**.

### Where to put the photo

```
public/hari.jpg
```

- Use that exact path and file name: lowercase `hari.jpg` inside the `public` folder.
- The same file is used twice: in the hero and in the "Meet Hari" section.
- When `public/hari.jpg` exists, it loads in both places and replaces the placeholder
  automatically. No code changes are needed.

### Photo tips

- A portrait photo works best. Recommended size: about **1000 × 1250 px** (4:5), JPEG, under
  about 500 KB.
- Both images use `object-fit: cover`, so other shapes are cropped, not stretched. Keep Hari's
  face near the top centre of the frame (about 20–25% down).
- Hero frame: tall arch shape. "Meet Hari" frame: rounded rectangle. The hero crops the top
  slightly more because of the arch.
- If you need to move the crop, edit `object-position` for `.hari-photo`,
  `.portrait--hero .hari-photo` or `.portrait--about .hari-photo` in `src/style.css`.
- The alt text is set in `index.html` on both `<img class="hari-photo">` tags. Update it if
  you like.

### Checklist

1. Add the file at `public/hari.jpg`.
2. Run `npm run dev` and check the hero and "Meet Hari" on a phone-size window.
3. Commit and push to `main`. Vercel deploys it.

You can also add the photo straight on GitHub: **Add file → Upload files**, then type
`public/hari.jpg` as the path (GitHub will create the `public` folder if needed). The folder
already exists in this repo because it holds `favicon.svg`.

### What if the photo is missing?

Nothing breaks. The `<img>` tags share the class `hari-photo` and use `onerror` to hide
themselves. The styled placeholder underneath stays visible, so visitors still see a finished
page. Look for the comments marked `HARI'S PHOTO #1` and `HARI'S PHOTO #2` in `index.html`.

## What is on the page

- **Hero**: tagline, big arch portrait of Hari, steam, rotating "Golden Handi Guide" seal.
- **The Guest Book**: fake praise quotes from Winterfest, plus the Golden Handi Guide
  three-star award and other made-up honours.
- **The Menu**: non-veg and veg biryanis plus sides, with real Indian veg/non-veg marks.
  Prices are whole pounds, no pence. Includes the Signature Hyderabadi, Chicken 65 Biryani,
  Paneer Power Biryani, The Winterfest Special, Biryani for One (feeds three) and more.
- **Meet Hari**: the about section, the official record card and Hari's official statement.
- **Find Hari**: a hand-drawn style map of Winterfest with a pin and a smell trail
  ("Winterfest stall, follow the smell"), plus opening hours: open until the biryani runs out.
- **Pre-order buttons**: every pre-order button opens a joke receipt. Click again for another
  ending. Nothing is ordered or sent anywhere.
- **Footer**: credit and a clear "this is a joke" note.

## Project structure

```
haribiryani/
├── index.html          # all page content
├── src/
│   ├── main.js         # pre-order joke dialog + imports the CSS
│   └── style.css       # all styles, colours, fonts, motion
├── public/
│   ├── favicon.svg     # steaming handi pot icon
│   └── hari.jpg        # <-- ADD HARI'S PHOTO HERE (not added yet)
├── package.json
└── README.md
```

## Design notes

- Colours: deep maroon `#4b0e18`, saffron `#f28c1b`, gold `#e8b043`, cream `#fff4de`.
- Fonts: Rozha One (display), Bricolage Grotesque (text) and Caveat (handwritten notes),
  loaded from Google Fonts. Everything else is self-contained: no external images, no
  trackers, no analytics. There are no hotlinked photos.
- Motion: ticker ribbon, steam, drifting spice seeds, rocking award seal, pulsing map pin,
  scent trail, gentle menu hover states and the ticket dialog.
- Mobile-first layout. Respects `prefers-reduced-motion` and has visible keyboard focus.
- No external services, no cookies, no data collection.

## Joke disclaimer

"Hari's Biryanis", its menu, prices, awards, reviews, map and opening hours are a joke. The
biryani was real, though. Allegedly.

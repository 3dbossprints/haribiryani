# Hari's Biryanis

> Biryani so good it should be illegal.

A joke restaurant website for **Hari**, founder, head chef and Head of Washing Up at the
Winterfest biryani stall. Made by **[Jit Designs](https://www.jitdesigns.cc.cd)** for Hari.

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

## Hari's photo

The real photo of Hari is in place at `public/hari.jpg` (JPEG, 800 × 1000 px, about 65 KB).
The original is a very tall, narrow crop of Hari in his red t-shirt in the kitchen. To fill
the frames without stretching the photo, `public/hari.jpg` shows the sharp portrait (face and
curly hair near the top) in the centre, with a warm, blurred extension of the same photo on
the sides. It loads in both the hero and the "Meet Hari" section.

If `public/hari.jpg` is ever missing, the page shows the temporary styled placeholder that
says **"Hari — Photo coming soon"** instead, so nothing breaks.

### Replacing the photo later

```
public/hari.jpg
```

- Use that exact path and file name: lowercase `hari.jpg` inside the `public` folder.
- The same file is used twice: in the hero and in the "Meet Hari" section.
- A new file loads in both places automatically and hides the placeholder. No code changes
  are needed.

### Photo tips

- The current file is 4:5 (800 × 1000 px). A replacement of about **1000 × 1250 px** (4:5),
  JPEG, under about 500 KB also fits well.
- Both images use `object-fit: cover`, so other shapes are cropped, not stretched. Keep Hari's
  face near the top centre of the frame.
- Very tall, narrow photos do not fill a 4:5 frame on their own. The current file solves this
  by keeping the sharp portrait in the middle and filling the sides with a blurred copy of
  the same photo. Do the same if the next photo is very narrow, or crop it to 4:5.
- Hero frame: tall arch shape. "Meet Hari" frame: rounded rectangle.
- If you need to move the crop, edit `object-position` for `.hari-photo`,
  `.portrait--hero .hari-photo` or `.portrait--about .hari-photo` in `src/styles/hero-visual.css`
  or `src/styles/meet.css`.
- The alt text lives in `src/partials/hero-visual.html` and `src/partials/meet.html` on the
  `<img class="hari-photo">` tags. Update it if you like.

### Checklist

1. Replace `public/hari.jpg` with the new photo.
2. Run `npm run dev` and check the hero and "Meet Hari" on a phone-size window.
3. Commit and push to `main`. Vercel deploys it.

You can also swap the photo straight on GitHub: open `public/hari.jpg`, click the pencil
(edit), then **Upload** the new file, or use **Add file → Upload files** and keep the path
`public/hari.jpg`.

### What if the photo is missing?

Nothing breaks. The `<img>` tags share the class `hari-photo` and use `onerror` to hide
themselves. The styled placeholder underneath stays visible, so visitors still see a finished
page. Look for the comments marked `HARI'S PHOTO #1` (in `src/partials/hero-visual.html`) and
`HARI'S PHOTO #2` (in `src/partials/meet.html`).

## Music

The background song is "Hari's Biryani": `public/haris-biryani.mp3` (about 170 seconds,
4.2 MB). It starts as soon as the page opens and loops for the whole visit. If the browser
blocks sound before the first tap, the song starts muted and turns up to full volume on the
visitor's first tap, key press, scroll or wheel, without starting again from the beginning.
The joke receipt never pauses or resets it. Like any website, it stops when the tab is closed
or the browser quits.

The round sound button shows whether the sound is on. Only a tap on it turns the sound off.
On phones it sits in the sticky header, so it never covers the hero or the menu; on wide
screens (1320 px and up) it floats in the bottom-right corner.

To replace the song, put a new MP3 at the same path and keep the same file name:

```
public/haris-biryani.mp3
```

Then run `npm run build` (or just push to `main`). No code changes are needed.

## What is on the page

- **Hero**: tagline, big arch portrait of Hari, steam, rocking "Golden Handi Guide" seal.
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
- **Music**: "Hari's Biryani" plays in the background for the whole visit, with a round sound
  button to turn it on or off.
- **Footer**: "Made by Jit Designs" credit linking to <https://www.jitdesigns.cc.cd>, plus
  the joke copyright line.

## How the page is built

The page is split into small HTML partials in `src/partials/`. A tiny plugin in
`vite.config.js` (about 50 lines, no extra packages) replaces placeholders like
`{{include:src/partials/hero.html}}` with the matching file during `npm run dev` and
`npm run build`. The built site is one normal static `dist/index.html` with all the text in
it. Editing a partial reloads the browser in dev.

CSS is split the same way in `src/styles/`, and `src/style.css` imports them in order.

## Project structure

```
haribiryani/
├── index.html                 # page shell: lists which partials to inline
├── vite.config.js             # tiny HTML include plugin
├── package.json
├── README.md
├── public/
│   ├── favicon.svg            # steaming handi pot icon
│   ├── hari.jpg               # real photo of Hari (blurred side fill, 800 x 1000)
│   └── haris-biryani.mp3      # background song, loops on the page
└── src/
    ├── main.js                # background music + pre-order joke dialog + imports the CSS
    ├── style.css              # imports src/styles/*.css
    ├── partials/
    │   ├── head.html          # meta, title, fonts, favicon
    │   ├── audio.html         # the <audio> element and its early start script
    │   ├── top.html           # ticker ribbon + skip link
    │   ├── header.html        # logo + navigation + sound button
    │   ├── hero.html          # hero text + call to action
    │   ├── hero-visual.html   # arch portrait (HARI'S PHOTO #1), pot, seal
    │   ├── praise.html        # guest book notes + awards plaque
    │   ├── menu.html          # menu board wrapper, legend, footer
    │   ├── menu-nonveg.html   # non-veg dishes
    │   ├── menu-veg.html      # veg dishes + sides
    │   ├── meet.html          # Meet Hari (HARI'S PHOTO #2) + official record
    │   ├── find.html          # Find Hari heading, address card, hours
    │   ├── map.html           # hand-drawn Winterfest map with the pin
    │   ├── footer.html        # footer + credit
    │   └── dialog.html        # joke pre-order receipt markup
    └── styles/
        ├── base.css           # colours, fonts, reset, buttons
        ├── header.css         # ticker + header
        ├── hero.css           # hero background, text, stamp
        ├── hero-visual.css    # photo slot, placeholder, steam, seal
        ├── praise.css         # section heads, guest book, plaque
        ├── menu.css           # menu board, diet marks, dishes, tags
        ├── meet.css           # Meet Hari + dossier
        ├── find.css           # map, address card, hours
        ├── footer.css         # footer
        ├── dialog.css         # ticket dialog
        ├── sound.css          # round sound button (header on phones, floating on wide screens)
        └── motion.css         # prefers-reduced-motion overrides
```

## Design notes

- Colours: deep maroon `#4b0e18`, saffron `#f28c1b`, gold `#e8b043`, cream `#fff4de`.
- Fonts: Rozha One (display), Bricolage Grotesque (text) and Caveat (handwritten notes),
  loaded from Google Fonts. Everything else is self-contained: no external images, no
  trackers, no analytics. There are no hotlinked photos.
- Music: one local MP3 file (`public/haris-biryani.mp3`). No third-party player, no streaming
  service, no service worker.
- Motion: ticker ribbon, steam, drifting spice seeds, rocking award seal, pulsing map pin,
  scent trail, gentle menu hover states and the ticket dialog.
- Mobile-first layout. Respects `prefers-reduced-motion` and has visible keyboard focus.
- No external services, no cookies, no data collection.

## Joke disclaimer

"Hari's Biryanis", its menu, prices, awards, reviews, map and opening hours are a joke. The
biryani was real, though. Allegedly.

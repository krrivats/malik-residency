# Malik's Residency — guest review page

**Live: https://krrivats.github.io/malik-residency/**

A compact, mobile-first page that helps guests write an honest Google review for
Malik's Residency (PG & hostel, Sector 45, Gurugram).

The guest picks what stood out, chooses a length, and gets a starter draft. They
edit it, copy it, and paste it into Google — usually in under a minute.

## What's inside

```
index.html                  page, inline icons, SEO + social tags
styles.css                  all styling (mobile-first, one screen for the main task)
app.js                      composer, copy/share, auto-growing draft
reviews.js                  the 108-draft library (12 topics × 3 lengths × 3 drafts)
manifest.webmanifest        add-to-home-screen metadata
assets/logo.svg             brand mark + favicon
assets/icon-192.png          home-screen / app icon
assets/icon-512.png          large app icon
assets/og.jpg                1200×630 social preview card
assets/room-background.webp  room photo from the owner
preview.cmd                  double-click to preview locally
_design/                     working files for logo + social card (not deployed)
```

## Preview locally

Double-click `preview.cmd`, or run:

```
python -m http.server 8137
```

Then open <http://127.0.0.1:8137>. No build step, no dependencies, no tracking.
Fonts come from Google Fonts with system fallbacks.

## How the composer works

1. **Topics** — multi-select, one swipeable row on phones. `All` is exclusive and
   picks a random mix. Changing topics rewrites the draft unless the guest has
   already edited it; then it waits for **New draft** so their words are never lost.
2. **Length** — Short / Medium / Detailed. With `All`, that means 1, 2 or 3 topics
   stitched into one draft. Recent drafts are avoided where possible.
3. **Draft** — editable, auto-growing, with a live word count. **New draft** replaces
   it, **Clear** empties it.
4. **Copy** — copies the draft and confirms in place. **Google** copies in the same
   tap and opens the review form, so the guest only has to paste and post.

No checkbox gate: the guest goes straight from draft to copy. The footer and the
line under the buttons still tell them to edit the text to match their stay.

## Honest reviews only

`reviews.js` holds writing prompts, not customer testimonials. Guests should
select only what they actually experienced, rewrite anything that wasn't true,
and post the review themselves. Never publish generated drafts as verified
customer reviews.

## Logo

A cream doorway with the **M** cut out, a recessed brass peephole and a strong
sill. It reads as: an open door, a room that is ready, and the family initial.
The mark is drawn as a true cut-out (SVG mask), so it sits on any background, and
it still reads at 20px. The rounded-square version is the favicon/app icon.

## Updating the live site

Pages is deployed from `main` / root. To publish a change:

```
git add -A
git commit -m "Update copy"
git push
```

GitHub rebuilds automatically; the live URL is
<https://krrivats.github.io/malik-residency/>.

## Links

- Google review: https://g.page/r/CYrcvw_FDCoAEBE/review
- Instagram: https://www.instagram.com/malik_residencyy
- Call: +91 70826 46368
- Address: 2023, Sector 45 Main Road, near Ramada Hotel, Block C, Sector 45,
  Gurugram, Haryana 122003

Rating on the page comes from the owner's Google listing and may change.

## Credits

Icons adapted from [Lucide](https://lucide.dev) (ISC licence). Type: Bricolage
Grotesque and Instrument Sans (Google Fonts).

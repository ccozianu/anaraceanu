# Dr. Raceanu Ana Georgiana — Site Files

Static single-page website (Romanian) organized as a six-chapter bound medical folio with 3D page-turning navigation. No build step and no npm runtime dependencies.

## Run Locally

From the repository root:

```bash
python3 -m http.server 8000 --bind 0.0.0.0 --directory site
```

Then open `http://localhost:8000/` (inside DevCapsule: `devcapsule host-open http://localhost:8000/`).

## Structure

```text
index.html          page markup, inline SVG icon sprite, six .leaf chapters, pre-paint hash script
css/styles.css      layout, palette tokens (:root), folio spine/tabs/page-turn styles, print styles
css/fonts.css       @font-face rules for self-hosted variable fonts
js/main.js          3D chapter page-turning, tab/pager/CTA links, arrow keys, swipe, history
assets/             portrait.jpg, ginkgo.jpg
fonts/              Cormorant Garamond and EB Garamond (variable, latin + latin-ext) + SIL OFL licenses
checks/check.py     Playwright smoke, layout, and chapter page-turn verification script
```

## Chapters

1. `#acasa` (*I · Acasă*) — Cover spread with portrait, ginkgo watermarks, headline, and primary CTAs
2. `#despre` (*II · Despre mine*) — Biography, *Proactiv · Preventiv · Personalizat* motto, credentials table
3. `#preventie` (*III · Prevenție*) — Botanical ginkgo plate and holistic preventive medicine principles
4. `#servicii` (*IV · Servicii*) — Three clinical specialties plus `#pregatire` (*Înainte de consultație* checklist)
5. `#articole` (*V · Articole*) — Patient education articles section
6. `#contact` (*VI · Contact*) — Phone (`0745 314 555`), INGG „Ana Aslan” address, map/call buttons, `112` notice

## Before Going Live

- **Placeholders:** Search `index.html` for `class="todo"`. Three blocks await final text: biography/education (`#despre`), articles (`#articole`), and consultation hours/email (`#contact`).
- **Images:** `portrait.jpg` and `ginkgo.jpg` were cropped from the initial mockup and upscaled 2x. Replace with original high-resolution files (keep the portrait roughly 4:5 with head near the top for the CSS edge mask).
- **Logo:** The `AR` monogram in `.site-head` is typeset SVG text; replace with the final vector mark if provided.
- **Metadata:** Add canonical and Open Graph tags once `www.dr-anaraceanu.ro` is ready to publish.

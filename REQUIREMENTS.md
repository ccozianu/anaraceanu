# Requirements Register

This file is the project-level overview and index for accepted requirements.
Canonical detailed records belong under `engineering-docs/requirements/`.

## Current Requirements

### R-001: Professional Bound-Folio Chapter Navigation & Palette

Statement: Present the website's sections (`Acasă`, `Despre mine`, `Prevenție`, `Servicii`, `Articole`, `Contact`) as chapters of a refined bound monograph with smooth page-turning transitions, staying strictly within the established warm cream, botanical forest/olive, sage, and antique-gold color scheme.

Priority: gating

Status: implemented

Implementation:

- `site/index.html`
- `site/css/styles.css`
- `site/js/main.js`

Validation:

- `/opt/playwright/venv/bin/python site/checks/check.py`

### R-002: No Invented Medical or Biographical Facts

Statement: Display only verified credentials, contact details, and copy provided by the owner; keep unconfirmed biography details, articles, and consultation hours explicitly marked in `.todo` blocks until supplied.

Priority: gating

Status: implemented

Implementation:

- `site/index.html`
- `site/README.md`

Validation:

- Manual content review before removing `.todo` placeholders for production launch.

### R-003: Responsive, Accessible & Progressively Enhanced Reading

Statement: Support chapter navigation via mouse/touch tabs, bottom pagers, keyboard arrows, horizontal swipe, browser history, and `#hash` deep-links; respect `prefers-reduced-motion`; and degrade cleanly when JavaScript is disabled or printed.

Priority: gating

Status: implemented

Implementation:

- `site/index.html`
- `site/css/styles.css`
- `site/js/main.js`

Validation:

- `/opt/playwright/venv/bin/python site/checks/check.py`

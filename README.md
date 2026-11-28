# anaraceanu

Personal medical presentation website for **Dr. Raceanu Ana Georgiana** (medic primar geriatrie și gerontologie la INGG „Ana Aslan”, București — medicina stilului de viață, geriatrie și ecografie generală și vasculară), designed for `www.dr-anaraceanu.ro`.

The site is structured as a **six-chapter bound medical folio** whose pages turn smoothly between sections (`Acasă`, `Despre mine`, `Prevenție`, `Servicii`, `Articole`, `Contact`) while keeping a calm, editorial, clinical aesthetic in warm ivory, botanical forest/olive green, and antique gold.

## Layout

- [`site/`](site/README.md): static HTML, CSS, self-hosted variable fonts (Cormorant Garamond & EB Garamond), imagery, and vanilla JS page-turn interaction. No build step required.
- `site/checks/check.py`: automated Playwright verification of asset loading, desktop/mobile layout, uniform folio sheet height, chapter page-turning, keyboard navigation, and deep-linking.
- `engineering-docs/`: DevCapsule project records.

## Quick Start

```bash
# Serve locally on http://localhost:8000/
python3 -m http.server 8000 --bind 0.0.0.0 --directory site

# Open in host browser (from inside DevCapsule)
devcapsule host-open http://localhost:8000/

# Run browser checks
/opt/playwright/venv/bin/python site/checks/check.py
```

## Project Rules

1. **No invented medical or biographical facts.** Three `.todo` blocks (`#despre`, `#articole`, `#contact`) mark content awaiting the doctor's exact text and schedule.
2. **Professional editorial palette and tone.** Keep changes within the established cream, forest, olive, sage, and antique-gold design tokens in `site/css/styles.css`.
3. **Progressive enhancement.** Without JavaScript or when printed, all six chapters stack cleanly and remain readable.

## Project Records

- Live status and next resumable task: [`CURRENT-STATUS.md`](CURRENT-STATUS.md)
- Local validation and workflow rules: [`WORKFLOW-LOCAL.md`](WORKFLOW-LOCAL.md)
- Requirements register: [`REQUIREMENTS.md`](REQUIREMENTS.md)
- Documentation index: [`index.md`](index.md)

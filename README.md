# Manuel Melo · Portfolio

Biomedical Engineer · Regulatory Affairs · Content Assurance · Digital Innovation.
*Where science, quality and technology meet.*

**Live:** https://manuelmelo2001.github.io

Static site for GitHub Pages: HTML, CSS and vanilla JavaScript, no build step and no dependencies (only Google Fonts).

## Features

- English by default, Spanish toggle (EN / ES); the choice is saved in the browser.
- Dark mode by default, light mode toggle; the choice is saved and shared with the [Medical Device Classifier](https://manuelmelo2001.github.io/medical-device-classifier/).
- Responsive layout with a mobile menu, subtle reveal animations (Intersection Observer) and `prefers-reduced-motion` support.
- Semantic HTML, skip link, visible focus states and WCAG AA colour contrast in both themes.
- SEO and sharing: meta description, canonical URL, Open Graph image for LinkedIn and JSON-LD (`Person`).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Content in English. Each translatable element has a `data-i18n` key. |
| `script.js` | Spanish translations (`ES` object), language and theme toggles, mobile menu, animations and the animated helix in the hero. |
| `styles.css` | Design tokens for both themes at the top, then one block per section. |
| `favicon.svg`, `apple-touch-icon.png` | Site icons. |
| `og-image.png` | 1200×627 preview image for LinkedIn. |
| `assets/` | Project images (real screenshots). |
| `cv.pdf` | Downloadable CV. |

## How to update

- **Change a text:** edit it in `index.html` (English) and the same key in the `ES` object in `script.js` (Spanish).
- **Add a project:** copy an `<article class="case">` block in the Projects section, change its texts and keys, and add the Spanish keys to `script.js`. Use the `badge-concept` badge and the `case-concept` class for projects that are not implemented yet.
- **Add the Content Assurance Partner role:** the Experience section has a commented-out entry ready. Uncomment it once the start date is confirmed and you are cleared to publish it, then add its `job.j0.*` keys to `script.js`.
- **Colours:** change the tokens at the top of `styles.css`.

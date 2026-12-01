# Manuel Melo · Portfolio

Personal page of Manuel Melo, Biomedical Engineer: experience, projects and contact.

**Live:** https://manuelmelo2001.github.io

Static site for GitHub Pages: HTML, CSS and vanilla JavaScript, no build step. Fonts: Space Grotesk and Inter (Google Fonts).

## Features

- English by default, Spanish toggle (EN / ES), saved in the browser.
- Dark theme by default, optional light theme, saved and shared with the [Medical Device Classifier](https://manuelmelo2001.github.io/medical-device-classifier/).
- Responsive, subtle fade-in animations, `prefers-reduced-motion` support, skip link and visible focus states.
- Open Graph image for LinkedIn, canonical URL and JSON-LD.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Content in English; translatable elements carry a `data-i18n` key. |
| `script.js` | Spanish texts (`ES` object), language and theme toggles, scroll animations and the helix behind the portrait. |
| `styles.css` | Colour tokens at the top (light and dark), then one block per section. |
| `assets/` | Portrait and project screenshots. |
| `og-image.png`, `favicon.svg`, `apple-touch-icon.png` | Sharing image and icons. |
| `cv.pdf` | Downloadable CV. |

## How to update

- **Change a text:** edit it in `index.html` and the same key in `ES` inside `script.js`.
- **Add a project:** copy an `<article class="project">` block and add its Spanish keys to `script.js`.
- **Add the Content Assurance Partner role:** a commented-out entry is ready at the top of the Experience list. Uncomment it once the start date is confirmed and you are cleared to publish it, then add its `exp.j0.*` keys to `script.js`.

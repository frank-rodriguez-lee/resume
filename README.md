# Frank Rodriguez Lee — Portfolio

Personal portfolio and résumé site for **Frank Rodriguez Lee**, Senior Delivery Manager / Technical Programme Manager. Bilingual (English / Spanish), fully static, and deployed with GitHub Pages.

Live site: <https://frank-rodriguez-lee.github.io/resume/>

## Highlights

- **3D hero** — a WebGL "data sphere" built with Three.js, framed around the portrait and responsive to the pointer.
- **Layered depth** — CSS 3D tilt on the portrait and career cards, perspective grid, floating glass chips.
- **Motion with restraint** — scroll reveals, animated counters, scroll-linked timeline progress, magnetic buttons and a marquee of core competencies.
- **Accessible by design** — semantic landmarks, keyboard support, visible focus states, `prefers-reduced-motion` support (the 3D scene renders a single still frame instead of animating).
- **Bilingual** — EN/ES switch with persisted preference, translated copy, and per-language résumé PDF.
- **Advisory** — a services section with a working Calendly booking CTA (popup, with a same-tab fallback if the widget is blocked). The booking link lives in `js/config.js`.
- **Stable navbar** — the résumé button keeps a fixed width across English and Spanish so switching language never reflows the header.
- **No build step** — plain HTML, CSS and JavaScript. Three.js is vendored locally, so the site has no runtime CDN dependency.

## Structure

```
index.html            Page markup, inline SVG icon sprite, SEO metadata
css/styles.css        Design system, 3D layers, motion and responsive rules
css/advisory.css      Advisory services, booking card and responsive fixes
js/script.js          Translations, navigation, reveals, tilt, counters, form
js/config.js          Optional integrations (Calendly URL, booking prefill)
js/scene.js           Three.js hero scene (static frame for reduced motion)
js/vendor/            Vendored Three.js r160 build + MIT licence
favicon.svg           Monogram favicon
robots.txt            Crawler rules
sitemap.xml           Single-page sitemap
data/                 Original résumé source text and legacy contact page
*.pdf                 English and Spanish résumés
```

## Local preview

Any static server works:

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

## Deployment

GitHub Pages serves this repository from the `main` branch at the repository root. Push to `main` and the Pages build runs automatically:

```bash
git add -A
git commit -m "Redesign portfolio"
git push origin main
```

The empty `.nojekyll` file disables Jekyll processing, so all paths are served as-is. All asset references are relative (`./css/...`, `./js/...`), which keeps the site working under the `/resume/` sub-path.

CSS and JS are referenced with a `?v=` query (currently `6.5`). GitHub Pages caches assets for 10 minutes; bump the query string whenever you deploy markup or script changes so returning visitors never load an old `script.js` against new HTML.

## Editing content

- **Copy and translations:** `translations` in `js/script.js` (`en` and `es` objects). Elements are bound with `data-i18n`, `data-i18n-list`, `data-i18n-placeholder`, `data-i18n-aria` and `data-i18n-alt`.
- **Résumé PDFs:** replace the two PDF files and, if needed, the `links.pdf` values in both language objects.
- **Contact form:** posts to the existing Google Forms endpoint through a hidden iframe. On success it shows a persistent inline confirmation with a live-region announcement; failures (after 20s without confirmation) show an inline warning with a direct email fallback.
- **Calendly:** configured in `js/config.js` with the public profile `https://calendly.com/frank-rodriguez-lee`. Replace it with a specific event URL (for example `.../30min`) to book that session directly; empty means the advisory CTA opens the contact form with a prefilled message.

## Notes

Three.js is MIT licensed — see `js/vendor/THREE-LICENSE.txt`.

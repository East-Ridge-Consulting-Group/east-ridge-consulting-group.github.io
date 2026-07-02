# East Ridge Consulting Group — theeastridge.com

Static single-page site for East Ridge Consulting Group, deployed to GitHub Pages
via `.github/workflows/pages.yml` (pushes to `main` deploy automatically).

## Structure

- `index.html` — the whole site (hero, welcome, services, about, story, booking, contact)
- `assets/css/style.css` — all styling; brand palette variables at the top
- `assets/js/main.js` — nav, scroll-reveal, stat counters, story parallax
- `assets/img/` — photos, logo, favicons
- `assets/video/hero.mp4` — licensed hero background video (Pond5)
- `CNAME` — custom domain (theeastridge.com)

## Integrations (unchanged from previous site)

- **Booking**: Google Calendar appointment scheduling button (script injected in `#booking`)
- **Contact form**: posts to a Google Apps Script endpoint
- **Payments**: Stripe payment link in the footer

## Local preview

```
python3 -m http.server 8737
# open http://localhost:8737
```

`?capture` in the URL pins the hero to 900px for automated full-page screenshots.

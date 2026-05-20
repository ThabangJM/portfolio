# Thabang Mulaudzi — Portfolio

A single-page portfolio website built with **Flask** and vanilla JavaScript.  
Features a dark/light theme, animated UI, PDF CV download powered by Playwright, and full SEO instrumentation.

---

## Tech Stack

| Layer      | Technology                                      |
|------------|-------------------------------------------------|
| Backend    | Python 3.14 · Flask 3.x · Flask-Compress        |
| PDF Engine | Playwright (Chromium) — server-side HTML → PDF  |
| Frontend   | Vanilla JS · CSS Custom Properties · Google Fonts |
| SEO        | JSON-LD structured data · Open Graph · sitemap  |

---

## Project Structure

```
myportfolio/
├── app.py                  # Flask application — all routes
├── requirements.txt        # Python dependencies
├── static/
│   ├── cv.html             # A4 CV preview page (also PDF source)
│   ├── og-image.svg        # Open Graph share image (1200×630)
│   ├── robots.txt          # Crawler directives
│   ├── sitemap.xml         # XML sitemap for search engines
│   ├── css/
│   │   └── style.css       # All portfolio styles
│   └── js/
│       └── main.js         # All interactivity
└── templates/
    ├── index.html          # Main single-page portfolio
    └── 404.html            # Custom error page
```

---

## Setup

### 1. Create and activate a virtual environment

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

### 2. Install dependencies

```powershell
pip install -r requirements.txt
```

### 3. Install the Playwright Chromium browser

```powershell
python -m playwright install chromium
```

---

## Running the Development Server

```powershell
.venv\Scripts\python.exe app.py
```

The site is served at **http://127.0.0.1:5000**.

> `use_reloader=False` is set intentionally — the Playwright watchdog process conflicts with Flask's file watcher.

---

## Routes

| Method | Path            | Description                                              |
|--------|-----------------|----------------------------------------------------------|
| GET    | `/`             | Renders the main portfolio page                          |
| POST   | `/contact`      | Accepts JSON `{name, email, message}`, logs the message  |
| GET    | `/download-cv`  | Generates a PDF via Playwright and streams it to the browser |
| GET    | `/robots.txt`   | Serves `static/robots.txt`                               |
| GET    | `/sitemap.xml`  | Serves `static/sitemap.xml` with `application/xml` MIME  |
| —      | 404             | Renders the custom `404.html` error page                 |

---

## Features

### UI / UX
- **Dark / light theme** — persisted in `localStorage`
- **Typed text animation** — cycles through developer titles in the hero section
- **Scroll-reveal animations** — `IntersectionObserver`-based fade-up with stagger delays
- **Active nav link** — second `IntersectionObserver` highlights the current section
- **Project filter buttons** — filter cards by `data-tags` (All / Python / Data / DevOps)
- **Back-to-top button** — appears after 400 px of scroll
- **Loading splash screen** — 800 ms branded loader that fades out on page ready
- **Hamburger menu** — responsive mobile navigation

### CV Download
- Clicking **Download as PDF** on the CV preview page shows an animated progress bar overlay
- The Playwright PDF is generated server-side (A4, print CSS, no margins)
- The browser save dialog only appears once the progress bar reaches 100%

### SEO
- `<meta name="robots" content="index, follow">`
- `<link rel="canonical">` — prevents duplicate-content penalties
- Open Graph + Twitter Card tags — controls link previews on social platforms
- **JSON-LD** — `Person` and `WebSite` schemas for Google rich results
- `robots.txt` — crawler directives served at `/robots.txt`
- `sitemap.xml` — served at `/sitemap.xml` with correct MIME type
- **Gzip / Brotli compression** via Flask-Compress — improves Core Web Vitals

---

## Before Deploying to Production

1. **Update `static/robots.txt`** — replace `https://yourdomain.com` with your real domain.
2. **Update `static/sitemap.xml`** — replace `https://yourdomain.com` and set the correct `<lastmod>` date.
3. **Update `og:url` / `canonical`** — these use `{{ request.url }}` and `{{ url_for('index', _external=True) }}` which resolve automatically once `SERVER_NAME` is configured or a reverse proxy sets the correct host header.
4. **Add `sameAs` URLs** in the JSON-LD `Person` block in `templates/index.html` (GitHub, LinkedIn, etc.).
5. **Contact form** — the `/contact` route currently only logs messages. Integrate Flask-Mail or a third-party service (e.g. SendGrid, Resend) to actually send emails.
6. **Use a production WSGI server** — run with Gunicorn or Waitress instead of the Flask dev server.

```powershell
# Example with Waitress (Windows-friendly)
pip install waitress
waitress-serve --port=8000 app:app
```

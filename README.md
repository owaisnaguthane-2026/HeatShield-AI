# HEATSHIELD AI — Frontend

Frontend web application for **HEATSHIELD AI** (AI-Powered Heat Intelligence, Environmental Research & Geospatial Analysis Platform).

## Pages & Structure
- `index.html` — Home page (Hero, 12x8 illustrative LST QA grid, 6-module pipeline, environmental variable cards, resolution comparison, dataset preview, map preview)
- `about/index.html` — About page (Purpose, problem, objectives, methodology, limitations, Who Does What)
- `research/index.html` — Six-module research framework
- `research/modules/index.html` — Modules directory
- `research/modules/multi-source-data-intelligence/index.html` — Module 1 (1A & 1B)
- `research/modules/pending-module/index.html` — Architecture-ready template for Modules 2–6
- `data-sources/index.html` — Traceable dataset registry UI (connects to `/api/v1/datasets`)
- `explorer/index.html` — Leaflet.js World Map & Geospatial Explorer (range-based bbox/zoom querying via `/api/v1/explorer/observations`)
- `team/index.html` — Team & Responsibilities
- `privacy/`, `terms/`, `cookies/`, `consent/`, `maintenance/`, `errors/` — Legal, consent, maintenance, and custom HTTP error pages (`403`, `404`, `503`)
- `css/` — `global.css`, `layout.css`, `components.css`
- `js/` — `main.js`, `navigation.js`, `search.js`, `api.js`, `consent.js`, `i18n.js`, `map.js`
- `locales/` — `en-IN.json` (default), `en-US.json`, `en-GB.json`, `hi-IN.json`, `mr-IN.json`

## Preview Locally (Static Server)
```bash
python -m http.server 4100 --directory heatshield-ai
```
Then open `http://localhost:4100/`.

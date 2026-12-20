# HEATSHIELD AI — Frontend Project Context

## Scope & Role
- **Deliverable**: Frontend-only web application in `heatshield-ai/` (pure HTML5, CSS3, ES6+ JS modules, Leaflet.js v1.9.4, 5-language JSON localization).
- **No Node.js / Backend**: Backend, database, and ML pipelines are handled separately by teammates. Do not add Node.js or `.env` files to `heatshield-ai/`.

## Team (Verified)
- **Institution**: Vishwakarma Institute of Technology (VIT), Pune, Maharashtra, India
- **Members**:
  - **Saad Parkar** — Backend & Access Control (RBAC, authorization, ML integration, data coordination)
  - **Om Kardile** — Backend & Database (database management, dataset preparation, ML workflows)
  - **Omkar Arali** — Data & ML Development (dataset preparation, ML development, backend support)
  - **Owais Naguthane** — UI/UX Testing (interface testing, usability evaluation, navigation clarity, visual consistency)
  - **Parag Bakhtani** — UI/UX Testing (UI validation, interaction testing, responsive checks, usability feedback)

## Architecture & Pages
- `index.html` — Home (2-column hero with 12x8 illustrative LST QA grid, 6-module pipeline, environmental variable cards, resolution bars, dataset preview, map preview)
- `about/index.html` — About HEATSHIELD AI (sticky desktop TOC `.about-toc`, methodology, limitations, Who Does What?)
- `research/index.html`, `research/modules/index.html` — 6-module research framework
- `research/modules/multi-source-data-intelligence/index.html` — Module 1 (1A & 1B)
- `research/modules/pending-module/index.html` — Pending template for Modules 2–6
- `data-sources/index.html` — Traceable dataset registry (connects to `/api/v1/datasets`)
- `explorer/index.html` — Leaflet.js Geospatial Explorer (range-based bbox/zoom querying via `/api/v1/explorer/observations`)
- `team/index.html` — Editorial "Our People & Story" team page
- `privacy/`, `terms/`, `cookies/`, `consent/` — DPDP Act 2023 & GDPR/ePrivacy-aware legal and granular consent pages
- `maintenance/`, `errors/` (`403.html`, `404.html`, `503.html`)
- `css/` (`global.css`, `layout.css`, `components.css`)
- `js/` (`main.js`, `navigation.js`, `search.js`, `api.js`, `consent.js`, `i18n.js`, `map.js`)
- `locales/` (`en-IN.json` default, `en-US.json`, `en-GB.json`, `hi-IN.json`, `mr-IN.json`)

## Strict Rules
1. **Real-Data-Only Policy**: Never display fabricated temperatures, fake statistics, or simulated live data as real. Show `"Data currently unavailable"` or `"Integration in progress"` when backend data is absent.
2. **Noticeable Student Alert**: Keep the prominent `⚠ STUDENT RESEARCH NOTICE` banner in `js/navigation.js` visible across all pages.
3. **GitHub Target**: `https://github.com/parkarsaad/Heatshield.AI.git` (deliverable goes in a `Frontend/` folder with no `.env` or secret files).

## Local Preview Command
```powershell
cd "c:\Projects\smart class 2\Antigravity_Smart_Classroom_Pack\heatshield-ai"
python -m http.server 4100 --bind 0.0.0.0
```
Open `http://localhost:4100/`.

# DataForge ⚒️ — Data Science Mastery, in Your Pocket

A mobile-first, **offline-capable PWA** that trains you into a hireable data analyst / data scientist / ML engineer:

- 🎓 **7 learning tracks, 39 lessons** — SQL, Python, Pandas & NumPy, Statistics, Data Visualization, Machine Learning, Interview Prep
- 🧪 **Real, runnable exercises on-device** — SQL executes against a bundled SQLite database (sql.js/WASM); Python runs via Pyodide (CPython/WASM). Auto-graded with instant feedback, hints and revealable solutions.
- 💼 **8 portfolio projects** with step checklists, free datasets, "what makes it impressive" rubrics and ready-to-steal resume bullets
- 📚 **24-item curated reading library** — foundational papers (Breiman, Tidy Data, Transformers), tools (DuckDB, dbt, Airflow, MLflow) and career resources
- 🎮 **Game-like progression** — XP, daily goals, streaks, 12 levels (Data Curious → Data Legend), 18 badges
- 🧠 **Adaptive learning algorithm** — spaced repetition over every completed quiz/exercise (intervals 1→3→7→16→35 days, reset on a miss) plus weakness-targeted recommendations; surfaced daily as "Today's Forge"
- 📡 **Auto-updating live feed** — trending ML/AI papers (Hugging Face daily-papers API) and high-signal data stories (Hacker News API), relevance-filtered, cached for offline, refreshed every 12h
- 🚀 **Projects ship for real** — every project has required deployment steps (it isn't complete until it's live), with opt-in tutorials for Git/GitHub, Streamlit Cloud, GitHub Actions cron, GitHub Pages and HF Spaces
- 🙅 **No handholding** — hints and tutorials are opt-in; solutions unlock only after 3 genuine failed attempts and an explicit "I'm stuck"
- 📲 **Installable & offline** — add to home screen; all lessons + SQL work offline immediately, the Python engine (~12 MB) is downloadable once for offline use

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build & deploy (free)

```bash
npm run build      # outputs dist/ with service worker + manifest
```

Deploy `dist/` to any static host — all free tiers work:

- **Netlify / Vercel / Cloudflare Pages**: connect the repo, build command `npm run build`, output `dist`
- **GitHub Pages**: push `dist` (set Vite `base` if served from a subpath)

HTTPS is required for service workers (all hosts above provide it). On your phone, open the URL → browser menu → **Add to Home Screen** → it installs and runs like a native app.

## Architecture

- React 19 + Vite + TypeScript, `react-router` (hash routing → works on any static host)
- `zustand` with localStorage persistence for all progress/XP/badges
- `sql.js` (SQLite WASM, bundled) for SQL exercises — answers checked by comparing result sets against the reference solution
- Pyodide (CDN, runtime-cached by the service worker) for Python — answers checked by running assertion tests on-device
- `vite-plugin-pwa` (Workbox) precaches the app shell and caches the Pyodide runtime after first use

### Content model

All course content lives in `src/content/` as typed data ([types.ts](src/lib/types.ts)):
tracks are arrays of lessons; lessons are sequences of `concept | example | exercise | quiz` blocks.
Adding a lesson = adding an object. No backend, no accounts, no cost.

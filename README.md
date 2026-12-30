# PQS Website

Public website for **PQS** — a verifiable knowledge engine that turns documents into claim and evidence chains you can check, flags conflicting or stale sources, and connects everything in a knowledge graph.

## Features

- **Responsive layout & animated navbar** — floating, translucent top bar with smooth desktop underline transitions, mobile hamburger drawer, backdrop blur, keyboard (`Escape`) dismissal, and `prefers-reduced-motion` support.
- **Bilingual (`EN` / `TR`)** — auto-detects browser language on first visit with manual switching stored locally in `localStorage`.
- **Three themes** — `Light`, `Dark`, and `Paper` modes persisted locally.
- **SEO ready** — per-route dynamic `<title>`, meta description, Open Graph, Twitter Card tags, dynamic canonical link, `<noscript>` fallback, and Schema.org `SoftwareApplication` JSON-LD.
- **Product showcase** — includes screenshots from the PQS Workspace interface (`overview`, `research`, `knowledge base`, `claims`, `evidence`, `graph`, and `settings`).

## Pages

- **`/overview`** — Hero overview, answer verification example, key benefits, and workspace screenshots.
- **`/how`** — Step-by-step workflow, contradiction/staleness checks, claims & evidence views, and graph test results.
- **`/manifesto`** — Core design principles behind PQS.
- **`/settings`** — Language and theme preferences.

## Screenshots

| Research | Overview |
| --- | --- |
| ![Research](public/images/research.png) | ![Overview](public/images/overview.png) |

| Claims | Evidence |
| --- | --- |
| ![Claims](public/images/claims.png) | ![Evidence](public/images/evidence.png) |

## Getting Started

```bash
npm install
npm run serve
```

## Scripts

```bash
npm run serve
npm run build
npm run lint
```

## Tech Stack

- Vue 3
- Vue Router 4
- Vue CLI 5

## Project Structure

```text
public/
  index.html
  images/
    claims.png
    evidence.png
    graph.png
    knowledge-base.png
    overview.png
    research.png
    settings.png
src/
  App.vue
  i18n.js
  main.js
  router/
    index.js
  pages/
    HomePage.vue
    HowPage.vue
    ManifestoPage.vue
    SettingsPage.vue
```

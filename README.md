# Craftora — Explore Traditional Crafts

A warm, contemporary, beginner-friendly web app for discovering global traditional crafts through curated heritage stories, conceptual motif illustrations, guided learning materials, and a locally persisted saved collection.

## Completed Features

- **Home & Discovery (`/`):** Welcoming introduction, *Featured Craft* spotlight, clear overview of what learners can discover, starter discovery cards, category jump chips, learning spotlight, and purpose note.
- **Craft Directory (`/explore`):** 10 traditional crafts across 9 distinct regions with readable cards, mobile-friendly multi-field search (name, region, material, technique, category), filters (region, category, material group, estimated learning time), sorting (curated, recently added, A–Z, Z–A, shortest time, region), removable active filter pills, and URL-synced state.
- **Dynamic Craft Detail Pages (`/crafts/:slug`):** Story, cultural context, origin & region, heritage span, materials, core techniques, tools, conceptual illustrative examples (with descriptive captions, accessible `alt` text, honest disclaimers, fallback placeholders, and expand modal), step-by-step overview, glossary popovers, learning links, related crafts, personal notes, and shelf/save controls.
- **Learning Hub (`/learn` & `/learn/:id`):** 4 beginner guides (with optional 3-question check-ins), 3 technique explainers, 3 inspired hands-on activity ideas, searchable A–Z glossary (16 terms), cultural-respect notices, and direct links back to relevant crafts.
- **Saved Collection & Optional Progress (`/collection`):** Save and remove both crafts and learning materials, organize them into custom lists, track optional 3-state progress (`not started`, `in progress`, `completed`), export/import `.json` backups, and see clear local-storage feedback.
- **Visual Design System (`/design-system`):** Warm heritage palette (WCAG AA+ verified), `Fraunces` + `Plus Jakarta Sans` typography, reusable button/card/heading/form/nav primitives, and loading/error state previews.
- **Accessibility & Responsive Polish:** Keyboard navigation & focus management, `Escape` dismissal, non-color status/error feedback, semantic `<h1>`–`<h3>` landmarks, touch-friendly `40px–56px` controls, and `16px` mobile inputs.

## Getting Started

```bash
npm install
npm run dev
```

Available scripts:
- `npm run dev` — Start the Vite development server (`http://localhost:5173`)
- `npm run typecheck` — Run TypeScript type checking
- `npm run build` — Type-check and build production bundle into `dist/`
- `npm run preview` — Preview the production build locally

## Documentation

- [docs/app-definition.md](docs/app-definition.md) — App structure & user journeys
- [docs/design-system.md](docs/design-system.md) — Visual design system & palette tokens
- [docs/craft-data-model.md](docs/craft-data-model.md) — Structured `Craft` schema
- [docs/storage-and-accounts.md](docs/storage-and-accounts.md) — Local persistence & optional future auth notes
- [docs/editorial-guidelines.md](docs/editorial-guidelines.md) — Respectful content & illustration standards

## Android APK (Capacitor)

Craftora is wrapped with Capacitor so you can build an Android `.apk` from the web bundle:

```powershell
npm run cap:sync
$env:GRADLE_USER_HOME = 'D:\test02\.gradle-cache'
$env:JAVA_HOME = 'C:\Program Files\Android\Android Studio\jbr'
cd android
.\gradlew.bat assembleDebug --no-daemon
```

Generated APK locations:
- `D:\test02\android\app\build\outputs\apk\debug\app-debug.apk`
- `D:\test02\apk\craftora-debug.apk` (convenience copy)

Install on a connected Android phone: `adb install -r D:\test02\apk\craftora-debug.apk`

## Setup Notes

- No backend or authentication provider is required; all personal data stays locally in `localStorage` (`craftora.collection.v1`) with `.json` backup export/import on `/collection`.
- Built-in SVG motif artwork represents **conceptual illustrations and palette studies** for learning—not photographs of historical artifacts. Verified photography can be plugged in via `imageUrl` in `src/data/crafts.ts`.

# Craftora

A warm, beginner-friendly web app for exploring traditional crafts through curated heritage stories, illustrative examples, guided lessons, an A–Z glossary, and a locally saved collection.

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

## Project Structure

```text
src/
├── components/
│   ├── craft/      # CraftArtwork (SVG motifs), CraftCard, SaveButton
│   ├── layout/     # AppShell, Navbar (desktop + mobile bottom nav), Footer
│   └── ui/         # Badge, Button, EmptyState, GlossaryTerm, SearchInput, SectionHeader
├── context/        # CollectionContext (localStorage persistence)
├── data/           # Curated crafts, lessons, and glossary seed data
├── pages/          # Home, Explore, CraftDetail, Learn, Collection, NotFound
├── types/          # Shared TypeScript interfaces
├── App.tsx         # Client-side routes
└── main.tsx        # App entry point
```

See [docs/app-definition.md](docs/app-definition.md) for the full app structure, user journeys, and MVP plan.

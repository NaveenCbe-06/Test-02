# Craftora — Structured Craft Data Model

All TypeScript interfaces live in [`src/types/craft.ts`](../src/types/craft.ts) and the curated dataset + helpers live in [`src/data/crafts.ts`](../src/data/crafts.ts).

## Core `Craft` Schema

| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | `string` | Unique stable identifier (used by saved collections & notes) |
| `slug` | `string` | URL-safe route key for `/crafts/:slug` |
| `name` | `string` | Display name of the traditional craft |
| `shortDescription` | `string` | Concise welcoming summary shown on cards & hero previews |
| `origin` | `string` | Specific city, area, or cultural community of origin |
| `region` | `CraftRegion` | Standardized geographic region for filtering |
| `category` | `CraftCategory` | Discipline (`Textiles`, `Ceramics`, `Tile & Stone`, `Needlework`, `Paper & Print`, `Basketry`) |
| `difficulty` | `DifficultyLevel` | `Beginner` or `Intermediate` |
| `era` | `string` | Historical span / living heritage note |
| `summary` | `string` | Plain-language narrative overview |
| `culturalContext` | `string` | Cultural significance, history, and contemporary relevance |
| `materials` | `string[]` | Common natural or traditional materials |
| `techniques` | `string[]` | Signature methods and core craft techniques |
| `tools` | `string[]` | Traditional tools used by practitioners |
| `estimatedLearningTime` | `string` | Estimated beginner study duration (e.g. `"25 min intro"`) |
| `timeToRead` | `string` | Quick skim overview duration |
| `illustration` | `CraftIllustration` | Structured image/SVG metadata (`patternKey`, optional `imageUrl`, `alt`, `palette`, `caption`) |
| `processSteps` | `ProcessStep[]` | Ordered making overview with beginner-friendly tips |
| `examples` | `CraftExample[]` | Illustrative motif variations & study palettes |
| `glossaryIds` | `string[]` | Linked entries from `src/data/glossary.ts` |
| `lessonId` | `string` | Primary Craftora starter lesson ID |
| `learningLinks` | `LearningLink[]` | Curated internal & external learning links (`lesson`, `glossary`, `guide`, `article`, `video`) |

## Seeded Regional Coverage (10 Crafts · 9 Regions)

1. **Jaipur Block Printing** — Jaipur & Sanganer, India (`South Asia`)
2. **Kintsugi** — Kyoto, Japan (`East Asia`)
3. **Backstrap Weaving** — Oaxaca & Chiapas, Mexico (`Central America`)
4. **Zellige Mosaic** — Fez, Morocco (`North Africa`)
5. **Javanese Batik** — Yogyakarta & Solo, Indonesia (`Southeast Asia`)
6. **Sashiko Stitching** — Tohoku, Japan (`East Asia`)
7. **Woodcut Printmaking** — Nuremberg & Alpine Europe (`Europe`)
8. **Coil Basketry** — East Africa (`Sub-Saharan Africa`)
9. **Iznik Ceramic Painting** — Iznik & Bursa, Turkey (`Western Asia`)
10. **Arpillera Appliqué** — Lima & Santiago, Andes (`South America`)

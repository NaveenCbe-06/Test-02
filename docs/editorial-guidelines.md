# Craftora Editorial & Content Guidelines

These guidelines govern all sample craft entries, learning materials, and future additions to Craftora.

## Core Principles

1. **Beginner-friendly clarity:** Use warm, plain language. Define specialized words in [`src/data/glossary.ts`](../src/data/glossary.ts) instead of leaving jargon unexplained.
2. **Distinguish illustrations from verified artifacts:** Built-in SVG motifs and palette studies are labeled **conceptual illustrations**, never photographs of genuine historical artifacts. Missing photos fall back to explicit placeholders.
3. **Separate sample summaries from academic claims:** Introductory descriptions use calm, cautious wording (e.g., *"often"*, *"typically"*) and surface the shared disclaimer from [`src/data/contentMeta.ts`](../src/data/contentMeta.ts).
4. **Never treat distinct traditions as interchangeable:**
   - Name specific cities, regions, or communities (e.g., *Sanganer & Bagru*, *Yogyakarta & Solo*, *Santiago, Chile* vs. *Lima, Peru*).
   - When comparing techniques across cultures (e.g., relief printing vs. wax-resist dyeing, Sashiko vs. Kintsugi, Iznik vs. Zellige), explicitly state they are separate traditions with distinct histories.
   - Use modern, respectful terminology (never outdated or derogatory stitch/craft names).
5. **Frame hands-on activities honestly:** Label simple paper/sketch activities as **introductory inspired exercises** rather than authentic reproductions of the traditional craft.

## Adding New Verified Content Later

- Add new crafts to [`src/data/crafts.ts`](../src/data/crafts.ts) following the `Craft` schema in [`src/types/craft.ts`](../src/types/craft.ts).
- Supply verified `imageUrl` assets with descriptive `alt` text and attribution captions whenever moving from conceptual illustrations to reference photography.
- Link internal learning items via `lessonId` / `learningLinks[]` and add new terms to `glossary.ts`.

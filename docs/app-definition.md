# Craftora — App Definition & Structure

> **Vision:** A calm, welcoming learning companion that helps curious beginners explore traditional crafts through curated stories, illustrative examples, guided learning material, and a personal saved collection.

---

## 1. Design Principles for Beginners

- **Warm & approachable:** Plain language over heavy jargon (with inline definitions whenever a traditional term appears).
- **Visual-first exploration:** Lead with clear imagery, step-by-step breakdowns, and illustrated examples before long paragraphs.
- **Low-friction learning:** No account wall or complex setup — learners can browse, read, and save crafts immediately.
- **Respectful curation:** Credit cultural origins, regions, tools, and historical context clearly on every craft page.

---

## 2. App Structure (Navigation & Pages)

Craftora uses a simple **4-tab primary navigation** (top bar on desktop, bottom bar on mobile) plus focused detail pages:

```mermaid
flowchart TD
    Home["Home (Discover)"] --> Explore["Explore Crafts (Library)"]
    Home --> Learn["Learning Hub"]
    Home --> Saved["My Collection"]
    Explore --> Detail["Craft Detail Page"]
    Learn --> Lesson["Lesson / Guide View"]
    Lesson --> Detail
    Saved --> Detail
    Detail --> Examples["Illustrative Examples & Gallery"]
    Detail --> Guide["Beginner Guide & Glossary"]
    Detail --> SaveAction["Save to Collection / Mark Learned"]
```

| Section | Purpose | Key Content |
| :--- | :--- | :--- |
| **Home (Discover)** | Friendly entry point that sparks curiosity without overwhelming beginners. | Welcome banner, "Craft of the Day", curated starter collections, quick category chips (e.g., Textiles, Pottery, Woodwork, Metalwork, Paper & Print), and a "Continue Learning" strip. |
| **Explore Crafts** | Browse and filter the full curated catalog. | Search bar, simple filter chips (Region, Material, Difficulty, Category), and clean craft cards showing photo, craft name, origin, short teaser, and save toggle. |
| **Craft Detail Page** | Complete, structured overview of one traditional craft. | **Overview** (origin, history, cultural meaning), **Materials & Tools** (beginner-friendly icons & notes), **Illustrative Examples** (annotated gallery, motifs, step-by-step visual process), **Learning Material** (linked starter guide, vocabulary, quiz), and **Save / Note** controls. |
| **Learning Hub** | Structured, bite-sized learning paths for newcomers. | Beginner learning paths (e.g., *"First Steps in Block Printing"*), short illustrated lessons, interactive glossary of craft terms, downloadable/printable reference checklists, and quick knowledge checks. |
| **My Collection** | Personal workspace to organize favorites and track progress. | Saved crafts grid, custom folders/shelves (e.g., *"Want to Try"*, *"Textiles Inspiration"*), personal reflection notes, and a simple learning progress overview (lessons started & completed). |

---

## 3. Main User Journeys

### Journey A: First-Time Discovery ("I'm just curious")
1. Learner lands on **Home** and sees a welcoming intro plus **Craft of the Day**.
2. They tap a category chip like *Textiles* or open the featured craft card.
3. On the **Craft Detail Page**, they skim the short story, origin, and annotated example gallery.
4. They tap **Save** to keep it for later — instant visual confirmation, no sign-up required.

### Journey B: Exploring by Interest ("I want to compare crafts")
1. Learner opens **Explore Crafts**.
2. They search (e.g., *"indigo"*, *"clay"*, *"weaving"*) or filter by **Region** and **Beginner-Friendly**.
3. They browse cards, previewing materials and time-honored techniques, and bookmark 2–3 crafts to compare.

### Journey C: Guided Beginner Learning ("Teach me the basics")
1. Learner enters the **Learning Hub** and picks a beginner learning path.
2. They read a bite-sized illustrated lesson with clear **step-by-step visuals**, **tool explanations**, and clickable glossary tooltips.
3. They complete a short **3-question recap quiz** to reinforce what they learned.
4. Their progress updates automatically inside **My Collection**.

### Journey D: Organizing a Saved Collection ("I want to keep my inspiration")
1. Learner opens **My Collection**.
2. They view all saved crafts and completed lessons in one place.
3. They group items into simple custom lists (e.g., *"Weekend Inspiration"*, *"Pottery Studies"*), add a short personal note, or remove items anytime.

---

## 4. Planned Features

### Core Features (MVP — Version 1)
- **Curated Craft Catalog:** Rich, pre-seeded library of traditional crafts across diverse categories and regions (e.g., Block Printing, Pottery & Ceramics, Weaving, Basketry, Calligraphy, Woodcarving, Origami/Paper Arts, Embroidery, Metalwork).
- **Rich Craft Detail Pages:**
  - Plain-language overview, origin & cultural context, and key traits.
  - Visual **Materials & Tools** breakdown.
  - **Step-by-step process timeline** showing how a piece is made.
  - **Illustrative Examples** with captions explaining patterns, colors, and techniques.
  - Inline **Glossary Terms** with tap/hover definitions.
- **Beginner Learning Hub:**
  - Curated starter lessons and guided reading tracks.
  - Interactive **Craft Glossary** (searchable A–Z).
  - Quick self-check quizzes with friendly explanations (not punitive scores).
- **Saved Collection & Progress:**
  - One-click **Save / Unsave** button on every card and detail page.
  - Custom shelves/tags for organizing saved crafts.
  - Personal notes on saved items.
  - Local progress tracking (marked as *"Explored"* or *"Lesson Complete"*).
  - Persisted locally in the browser (`localStorage`) so learners keep their collection across sessions without creating an account.
- **Search & Friendly Filtering:** Instant keyword search plus lightweight filters (Category, Region, Difficulty, Material).
- **Responsive, Accessible UI:** Clean typography, warm earthy palette, keyboard-friendly navigation, clear contrast, and smooth mobile/desktop layouts.

### Future Enhancements (Version 2+)
- Optional user accounts for cross-device sync.
- Interactive technique comparison view (side-by-side crafts).
- Export/share a curated collection as a printable study sheet.
- Audio pronunciations for traditional craft names and terms.
- Community-submitted artisan spotlights and local workshop links.

---

## 5. Proposed Technical Approach (for Confirmation)

- **Frontend:** React + Vite + TypeScript + Tailwind CSS (fast, clean, responsive, beginner-friendly codebase).
- **Icons:** Lucide icons for consistent visual clarity.
- **Data Layer (MVP):** Structured local JSON/TypeScript seed data for curated crafts, illustrative examples, lessons, glossary terms, and quizzes.
- **Persistence:** Browser `localStorage` for saved crafts, custom shelves, personal notes, and lesson progress.
- **Workspace Location:** All project files, dependencies, builds, and temp caches kept strictly inside `D:\test02` on drive `D:`.

---

## 6. Decisions Before Building

1. **Craft Focus:** Should Craftora highlight **global traditional crafts** (e.g., Japan, India, Morocco, Mexico, Europe) or focus first on a specific region (e.g., Indian traditional crafts)?
2. **Visual Style:** Prefer a **warm editorial / museum-journal aesthetic** (cream paper, terracotta, deep indigo, serif headings) or a **bright, modern learning-app look**?
3. **Tech Stack:** Confirm **React + Vite + Tailwind CSS**, or let me know if you prefer plain HTML/CSS/JS or another framework.

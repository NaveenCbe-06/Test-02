# Storage & Optional Future Accounts

## Current Setup: Local Persistence (No Backend Configured)

Craftora currently runs as a client-side React + Vite application without a configured authentication provider or remote backend.

- **No account required:** Learners can browse, bookmark crafts and learning materials, organize custom lists, write study notes, and track optional progress immediately.
- **Persistence:** All personal state lives in browser `localStorage` under the key `craftora.collection.v1`, managed centrally in [`src/context/CollectionContext.tsx`](../src/context/CollectionContext.tsx).
- **Cross-device portability:** On the **My Collection** page (`/collection`), learners can **Export Backup** (`.json`) and **Import Backup** (`.json`) to transfer their saved items and progress between devices.

## Adding Learner Accounts Later

Because reads and writes are isolated inside `CollectionContext`, adding cross-device accounts later (e.g., Supabase, Firebase, or a custom REST API) only requires:

1. Adding an auth provider context for sign-up, sign-in, and sign-out.
2. Syncing `CollectionState` (`savedCraftIds`, `savedLessonIds`, `shelves`, `notes`, `lessonProgress`, `exploredCraftIds`) to the remote store when signed in.
3. Keeping `localStorage` as the offline/guest fallback so first-time visitors still experience Craftora smoothly without hitting a login wall.

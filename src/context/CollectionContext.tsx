import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CollectionShelf, CollectionState } from '../types/craft';

const STORAGE_KEY = 'craftora.collection.v1';

const DEFAULT_STATE: CollectionState = {
  savedCraftIds: [],
  savedLessonIds: [],
  shelves: [
    { id: 'shelf-want-to-try', name: 'Want to Try', craftIds: [], lessonIds: [] },
    { id: 'shelf-inspiration', name: 'Weekend Inspiration', craftIds: [], lessonIds: [] },
  ],
  notes: {},
  completedLessonIds: [],
  exploredCraftIds: [],
};

function loadInitialState(): CollectionState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<CollectionState>;
    const normalizedShelves =
      Array.isArray(parsed.shelves) && parsed.shelves.length > 0
        ? parsed.shelves.map((shelf) => ({
            id: shelf.id,
            name: shelf.name,
            craftIds: Array.isArray(shelf.craftIds) ? shelf.craftIds : [],
            lessonIds: Array.isArray(shelf.lessonIds) ? shelf.lessonIds : [],
          }))
        : DEFAULT_STATE.shelves;
    return {
      savedCraftIds: Array.isArray(parsed.savedCraftIds) ? parsed.savedCraftIds : [],
      savedLessonIds: Array.isArray(parsed.savedLessonIds) ? parsed.savedLessonIds : [],
      shelves: normalizedShelves,
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      exploredCraftIds: Array.isArray(parsed.exploredCraftIds) ? parsed.exploredCraftIds : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface CollectionContextValue {
  savedCraftIds: string[];
  savedLessonIds: string[];
  totalSavedCount: number;
  shelves: CollectionShelf[];
  notes: Record<string, string>;
  completedLessonIds: string[];
  exploredCraftIds: string[];
  isSaved: (craftId: string) => boolean;
  toggleSaveCraft: (craftId: string) => void;
  removeSavedCraft: (craftId: string) => void;
  isLessonSaved: (lessonId: string) => boolean;
  toggleSaveLesson: (lessonId: string) => void;
  removeSavedLesson: (lessonId: string) => void;
  clearAllSaved: () => void;
  markCraftExplored: (craftId: string) => void;
  setCraftNote: (craftId: string, note: string) => void;
  createShelf: (name: string) => void;
  deleteShelf: (shelfId: string) => void;
  toggleCraftInShelf: (shelfId: string, craftId: string) => void;
  toggleLessonInShelf: (shelfId: string, lessonId: string) => void;
  markLessonComplete: (lessonId: string) => void;
  isLessonComplete: (lessonId: string) => boolean;
}

const CollectionContext = createContext<CollectionContextValue | null>(null);

export function CollectionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CollectionState>(() => loadInitialState());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [state]);

  const value = useMemo<CollectionContextValue>(
    () => ({
      savedCraftIds: state.savedCraftIds,
      savedLessonIds: state.savedLessonIds,
      totalSavedCount: state.savedCraftIds.length + state.savedLessonIds.length,
      shelves: state.shelves,
      notes: state.notes,
      completedLessonIds: state.completedLessonIds,
      exploredCraftIds: state.exploredCraftIds,
      isSaved: (craftId) => state.savedCraftIds.includes(craftId),
      toggleSaveCraft: (craftId) => {
        setState((prev) => {
          const exists = prev.savedCraftIds.includes(craftId);
          return {
            ...prev,
            savedCraftIds: exists
              ? prev.savedCraftIds.filter((id) => id !== craftId)
              : [craftId, ...prev.savedCraftIds],
            shelves: exists
              ? prev.shelves.map((shelf) => ({
                  ...shelf,
                  craftIds: shelf.craftIds.filter((id) => id !== craftId),
                }))
              : prev.shelves,
          };
        });
      },
      removeSavedCraft: (craftId) => {
        setState((prev) => ({
          ...prev,
          savedCraftIds: prev.savedCraftIds.filter((id) => id !== craftId),
          shelves: prev.shelves.map((shelf) => ({
            ...shelf,
            craftIds: shelf.craftIds.filter((id) => id !== craftId),
          })),
        }));
      },
      isLessonSaved: (lessonId) => state.savedLessonIds.includes(lessonId),
      removeSavedLesson: (lessonId) => {
        setState((prev) => ({
          ...prev,
          savedLessonIds: prev.savedLessonIds.filter((id) => id !== lessonId),
          shelves: prev.shelves.map((shelf) => ({
            ...shelf,
            lessonIds: shelf.lessonIds.filter((id) => id !== lessonId),
          })),
        }));
      },
      toggleSaveLesson: (lessonId) => {
        setState((prev) => {
          const exists = prev.savedLessonIds.includes(lessonId);
          return {
            ...prev,
            savedLessonIds: exists
              ? prev.savedLessonIds.filter((id) => id !== lessonId)
              : [lessonId, ...prev.savedLessonIds],
            shelves: exists
              ? prev.shelves.map((shelf) => ({
                  ...shelf,
                  lessonIds: shelf.lessonIds.filter((id) => id !== lessonId),
                }))
              : prev.shelves,
          };
        });
      },
      clearAllSaved: () => {
        setState((prev) => ({
          ...prev,
          savedCraftIds: [],
          savedLessonIds: [],
          shelves: prev.shelves.map((shelf) => ({ ...shelf, craftIds: [], lessonIds: [] })),
        }));
      },
      markCraftExplored: (craftId) => {
        setState((prev) => {
          if (prev.exploredCraftIds.includes(craftId)) return prev;
          return {
            ...prev,
            exploredCraftIds: [craftId, ...prev.exploredCraftIds],
          };
        });
      },
      setCraftNote: (craftId, note) => {
        setState((prev) => ({
          ...prev,
          notes: { ...prev.notes, [craftId]: note },
        }));
      },
      createShelf: (name) => {
        const trimmed = name.trim();
        if (!trimmed) return;
        const newShelf: CollectionShelf = {
          id: `shelf-${Date.now()}`,
          name: trimmed,
          craftIds: [],
          lessonIds: [],
        };
        setState((prev) => ({
          ...prev,
          shelves: [...prev.shelves, newShelf],
        }));
      },
      deleteShelf: (shelfId) => {
        setState((prev) => ({
          ...prev,
          shelves: prev.shelves.filter((shelf) => shelf.id !== shelfId),
        }));
      },
      toggleCraftInShelf: (shelfId, craftId) => {
        setState((prev) => {
          const ensureSaved = prev.savedCraftIds.includes(craftId)
            ? prev.savedCraftIds
            : [craftId, ...prev.savedCraftIds];
          return {
            ...prev,
            savedCraftIds: ensureSaved,
            shelves: prev.shelves.map((shelf) => {
              if (shelf.id !== shelfId) return shelf;
              const inShelf = shelf.craftIds.includes(craftId);
              return {
                ...shelf,
                craftIds: inShelf
                  ? shelf.craftIds.filter((id) => id !== craftId)
                  : [...shelf.craftIds, craftId],
              };
            }),
          };
        });
      },
      toggleLessonInShelf: (shelfId, lessonId) => {
        setState((prev) => {
          const ensureSaved = prev.savedLessonIds.includes(lessonId)
            ? prev.savedLessonIds
            : [lessonId, ...prev.savedLessonIds];
          return {
            ...prev,
            savedLessonIds: ensureSaved,
            shelves: prev.shelves.map((shelf) => {
              if (shelf.id !== shelfId) return shelf;
              const inShelf = shelf.lessonIds.includes(lessonId);
              return {
                ...shelf,
                lessonIds: inShelf
                  ? shelf.lessonIds.filter((id) => id !== lessonId)
                  : [...shelf.lessonIds, lessonId],
              };
            }),
          };
        });
      },
      markLessonComplete: (lessonId) => {
        setState((prev) => {
          if (prev.completedLessonIds.includes(lessonId)) return prev;
          return {
            ...prev,
            completedLessonIds: [...prev.completedLessonIds, lessonId],
          };
        });
      },
      isLessonComplete: (lessonId) => state.completedLessonIds.includes(lessonId),
    }),
    [state]
  );

  return (
    <CollectionContext.Provider value={value}>
      {children}
    </CollectionContext.Provider>
  );
}

export function useCollection() {
  const ctx = useContext(CollectionContext);
  if (!ctx) {
    throw new Error('useCollection must be used inside a CollectionProvider');
  }
  return ctx;
}

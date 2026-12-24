import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CollectionShelf, CollectionState, LearningStatus } from '../types/craft';

const STORAGE_KEY = 'craftora.collection.v1';

const DEFAULT_STATE: CollectionState = {
  savedCraftIds: [],
  savedLessonIds: [],
  shelves: [
    { id: 'shelf-want-to-try', name: 'Want to Try', craftIds: [], lessonIds: [] },
    { id: 'shelf-inspiration', name: 'Weekend Inspiration', craftIds: [], lessonIds: [] },
  ],
  notes: {},
  lessonProgress: {},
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

    const completedFromLegacy = Array.isArray(parsed.completedLessonIds)
      ? parsed.completedLessonIds
      : [];
    const progress: Record<string, LearningStatus> =
      parsed.lessonProgress && typeof parsed.lessonProgress === 'object'
        ? { ...parsed.lessonProgress }
        : {};
    for (const id of completedFromLegacy) {
      if (!progress[id]) {
        progress[id] = 'completed';
      }
    }
    const derivedCompleted = Object.entries(progress)
      .filter(([, status]) => status === 'completed')
      .map(([id]) => id);

    return {
      savedCraftIds: Array.isArray(parsed.savedCraftIds) ? parsed.savedCraftIds : [],
      savedLessonIds: Array.isArray(parsed.savedLessonIds) ? parsed.savedLessonIds : [],
      shelves: normalizedShelves,
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      lessonProgress: progress,
      completedLessonIds: derivedCompleted,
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
  lessonProgress: Record<string, LearningStatus>;
  completedLessonIds: string[];
  inProgressLessonIds: string[];
  exploredCraftIds: string[];
  storageError: string | null;
  dismissStorageError: () => void;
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
  getLessonStatus: (lessonId: string) => LearningStatus;
  setLessonStatus: (lessonId: string, status: LearningStatus) => void;
  markLessonComplete: (lessonId: string) => void;
  isLessonComplete: (lessonId: string) => boolean;
  exportCollectionJson: () => string;
  importCollectionJson: (raw: string) => { ok: boolean; message: string };
}

const CollectionContext = createContext<CollectionContextValue | null>(null);

export function CollectionProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CollectionState>(() => loadInitialState());
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setStorageError(null);
    } catch {
      setStorageError(
        'Your browser could not save changes to local storage (it may be full or in private mode). Export a backup to keep your collection safe.'
      );
    }
  }, [state]);

  const value = useMemo<CollectionContextValue>(() => {
    const inProgressLessonIds = Object.entries(state.lessonProgress)
      .filter(([, status]) => status === 'in-progress')
      .map(([id]) => id);

    const setLessonStatus = (lessonId: string, status: LearningStatus) => {
      setState((prev) => {
        const nextProgress = { ...prev.lessonProgress };
        if (status === 'not-started') {
          delete nextProgress[lessonId];
        } else {
          nextProgress[lessonId] = status;
        }
        const nextCompleted = Object.entries(nextProgress)
          .filter(([, value]) => value === 'completed')
          .map(([id]) => id);
        return {
          ...prev,
          lessonProgress: nextProgress,
          completedLessonIds: nextCompleted,
        };
      });
    };

    return {
      savedCraftIds: state.savedCraftIds,
      savedLessonIds: state.savedLessonIds,
      totalSavedCount: state.savedCraftIds.length + state.savedLessonIds.length,
      shelves: state.shelves,
      notes: state.notes,
      lessonProgress: state.lessonProgress,
      completedLessonIds: state.completedLessonIds,
      inProgressLessonIds,
      exploredCraftIds: state.exploredCraftIds,
      storageError,
      dismissStorageError: () => setStorageError(null),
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
      getLessonStatus: (lessonId) => state.lessonProgress[lessonId] ?? 'not-started',
      setLessonStatus,
      markLessonComplete: (lessonId) => setLessonStatus(lessonId, 'completed'),
      isLessonComplete: (lessonId) =>
        (state.lessonProgress[lessonId] ?? 'not-started') === 'completed',
      exportCollectionJson: () => JSON.stringify(state, null, 2),
      importCollectionJson: (raw) => {
        try {
          const parsed = JSON.parse(raw) as Partial<CollectionState>;
          if (!parsed || typeof parsed !== 'object') {
            return { ok: false, message: 'The selected file is not a valid Craftora backup.' };
          }
          const shelves =
            Array.isArray(parsed.shelves) && parsed.shelves.length > 0
              ? parsed.shelves.map((s) => ({
                  id: String(s.id ?? `shelf-${Date.now()}`),
                  name: String(s.name ?? 'Saved List'),
                  craftIds: Array.isArray(s.craftIds) ? s.craftIds.filter((x) => typeof x === 'string') : [],
                  lessonIds: Array.isArray(s.lessonIds) ? s.lessonIds.filter((x) => typeof x === 'string') : [],
                }))
              : DEFAULT_STATE.shelves;

          const progress: Record<string, LearningStatus> = {};
          if (parsed.lessonProgress && typeof parsed.lessonProgress === 'object') {
            for (const [k, v] of Object.entries(parsed.lessonProgress)) {
              if (v === 'in-progress' || v === 'completed') progress[k] = v;
            }
          }
          if (Array.isArray(parsed.completedLessonIds)) {
            for (const id of parsed.completedLessonIds) {
              if (typeof id === 'string' && !progress[id]) progress[id] = 'completed';
            }
          }

          const nextState: CollectionState = {
            savedCraftIds: Array.isArray(parsed.savedCraftIds)
              ? parsed.savedCraftIds.filter((x) => typeof x === 'string')
              : [],
            savedLessonIds: Array.isArray(parsed.savedLessonIds)
              ? parsed.savedLessonIds.filter((x) => typeof x === 'string')
              : [],
            shelves,
            notes:
              parsed.notes && typeof parsed.notes === 'object'
                ? Object.fromEntries(
                    Object.entries(parsed.notes).filter(
                      ([, v]) => typeof v === 'string'
                    )
                  )
                : {},
            lessonProgress: progress,
            completedLessonIds: Object.entries(progress)
              .filter(([, v]) => v === 'completed')
              .map(([id]) => id),
            exploredCraftIds: Array.isArray(parsed.exploredCraftIds)
              ? parsed.exploredCraftIds.filter((x) => typeof x === 'string')
              : [],
          };
          setState(nextState);
          return {
            ok: true,
            message: `Restored ${nextState.savedCraftIds.length} crafts and ${nextState.savedLessonIds.length} learning items.`,
          };
        } catch {
          return { ok: false, message: 'Could not read that JSON file. Please pick a valid backup.' };
        }
      },
    };
  }, [state, storageError]);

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

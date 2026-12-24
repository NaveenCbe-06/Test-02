export type CraftCategory =
  | 'Textiles'
  | 'Ceramics'
  | 'Tile & Stone'
  | 'Needlework'
  | 'Paper & Print'
  | 'Basketry';

export type CraftRegion =
  | 'South Asia'
  | 'East Asia'
  | 'Southeast Asia'
  | 'Western Asia'
  | 'Central America'
  | 'South America'
  | 'North Africa'
  | 'Sub-Saharan Africa'
  | 'Europe';

export type DifficultyLevel = 'Beginner' | 'Intermediate';

export type ArtworkPatternKey =
  | 'block-print'
  | 'kintsugi'
  | 'weaving'
  | 'zellige'
  | 'sashiko'
  | 'batik'
  | 'woodcut'
  | 'basketry'
  | 'iznik'
  | 'arpillera';

export interface CraftIllustration {
  /** Optional raster photo URL if added later; falls back to curated SVG artwork */
  imageUrl?: string;
  /** Built-in SVG motif identifier for offline-safe, crisp illustration rendering */
  patternKey: ArtworkPatternKey;
  /** Accessible alternative description */
  alt: string;
  /** Three-color heritage study palette */
  palette: [string, string, string];
  /** Short editorial caption */
  caption: string;
}

export type LearningLinkType =
  | 'lesson'
  | 'glossary'
  | 'guide'
  | 'article'
  | 'video';

export interface LearningLink {
  id: string;
  title: string;
  type: LearningLinkType;
  /** Internal app route (e.g. "/learn?lesson=...") or external HTTPS reference URL */
  href: string;
  isInternal: boolean;
  duration?: string;
  description: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  tip: string;
}

export interface CraftExample {
  id: string;
  title: string;
  motif: string;
  caption: string;
  /** Accessible alternative text describing the visual composition */
  alt?: string;
  /** Optional photo URL; falls back cleanly to a Craftora illustration or placeholder if unavailable */
  imageUrl?: string;
  /** Force a polished placeholder when no image or illustration asset is ready yet */
  imageUnavailable?: boolean;
  palette: [string, string, string];
  variant: 1 | 2 | 3;
}

/**
 * Core structured craft model used throughout Craftora.
 */
export interface Craft {
  id: string;
  slug: string;
  /** Display name of the traditional craft */
  name: string;
  /** Concise welcoming description shown on cards and previews */
  shortDescription: string;
  /** Specific place, city, or cultural community of origin */
  origin: string;
  /** Broad geographic region for discovery and filtering */
  region: CraftRegion;
  /** Primary craft discipline */
  category: CraftCategory;
  difficulty: DifficultyLevel;
  era: string;
  accentColor: string;
  /** Plain-language narrative summary */
  summary: string;
  /** Cultural meaning, history, and living heritage context */
  culturalContext: string;
  /** Raw materials commonly used in this craft */
  materials: string[];
  /** Signature techniques and methods that define this craft */
  techniques: string[];
  /** Traditional tools used by practitioners */
  tools: string[];
  /** Estimated time for a beginner to complete an introductory study */
  estimatedLearningTime: string;
  /** Numeric learning duration in minutes for accurate filtering and sorting */
  estimatedLearningMinutes: number;
  /** Canonical material groups for clean directory filtering */
  materialGroups: MaterialGroup[];
  /** ISO date when the craft entry was added to Craftora (YYYY-MM-DD) */
  dateAdded: string;
  /** Quick skim reading duration for the overview page */
  timeToRead: string;
  /** Structured illustration metadata (supports SVG artwork or future photo URL) */
  illustration: CraftIllustration;
  /** Pattern key shorthand used by lightweight preview components */
  patternKey: ArtworkPatternKey;
  /** Step-by-step overview of how a piece is made */
  processSteps: ProcessStep[];
  /** Visual examples showcasing motifs, colorways, and variations */
  examples: CraftExample[];
  /** Related glossary entry IDs */
  glossaryIds: string[];
  /** Primary Craftora lesson ID */
  lessonId: string;
  /** Curated internal and external links to learning material */
  learningLinks: LearningLink[];
}

export type MaterialGroup =
  | 'Cotton & Linen'
  | 'Natural Dyes'
  | 'Wood'
  | 'Clay & Glaze'
  | 'Lacquer & Metal'
  | 'Wax & Resin'
  | 'Thread & Yarn'
  | 'Paper'
  | 'Grasses & Fiber';

export type LearningTimeRange = 'All' | 'quick' | 'medium' | 'deep';

export interface CraftFilterOptions {
  query?: string;
  category?: CraftCategory | 'All';
  region?: CraftRegion | 'All';
  material?: MaterialGroup | 'All';
  learningTime?: LearningTimeRange;
  difficulty?: DifficultyLevel | 'All';
}

export interface GlossaryEntry {
  id: string;
  term: string;
  pronunciation?: string;
  definition: string;
  category: string;
  relatedCraftSlugs: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSection {
  heading: string;
  body: string;
  keyTakeaway: string;
}

export type LearningItemKind = 'guide' | 'explainer' | 'activity';

export type LearningStatus = 'not-started' | 'in-progress' | 'completed';

export interface Lesson {
  id: string;
  kind: LearningItemKind;
  title: string;
  /** Concise welcoming summary shown on cards and headers */
  summary: string;
  /** Subtitle alias for compact views */
  subtitle: string;
  /** Estimated learning or activity duration (e.g. "6 min read", "15 min activity") */
  duration: string;
  estimatedTime: string;
  level: DifficultyLevel;
  /** Craft or technique tags for easy browsing */
  tags: string[];
  /** Primary linked craft slug */
  craftSlug: string;
  /** Additional related craft slugs in the directory */
  relatedCraftSlugs?: string[];
  sections: LessonSection[];
  checklist: string[];
  /** Optional simple household supplies for hands-on activity ideas */
  supplies?: string[];
  quiz: QuizQuestion[];
}

export interface CollectionShelf {
  id: string;
  name: string;
  craftIds: string[];
  lessonIds: string[];
}

export interface CollectionState {
  savedCraftIds: string[];
  savedLessonIds: string[];
  shelves: CollectionShelf[];
  notes: Record<string, string>;
  lessonProgress: Record<string, LearningStatus>;
  completedLessonIds: string[];
  exploredCraftIds: string[];
}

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
  | 'North America'
  | 'North Africa'
  | 'Europe';

export type DifficultyLevel = 'Beginner' | 'Intermediate';

export type ArtworkPatternKey =
  | 'block-print'
  | 'kintsugi'
  | 'weaving'
  | 'zellige'
  | 'sashiko'
  | 'raku'
  | 'woodcut'
  | 'basketry';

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
  palette: [string, string, string];
  variant: 1 | 2 | 3;
}

export interface Craft {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  origin: string;
  region: CraftRegion;
  category: CraftCategory;
  difficulty: DifficultyLevel;
  era: string;
  patternKey: ArtworkPatternKey;
  accentColor: string;
  summary: string;
  culturalContext: string;
  materials: string[];
  tools: string[];
  processSteps: ProcessStep[];
  examples: CraftExample[];
  glossaryIds: string[];
  lessonId: string;
  timeToRead: string;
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

export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  level: DifficultyLevel;
  craftSlug: string;
  sections: LessonSection[];
  checklist: string[];
  quiz: QuizQuestion[];
}

export interface CollectionShelf {
  id: string;
  name: string;
  craftIds: string[];
}

export interface CollectionState {
  savedCraftIds: string[];
  shelves: CollectionShelf[];
  notes: Record<string, string>;
  completedLessonIds: string[];
  exploredCraftIds: string[];
}

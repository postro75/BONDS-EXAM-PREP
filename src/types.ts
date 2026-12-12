export type TabId = 'start' | 'podstawy' | 'teoria' | 'wzory' | 'zadanie' | 'kalkulator' | 'test' | 'fiszki' | 'wycena' | 'duration' | 'floatery' | 'egzaminy' | 'mapa' | 'prezentacje';

export type ThemeMode = 'light' | 'dark';

export interface TheoryTopic {
  id: number;
  title: string;
  subtitle: string;
  relatedParts?: string;
  points: string[];
  /** Krótkie wyprowadzenie albo przykład liczbowy (tekst i/lub wzór TeX). */
  derivation?: { title: string; steps: { text?: string; tex?: string }[] };
  keyTakeaway: string;
}

export interface NotationItem {
  symbolTex: string;
  description: string;
}

export interface FormulaItem {
  label?: string;
  tex: string;
  note?: string;
}

export interface FormulaGroup {
  id: number;
  /** Dział, do którego należy grupa (filtr w zakładce Wzory). */
  section: string;
  title: string;
  subpartRef: string;
  intro?: string;
  formulas: FormulaItem[];
}

export interface RawQuizQuestion {
  id: number;
  typ: 'obliczeniowe' | 'teoria';
  temat: string;
  pytanie: string;
  odpowiedzi: string[];
  poprawna: number;
  wyjasnienie: string;
}

export type QuizPool = 'wariant2' | 'czesc2' | 'floatery' | 'egzaminy';

export interface QuizHistoryEntry {
  id: string;
  /** Pula pytań; brak = pula zadania (wariant 2), dla zgodności ze starszą historią */
  pool?: QuizPool;
  dateIso: string;
  mode: 'all' | 'random10' | 'wrong';
  score: number;
  total: number;
  percent: number;
  passed: boolean;
  durationSeconds?: number;
}

export interface Flashcard {
  id: string;
  category: 'pojecie' | 'wzor';
  topic: string;
  front: string;
  frontTex?: string;
  backText: string;
  backTex?: string;
  subpartRef?: string;
}

export interface StoredProgress {
  completedTheoryIds: number[];
  knownFlashcardIds: string[];
  reviewFlashcardIds: string[];
  quizHistory: QuizHistoryEntry[];
  lastWrongQuestionIds: number[];
  unlockedAchievementIds?: string[];
}

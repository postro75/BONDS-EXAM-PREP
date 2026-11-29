import { FLASHCARDS } from './flashcards';
import { THEORY_TOPICS } from './theory';
import { StoredProgress } from '../types';

export type AchievementIconId =
  | 'book-open'
  | 'graduation-cap'
  | 'layers'
  | 'brain'
  | 'clipboard-check'
  | 'award'
  | 'star'
  | 'trophy';

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  icon: AchievementIconId;
  getProgress: (progress: StoredProgress) => { current: number; target: number };
}

export interface EvaluatedAchievement extends AchievementDefinition {
  current: number;
  target: number;
  percent: number;
  unlocked: boolean;
}

const TOTAL_THEORY = THEORY_TOPICS.length;
const TOTAL_FLASHCARDS = FLASHCARDS.length;

export const ACHIEVEMENTS: readonly AchievementDefinition[] = [
  {
    id: 'first-theory',
    title: 'Pierwszy krok',
    description: 'Oznacz pierwszy temat teorii jako przerobiony.',
    icon: 'book-open',
    getProgress: (p) => ({
      current: Math.min(p.completedTheoryIds.length, 1),
      target: 1,
    }),
  },
  {
    id: 'all-theory',
    title: 'Mistrz teorii',
    description: `Przerób wszystkie ${TOTAL_THEORY} zagadnień z zakresu teorii.`,
    icon: 'graduation-cap',
    getProgress: (p) => ({
      current: Math.min(p.completedTheoryIds.length, TOTAL_THEORY),
      target: TOTAL_THEORY,
    }),
  },
  {
    id: 'flashcards-5',
    title: 'Rozgrzewka z fiszkami',
    description: 'Opanuj co najmniej 5 fiszek z definicjami i wzorami.',
    icon: 'layers',
    getProgress: (p) => ({
      current: Math.min(p.knownFlashcardIds.length, 5),
      target: 5,
    }),
  },
  {
    id: 'flashcards-all',
    title: 'Pamięć absolutna',
    description: `Opanuj komplet wszystkich ${TOTAL_FLASHCARDS} fiszek.`,
    icon: 'brain',
    getProgress: (p) => ({
      current: Math.min(p.knownFlashcardIds.length, TOTAL_FLASHCARDS),
      target: TOTAL_FLASHCARDS,
    }),
  },
  {
    id: 'first-quiz',
    title: 'Pierwsze podejście',
    description: 'Ukończ swój pierwszy test egzaminacyjny.',
    icon: 'clipboard-check',
    getProgress: (p) => ({
      current: Math.min(p.quizHistory.length, 1),
      target: 1,
    }),
  },
  {
    id: 'quiz-passed',
    title: 'Egzamin zaliczony',
    description: 'Uzyskaj wynik pozytywny (co najmniej 51%) w dowolnym teście.',
    icon: 'award',
    getProgress: (p) => ({
      current: p.quizHistory.some((q) => q.passed) ? 1 : 0,
      target: 1,
    }),
  },
  {
    id: 'quiz-90',
    title: 'Wynik celujący',
    description: 'Osiągnij co najmniej 90% poprawnych odpowiedzi w teście.',
    icon: 'star',
    getProgress: (p) => ({
      current: p.quizHistory.some((q) => q.percent >= 90) ? 1 : 0,
      target: 1,
    }),
  },
  {
    id: 'exam-ready',
    title: 'Pełna gotowość',
    description: 'Przerób całą teorię oraz zdaj pełny test (wszystkie pytania z puli) na min. 51%.',
    icon: 'trophy',
    getProgress: (p) => {
      const theoryDone = p.completedTheoryIds.length >= TOTAL_THEORY ? 1 : 0;
      const fullTestPassed = p.quizHistory.some((q) => q.mode === 'all' && q.passed) ? 1 : 0;
      return { current: theoryDone + fullTestPassed, target: 2 };
    },
  },
];

export function evaluateAchievements(progress: StoredProgress): EvaluatedAchievement[] {
  return ACHIEVEMENTS.map((def) => {
    const { current, target } = def.getProgress(progress);
    const unlocked = current >= target;
    const percent = target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;
    return {
      ...def,
      current,
      target,
      percent,
      unlocked,
    };
  });
}

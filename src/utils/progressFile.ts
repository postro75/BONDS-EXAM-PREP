import { QuizHistoryEntry, StoredProgress } from '../types';

/** Format pliku z kopią postępu (wersjonowany, żeby dało się go później rozszerzać). */
export const PROGRESS_FILE_FORMAT = 'obligacje-postep';
export const PROGRESS_FILE_VERSION = 1;

interface ProgressFile {
  format: typeof PROGRESS_FILE_FORMAT;
  version: number;
  exportedAt: string;
  progress: StoredProgress;
}

function pad(n: number): string {
  return String(n).padStart(2, '0');
}

/** Pobiera plik JSON z aktualnym postępem na urządzenie użytkownika. */
export function downloadProgressFile(progress: StoredProgress): string {
  const now = new Date();
  const payload: ProgressFile = {
    format: PROGRESS_FILE_FORMAT,
    version: PROGRESS_FILE_VERSION,
    exportedAt: now.toISOString(),
    progress,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const fileName = `obligacje-postep-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
    now.getDate()
  )}.json`;
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return now.toISOString();
}

const numbers = (value: unknown): number[] =>
  Array.isArray(value)
    ? Array.from(new Set(value.filter((v): v is number => typeof v === 'number' && Number.isFinite(v))))
    : [];

const strings = (value: unknown): string[] =>
  Array.isArray(value)
    ? Array.from(new Set(value.filter((v): v is string => typeof v === 'string')))
    : [];

function isQuizEntry(value: unknown): value is QuizHistoryEntry {
  if (!value || typeof value !== 'object') return false;
  const e = value as Record<string, unknown>;
  return (
    typeof e.id === 'string' &&
    typeof e.dateIso === 'string' &&
    (e.mode === 'all' || e.mode === 'random10' || e.mode === 'wrong') &&
    typeof e.score === 'number' &&
    typeof e.total === 'number' &&
    typeof e.percent === 'number' &&
    typeof e.passed === 'boolean'
  );
}

export interface ParsedProgressFile {
  progress: StoredProgress;
  exportedAt: string | null;
}

/**
 * Odczytuje plik z kopią postępu. Rzuca błąd z czytelnym komunikatem,
 * jeśli plik nie pochodzi z tej aplikacji albo jest uszkodzony.
 */
export function parseProgressFile(text: string): ParsedProgressFile {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('To nie jest prawidłowy plik z postępem (nie da się go odczytać).');
  }
  if (!data || typeof data !== 'object') {
    throw new Error('To nie jest prawidłowy plik z postępem.');
  }
  const file = data as Record<string, unknown>;
  if (file.format !== PROGRESS_FILE_FORMAT || typeof file.progress !== 'object' || !file.progress) {
    throw new Error('Ten plik nie pochodzi z tej strony. Wybierz plik „obligacje-postep-….json”.');
  }
  if (typeof file.version === 'number' && file.version > PROGRESS_FILE_VERSION) {
    throw new Error('Ten plik zapisała nowsza wersja strony. Odśwież stronę i spróbuj ponownie.');
  }

  const p = file.progress as Record<string, unknown>;
  // Pola, których ta wersja nie zna (np. dodane później), są zachowywane bez zmian.
  const progress: StoredProgress = {
    ...(p as Partial<StoredProgress>),
    completedTheoryIds: numbers(p.completedTheoryIds),
    knownFlashcardIds: strings(p.knownFlashcardIds),
    reviewFlashcardIds: strings(p.reviewFlashcardIds),
    quizHistory: Array.isArray(p.quizHistory) ? p.quizHistory.filter(isQuizEntry).slice(0, 30) : [],
    lastWrongQuestionIds: numbers(p.lastWrongQuestionIds),
    unlockedAchievementIds: strings(p.unlockedAchievementIds),
  };
  return {
    progress,
    exportedAt: typeof file.exportedAt === 'string' ? file.exportedAt : null,
  };
}

export function formatDateTimePl(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}, ${pad(d.getHours())}:${pad(
    d.getMinutes()
  )}`;
}

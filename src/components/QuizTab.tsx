import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/questions';
import { QUIZ_QUESTIONS_PART2 } from '../data/questionsPart2';
import { QUIZ_QUESTIONS_EXAM_THEORY } from '../data/questionsExamTheory';
import { QUIZ_QUESTIONS_FLOATERS } from '../data/questionsFloaters';
import { QuizHistoryEntry, QuizPool, RawQuizQuestion } from '../types';
import { formatPl, shuffleArray } from '../utils/format';
import { RichMathText } from './RichMathText';
import { ExplainedQuiz } from './ExplainedQuiz';
import { celebrate } from '../utils/sounds';

interface QuizTabProps {
  quizHistory: QuizHistoryEntry[];
  lastWrongQuestionIds: number[];
  onFinishQuiz: (entry: QuizHistoryEntry, wrongIds: number[]) => void;
  onClearQuizHistory: () => void;
  /** Pula wybrana na starcie (np. po przejściu z zakładki Floatery) */
  initialPool?: QuizPool;
}

type QuizMode = 'all' | 'random10' | 'wrong';
type QuizStage = 'setup' | 'active' | 'summary';

interface ActiveQuestion {
  source: RawQuizQuestion;
  answers: string[];
  correctIndex: number;
}

interface RecordedAnswer {
  question: ActiveQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
const PASS_THRESHOLD_PCT = 51;

function formatTimer(seconds: number): string {
  const clamped = Math.max(0, seconds);
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

const QUIZ_POOLS: Record<QuizPool, { label: string; short: string; questions: readonly RawQuizQuestion[] }> = {
  wariant2: { label: 'Zadanie – wariant 2', short: 'Wariant 2', questions: QUIZ_QUESTIONS },
  czesc2: {
    label: 'Podstawy · Wycena · Duration',
    short: 'Podstawy/Wycena/Duration',
    questions: QUIZ_QUESTIONS_PART2,
  },
  floatery: { label: 'Floatery', short: 'Floatery', questions: QUIZ_QUESTIONS_FLOATERS },
  egzaminy: { label: 'Teoria do zadań KNF', short: 'Zadania KNF', questions: QUIZ_QUESTIONS_EXAM_THEORY },
};
const POOL_IDS: readonly QuizPool[] = ['wariant2', 'czesc2', 'floatery', 'egzaminy'];

function formatModeLabel(mode: QuizMode): string {
  if (mode === 'all') return 'Cały test';
  if (mode === 'random10') return 'Losowe 10';
  return 'Powtórka błędnych';
}

export function QuizTab({
  quizHistory,
  lastWrongQuestionIds,
  onFinishQuiz,
  onClearQuizHistory,
  initialPool = 'wariant2',
}: QuizTabProps) {
  const [stage, setStage] = useState<QuizStage>('setup');
  const [variant, setVariant] = useState<'exam' | 'explained'>('exam');
  const [mode, setMode] = useState<QuizMode>('all');
  const [pool, setPool] = useState<QuizPool>(initialPool);
  const poolQuestions = QUIZ_POOLS[pool].questions;
  const poolWrongIds = lastWrongQuestionIds.filter((id) => poolQuestions.some((q) => q.id === id));
  const poolCalcCount = poolQuestions.filter((q) => q.typ === 'obliczeniowe').length;
  const [shuffleQuestionsOpt, setShuffleQuestionsOpt] = useState(false);
  const [shuffleAnswersOpt, setShuffleAnswersOpt] = useState(true);
  const [useTimerOpt, setUseTimerOpt] = useState(false);

  const [questions, setQuestions] = useState<ActiveQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [recorded, setRecorded] = useState<RecordedAnswer[]>([]);
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);
  const [initialDurationSeconds, setInitialDurationSeconds] = useState<number>(0);
  const [confirmExit, setConfirmExit] = useState(false);
  const [showReview, setShowReview] = useState(false);

  const buildActiveQuestions = useCallback(
    (sourceList: readonly RawQuizQuestion[], shouldShuffleQ: boolean, shouldShuffleA: boolean): ActiveQuestion[] => {
      const ordered = shouldShuffleQ ? shuffleArray(sourceList) : [...sourceList];
      return ordered.map((q) => {
        if (!shouldShuffleA) {
          return {
            source: q,
            answers: [...q.odpowiedzi],
            correctIndex: q.poprawna,
          };
        }
        const indexed = q.odpowiedzi.map((text, idx) => ({ text, originalIdx: idx }));
        const shuffled = shuffleArray(indexed);
        const newCorrectIndex = shuffled.findIndex((item) => item.originalIdx === q.poprawna);
        return {
          source: q,
          answers: shuffled.map((item) => item.text),
          correctIndex: newCorrectIndex,
        };
      });
    },
    []
  );

  const startSession = useCallback(
    (targetMode: QuizMode, explicitWrongIds?: number[]) => {
      let selected: RawQuizQuestion[];
      if (targetMode === 'all') {
        selected = [...poolQuestions];
      } else if (targetMode === 'random10') {
        selected = shuffleArray(poolQuestions).slice(0, 10);
      } else {
        const ids = explicitWrongIds ?? poolWrongIds;
        selected = poolQuestions.filter((q) => ids.includes(q.id));
        if (selected.length === 0) return;
      }

      const shouldShuffleQ = targetMode === 'random10' ? true : shuffleQuestionsOpt;
      const prepared = buildActiveQuestions(selected, shouldShuffleQ, shuffleAnswersOpt);

      setMode(targetMode);
      setQuestions(prepared);
      setCurrentIndex(0);
      setSelectedOption(null);
      setIsSubmitted(false);
      setRecorded([]);
      setConfirmExit(false);
      setShowReview(false);

      if (useTimerOpt) {
        const seconds =
          targetMode === 'all'
            ? 45 * 60
            : targetMode === 'random10'
              ? 15 * 60
              : Math.max(5 * 60, prepared.length * 90);
        setRemainingSeconds(seconds);
        setInitialDurationSeconds(seconds);
      } else {
        setRemainingSeconds(null);
        setInitialDurationSeconds(0);
      }

      setStage('active');
    },
    [buildActiveQuestions, poolQuestions, poolWrongIds, shuffleAnswersOpt, shuffleQuestionsOpt, useTimerOpt]
  );

  const finalizeQuiz = useCallback(
    (finalRecorded: RecordedAnswer[], totalQuestions: number) => {
      const score = finalRecorded.filter((r) => r.isCorrect).length;
      const percent = totalQuestions > 0 ? (score / totalQuestions) * 100 : 0;
      const passed = percent >= PASS_THRESHOLD_PCT;

      // Identyfikatory pytań błędnych lub bez odpowiedzi (np. po upływie czasu)
      const answeredIds = new Map(finalRecorded.map((r) => [r.question.source.id, r.isCorrect]));
      const wrongIds = questions
        .filter((q) => answeredIds.get(q.source.id) !== true)
        .map((q) => q.source.id);

      const durationSeconds =
        remainingSeconds !== null && initialDurationSeconds > 0
          ? initialDurationSeconds - remainingSeconds
          : undefined;

      const entry: QuizHistoryEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        pool,
        dateIso: new Date().toISOString(),
        mode,
        score,
        total: totalQuestions,
        percent: Number(percent.toFixed(1)),
        passed,
        durationSeconds,
      };

      if (passed) celebrate('passed');
      onFinishQuiz(entry, wrongIds);
      setStage('summary');
    },
    [initialDurationSeconds, mode, onFinishQuiz, pool, questions, remainingSeconds]
  );

  // Odliczanie czasu w trakcie testu
  useEffect(() => {
    if (stage !== 'active' || remainingSeconds === null) return;
    if (remainingSeconds <= 0) {
      finalizeQuiz(recorded, questions.length);
      return;
    }
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev !== null ? Math.max(0, prev - 1) : null));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, remainingSeconds, finalizeQuiz, recorded, questions.length]);

  const currentQuestion = questions[currentIndex];

  const handleSubmitAnswer = () => {
    if (selectedOption === null || !currentQuestion || isSubmitted) return;
    const isCorrect = selectedOption === currentQuestion.correctIndex;
    celebrate(isCorrect ? 'correct' : 'wrong');
    setRecorded((prev) => [
      ...prev,
      {
        question: currentQuestion,
        selectedIndex: selectedOption,
        isCorrect,
      },
    ]);
    setIsSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 >= questions.length) {
      finalizeQuiz(recorded, questions.length);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    }
  };

  // Statystyki podsumowania według pola `temat`
  const summaryStats = useMemo(() => {
    if (stage !== 'summary') return null;
    const total = questions.length;
    const score = recorded.filter((r) => r.isCorrect).length;
    const percent = total > 0 ? (score / total) * 100 : 0;
    const passed = percent >= PASS_THRESHOLD_PCT;

    const answeredMap = new Map(recorded.map((r) => [r.question.source.id, r]));
    const topicMap = new Map<string, { correct: number; total: number }>();

    for (const q of questions) {
      const topic = q.source.temat;
      const prev = topicMap.get(topic) ?? { correct: 0, total: 0 };
      const ans = answeredMap.get(q.source.id);
      topicMap.set(topic, {
        correct: prev.correct + (ans?.isCorrect ? 1 : 0),
        total: prev.total + 1,
      });
    }

    const byTopic = Array.from(topicMap.entries()).map(([temat, data]) => ({
      temat,
      correct: data.correct,
      total: data.total,
      percent: Math.round((data.correct / data.total) * 100),
    }));

    const wrongIds = questions
      .filter((q) => answeredMap.get(q.source.id)?.isCorrect !== true)
      .map((q) => q.source.id);

    return { score, total, percent, passed, byTopic, wrongIds, answeredMap };
  }, [stage, questions, recorded]);

  // EKRAN KONFIGURACJI TESTU
  const variantSwitch = (
    <div
      role="tablist"
      aria-label="Rodzaj testu"
      className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950/60"
    >
      {(
        [
          ['exam', 'Test egzaminacyjny'],
          ['explained', 'Quiz z wyjaśnieniami'],
        ] as const
      ).map(([id, label]) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={variant === id}
          onClick={() => setVariant(id)}
          className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
            variant === id
              ? 'bg-white text-sky-800 shadow-sm dark:bg-slate-800 dark:text-sky-300'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );

  if (stage === 'setup' && variant === 'explained') {
    return (
      <div className="space-y-6">
        <div className="space-y-3 border-b border-slate-200 pb-6 dark:border-slate-800">
          {variantSwitch}
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Quiz z wyjaśnieniami
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            12 pytań z tematów egzaminacyjnych: bootstrapping, immunizacja, spready (G, I, Z, OAS), opcje
            wbudowane, convexity, roll-down i obligacje walutowe. Po odpowiedzi przy każdej opcji widać, dlaczego
            jest poprawna albo nie. Liczby przeliczono na danych z egzaminów KNF.
          </p>
        </div>
        <ExplainedQuiz />
      </div>
    );
  }

  if (stage === 'setup') {
    const bestScore =
      quizHistory.length > 0 ? Math.max(...quizHistory.map((h) => h.percent)) : null;

    return (
      <div className="space-y-8">
        <div className="space-y-1.5 border-b border-slate-200 pb-6 dark:border-slate-800">
          <div className="pb-2">{variantSwitch}</div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {QUIZ_POOLS[pool].label} · Baza {poolQuestions.length} pytań · Próg zaliczenia 51%
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Test egzaminacyjny
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Sprawdź wiedzę na pełnym zestawie {poolQuestions.length} pytań jednokrotnego wyboru (
            {poolCalcCount} obliczeniowych i {poolQuestions.length - poolCalcCount} teoretycznych) lub
            wykonaj szybki sprawdzian z 10 losowych pytań.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Konfigurator */}
          <section
            aria-labelledby="quiz-config-heading"
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2
              id="quiz-config-heading"
              className="text-base font-semibold text-slate-900 dark:text-slate-100"
            >
              Wybierz tryb i ustawienia
            </h2>

            {/* Wybór puli pytań */}
            <div className="mt-4">
              <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">Pula pytań</p>
              <div
                role="radiogroup"
                aria-label="Pula pytań"
                className="flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950/60"
              >
                {POOL_IDS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={pool === id}
                    onClick={() => setPool(id)}
                    className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      pool === id
                        ? 'bg-white text-sky-800 shadow-sm dark:bg-slate-800 dark:text-sky-300'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {QUIZ_POOLS[id].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Wybór trybu */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMode('all')}
                aria-pressed={mode === 'all'}
                className={`rounded-lg border p-4 text-left transition-colors ${
                  mode === 'all'
                    ? 'border-sky-700 bg-sky-50/70 dark:border-sky-400 dark:bg-sky-950/40'
                    : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:bg-slate-800/60'
                }`}
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Cały test ({poolQuestions.length} pytań)
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Wszystkie {poolQuestions.length} pytań z wybranej puli. Z limitem czasu: 45 minut.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode('random10')}
                aria-pressed={mode === 'random10'}
                className={`rounded-lg border p-4 text-left transition-colors ${
                  mode === 'random10'
                    ? 'border-sky-700 bg-sky-50/70 dark:border-sky-400 dark:bg-sky-950/40'
                    : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/40 dark:hover:bg-slate-800/60'
                }`}
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Losowe 10
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  Szybka powtórka 10 wylosowanych pytań. Z limitem czasu: 15 minut.
                </p>
              </button>
            </div>

            {/* Opcje */}
            <div className="mt-5 space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={mode === 'random10' ? true : shuffleQuestionsOpt}
                  disabled={mode === 'random10'}
                  onChange={(e) => setShuffleQuestionsOpt(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-sky-700 focus:ring-sky-600 dark:border-slate-700 dark:bg-slate-950"
                />
                <span>
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    Tasuj kolejność pytań
                  </span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400">
                    Miesza kolejność pytań przy każdym podejściu (zawsze aktywne w trybie Losowe 10).
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={shuffleAnswersOpt}
                  onChange={(e) => setShuffleAnswersOpt(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-sky-700 focus:ring-sky-600 dark:border-slate-700 dark:bg-slate-950"
                />
                <span>
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    Tasuj kolejność odpowiedzi
                  </span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400">
                    Losuje układ wariantów A–D z automatycznym przeliczeniem indeksu poprawnej
                    odpowiedzi.
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={useTimerOpt}
                  onChange={(e) => setUseTimerOpt(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-sky-700 focus:ring-sky-600 dark:border-slate-700 dark:bg-slate-950"
                />
                <span>
                  <span className="font-medium text-slate-900 dark:text-slate-100">
                    Włącz licznik czasu ({mode === 'all' ? '45 minut' : '15 minut'})
                  </span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400">
                    Symulacja egzaminu na czas; po wygaśnięciu licznika test kończy się
                    automatycznie.
                  </span>
                </span>
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => startSession(mode === 'wrong' ? 'all' : mode)}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:w-auto dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                Rozpocznij test
              </button>

              {poolWrongIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => startSession('wrong', poolWrongIds)}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:w-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Powtórz błędne ({poolWrongIds.length})
                </button>
              )}
            </div>
          </section>

          {/* Historia podejść */}
          <section
            aria-labelledby="quiz-history-heading"
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <h2
                id="quiz-history-heading"
                className="text-base font-semibold text-slate-900 dark:text-slate-100"
              >
                Twoje ostatnie wyniki
              </h2>
              {quizHistory.length > 0 && (
                <button
                  type="button"
                  onClick={onClearQuizHistory}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rose-700 dark:text-slate-400 dark:hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Wyczyść
                </button>
              )}
            </div>

            {quizHistory.length === 0 ? (
              <p className="py-6 text-sm text-slate-500 dark:text-slate-400">
                Brak zapisanych podejść. Po ukończeniu testu wynik zapisze się automatycznie w
                przeglądarce.
              </p>
            ) : (
              <div className="space-y-4">
                {bestScore !== null && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Liczba podejść: <span className="font-mono-num font-semibold text-slate-900 dark:text-slate-100">{quizHistory.length}</span>{' '}
                    · Najlepszy wynik:{' '}
                    <span className="font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                      {formatPl(bestScore, 1)}%
                    </span>
                  </p>
                )}

                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                  {quizHistory.slice(0, 6).map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-900 dark:text-slate-100">
                          {formatModeLabel(item.mode)} · {QUIZ_POOLS[item.pool ?? 'wariant2'].short}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {new Date(item.dateIso).toLocaleDateString('pl-PL', {
                            day: '2-digit',
                            month: '2-digit',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}{' '}
                          ·{' '}
                          <span
                            className={
                              item.passed
                                ? 'font-medium text-emerald-700 dark:text-emerald-400'
                                : 'font-medium text-rose-700 dark:text-rose-400'
                            }
                          >
                            {item.passed ? 'Zaliczony' : 'Niezaliczony'}
                          </span>
                        </p>
                      </div>
                      <div className="text-right font-mono-num shrink-0">
                        <p className="font-semibold text-slate-900 dark:text-slate-100">
                          {item.score}/{item.total}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {formatPl(item.percent, 1)}%
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        </div>
      </div>
    );
  }

  // EKRAN AKTYWNEGO TESTU
  if (stage === 'active' && currentQuestion) {
    const progressPct = Math.round(
      ((currentIndex + (isSubmitted ? 1 : 0)) / questions.length) * 100
    );
    const isLast = currentIndex + 1 >= questions.length;
    const isCurrentCorrect = isSubmitted && selectedOption === currentQuestion.correctIndex;

    return (
      <div className="mx-auto max-w-3xl space-y-6 xl:max-w-4xl">
        {/* Pasek postępu i licznik */}
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
              <span className="font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                Pytanie {currentIndex + 1} z {questions.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.source.temat}</span>
              <span aria-hidden="true">·</span>
              <span>
                {currentQuestion.source.typ === 'obliczeniowe' ? 'Obliczeniowe' : 'Teoria'}
              </span>
            </div>

            <div className="flex items-center gap-4">
              {remainingSeconds !== null && (
                <div
                  className={`inline-flex items-center gap-1.5 font-mono-num text-sm font-semibold ${
                    remainingSeconds < 120
                      ? 'text-rose-700 dark:text-rose-400'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>{formatTimer(remainingSeconds)}</span>
                </div>
              )}

              {!confirmExit ? (
                <button
                  type="button"
                  onClick={() => setConfirmExit(true)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                >
                  Przerwij
                </button>
              ) : (
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setStage('setup')}
                    className="font-semibold text-rose-700 hover:underline dark:text-rose-400"
                  >
                    Tak, wyjdź
                  </button>
                  <span className="text-slate-300 dark:text-slate-700">/</span>
                  <button
                    type="button"
                    onClick={() => setConfirmExit(false)}
                    className="font-medium text-slate-600 hover:underline dark:text-slate-400"
                  >
                    Zostań
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-sky-700 transition-all duration-200 dark:bg-sky-400"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Treść pytania i warianty odpowiedzi */}
        <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-semibold leading-relaxed text-slate-900 dark:text-slate-100 sm:text-lg">
            <RichMathText text={currentQuestion.source.pytanie} />
          </h2>

          <div className="mt-6 space-y-3" role="radiogroup" aria-label="Odpowiedzi">
            {currentQuestion.answers.map((answerText, idx) => {
              const isSelected = selectedOption === idx;
              const isRightOption = idx === currentQuestion.correctIndex;

              let optionStyle =
                'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200 dark:hover:bg-slate-800/60';

              if (!isSubmitted && isSelected) {
                optionStyle =
                  'border-sky-700 bg-sky-50/70 text-slate-900 dark:border-sky-400 dark:bg-sky-950/40 dark:text-slate-100';
              } else if (isSubmitted && isRightOption) {
                optionStyle =
                  'border-emerald-600 bg-emerald-50/80 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100';
              } else if (isSubmitted && isSelected && !isRightOption) {
                optionStyle =
                  'border-rose-600 bg-rose-50/80 text-rose-950 dark:border-rose-500 dark:bg-rose-950/40 dark:text-rose-100';
              } else if (isSubmitted) {
                optionStyle =
                  'border-slate-200 bg-white text-slate-500 opacity-75 dark:border-slate-800 dark:bg-slate-950/30 dark:text-slate-400';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isSubmitted}
                  onClick={() => setSelectedOption(idx)}
                  className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${optionStyle}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono-num text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {OPTION_LETTERS[idx]}.
                    </span>
                    <span className="leading-relaxed">
                      <RichMathText text={answerText} />
                    </span>
                  </span>

                  {isSubmitted && isRightOption && (
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400"
                      aria-label="Poprawna odpowiedź"
                    />
                  )}
                  {isSubmitted && isSelected && !isRightOption && (
                    <XCircle
                      className="h-5 w-5 shrink-0 text-rose-700 dark:text-rose-400"
                      aria-label="Wybrana błędna odpowiedź"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Informacja zwrotna i wyjaśnienie po zatwierdzeniu */}
          {isSubmitted && (
            <div
              role="status"
              className={`mt-6 rounded-lg border p-4 text-sm ${
                isCurrentCorrect
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100'
                  : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold">
                {isCurrentCorrect ? (
                  <>
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>Poprawna odpowiedź</span>
                  </>
                ) : (
                  <>
                    <XCircle
                      className="h-4 w-4 shrink-0 text-rose-700 dark:text-rose-400"
                      aria-hidden="true"
                    />
                    <span>
                      Błędna odpowiedź — poprawna to {OPTION_LETTERS[currentQuestion.correctIndex]}
                    </span>
                  </>
                )}
              </div>
              <p className="mt-2 leading-loose text-slate-700 dark:text-slate-300">
                <span className="font-medium text-slate-900 dark:text-slate-100">Wyjaśnienie: </span>
                <RichMathText text={currentQuestion.source.wyjasnienie} />
              </p>
            </div>
          )}

          {/* Akcje */}
          <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
            {!isSubmitted ? (
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleSubmitAnswer}
                className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-sky-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap"
              >
                Zatwierdź odpowiedź
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-sky-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 sm:w-auto dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap"
              >
                {isLast ? 'Zakończ i zobacz wynik' : 'Następne pytanie'}
              </button>
            )}
          </div>
        </article>
      </div>
    );
  }

  // EKRAN PODSUMOWANIA
  if (stage === 'summary' && summaryStats) {
    return (
      <div className="space-y-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold">
                {summaryStats.passed ? (
                  <>
                    <CheckCircle2
                      className="h-5 w-5 text-emerald-700 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span className="text-emerald-700 dark:text-emerald-400">
                      Test zaliczony (próg {PASS_THRESHOLD_PCT}%)
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle
                      className="h-5 w-5 text-rose-700 dark:text-rose-400"
                      aria-hidden="true"
                    />
                    <span className="text-rose-700 dark:text-rose-400">
                      Test niezaliczony (wymagany próg {PASS_THRESHOLD_PCT}%)
                    </span>
                  </>
                )}
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
                Twój wynik:{' '}
                <span className="font-mono-num">
                  {summaryStats.score} / {summaryStats.total} pkt ({formatPl(summaryStats.percent, 1)}
                  %)
                </span>
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Pula: {QUIZ_POOLS[pool].label} · Tryb: {formatModeLabel(mode)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {summaryStats.wrongIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => startSession('wrong', summaryStats.wrongIds)}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-sky-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Powtórz błędne ({summaryStats.wrongIds.length})
                </button>
              )}

              <button
                type="button"
                onClick={() => setStage('setup')}
                className="inline-flex h-11 items-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                Nowy test
              </button>
            </div>
          </div>
        </div>

        {/* Podział wyników według tematu */}
        <section
          aria-labelledby="topic-breakdown-heading"
          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2
            id="topic-breakdown-heading"
            className="mb-4 text-base font-semibold text-slate-900 dark:text-slate-100"
          >
            Podział wyników według tematu
          </h2>

          <div className="space-y-4 xl:grid xl:grid-cols-2 xl:gap-x-10 xl:gap-y-4 xl:space-y-0 min-[2200px]:grid-cols-3">
            {summaryStats.byTopic.map((item) => (
              <div key={item.temat} className="space-y-1.5">
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {item.temat}
                  </span>
                  <span className="font-mono-num text-xs text-slate-600 dark:text-slate-400">
                    {item.correct} / {item.total} ({item.percent}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${
                      item.percent >= PASS_THRESHOLD_PCT
                        ? 'bg-emerald-600 dark:bg-emerald-500'
                        : 'bg-rose-600 dark:bg-rose-500'
                    }`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Przegląd odpowiedzi */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Przegląd pytań i wyjaśnień
            </h2>
            <button
              type="button"
              onClick={() => setShowReview((v) => !v)}
              className="text-sm font-medium text-sky-700 hover:underline dark:text-sky-400"
            >
              {showReview ? 'Ukryj przegląd' : 'Pokaż przegląd'}
            </button>
          </div>

          {showReview && (
            <div className="mt-5 divide-y divide-slate-200 border-t border-slate-200 xl:grid xl:grid-cols-2 xl:gap-x-10 xl:divide-y-0 dark:divide-slate-800 dark:border-slate-800">
              {questions.map((q, idx) => {
                const ans = summaryStats.answeredMap.get(q.source.id);
                const correctText = q.answers[q.correctIndex];
                const chosenText =
                  ans !== undefined ? q.answers[ans.selectedIndex] : 'Brak odpowiedzi';

                return (
                  <div key={q.source.id} className="space-y-2 py-4 text-sm xl:border-b xl:border-slate-200 xl:dark:border-slate-800">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono-num">#{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{q.source.temat}</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          ans?.isCorrect
                            ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                            : 'font-semibold text-rose-700 dark:text-rose-400'
                        }
                      >
                        {ans?.isCorrect ? 'Poprawnie' : 'Błędnie'}
                      </span>
                    </div>
                    <p className="font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                      <RichMathText text={q.source.pytanie} />
                    </p>
                    <p className="text-xs leading-loose text-slate-600 dark:text-slate-400">
                      Twoja odpowiedź:{' '}
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        <RichMathText text={chosenText} />
                      </span>
                      {!ans?.isCorrect && (
                        <>
                          {' '}
                          · Poprawna:{' '}
                          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                            <RichMathText text={correctText} />
                          </span>
                        </>
                      )}
                    </p>
                    <p className="text-xs leading-loose text-slate-600 dark:text-slate-400">
                      <RichMathText text={q.source.wyjasnienie} />
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  return null;
}

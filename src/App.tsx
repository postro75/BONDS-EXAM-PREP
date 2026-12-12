import { useEffect, useMemo, useRef, useState } from 'react';
import { BasicsTab } from './components/BasicsTab';
import { AchievementsModal } from './components/AchievementsModal';
import { AchievementToast } from './components/AchievementToast';
import { EmbeddedCalculatorTab } from './components/EmbeddedCalculatorTab';
import { DashboardTab } from './components/DashboardTab';
import { ExamsTab } from './components/ExamsTab';
import { MindMapTab } from './components/MindMapTab';
import { PresentationsTab } from './components/PresentationsTab';
import { DurationConvexityTab } from './components/DurationConvexityTab';
import { FloatersTab } from './components/FloatersTab';
import { FlashcardsTab } from './components/FlashcardsTab';
import { FooterProgress } from './components/FooterProgress';
import { FormulasTab } from './components/FormulasTab';
import { Header } from './components/Header';
import { QuizTab } from './components/QuizTab';
import { QUIZ_QUESTIONS } from './data/questions';
import { QUIZ_QUESTIONS_PART2 } from './data/questionsPart2';
import { QUIZ_QUESTIONS_EXAM_THEORY } from './data/questionsExamTheory';
import { QUIZ_QUESTIONS_FLOATERS } from './data/questionsFloaters';
import { TaskTab } from './components/TaskTab';
import { TheoryTab } from './components/TheoryTab';
import { ValuationTab } from './components/ValuationTab';
import { EvaluatedAchievement, evaluateAchievements } from './data/achievements';
import { FLASHCARDS } from './data/flashcards';
import { THEORY_TOPICS } from './data/theory';
import { useLocalStorage } from './hooks/useLocalStorage';
import { preloadSounds } from './utils/sounds';
import { ReactionPopup } from './components/ReactionPopup';
import { TourOverlay } from './components/TourOverlay';
import { QuizHistoryEntry, QuizPool, StoredProgress, TabId, ThemeMode } from './types';

const POOL_QUESTION_IDS: Record<QuizPool, Set<number>> = {
  wariant2: new Set(QUIZ_QUESTIONS.map((q) => q.id)),
  czesc2: new Set(QUIZ_QUESTIONS_PART2.map((q) => q.id)),
  floatery: new Set(QUIZ_QUESTIONS_FLOATERS.map((q) => q.id)),
  egzaminy: new Set(QUIZ_QUESTIONS_EXAM_THEORY.map((q) => q.id)),
};

const INITIAL_PROGRESS: StoredProgress = {
  completedTheoryIds: [],
  knownFlashcardIds: [],
  reviewFlashcardIds: [],
  quizHistory: [],
  lastWrongQuestionIds: [],
  unlockedAchievementIds: [],
};

export default function App() {
  // Strona zawsze otwiera się na zakładce Start (z informacją o zapisie postępu)
  const [activeTab, setActiveTab] = useState<TabId>('start');
  // Po przejściu z zakładki Floatery: Zadanie, Test i Fiszki otwierają się na części o floaterach
  const [floaterFocus, setFloaterFocus] = useState(false);
  const [lastExportAt, setLastExportAt] = useLocalStorage<string | null>(
    'obligacje_last_export',
    null
  );
  const [theme, setTheme] = useLocalStorage<ThemeMode>('obligacje_theme', 'light');
  const [progress, setProgress] = useLocalStorage<StoredProgress>(
    'obligacje_progress_v1',
    INITIAL_PROGRESS
  );
  const [tourDone, setTourDone] = useLocalStorage<boolean>('obligacje_tour_done', false);
  const [tourOpen, setTourOpen] = useState(false);
  const autoTourChecked = useRef(false);
  const [confirmResetAll, setConfirmResetAll] = useState(false);
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [toastAchievement, setToastAchievement] = useState<EvaluatedAchievement | null>(null);

  const achievements = useMemo(() => evaluateAchievements(progress), [progress]);
  const unlockedBadgesCount = useMemo(
    () => achievements.filter((a) => a.unlocked).length,
    [achievements]
  );

  // Wycieczka po stronie: sama startuje tylko przy pierwszej wizycie (brak zapisanego postępu)
  useEffect(() => {
    if (autoTourChecked.current) return;
    autoTourChecked.current = true;
    const isNewVisitor =
      progress.completedTheoryIds.length === 0 &&
      progress.knownFlashcardIds.length === 0 &&
      progress.reviewFlashcardIds.length === 0 &&
      progress.quizHistory.length === 0 &&
      (progress.unlockedAchievementIds ?? []).length === 0;
    if (tourDone || !isNewVisitor || activeTab !== 'start') return;
    const timer = window.setTimeout(() => setTourOpen(true), 900);
    return () => window.clearTimeout(timer);
  }, [tourDone, progress, activeTab]);

  // Wycieczka dotyczy ekranu Start: zamykamy ją, gdy ktoś zmieni zakładkę
  useEffect(() => {
    if (activeTab !== 'start') setTourOpen(false);
  }, [activeTab]);

  const closeTour = () => {
    setTourOpen(false);
    setTourDone(true);
  };

  // Tematy teorii przeniesione do innych zakładek nie liczą się już do postępu
  useEffect(() => {
    const valid = new Set(THEORY_TOPICS.map((t) => t.id));
    if (progress.completedTheoryIds.some((id) => !valid.has(id))) {
      setProgress((prev) => ({
        ...prev,
        completedTheoryIds: prev.completedTheoryIds.filter((id) => valid.has(id)),
      }));
    }
  }, [progress.completedTheoryIds, setProgress]);

  // Wczytaj dźwięki nagród z wyprzedzeniem
  useEffect(() => {
    preloadSounds();
  }, []);

  // Wykrywa nowo zdobyte odznaki, zapisuje je i pokazuje dyskretne powiadomienie
  useEffect(() => {
    const previouslyUnlocked = progress.unlockedAchievementIds ?? [];
    const newlyUnlocked = achievements.filter(
      (a) => a.unlocked && !previouslyUnlocked.includes(a.id)
    );

    if (newlyUnlocked.length > 0) {
      setProgress((prev) => ({
        ...prev,
        unlockedAchievementIds: Array.from(
          new Set([...(prev.unlockedAchievementIds ?? []), ...newlyUnlocked.map((a) => a.id)])
        ),
      }));
      setToastAchievement(newlyUnlocked[0]);
    }
  }, [achievements, progress.unlockedAchievementIds, setProgress]);

  // Automatyczne ukrycie powiadomienia po 5 sekundach
  useEffect(() => {
    if (!toastAchievement) return;
    const timeout = window.setTimeout(() => setToastAchievement(null), 5000);
    return () => window.clearTimeout(timeout);
  }, [toastAchievement]);

  // Synchronizacja klasy `.dark` na elemencie <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleToggleTopicComplete = (topicId: number) => {
    setProgress((prev) => {
      const exists = prev.completedTheoryIds.includes(topicId);
      const nextIds = exists
        ? prev.completedTheoryIds.filter((id) => id !== topicId)
        : [...prev.completedTheoryIds, topicId];
      return { ...prev, completedTheoryIds: nextIds };
    });
  };

  const handleFinishQuiz = (entry: QuizHistoryEntry, wrongIds: number[]) => {
    setProgress((prev) => ({
      ...prev,
      quizHistory: [entry, ...prev.quizHistory].slice(0, 30),
      // Błędne pytania pozostałych pul zostają zachowane (każda pula ma własną listę do powtórki)
      lastWrongQuestionIds: [
        ...prev.lastWrongQuestionIds.filter(
          (id) => !POOL_QUESTION_IDS[entry.pool ?? 'wariant2'].has(id)
        ),
        ...wrongIds,
      ],
    }));
  };

  const handleClearQuizHistory = () => {
    setProgress((prev) => ({
      ...prev,
      quizHistory: [],
      lastWrongQuestionIds: [],
    }));
  };

  const handleMarkFlashcardKnown = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      knownFlashcardIds: prev.knownFlashcardIds.includes(id)
        ? prev.knownFlashcardIds
        : [...prev.knownFlashcardIds, id],
      reviewFlashcardIds: prev.reviewFlashcardIds.filter((item) => item !== id),
    }));
  };

  const handleMarkFlashcardReview = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      reviewFlashcardIds: prev.reviewFlashcardIds.includes(id)
        ? prev.reviewFlashcardIds
        : [...prev.reviewFlashcardIds, id],
      knownFlashcardIds: prev.knownFlashcardIds.filter((item) => item !== id),
    }));
  };

  const handleResetFlashcards = () => {
    setProgress((prev) => ({
      ...prev,
      knownFlashcardIds: [],
      reviewFlashcardIds: [],
    }));
  };

  const handleImportProgress = (imported: StoredProgress) => {
    setProgress(imported);
    setToastAchievement(null);
  };

  const handleResetAllProgress = () => {
    setProgress(INITIAL_PROGRESS);
    setToastAchievement(null);
    setConfirmResetAll(false);
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <ReactionPopup />
      <TourOverlay open={tourOpen} onClose={closeTour} />
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setFloaterFocus(false);
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="app-container flex-1 py-6 sm:py-10">
        {activeTab === 'start' && (
          <DashboardTab
            progress={progress}
            badgesDone={unlockedBadgesCount}
            badgesTotal={achievements.length}
            lastExportAt={lastExportAt}
            onExported={setLastExportAt}
            onImportProgress={handleImportProgress}
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAchievements={() => setAchievementsOpen(true)}
            onStartTour={() => setTourOpen(true)}
          />
        )}

        {activeTab === 'podstawy' && <BasicsTab onNavigateTab={setActiveTab} />}

        {activeTab === 'teoria' && (
          <TheoryTab
            completedTopicIds={progress.completedTheoryIds}
            onToggleTopicComplete={handleToggleTopicComplete}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'wzory' && <FormulasTab />}

        {activeTab === 'duration' && <DurationConvexityTab />}

        {activeTab === 'floatery' && (
          <FloatersTab
            onOpenFloaterPractice={(tab) => {
              setFloaterFocus(true);
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'zadanie' && <TaskTab initialSet={floaterFocus ? 'floatery' : undefined} />}

        {activeTab === 'egzaminy' && <ExamsTab onNavigateTab={setActiveTab} />}
        {activeTab === 'mapa' && <MindMapTab onSelectTab={setActiveTab} />}
        {activeTab === 'prezentacje' && <PresentationsTab />}

        {activeTab === 'kalkulator' && <EmbeddedCalculatorTab />}

        {activeTab === 'wycena' && <ValuationTab />}

        {activeTab === 'test' && (
          <QuizTab
            quizHistory={progress.quizHistory}
            lastWrongQuestionIds={progress.lastWrongQuestionIds}
            onFinishQuiz={handleFinishQuiz}
            onClearQuizHistory={handleClearQuizHistory}
            initialPool={floaterFocus ? 'floatery' : undefined}
          />
        )}

        {activeTab === 'fiszki' && (
          <FlashcardsTab
            knownIds={progress.knownFlashcardIds}
            reviewIds={progress.reviewFlashcardIds}
            onMarkKnown={handleMarkFlashcardKnown}
            onMarkReview={handleMarkFlashcardReview}
            onResetFlashcards={handleResetFlashcards}
            initialFilter={floaterFocus ? 'floatery' : undefined}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="app-container space-y-4 py-6">
          {activeTab !== 'start' && (
            <FooterProgress
            theoryDone={progress.completedTheoryIds.length}
            theoryTotal={THEORY_TOPICS.length}
            flashcardsDone={progress.knownFlashcardIds.length}
            flashcardsTotal={FLASHCARDS.length}
            badgesDone={unlockedBadgesCount}
            badgesTotal={achievements.length}
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAchievements={() => setAchievementsOpen(true)}
          />
          )}

          <p
            role="note"
            className="border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800/80 dark:text-slate-400"
          >
            <strong className="font-semibold text-slate-700 dark:text-slate-300">Zastrzeżenie:</strong>{' '}
            to materiał pomocniczy, a nie oficjalne źródło wiedzy. Nie zastępuje podręczników, np.:
            Frank J. Fabozzi, <em>Rynki obligacji. Analiza i strategie</em>,
            WIG-Press, Warszawa 2000, oraz Krzysztof Jajuga, Teresa Jajuga, <em>Inwestycje. Instrumenty
            finansowe, ryzyko finansowe, inżynieria finansowa</em>, Wydawnictwo Naukowe PWN, Warszawa.
            Ten materiał służy wyłącznie wsparciu w procesie nauki i nie stanowi rekomendacji
            inwestycyjnej, porady inwestycyjnej ani doradztwa. Zadania mają charakter przykładowy,
            a rozwiązania są autorskie i mogą zawierać błędy. Zakres egzaminu określa sylabus.
            Strona nie jest powiązana z Komisją Nadzoru Finansowego. Nie używa plików cookie ani
            narzędzi analitycznych; postęp nauki zapisuje się tylko w Twojej przeglądarce. Stronę
            hostuje GitHub Pages, który może rejestrować adres IP w logach serwera.
          </p>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            <strong className="font-semibold text-slate-700 dark:text-slate-300">Masz uwagi?</strong>{' '}
            Prośba o wszelkie komentarze i uwagi, które mogą pomóc w poprawieniu materiału
            uzupełniającego, np. zauważony błąd, niejasne wyjaśnienie albo brakujący temat.{' '}
            <a
              href="https://github.com/postro75/BONDS-EXAM-PREP/issues/new"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-sky-700 underline-offset-2 hover:underline dark:text-sky-400"
            >
              Zgłoś uwagę (GitHub)
            </a>
          </p>

          <div className="flex flex-col gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800/80 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Obligacje – materiał uzupełniający</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">
                Podejścia w teście: {progress.quizHistory.length}
              </span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setAchievementsOpen(true)}
                className="font-medium text-sky-700 hover:underline dark:text-sky-400"
              >
                Zobacz odznaki ({unlockedBadgesCount}/{achievements.length})
              </button>
            </div>

            <div className="shrink-0">
              {!confirmResetAll ? (
                <button
                  type="button"
                  onClick={() => setConfirmResetAll(true)}
                  className="font-medium text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                >
                  Wyczyść cały zapisany postęp
                </button>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <span>Usunąć postęp?</span>
                  <button
                    type="button"
                    onClick={handleResetAllProgress}
                    className="font-semibold text-rose-700 hover:underline dark:text-rose-400"
                  >
                    Tak
                  </button>
                  <span aria-hidden="true">/</span>
                  <button
                    type="button"
                    onClick={() => setConfirmResetAll(false)}
                    className="font-medium text-slate-700 hover:underline dark:text-slate-300"
                  >
                    Anuluj
                  </button>
                </span>
              )}
            </div>
          </div>
        </div>
      </footer>

      <AchievementsModal
        open={achievementsOpen}
        onClose={() => setAchievementsOpen(false)}
        achievements={achievements}
      />

      <AchievementToast
        achievement={toastAchievement}
        onDismiss={() => setToastAchievement(null)}
        onOpenModal={() => setAchievementsOpen(true)}
      />
    </div>
  );
}

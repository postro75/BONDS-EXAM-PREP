import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { Flashcard } from '../types';
import { shuffleArray } from '../utils/format';
import { celebrate } from '../utils/sounds';
import { MathTex } from './MathTex';
import { RichMathText } from './RichMathText';

interface FlashcardsTabProps {
  knownIds: string[];
  reviewIds: string[];
  onMarkKnown: (id: string) => void;
  onMarkReview: (id: string) => void;
  onResetFlashcards: () => void;
  /** Filtr wybrany na starcie (np. po przejściu z zakładki Floatery) */
  initialFilter?: FilterMode;
}

export type FilterMode = 'all' | 'pojecie' | 'wzor' | 'wycena' | 'duration' | 'floatery' | 'spready' | 'knf' | 'review';

export function FlashcardsTab({
  knownIds,
  reviewIds,
  onMarkKnown,
  onMarkReview,
  onResetFlashcards,
  initialFilter = 'all',
}: FlashcardsTabProps) {
  const [filter, setFilter] = useState<FilterMode>(initialFilter);
  const [order, setOrder] = useState<string[]>(() => FLASHCARDS.map((c) => c.id));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck: Flashcard[] = useMemo(() => {
    const byId = new Map(FLASHCARDS.map((c) => [c.id, c]));
    const orderedCards = order
      .map((id) => byId.get(id))
      .filter((c): c is Flashcard => c !== undefined);

    if (filter === 'all') return orderedCards;
    if (filter === 'pojecie') return orderedCards.filter((c) => c.category === 'pojecie');
    if (filter === 'wzor') return orderedCards.filter((c) => c.category === 'wzor');
    if (filter === 'wycena') return orderedCards.filter((c) => c.topic === 'Wycena');
    if (filter === 'duration') return orderedCards.filter((c) => c.topic === 'Duration i wypukłość');
    if (filter === 'floatery') return orderedCards.filter((c) => c.topic === 'Floatery');
    if (filter === 'spready') return orderedCards.filter((c) => c.topic === 'Spready i opcje wbudowane');
    if (filter === 'knf') return orderedCards.filter((c) => c.topic === 'Zadania KNF');
    return orderedCards.filter((c) => reviewIds.includes(c.id));
  }, [order, filter, reviewIds]);

  const safeIdx = deck.length > 0 ? Math.min(currentIdx, deck.length - 1) : 0;
  const activeCard = deck[safeIdx];

  const handleFilterChange = (next: FilterMode) => {
    setFilter(next);
    setCurrentIdx(0);
    setFlipped(false);
  };

  const handleShuffle = () => {
    setOrder((prev) => shuffleArray(prev));
    setCurrentIdx(0);
    setFlipped(false);
  };

  const goPrev = () => {
    if (deck.length === 0) return;
    setFlipped(false);
    setCurrentIdx((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const goNext = () => {
    if (deck.length === 0) return;
    setFlipped(false);
    setCurrentIdx((prev) => (prev + 1) % deck.length);
  };

  // Obsługa skrótów klawiaturowych (Spacja, Strzałki)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const isKnown = activeCard ? knownIds.includes(activeCard.id) : false;
  const isReview = activeCard ? reviewIds.includes(activeCard.id) : false;

  const handleMarkAndAdvance = (action: 'known' | 'review') => {
    if (!activeCard) return;
    if (action === 'known') {
      if (!knownIds.includes(activeCard.id)) {
        // Fanfara po opanowaniu ostatniej fiszki, oklaski za każdą kolejną
        const allKnown = FLASHCARDS.every(
          (c) => c.id === activeCard.id || knownIds.includes(c.id)
        );
        celebrate(allKnown ? 'passed' : 'correct');
      } else {
        celebrate('correct');
      }
      onMarkKnown(activeCard.id);
    } else {
      celebrate('review');
      onMarkReview(activeCard.id);
    }
    if (deck.length > 1) {
      setFlipped(false);
      setCurrentIdx((prev) => (prev + 1) % deck.length);
    }
  };

  return (
    <div className="space-y-8">
      {/* Nagłówek */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Szybkie powtórki · {knownIds.length} z {FLASHCARDS.length} opanowanych ·{' '}
            {reviewIds.length} do powtórki
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Fiszki: definicje i wzory
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Kliknij kartę lub naciśnij Spację, aby sprawdzić definicję albo wzór. Strzałki lewo/prawo
            przełączają fiszki.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            Tasuj
          </button>
          {(knownIds.length > 0 || reviewIds.length > 0) && (
            <button
              type="button"
              onClick={onResetFlashcards}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Resetuj
            </button>
          )}
        </div>
      </div>

      {/* Filtry kategorii */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900"
          role="tablist"
          aria-label="Filtr fiszek"
        >
          {(
            [
              { id: 'all', label: `Wszystkie (${FLASHCARDS.length})` },
              {
                id: 'pojecie',
                label: `Pojęcia (${FLASHCARDS.filter((c) => c.category === 'pojecie').length})`,
              },
              {
                id: 'wzor',
                label: `Wzory (${FLASHCARDS.filter((c) => c.category === 'wzor').length})`,
              },
              {
                id: 'wycena',
                label: `Wycena (${FLASHCARDS.filter((c) => c.topic === 'Wycena').length})`,
              },
              {
                id: 'duration',
                label: `Duration (${FLASHCARDS.filter((c) => c.topic === 'Duration i wypukłość').length})`,
              },
              {
                id: 'floatery',
                label: `Floatery (${FLASHCARDS.filter((c) => c.topic === 'Floatery').length})`,
              },
              {
                id: 'spready',
                label: `Spready i opcje (${FLASHCARDS.filter((c) => c.topic === 'Spready i opcje wbudowane').length})`,
              },
              {
                id: 'knf',
                label: `Zadania KNF (${FLASHCARDS.filter((c) => c.topic === 'Zadania KNF').length})`,
              },
              { id: 'review', label: `Do powtórki (${reviewIds.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              onClick={() => handleFilterChange(item.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                filter === item.id
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {deck.length > 0 && (
          <p className="font-mono-num text-sm text-slate-600 dark:text-slate-400">
            Karta {safeIdx + 1} z {deck.length}
          </p>
        )}
      </div>

      {/* Karta fiszki */}
      {!activeCard ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-base font-medium text-slate-900 dark:text-slate-100">
            Brak fiszek w tej kategorii.
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Oznacz dowolną fiszkę jako „Do powtórki” albo wróć do wszystkich kart.
          </p>
          <button
            type="button"
            onClick={() => handleFilterChange('all')}
            className="mt-4 inline-flex h-10 items-center rounded-lg bg-sky-700 px-4 text-sm font-medium text-white hover:bg-sky-800 dark:bg-sky-600 dark:hover:bg-sky-500"
          >
            Pokaż wszystkie fiszki
          </button>
        </div>
      ) : (
        <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(300px,400px)] xl:items-start xl:gap-8">
        <div className="mx-auto w-full max-w-2xl space-y-5 xl:max-w-none">
          <div className="perspective-1000">
            <button
              type="button"
              onClick={() => setFlipped((v) => !v)}
              aria-label={
                flipped
                  ? 'Tył fiszki — kliknij, aby wrócić na przód'
                  : 'Przód fiszki — kliknij, aby zobaczyć odpowiedź'
              }
              className="group relative block min-h-[360px] w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 sm:min-h-[340px]"
            >
              <div
                className={`preserve-3d relative min-h-[360px] w-full transition-transform duration-300 sm:min-h-[340px] ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Przód */}
                <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-xl border border-slate-200 bg-white p-5 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      Przód · {activeCard.category === 'wzor' ? 'Wzór' : 'Pojęcie'} ·{' '}
                      {activeCard.topic}
                    </span>
                    {isKnown && (
                      <span className="font-medium text-emerald-700 dark:text-emerald-400">
                        Opanowana
                      </span>
                    )}
                    {isReview && !isKnown && (
                      <span className="font-medium text-amber-700 dark:text-amber-400">
                        Do powtórki
                      </span>
                    )}
                  </div>

                  <div className="my-auto py-5 text-center">
                    <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">
                      <RichMathText text={activeCard.front} />
                    </h2>
                    {activeCard.frontTex && (
                      <div className="mt-4 text-lg">
                        <MathTex tex={activeCard.frontTex} display />
                      </div>
                    )}
                  </div>

                  <p className="text-center text-xs text-slate-400 dark:text-slate-500">
                    Dotknij karty lub naciśnij Spację, aby odsłonić odpowiedź
                  </p>
                </div>

                {/* Tył */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-y-auto rounded-xl border border-sky-200 bg-slate-50 p-5 sm:p-8 dark:border-sky-900 dark:bg-slate-900">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      Odpowiedź · {activeCard.topic}
                      {activeCard.subpartRef ? ` · ${activeCard.subpartRef}` : ''}
                    </span>
                  </div>

                  <div className="my-auto space-y-3 py-4">
                    {activeCard.backTex && (
                      <div className="rounded-lg bg-white px-3 py-2.5 sm:px-4 sm:py-3 dark:bg-slate-950/70">
                        <MathTex tex={activeCard.backTex} display />
                      </div>
                    )}
                    <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200 sm:text-base">
                      <RichMathText text={activeCard.backText} />
                    </p>
                  </div>

                  <p className="text-center text-xs text-slate-400 dark:text-slate-500">
                    Dotknij, aby wrócić na przód
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* Kontrolki nawigacji i oceny */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="grid grid-cols-2 gap-2.5 sm:order-2 sm:flex sm:items-center">
              <button
                type="button"
                onClick={() => handleMarkAndAdvance('review')}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-4 text-sm font-medium text-amber-900 transition-colors hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200 dark:hover:bg-amber-950 whitespace-nowrap"
              >
                Do powtórki
              </button>
              <button
                type="button"
                onClick={() => handleMarkAndAdvance('known')}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-4 text-sm font-medium text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 whitespace-nowrap"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                Umiem
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:contents">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:order-1 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Poprzednia
              </button>

              <button
                type="button"
                onClick={goNext}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:order-3 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                Następna
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

          {/* Lista kart w talii – tylko na szerokich ekranach (komputer) */}
          <aside
            aria-label="Karty w talii"
            className="hidden rounded-xl border border-slate-200 bg-white p-4 xl:block dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="mb-3 px-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Karty w talii ({deck.length})
            </h2>
            <ol className="max-h-[560px] space-y-1 overflow-y-auto pr-1">
              {deck.map((card, idx) => {
                const known = knownIds.includes(card.id);
                const review = reviewIds.includes(card.id);
                const active = idx === safeIdx;
                return (
                  <li key={card.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentIdx(idx);
                        setFlipped(false);
                      }}
                      aria-current={active ? 'true' : undefined}
                      className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                        active
                          ? 'bg-sky-50 font-medium text-sky-900 dark:bg-sky-950/50 dark:text-sky-200'
                          : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="font-mono-num w-6 shrink-0 text-xs text-slate-400 dark:text-slate-500">
                        {idx + 1}
                      </span>
                      <span className="min-w-0 flex-1 truncate">
                        <RichMathText text={card.front} />
                      </span>
                      <span
                        aria-label={known ? 'Opanowana' : review ? 'Do powtórki' : 'Nowa'}
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          known
                            ? 'bg-emerald-600 dark:bg-emerald-500'
                            : review
                              ? 'bg-amber-500'
                              : 'bg-slate-200 dark:bg-slate-700'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ol>
          </aside>
        </div>
      )}
    </div>
  );
}

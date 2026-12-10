import { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { THEORY_TOPICS } from '../data/theory';
import { TabId } from '../types';
import { MathTex } from './MathTex';
import { RichMathText } from './RichMathText';

interface TheoryTabProps {
  completedTopicIds: number[];
  onToggleTopicComplete: (topicId: number) => void;
  onNavigateTab: (tab: TabId) => void;
}

export function TheoryTab({
  completedTopicIds,
  onToggleTopicComplete,
  onNavigateTab,
}: TheoryTabProps) {
  const [expandedIds, setExpandedIds] = useState<number[]>([THEORY_TOPICS[0].id]);

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = expandedIds.length === THEORY_TOPICS.length;

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(THEORY_TOPICS.map((t) => t.id));
    }
  };

  const completedCount = completedTopicIds.length;
  const progressPct = Math.round((completedCount / THEORY_TOPICS.length) * 100);

  return (
    <div className="space-y-8">
      {/* Nagłówek sekcji */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Materiał do nauki · Struktura terminowa stóp
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Krzywa dochodowości, stopy terminowe i stopa zwrotu
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {THEORY_TOPICS.length} zagadnień: stopy spot i bootstrapping, stopy terminowe, teorie struktury
            terminowej, wycena stopami spot, miary rentowności, całkowita stopa zwrotu, roll-down, ryzyko
            stopy procentowej, horyzont równy duration i obligacje w walucie obcej. Każdy temat ma krótkie wyprowadzenie
            lub przykład liczbowy. Zakładka zakłada znajomość zakładek Podstawy i Wycena. Oznaczaj
            przerobione tematy, aby śledzić postęp.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            {allExpanded ? 'Zwiń wszystkie' : 'Rozwiń wszystkie'}
          </button>
        </div>
      </div>

      {/* Pasek postępu i szybkie skróty */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-900 dark:text-slate-100">
              Postęp w teorii
            </span>
            <span className="font-mono-num text-slate-600 dark:text-slate-400">
              {completedCount} / {THEORY_TOPICS.length} tematów ({progressPct}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-sky-700 transition-all duration-300 dark:bg-sky-400"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-4 border-t border-slate-100 pt-3 text-sm sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onNavigateTab('wzory')}
            className="font-medium text-sky-700 hover:text-sky-800 hover:underline dark:text-sky-400 dark:hover:text-sky-300 whitespace-nowrap"
          >
            Przejdź do wzorów
          </button>
          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
            ·
          </span>
          <button
            type="button"
            onClick={() => onNavigateTab('zadanie')}
            className="font-medium text-sky-700 hover:text-sky-800 hover:underline dark:text-sky-400 dark:hover:text-sky-300 whitespace-nowrap"
          >
            Rozwiąż zadanie
          </button>
        </div>
      </div>

      {/* Lista 9 tematów (akordeon) */}
      <div className="wide-cards wide-cards-3 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        {THEORY_TOPICS.map((topic, idx) => {
          const isExpanded = expandedIds.includes(topic.id);
          const isCompleted = completedTopicIds.includes(topic.id);

          return (
            <section key={topic.id} aria-labelledby={`topic-heading-${topic.id}`}>
              <div className="flex items-start gap-3 p-5 sm:items-center sm:px-6">
                <button
                  type="button"
                  onClick={() => onToggleTopicComplete(topic.id)}
                  aria-pressed={isCompleted}
                  aria-label={
                    isCompleted
                      ? `Odznacz temat ${idx + 1}. ${topic.title} jako przerobiony`
                      : `Oznacz temat ${idx + 1}. ${topic.title} jako przerobiony`
                  }
                  className="-ml-2.5 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:mt-0"
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-md border transition-colors ${
                      isCompleted
                        ? 'border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-slate-950'
                        : 'border-slate-300 bg-white text-transparent hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:hover:border-slate-500'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleExpand(topic.id)}
                  aria-expanded={isExpanded}
                  className="flex flex-1 items-start justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600 sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono-num font-medium">
                        Temat {idx + 1} z {THEORY_TOPICS.length}
                      </span>
                      {topic.relatedParts && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{topic.relatedParts}</span>
                        </>
                      )}
                      {isCompleted && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-emerald-700 dark:text-emerald-400">
                            Przerobiony
                          </span>
                        </>
                      )}
                    </div>
                    <h2
                      id={`topic-heading-${topic.id}`}
                      className="text-base font-semibold text-slate-900 dark:text-slate-100 sm:text-lg"
                    >
                      {idx + 1}. {topic.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{topic.subtitle}</p>
                  </div>

                  <span className="mt-1 shrink-0 text-slate-400 dark:text-slate-500 sm:mt-0">
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-5 w-5" aria-hidden="true" />
                    )}
                  </span>
                </button>
              </div>

              {isExpanded && (
                <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-5 sm:px-6 sm:pl-15 dark:border-slate-800/80 dark:bg-slate-950/40">
                  <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[15px]">
                    {topic.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-600"
                        />
                        <span>
                          <RichMathText text={point} />
                        </span>
                      </li>
                    ))}
                  </ul>

                  {topic.derivation && (
                    <div className="mt-5 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                      <p className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {topic.derivation.title}
                      </p>
                      <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {topic.derivation.steps.map((step, sIdx) => (
                          <div key={sIdx} className="space-y-1.5">
                            {step.text && (
                              <p>
                                <RichMathText text={step.text} />
                              </p>
                            )}
                            {step.tex && (
                              <div className="overflow-x-auto">
                                <MathTex tex={step.tex} display />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Ilustracja kształtów krzywej dochodowości w temacie 2 */}
                  {topic.id === 2 && (
                    <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-3 dark:border-slate-800">
                      {[
                        {
                          name: 'Krzywa rosnąca (normalna)',
                          desc: 's₁ < s₂ < s₃ (w zadaniu: 6%, 7%, 8%)',
                          path: 'M 12 42 Q 48 34 88 12',
                        },
                        {
                          name: 'Krzywa płaska',
                          desc: 's₁ = s₂ = s₃ (stopy stałe dla terminów)',
                          path: 'M 12 28 L 88 28',
                        },
                        {
                          name: 'Krzywa odwrócona',
                          desc: 's₁ > s₂ > s₃ (rynek oczekuje spadku stóp)',
                          path: 'M 12 14 Q 48 22 88 42',
                        },
                      ].map((shape) => (
                        <div
                          key={shape.name}
                          className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                        >
                          <svg
                            viewBox="0 0 100 52"
                            className="mb-2 h-12 w-full"
                            role="img"
                            aria-label={shape.name}
                          >
                            <line
                              x1="10"
                              y1="46"
                              x2="92"
                              y2="46"
                              className="stroke-slate-300 dark:stroke-slate-700"
                              strokeWidth="1"
                            />
                            <line
                              x1="10"
                              y1="8"
                              x2="10"
                              y2="46"
                              className="stroke-slate-300 dark:stroke-slate-700"
                              strokeWidth="1"
                            />
                            <path
                              d={shape.path}
                              fill="none"
                              className="stroke-sky-700 dark:stroke-sky-400"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                            />
                          </svg>
                          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            {shape.name}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            <RichMathText text={shape.desc} />
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        W skrócie:{' '}
                      </span>
                      <RichMathText text={topic.keyTakeaway} />
                    </p>
                    <button
                      type="button"
                      onClick={() => onToggleTopicComplete(topic.id)}
                      className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isCompleted
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-950'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      {isCompleted ? 'Przerobiony' : 'Oznacz jako przerobiony'}
                    </button>
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

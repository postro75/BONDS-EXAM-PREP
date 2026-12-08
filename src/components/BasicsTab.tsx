import { Fragment, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { BASICS_SECTIONS } from '../data/basics';
import { TabId } from '../types';
import { TAB_LABELS } from '../data/navigation';
import { MathTex } from './MathTex';

interface BasicsTabProps {
  onNavigateTab: (tab: TabId) => void;
}

/** Tekst z wstawkami $...$ składanymi jako wzory. */
function InlineMath({ text }: { text: string }) {
  const parts = text.split('$');
  return (
    <>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <MathTex key={idx} tex={part} className="inline-block max-w-full align-baseline" />
        ) : (
          <Fragment key={idx}>{part}</Fragment>
        )
      )}
    </>
  );
}


export function BasicsTab({ onNavigateTab }: BasicsTabProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>([BASICS_SECTIONS[0].id]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = expandedIds.length === BASICS_SECTIONS.length;

  return (
    <div className="space-y-8">
      {/* Nagłówek sekcji */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Fundamenty · Przed tematami egzaminacyjnymi
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Obligacje – podstawy
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Krótkie wprowadzenie: definicje, rodzaje obligacji, kupon, wycena, rentowność do wykupu,
            zależność cena–rentowność, duration, wypukłość i ryzyka. Szczegóły i przykłady liczbowe są
            w zakładkach Wycena oraz Duration i immunizacja.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() =>
              setExpandedIds(allExpanded ? [] : BASICS_SECTIONS.map((s) => s.id))
            }
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            {allExpanded ? 'Zwiń wszystkie' : 'Rozwiń wszystkie'}
          </button>
        </div>
      </div>

      {/* Lista sekcji (akordeon) */}
      <div className="wide-cards wide-cards-3 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        {BASICS_SECTIONS.map((section, index) => {
          const isExpanded = expandedIds.includes(section.id);

          return (
            <section key={section.id} aria-labelledby={`basics-heading-${section.id}`}>
              <button
                type="button"
                onClick={() => toggleExpand(section.id)}
                aria-expanded={isExpanded}
                className="flex w-full items-start justify-between gap-4 p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-sky-600 sm:items-center sm:px-6"
              >
                <div className="space-y-1">
                  <div className="text-xs font-mono-num font-medium text-slate-500 dark:text-slate-400">
                    Sekcja {index + 1} z {BASICS_SECTIONS.length}
                  </div>
                  <h2
                    id={`basics-heading-${section.id}`}
                    className="text-base font-semibold text-slate-900 dark:text-slate-100 sm:text-lg"
                  >
                    {index + 1}. {section.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{section.subtitle}</p>
                </div>
                <span className="mt-1 shrink-0 text-slate-400 dark:text-slate-500 sm:mt-0">
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-5 w-5" aria-hidden="true" />
                  )}
                </span>
              </button>

              {isExpanded && (
                <div className="space-y-5 border-t border-slate-100 bg-slate-50/70 px-5 py-5 sm:px-6 dark:border-slate-800/80 dark:bg-slate-950/40">
                  <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[15px]">
                    {section.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-600"
                        />
                        <span>
                          <InlineMath text={point} />
                        </span>
                      </li>
                    ))}
                  </ul>

                  {section.formulas && section.formulas.length > 0 && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {section.formulas.map((formula, idx) => (
                        <div
                          key={idx}
                          className="min-w-0 rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
                        >
                          {formula.label && (
                            <p className="mb-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                              {formula.label}
                            </p>
                          )}
                          <MathTex tex={formula.tex} display />
                          {formula.note && (
                            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                              {formula.note}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {section.example && (
                    <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-4 dark:border-sky-900/60 dark:bg-sky-950/30">
                      <p className="mb-2 text-xs font-semibold text-sky-800 dark:text-sky-300">
                        {section.example.title}
                      </p>
                      <ul className="space-y-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {section.example.lines.map((line, idx) => (
                          <li key={idx}>
                            <InlineMath text={line} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <p className="border-t border-slate-200 pt-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      W skrócie:{' '}
                    </span>
                    {section.keyTakeaway}
                  </p>

                  {section.seeAlso && (
                    <button
                      type="button"
                      onClick={() => {
                        onNavigateTab(section.seeAlso!);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-sm font-medium text-sky-700 hover:text-sky-800 hover:underline dark:text-sky-400 dark:hover:text-sky-300"
                    >
                      Szczegóły i przykłady liczbowe: zakładka {TAB_LABELS[section.seeAlso]} →
                    </button>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-4 text-sm">
        <button
          type="button"
          onClick={() => onNavigateTab('wycena')}
          className="font-medium text-sky-700 hover:text-sky-800 hover:underline dark:text-sky-400 dark:hover:text-sky-300"
        >
          Dalej: wycena obligacji
        </button>
        <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
        <button
          type="button"
          onClick={() => onNavigateTab('kalkulator')}
          className="font-medium text-sky-700 hover:text-sky-800 hover:underline dark:text-sky-400 dark:hover:text-sky-300"
        >
          Sprawdź w kalkulatorze
        </button>
      </div>
    </div>
  );
}

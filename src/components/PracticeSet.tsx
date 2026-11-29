import { Fragment, ReactNode, useState } from 'react';
import { CheckCircle2, ExternalLink, Eye, EyeOff } from 'lucide-react';
import { MathTex } from './MathTex';
import {
  PRACTICE_EXERCISES,
  PRACTICE_SECTIONS,
  PracticeExercise,
  PracticeSection,
} from '../data/practiceSet';

/** Tekst z wstawkami TeX zapisanymi jako $...$ */
function InlineTex({ text }: { text: string }) {
  const parts = text.split('$');
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <MathTex key={i} tex={part} /> : <Fragment key={i}>{part}</Fragment>
      )}
    </>
  );
}

const CARD =
  'rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900';

const DEFAULT_INTRO = (
  <>
    Rozwiąż każde zadanie na kartce, a potem odsłoń rozwiązanie krok po kroku. Zadania 7–11
    korzystają z obligacji z zadania 1. Wypukłość liczona w konwencji{' '}
    <MathTex tex="\tfrac{\Delta P}{P} \approx -D_{Mod}\,\Delta y + \tfrac{1}{2}\,C\,(\Delta y)^2" />.
  </>
);

interface PracticeSetProps {
  exercises?: readonly PracticeExercise[];
  sections?: readonly PracticeSection[];
  eyebrow?: string;
  heading?: string;
  intro?: ReactNode;
}

/** Zestaw zadań z rozwiązaniami krok po kroku (domyślnie: Podstawy · Wycena · Duration). */
export function PracticeSet({
  exercises = PRACTICE_EXERCISES,
  sections = PRACTICE_SECTIONS,
  eyebrow,
  heading = 'Podstawy, wycena, duration i wypukłość',
  intro = DEFAULT_INTRO,
}: PracticeSetProps) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const allRevealed = exercises.every((ex) => revealed[ex.id]);

  const toggle = (id: string) => setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleAll = () => {
    const next = !allRevealed;
    setRevealed(Object.fromEntries(exercises.map((ex) => [ex.id, next])));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {eyebrow ?? `Zestaw zadań · ${exercises.length} zadań obliczeniowych`}
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            {heading}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {intro}
          </p>
        </div>
        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
        >
          {allRevealed ? (
            <>
              <EyeOff className="h-4 w-4" aria-hidden="true" />
              Ukryj wszystkie rozwiązania
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" aria-hidden="true" />
              Pokaż wszystkie rozwiązania
            </>
          )}
        </button>
      </div>

      {sections.map((section) => (
        <section key={section} aria-label={section} className="wide-grid wide-grid-3 space-y-5">
          <h2 className="wide-span text-lg font-semibold text-slate-900 dark:text-slate-100">{section}</h2>
          {exercises.filter((ex) => ex.section === section).map((ex) => {
            const open = !!revealed[ex.id];
            return (
              <article key={ex.id} className={CARD}>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 space-y-1.5">
                    <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-slate-100 sm:text-lg">
                      {ex.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[15px]">
                      <InlineTex text={ex.statement} />
                    </p>
                    {ex.source && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Źródło:{' '}
                        <a
                          href={ex.source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-sky-700 underline-offset-2 hover:underline dark:text-sky-400"
                        >
                          {ex.source.label}
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => toggle(ex.id)}
                    aria-expanded={open}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 text-sm font-medium text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:h-10 sm:w-auto dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap shrink-0"
                  >
                    {open ? (
                      <>
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                        Ukryj rozwiązanie
                      </>
                    ) : (
                      <>
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        Pokaż rozwiązanie
                      </>
                    )}
                  </button>
                </div>

                {open && (
                  <div className="mt-5 space-y-3 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                    {ex.steps.map((step, i) => (
                      <div key={i} className="space-y-1">
                        {step.text && (
                          <p>
                            <InlineTex text={step.text} />
                          </p>
                        )}
                        {step.tex && <MathTex tex={step.tex} display />}
                      </div>
                    ))}
                    <p className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 font-medium text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Wynik: {ex.result}</span>
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      ))}

      <section aria-labelledby="practice-summary-heading" className={CARD}>
        <h2
          id="practice-summary-heading"
          className="text-base font-semibold text-slate-900 dark:text-slate-100"
        >
          Zestawienie wyników
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              <tr>
                <th scope="col" className="py-2 pr-4">
                  Zadanie
                </th>
                <th scope="col" className="py-2">
                  Wynik
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {exercises.map((ex) => (
                <tr key={ex.id}>
                  <td className="py-2 pr-4 align-top text-slate-800 dark:text-slate-200">
                    {ex.title.split(' · ')[0]}
                  </td>
                  <td className="py-2 font-mono-num text-slate-900 dark:text-slate-100">
                    {revealed[ex.id] ? ex.result : '•••'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Wynik w tabeli pojawia się po odsłonięciu rozwiązania danego zadania.
        </p>
      </section>
    </div>
  );
}

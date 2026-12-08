import { Fragment, ReactNode, useId, useState } from 'react';
import { CheckCircle2, ChevronRight, ExternalLink, Eye, EyeOff, XCircle } from 'lucide-react';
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

/** Liczba z polskim lub angielskim separatorem dziesiętnym, z pominięciem spacji, % i „zł”.
 *  Minus typograficzny (−, –) to zwykły minus; przy przecinku kropki są separatorem tysięcy. */
function parseAnswer(raw: string): number {
  let cleaned = raw.replace(/\s|zł|%/g, '').replace(/[−–]/g, '-');
  if (cleaned.includes(',')) cleaned = cleaned.replace(/\./g, '').replace(',', '.');
  return cleaned === '' ? NaN : Number(cleaned);
}

/** Margines na błąd zmiennoprzecinkowy, żeby wynik dokładnie na granicy tolerancji przechodził. */
const EPS = 1e-9;

/** Pole do wpisania własnego wyniku i porównania z rozwiązaniem (z tolerancją). */
function AnswerCheck({ check }: { check: NonNullable<PracticeExercise['check']> }) {
  const [value, setValue] = useState('');
  const [verdict, setVerdict] = useState<'ok' | 'bad' | 'nan' | null>(null);
  const inputId = useId();
  const submit = () => {
    const v = parseAnswer(value);
    if (Number.isNaN(v)) return setVerdict('nan');
    setVerdict(Math.abs(v - check.value) <= check.tol + EPS ? 'ok' : 'bad');
  };
  return (
    <div className="mt-4 rounded-lg bg-slate-50 p-3.5 dark:bg-slate-950/60">
      <label htmlFor={inputId} className="block text-xs font-medium text-slate-600 dark:text-slate-400">
        Sprawdź swój wynik: {check.label}
      </label>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <input
          id={inputId}
          type="text"
          // klawiatura „decimal” na iOS nie ma minusa
          inputMode={check.value < 0 ? 'text' : 'decimal'}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setVerdict(null);
          }}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="np. 123,45"
          className="h-9 w-36 rounded-lg border border-slate-300 bg-white px-3 font-mono-num text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        />
        <button
          type="button"
          onClick={submit}
          className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Sprawdź
        </button>
        <span role="status" aria-live="polite" className="inline-flex items-center">
          {verdict === 'ok' && (
            <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Zgadza się
            </span>
          )}
          {verdict === 'bad' && (
            <span className="inline-flex items-center gap-1 text-sm font-medium text-rose-700 dark:text-rose-400">
              <XCircle className="h-4 w-4" aria-hidden="true" /> Nie zgadza się – odsłoń kolejny krok
            </span>
          )}
          {verdict === 'nan' && (
            <span className="text-sm text-slate-600 dark:text-slate-400">Wpisz liczbę</span>
          )}
        </span>
      </div>
    </div>
  );
}

const CARD =
  'rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900';

const DEFAULT_INTRO = (
  <>
    Rozwiąż każde zadanie na kartce, a potem odsłoń rozwiązanie krok po kroku. Zadania 7–11
    korzystają z obligacji z zadania 1. Wypukłość liczona w konwencji{' '}
    <MathTex tex="\tfrac{\Delta P}{P} \approx -D_{Mod}\,\Delta y + \tfrac{1}{2}\,Conv\,(\Delta y)^2" />.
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
  /** Liczba odsłoniętych kroków każdego zadania; pełne rozwiązanie = wszystkie kroki. */
  const [shownSteps, setShownSteps] = useState<Record<string, number>>({});
  const isFull = (ex: PracticeExercise) => (shownSteps[ex.id] ?? 0) >= ex.steps.length;
  const revealed = Object.fromEntries(exercises.map((ex) => [ex.id, isFull(ex)]));
  const allRevealed = exercises.every(isFull);

  const toggle = (ex: PracticeExercise) =>
    setShownSteps((prev) => ({ ...prev, [ex.id]: isFull(ex) ? 0 : ex.steps.length }));
  const nextStep = (ex: PracticeExercise) =>
    setShownSteps((prev) => ({ ...prev, [ex.id]: Math.min((prev[ex.id] ?? 0) + 1, ex.steps.length) }));
  const toggleAll = () => {
    const next = !allRevealed;
    setShownSteps(Object.fromEntries(exercises.map((ex) => [ex.id, next ? ex.steps.length : 0])));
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
            const open = isFull(ex);
            const shown = shownSteps[ex.id] ?? 0;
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
                  <div className="flex shrink-0 flex-col gap-2 sm:items-end">
                  {!open && (
                    <button
                      type="button"
                      onClick={() => nextStep(ex)}
                      className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:w-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      {shown === 0 ? 'Podpowiedź: pierwszy krok' : `Następny krok (${shown}/${ex.steps.length})`}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => toggle(ex)}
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
                        Pokaż całe rozwiązanie
                      </>
                    )}
                  </button>
                  </div>
                </div>

                {ex.check && !open && <AnswerCheck check={ex.check} />}

                {shown > 0 && (
                  <div className="mt-5 space-y-3 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                    {ex.steps.slice(0, shown).map((step, i) => (
                      <div key={i} className="space-y-1">
                        {step.text && (
                          <p>
                            <InlineTex text={step.text} />
                          </p>
                        )}
                        {step.tex && <MathTex tex={step.tex} display />}
                      </div>
                    ))}
                    {open && (
                    <p className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 font-medium text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Wynik: {ex.result}</span>
                    </p>
                    )}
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

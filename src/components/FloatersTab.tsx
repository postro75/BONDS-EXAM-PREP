import { ExternalLink, Layers, ListChecks, PenLine } from 'lucide-react';
import { FL_KNF_2009_III, FL_KNF_2016_I, FL_SECTIONS, FL_SUMMARY_ROWS } from '../data/floaters';
import { FLOATER_EXERCISES } from '../data/floatersSet';
import { QUIZ_QUESTIONS_FLOATERS } from '../data/questionsFloaters';
import { FLASHCARDS } from '../data/flashcards';
import { TabId } from '../types';
import { SectionCard } from './DurationConvexityTab';
import { MathTex } from './MathTex';

interface FloatersTabProps {
  /** Przejście do zakładki z wybranym zestawem „Floatery” */
  onOpenFloaterPractice: (tab: TabId) => void;
}

const FLOATER_CARD_COUNT = FLASHCARDS.filter((c) => c.topic === 'Floatery').length;

export function FloatersTab({ onOpenFloaterPractice }: FloatersTabProps) {
  const practiceLinks: { tab: TabId; label: string; detail: string; Icon: typeof PenLine }[] = [
    {
      tab: 'zadanie',
      label: 'Zadania',
      detail: `${FLOATER_EXERCISES.length} zadań z rozwiązaniami krok po kroku`,
      Icon: PenLine,
    },
    {
      tab: 'test',
      label: 'Test',
      detail: `Pula ${QUIZ_QUESTIONS_FLOATERS.length} pytań jednokrotnego wyboru`,
      Icon: ListChecks,
    },
    {
      tab: 'fiszki',
      label: 'Fiszki',
      detail: `${FLOATER_CARD_COUNT} fiszek: pojęcia i wzory`,
      Icon: Layers,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-1.5 border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Obligacje o zmiennym oprocentowaniu i z opcjami · Egzamin na doradcę inwestycyjnego
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          Floatery i opcje wbudowane
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          Jak wycenić floater w dniu resetu i między resetami, dlaczego ma małe duration, co się
          dzieje, gdy rynek wymaga innej marży, jak działają cap, floor i inverse floater oraz jak
          rozłożyć obligację zamienną na obligację i opcje. Na końcu: spread, OAS oraz obligacje
          callable i putable. Przykłady pochodzą z zadań KNF i są przeliczone numerycznie.
        </p>
      </div>

      {/* Ćwiczenia do tej części */}
      <section
        aria-label="Ćwiczenia z floaterów"
        className="grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        {practiceLinks.map(({ tab, label, detail, Icon }) => (
          <button
            key={tab}
            type="button"
            onClick={() => onOpenFloaterPractice(tab)}
            className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-sky-300 hover:bg-sky-50/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-800 dark:hover:bg-sky-950/30"
          >
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-sky-700 dark:text-sky-400" aria-hidden="true" />
            <span className="space-y-0.5">
              <span className="block text-sm font-semibold text-slate-900 group-hover:text-sky-800 dark:text-slate-100 dark:group-hover:text-sky-300">
                {label}: Floatery
              </span>
              <span className="block text-xs text-slate-500 dark:text-slate-400">{detail}</span>
            </span>
          </button>
        ))}
      </section>

      {/* Spis treści */}
      <nav
        aria-label="Spis sekcji"
        className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
      >
        {FL_SECTIONS.map((s, i) => (
          <a
            key={s.id}
            href={`#fl-${s.id}`}
            className="rounded-md bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-sky-100 hover:text-sky-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-sky-900/50 dark:hover:text-sky-200"
          >
            {i + 1}. {s.title}
          </a>
        ))}
      </nav>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Najważniejsza własność
          </h2>
          <p className="mb-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            W dniu resetu floater bez ryzyka kredytowego jest wart nominał. Między resetami
            dyskontujemy nominał i znany kupon o czas do najbliższego resetu.
          </p>
          <MathTex
            tex="P(\text{reset}) = N, \qquad P = \dfrac{N + C_{ustalony}}{(1 + r)^{\tau}}"
            display
            className="text-sm"
          />
          <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Zadania źródłowe (arkusze KNF, PDF):{' '}
            <a
              href={FL_KNF_2016_I}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 text-sky-700 underline-offset-2 hover:underline dark:text-sky-400"
            >
              I etap, 20.03.2016
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            {' · '}
            <a
              href={FL_KNF_2009_III}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 text-sky-700 underline-offset-2 hover:underline dark:text-sky-400"
            >
              III etap, 16.08.2009
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Wyniki w skrócie
          </h2>
          <table className="w-full text-sm">
            <tbody>
              {FL_SUMMARY_ROWS.map((row) => (
                <tr
                  key={row.measure}
                  className="border-b border-slate-100 last:border-b-0 dark:border-slate-800/80"
                >
                  <td className="py-1.5 pr-3 text-slate-700 dark:text-slate-300">{row.measure}</td>
                  <td className="py-1.5 pr-3">
                    <MathTex tex={row.tex} />
                  </td>
                  <td className="font-mono-num py-1.5 text-right font-medium text-slate-900 dark:text-slate-100">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="wide-grid-late space-y-6">
        {FL_SECTIONS.map((section, index) => (
          <SectionCard key={section.id} section={section} index={index} anchorPrefix="fl" />
        ))}
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { BookOpen, ClipboardList, Lightbulb } from 'lucide-react';
import examSource from '../content/egzaminyKnfObligacje.md?raw';
import { ExamPart, parseExamFile } from '../utils/markdownMath';

/** Metadane wyświetlane na kartach wyboru (kolejność = kolejność w pliku). */
const EXAM_META: readonly { date: string; label: string; topic: string }[] = [
  {
    date: 'marzec 2004',
    label: 'Zadanie 2',
    topic: 'Spot i forward, duration, wypukłość, sztanga vs pocisk',
  },
  {
    date: '12.12.2010',
    label: 'Zadanie 4',
    topic: 'Cena, stopa zwrotu w horyzoncie, optymalny horyzont',
  },
  {
    date: 'maj 2011',
    label: 'Zadanie 4',
    topic: 'Immunizacja zobowiązań, warunki Redingtona',
  },
  {
    date: '18.12.2011',
    label: 'Zadanie 4',
    topic: 'Bootstrapping, obligacje EUR/USD, OAS i opcja put',
  },
];

const PART_LABELS: Record<ExamPart['key'], { label: string; icon: typeof BookOpen }> = {
  tresc: { label: 'Treść', icon: ClipboardList },
  rozwiazanie: { label: 'Rozwiązanie', icon: Lightbulb },
  instrukcja: { label: 'Instrukcja krok po kroku', icon: BookOpen },
};

export function ExamsTab() {
  const tasks = useMemo(() => parseExamFile(examSource), []);
  const [taskIdx, setTaskIdx] = useState(0);
  const [partKey, setPartKey] = useState<ExamPart['key']>('tresc');

  const task = tasks[taskIdx];
  const part = task.parts.find((p) => p.key === partKey) ?? task.parts[0];

  const selectTask = (idx: number) => {
    setTaskIdx(idx);
    setPartKey('tresc');
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Materiał szkoleniowy · Egzamin KNF na doradcę inwestycyjnego, II etap
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          Zadania egzaminacyjne o obligacjach
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          Cztery zadania z egzaminów II etapu (2004–2011) o obligacjach i ich wycenie. Przy każdym:
          treść zadania, pełne rozwiązanie z wynikami oraz instrukcja krok po kroku z numerowanymi
          wzorami. Najpierw spróbuj rozwiązać zadanie samodzielnie, potem porównaj wynik.
        </p>
      </div>

      {/* Wybór zadania */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4" role="group" aria-label="Wybór zadania">
        {tasks.map((t, idx) => {
          const meta = EXAM_META[idx];
          const active = idx === taskIdx;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => selectTask(idx)}
              aria-pressed={active}
              className={`rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                active
                  ? 'border-sky-700 bg-sky-50 dark:border-sky-500 dark:bg-sky-950/40'
                  : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800'
              }`}
            >
              <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                {meta?.date ?? ''} · {meta?.label ?? ''}
              </span>
              <span
                className={`mt-1 block text-sm font-semibold ${
                  active ? 'text-sky-800 dark:text-sky-300' : 'text-slate-900 dark:text-slate-100'
                }`}
              >
                {meta?.topic ?? t.title}
              </span>
            </button>
          );
        })}
      </div>

      <section
        aria-labelledby="exam-heading"
        className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mb-4 flex flex-col gap-3 border-b border-slate-100 pb-4 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
          <h2 id="exam-heading" className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            {task.title.replace(/^\d+\.\s*/, '')}
          </h2>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Część zadania">
            {task.parts.map((p) => {
              const { label, icon: Icon } = PART_LABELS[p.key];
              const active = p.key === part.key;
              return (
                <button
                  key={p.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPartKey(p.key)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium transition-colors ${
                    active
                      ? 'border-sky-700 bg-sky-700 text-white dark:border-sky-500 dark:bg-sky-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <article
          role="tabpanel"
          className="knf-prose"
          // Treść pochodzi z pliku Markdown w repozytorium, renderowana KaTeX-em
          dangerouslySetInnerHTML={{ __html: part.html }}
        />

        <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          {part.key === 'tresc' ? (
            <button
              type="button"
              onClick={() => setPartKey('rozwiazanie')}
              className="text-sm font-medium text-sky-700 hover:underline dark:text-sky-400"
            >
              Pokaż rozwiązanie →
            </button>
          ) : (
            <span />
          )}
          {taskIdx < tasks.length - 1 && (
            <button
              type="button"
              onClick={() => {
                selectTask(taskIdx + 1);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 hover:underline dark:text-slate-400 dark:hover:text-slate-100"
            >
              Następne zadanie →
            </button>
          )}
        </div>
      </section>

      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Treść zadań przepisana z arkuszy egzaminacyjnych KNF (polecenia zredagowane w formie
        „Oblicz…”). KNF nie publikuje oficjalnych rozwiązań – rozwiązania są autorskie, wyniki
        przeliczone numerycznie. Tam, gdzie treść dopuszcza różne założenia, podano wariant główny i
        alternatywny.
      </p>
    </div>
  );
}

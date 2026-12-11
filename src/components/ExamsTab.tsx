import { useMemo, useState } from 'react';
import { BookOpen, ClipboardList, Download, GraduationCap, Lightbulb } from 'lucide-react';
import examSource from '../content/egzaminyKnfObligacje.md?raw';
import overviewSource from '../content/przegladZadanKnf.md?raw';
import { ExamPart, parseExamFile, renderMarkdownWithMath } from '../utils/markdownMath';
import type { TabId } from '../types';
import { EXAM_SOLUTIONS_PDF, EXAM_THEORY, EXAM_THEORY_PDF, LECTURE_PPTX, OVERVIEW_PDF, THEORY_MAP } from '../data/examTheory';
import { TAB_LABELS } from '../data/navigation';
import { MathTex } from './MathTex';

/** Metadane wyświetlane na kartach wyboru (kolejność = kolejność w pliku). */
const EXAM_META: readonly { date: string; label: string; topic: string }[] = [
  {
    date: 'marzec 2004',
    label: 'Zadanie 2',
    topic: 'Spot i forward, duration, wypukłość, barbell vs bullet',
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

type PartKey = ExamPart['key'] | 'teoria';

const MAP_COLUMNS = ['2004', '2010', '2011-05', '2011-12'] as const;

function TabLinks({ tabs, onNavigateTab }: { tabs: TabId[]; onNavigateTab?: (tab: TabId) => void }) {
  return (
    <span className="flex flex-wrap gap-1.5">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => {
            onNavigateTab?.(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-800 hover:bg-sky-100 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300 dark:hover:bg-sky-900/40"
        >
          {TAB_LABELS[tab]} →
        </button>
      ))}
    </span>
  );
}

function ExamTheoryPanel({ idx, onNavigateTab }: { idx: number; onNavigateTab?: (tab: TabId) => void }) {
  const theory = EXAM_THEORY[idx];
  if (!theory) return null;
  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        Teoria potrzebna do tego zadania: kluczowe wzory, kolejność kroków i miejsca na stronie, w
        których dany temat jest omówiony z przykładami. Numery wzorów odpowiadają materiałowi PDF.
      </p>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {theory.keyFormulas.map((f) => (
          <div key={f.label} className="rounded-lg bg-slate-50 px-4 py-3.5 dark:bg-slate-950/60">
            <p className="mb-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">{f.label}</p>
            <MathTex tex={f.tex} display />
          </div>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <th className="py-2 pr-3 font-medium">Punkt</th>
              <th className="py-2 pr-3 font-medium">Kroki</th>
              <th className="py-2 pr-3 font-medium">Wzory (PDF)</th>
              <th className="py-2 font-medium">Teoria na stronie</th>
            </tr>
          </thead>
          <tbody>
            {theory.steps.map((s) => (
              <tr key={s.punkt} className="border-b border-slate-100 align-top dark:border-slate-800">
                <td className="py-2.5 pr-3 font-mono-num font-semibold text-slate-900 dark:text-slate-100">{s.punkt}</td>
                <td className="py-2.5 pr-3 text-slate-700 dark:text-slate-300">{s.kroki}</td>
                <td className="whitespace-nowrap py-2.5 pr-3 font-mono-num text-slate-600 dark:text-slate-400">{s.wzory}</td>
                <td className="py-2.5"><TabLinks tabs={s.tabs} onNavigateTab={onNavigateTab} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OverviewSection() {
  const html = useMemo(() => renderMarkdownWithMath(overviewSource), []);
  return (
    <details className="group rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <summary className="flex cursor-pointer list-none flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between">
        <span>
          <span className="block text-base font-semibold text-slate-900 dark:text-slate-100">
            Przegląd zadań: co je łączy, co wyróżnia, gdzie jest trudniej
          </span>
          <span className="text-sm text-slate-600 dark:text-slate-400">
            Ogólny opis czterech zadań przed rozpoczęciem nauki
          </span>
        </span>
        <span className="text-sm font-medium text-sky-700 group-open:hidden dark:text-sky-400">Pokaż przegląd ↓</span>
        <span className="hidden text-sm font-medium text-sky-700 group-open:inline dark:text-sky-400">Ukryj przegląd ↑</span>
      </summary>
      <div className="space-y-4 border-t border-slate-100 p-5 dark:border-slate-800">
        <a
          href={`${import.meta.env.BASE_URL}${OVERVIEW_PDF}`}
          download
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-sky-700 bg-sky-700 px-3 text-sm font-medium text-white hover:bg-sky-800 dark:border-sky-500 dark:bg-sky-600"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Pobierz PDF: przegląd zadań
        </a>
        <article
          className="knf-prose knf-prose-wrap"
          // Treść pochodzi z pliku Markdown w repozytorium, renderowana KaTeX-em
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </details>
  );
}

function TheoryMapSection({ onNavigateTab }: { onNavigateTab?: (tab: TabId) => void }) {
  const pdfUrl = `${import.meta.env.BASE_URL}${EXAM_THEORY_PDF}`;
  return (
    <details className="group rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <summary className="flex cursor-pointer list-none flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between">
        <span>
          <span className="block text-base font-semibold text-slate-900 dark:text-slate-100">
            Teoria do zadań: mapa temat → zadanie
          </span>
          <span className="text-sm text-slate-600 dark:text-slate-400">
            Które tematy są potrzebne do których zadań i gdzie je znaleźć na stronie
          </span>
        </span>
        <span className="text-sm font-medium text-sky-700 group-open:hidden dark:text-sky-400">Pokaż mapę ↓</span>
        <span className="hidden text-sm font-medium text-sky-700 group-open:inline dark:text-sky-400">Ukryj mapę ↑</span>
      </summary>
      <div className="space-y-4 border-t border-slate-100 p-5 dark:border-slate-800">
        <a
          href={pdfUrl}
          download
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-sky-700 bg-sky-700 px-3 text-sm font-medium text-white hover:bg-sky-800 dark:border-sky-500 dark:bg-sky-600"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Materiał teoretyczny (PDF, 23 rozdziały, wzory 1–70)
        </a>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          ● – temat potrzebny do obliczeń, ○ – do interpretacji lub uzasadnienia.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <th className="py-2 pr-3 font-medium">Rozdz.</th>
                <th className="py-2 pr-3 font-medium">Temat</th>
                {MAP_COLUMNS.map((c) => (
                  <th key={c} className="px-2 py-2 text-center font-medium">{c}</th>
                ))}
                <th className="py-2 pl-3 font-medium">Na stronie</th>
              </tr>
            </thead>
            <tbody>
              {THEORY_MAP.map((row) => (
                <tr key={row.chapter} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-2 pr-3 font-mono-num text-slate-500 dark:text-slate-400">{row.chapter}</td>
                  <td className="py-2 pr-3 text-slate-800 dark:text-slate-200">{row.topic}</td>
                  {row.needs.map((n, i) => (
                    <td key={i} className="px-2 py-2 text-center text-sky-700 dark:text-sky-400">{n}</td>
                  ))}
                  <td className="py-2 pl-3"><TabLinks tabs={[row.tab]} onNavigateTab={onNavigateTab} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </details>
  );
}

export function ExamsTab({ onNavigateTab }: { onNavigateTab?: (tab: TabId) => void }) {
  const tasks = useMemo(() => parseExamFile(examSource), []);
  const [taskIdx, setTaskIdx] = useState(0);
  const [partKey, setPartKey] = useState<PartKey>('tresc');

  const task = tasks[taskIdx];
  const part = task.parts.find((p) => p.key === partKey) ?? task.parts[0];
  const showTheory = partKey === 'teoria';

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
          wzorami, a w części „Teoria do zadania” kluczowe wzory i odnośniki do teorii na stronie.
          Najpierw spróbuj rozwiązać zadanie samodzielnie, potem porównaj wynik.
        </p>
        <a
          href={`${import.meta.env.BASE_URL}${EXAM_SOLUTIONS_PDF}`}
          download
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-sky-700 bg-sky-700 px-3 text-sm font-medium text-white hover:bg-sky-800 dark:border-sky-500 dark:bg-sky-600"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Pobierz PDF: 4 zadania z rozwiązaniami (23 s.)
        </a>
        <a
          href={`${import.meta.env.BASE_URL}${LECTURE_PPTX}`}
          download
          className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-lg border border-sky-700 bg-white px-3 text-sm font-medium text-sky-800 hover:bg-sky-50 dark:border-sky-500 dark:bg-slate-900 dark:text-sky-300 dark:hover:bg-slate-800"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Pobierz PPTX: wykład „Wycena obligacji” v13 (96 slajdów, 2,9 MB)
        </a>
      </div>

      <OverviewSection />

      <TheoryMapSection onNavigateTab={onNavigateTab} />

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
              const active = !showTheory && p.key === part.key;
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
            <button
              type="button"
              role="tab"
              aria-selected={showTheory}
              onClick={() => setPartKey('teoria')}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-sm font-medium transition-colors ${
                showTheory
                  ? 'border-sky-700 bg-sky-700 text-white dark:border-sky-500 dark:bg-sky-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
              Teoria do zadania
            </button>
          </div>
        </div>

        {showTheory ? (
          <div role="tabpanel">
            <ExamTheoryPanel idx={taskIdx} onNavigateTab={onNavigateTab} />
          </div>
        ) : (
          <article
            role="tabpanel"
            className="knf-prose"
            // Treść pochodzi z pliku Markdown w repozytorium, renderowana KaTeX-em
            dangerouslySetInnerHTML={{ __html: part.html }}
          />
        )}

        <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          {!showTheory && part.key === 'tresc' ? (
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

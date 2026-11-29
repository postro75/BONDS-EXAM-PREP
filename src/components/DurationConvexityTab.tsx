import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  DC_EXAMPLE_BOND,
  DC_SECTIONS,
  DC_SUMMARY_ROWS,
  DcSection,
} from '../data/durationConvexity';
import { MathTex } from './MathTex';

export function SectionCard({
  section,
  index,
  anchorPrefix = 'dc',
}: {
  section: DcSection;
  index: number;
  anchorPrefix?: string;
}) {
  const [showExample, setShowExample] = useState(true);

  return (
    <section
      id={`${anchorPrefix}-${section.id}`}
      aria-labelledby={`${anchorPrefix}-heading-${section.id}`}
      className="scroll-mt-28 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-4 space-y-1 border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <p className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
          Sekcja {index + 1}
        </p>
        <h2
          id={`${anchorPrefix}-heading-${section.id}`}
          className="text-lg font-semibold text-slate-900 dark:text-slate-100 sm:text-xl"
        >
          {section.title}
        </h2>
        <p className="text-sm text-sky-700 dark:text-sky-400">{section.subtitle}</p>
      </div>

      <div className="mb-5 space-y-2.5">
        {section.description.map((paragraph, i) => (
          <p key={i} className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mb-5 space-y-3">
        {section.formulas.map((f, i) => (
          <div key={i} className="rounded-lg bg-slate-50 px-4 py-3.5 dark:bg-slate-950/60">
            <p className="mb-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              {f.label}
            </p>
            <MathTex tex={f.tex} display />
            {f.note && (
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {f.note}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mb-5">
        <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
          Oznaczenia
        </h3>
        <dl className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
          {section.symbols.map((s) => (
            <div
              key={s.tex}
              className="flex items-baseline gap-3 border-b border-slate-100 pb-2 dark:border-slate-800/80"
            >
              <dt className="w-24 shrink-0 text-right">
                <MathTex tex={s.tex} />
              </dt>
              <dd className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {s.desc}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {section.example && (
        <div className="rounded-lg border border-sky-100 bg-sky-50/60 dark:border-sky-900/50 dark:bg-sky-950/30">
          <button
            type="button"
            onClick={() => setShowExample((v) => !v)}
            aria-expanded={showExample}
            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-sky-900 dark:text-sky-200"
          >
            <span>{section.example.title}</span>
            {showExample ? (
              <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>
          {showExample && (
            <ol className="space-y-3 px-4 pb-4">
              {section.example.steps.map((step, i) => (
                <li key={i} className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <p>{step.text}</p>
                  {step.tex && <MathTex tex={step.tex} display className="text-sm" />}
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </section>
  );
}

export function DurationConvexityTab() {
  return (
    <div className="space-y-8">
      <div className="space-y-1.5 border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Ryzyko stopy procentowej · Kapitalizacja roczna
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          Duration i wypukłość
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          Pełne wzory z opisem każdego symbolu: duration Macaulaya, zmodyfikowane i efektywne,
          DV01/PVBP, wypukłość analityczna i efektywna oraz przybliżenie zmiany ceny. Wszystkie
          przykłady liczone na tej samej obligacji.
        </p>
      </div>

      {/* Spis treści */}
      <nav
        aria-label="Spis sekcji"
        className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
      >
        {DC_SECTIONS.map((s, i) => (
          <a
            key={s.id}
            href={`#dc-${s.id}`}
            className="rounded-md bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-sky-100 hover:text-sky-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-sky-900/50 dark:hover:text-sky-200"
          >
            {i + 1}. {s.title}
          </a>
        ))}
      </nav>

      {/* Obligacja przykładowa i podsumowanie */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Obligacja z przykładów
          </h2>
          <p className="mb-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {DC_EXAMPLE_BOND.description}
          </p>
          <MathTex tex={DC_EXAMPLE_BOND.priceTex} display className="text-sm" />
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Wyniki w skrócie
          </h2>
          <table className="w-full text-sm">
            <tbody>
              {DC_SUMMARY_ROWS.map((row) => (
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
        {DC_SECTIONS.map((section, index) => (
          <SectionCard key={section.id} section={section} index={index} />
        ))}
      </div>
    </div>
  );
}

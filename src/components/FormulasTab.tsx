import { FORMULA_GROUPS, NOTATION_ITEMS } from '../data/formulas';
import { MathTex } from './MathTex';
import { RichMathText } from './RichMathText';

export function FormulasTab() {
  return (
    <div className="space-y-8">
      {/* Nagłówek */}
      <div className="space-y-1.5 border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Karta wzorów · Kapitalizacja roczna
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          Wzory i oznaczenia
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          Kompletny zestaw wzorów pogrupowany zgodnie z tokiem rozwiązania zadania (wariant 2), wraz
          z przypisaniem do konkretnych podpunktów.
        </p>
      </div>

      {/* Oznaczenia */}
      <section
        aria-labelledby="notation-heading"
        className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2
            id="notation-heading"
            className="text-lg font-semibold text-slate-900 dark:text-slate-100"
          >
            Oznaczenia
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Symbole stosowane w zadaniu
          </span>
        </div>

        <dl className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
          {NOTATION_ITEMS.map((item) => (
            <div
              key={item.symbolTex}
              className="flex items-baseline gap-4 border-b border-slate-100 pb-2.5 last:border-b-0 sm:last:border-b dark:border-slate-800/80"
            >
              <dt className="w-16 shrink-0 text-right">
                <MathTex tex={item.symbolTex} />
              </dt>
              <dd className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                <RichMathText text={item.description} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 8 grup wzorów */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 min-[2200px]:grid-cols-3">
        {FORMULA_GROUPS.map((group) => (
          <section
            key={group.id}
            aria-labelledby={`formula-group-${group.id}`}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-4 space-y-1 border-b border-slate-100 pb-3.5 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono-num">Grupa {group.id}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-sky-700 dark:text-sky-400">
                  Dotyczy: {group.subpartRef}
                </span>
              </div>
              <h2
                id={`formula-group-${group.id}`}
                className="text-lg font-semibold text-slate-900 dark:text-slate-100"
              >
                {group.id}. {group.title}
              </h2>
            </div>

            {group.intro && (
              <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                <RichMathText text={group.intro} />
              </p>
            )}

            <div className="space-y-4">
              {group.formulas.map((f, index) => (
                <div
                  key={index}
                  className="rounded-lg bg-slate-50 px-4 py-3.5 dark:bg-slate-950/60"
                >
                  {f.label && (
                    <p className="mb-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <RichMathText text={f.label} />
                    </p>
                  )}
                  <MathTex tex={f.tex} display />
                  {f.note && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      <RichMathText text={f.note} />
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

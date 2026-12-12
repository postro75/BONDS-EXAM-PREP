import { ExternalLink, Presentation } from 'lucide-react';

const PRESENTATIONS_URL =
  'https://chatgpt.com/space/page_df80b21eb5bc8191bafbdbfd0476d017';

export function PresentationsTab() {
  return (
    <div className="space-y-8">
      <div className="space-y-1.5 border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Materiały dodatkowe · Prezentacje
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          Prezentacje dodatkowe
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          Dodatkowe prezentacje uzupełniające materiał z wyceny obligacji. Link prowadzi do
          zewnętrznej strony ChatGPT — otworzy się w nowej karcie.
        </p>
      </div>

      <section
        aria-labelledby="presentations-heading"
        className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-slate-100 pb-3 dark:border-slate-800">
          <h2
            id="presentations-heading"
            className="text-lg font-semibold text-slate-900 dark:text-slate-100"
          >
            Dostępne prezentacje
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">Link zewnętrzny</span>
        </div>

        <a
          href={PRESENTATIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-sky-300 hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-sky-800 dark:hover:bg-sky-950/40"
        >
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300">
            <Presentation className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-2 text-base font-semibold text-slate-900 group-hover:text-sky-800 dark:text-slate-100 dark:group-hover:text-sky-300">
              Prezentacje dodatkowe — ChatGPT Space
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Otwórz zbiór prezentacji dodatkowych w ChatGPT. Materiał uzupełnia teorię i zadania
              omówione na tej stronie.
            </span>
            <span className="mt-2 block break-all text-xs text-slate-500 dark:text-slate-500">
              {PRESENTATIONS_URL}
            </span>
          </span>
        </a>

        <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Uwaga: strona ChatGPT może wymagać zalogowania. Jeśli link nie działa, daj znać przez
          zgłoszenie na GitHub na dole strony.
        </p>
      </section>
    </div>
  );
}

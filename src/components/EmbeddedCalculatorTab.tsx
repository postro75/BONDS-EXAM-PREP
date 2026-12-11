const CALCULATOR_URL = 'https://kalkulator-uw-obligacji.vercel.app/';

/**
 * Zakładka „Kalkulator”: pełny kalkulator obligacji (cena ↔ YTM, duration, krzywa NSS,
 * obligacje callable/putable, ryzyko) osadzony w ramce z osobnego wdrożenia.
 * Zastępuje wcześniejszy wąski kalkulator stóp spot/forward (CalculatorTab.tsx zostaje w repo).
 */
export function EmbeddedCalculatorTab() {
  return (
    <section aria-label="Kalkulator">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Kalkulator obligacji</h2>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Cena i YTM, duration i wypukłość, krzywa dochodowości, obligacje z wbudowaną opcją
            oraz analiza ryzyka — z wzorami i eksportem CSV. Stan kalkulatora zapisuje się
            w adresie jego strony, więc wynik można wysłać linkiem.
          </p>
        </div>
        <a
          href={CALCULATOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm font-medium text-sky-800 transition hover:bg-sky-100 dark:border-sky-900 dark:bg-sky-950 dark:text-sky-200 dark:hover:bg-sky-900"
        >
          Otwórz w nowej karcie ↗
        </a>
      </div>
      <iframe
        title="Edukacyjny kalkulator obligacji"
        src={CALCULATOR_URL}
        className="w-full rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800"
        style={{ height: 'max(720px, calc(100dvh - 16rem))' }}
        loading="lazy"
      />
      <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Kalkulator działa na osobnej domenie (kalkulator-uw-obligacji.vercel.app), dlatego ma
        własny motyw i własny zapisany stan — niezależnie od motywu tej strony.
      </p>
    </section>
  );
}

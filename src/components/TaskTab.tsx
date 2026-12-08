import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { MathTex } from './MathTex';
import { PracticeSet } from './PracticeSet';
import { KNF_EXERCISES, KNF_SECTIONS } from '../data/knfSet';
import { FLOATER_EXERCISES, FLOATER_SECTIONS } from '../data/floatersSet';

type SubpartKey = '4.1' | '4.2' | '4.3' | '4.4';

const SUBPART_KEYS: readonly SubpartKey[] = ['4.1', '4.2', '4.3', '4.4'];

const SUMMARY_ROWS = [
  { pytanie: '4.1 f(1,2) / f(2,3) / f(1,3)', wynik: '8,01% / 10,03% / 9,01%' },
  { pytanie: '4.2a / 4.2b', wynik: '8,01% / 9,01%' },
  { pytanie: '4.3a / 4.3b', wynik: '6,00% / 6,00%' },
  { pytanie: '4.4 cena / rentowność bieżąca', wynik: '1028,79 / 8,75%' },
  { pytanie: '4.4a / 4.4b', wynik: '6,00% / 7,00%' },
];

function Variant2Task() {
  const [revealed, setRevealed] = useState<Record<SubpartKey, boolean>>({
    '4.1': false,
    '4.2': false,
    '4.3': false,
    '4.4': false,
  });

  const allRevealed = SUBPART_KEYS.every((k) => revealed[k]);

  const toggleSubpart = (key: SubpartKey) => {
    setRevealed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAll = () => {
    const next = !allRevealed;
    setRevealed({
      '4.1': next,
      '4.2': next,
      '4.3': next,
      '4.4': next,
    });
  };

  return (
    <div className="space-y-8">
      {/* Nagłówek */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Zadanie egzaminacyjne · Wariant 2
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Zadanie o obligacjach – wariant 2
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Spróbuj rozwiązać każdy podpunkt samodzielnie na kartce, a następnie odsłoń zweryfikowane
            rozwiązanie krok po kroku.
          </p>
          <details className="max-w-2xl rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
            <summary className="cursor-pointer font-medium text-slate-900 dark:text-slate-100">
              Umiejętności potrzebne w tym zadaniu
            </summary>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Liczenie stóp terminowych z krzywej spot (4.1).</li>
              <li>Odczyt oczekiwanej krzywej za rok (4.2).</li>
              <li>Wycena obligacji zerokuponowych dziś i za rok, stopa zwrotu w horyzoncie 1 roku (4.3).</li>
              <li>
                Wycena obligacji kuponowej stopami spot, rentowność bieżąca, stopa zwrotu w horyzoncie 1 i 2 lat z
                reinwestycją kuponu i annualizacją (4.4).
              </li>
              <li>
                Sprawdzenie wyników regułą „oczekiwany zwrot = stopa spot dla horyzontu” (TR_h = s_h) – najszybszy
                sprawdzian poprawności obliczeń na egzaminie.
              </li>
            </ul>
          </details>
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

      {/* Treść zadania i tabela krzywej */}
      <section
        aria-labelledby="task-statement-heading"
        className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <h2
          id="task-statement-heading"
          className="text-lg font-semibold text-slate-900 dark:text-slate-100"
        >
          Treść zadania
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[15px]">
          Dana jest krzywa rentowności obligacji zerokuponowych bez ryzyka kredytowego (tabela
          niżej). Zakładamy, że obowiązuje teoria oczekiwań. Treść zadania przedstawiamy własnymi
          słowami.
        </p>

        <div className="mt-5 max-w-md overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold text-slate-600 dark:bg-slate-950/60 dark:text-slate-400">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Okres do wykupu
                </th>
                <th scope="col" className="px-4 py-3 text-right">
                  Rentowność do wykupu (YTM)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <td className="px-4 py-2.5 text-slate-800 dark:text-slate-200">1 rok</td>
                <td className="px-4 py-2.5 text-right font-mono-num font-medium text-slate-900 dark:text-slate-100">
                  6%
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-slate-800 dark:text-slate-200">2 lata</td>
                <td className="px-4 py-2.5 text-right font-mono-num font-medium text-slate-900 dark:text-slate-100">
                  7%
                </td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-slate-800 dark:text-slate-200">3 lata</td>
                <td className="px-4 py-2.5 text-right font-mono-num font-medium text-slate-900 dark:text-slate-100">
                  8%
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
          Oznaczenia: <MathTex tex="s_1 = 6\%,\; s_2 = 7\%,\; s_3 = 8\%" /> (stopy spot, kapitalizacja
          roczna); <MathTex tex="f(t,T)" /> – annualizowana stopa terminowa na okres od roku{' '}
          <MathTex tex="t" /> do roku <MathTex tex="T" />.
        </p>
      </section>

      {/* Podpunkty 4.1 - 4.4 z indywidualnymi przyciskami Pokaż rozwiązanie */}
      <div className="wide-grid space-y-5">
        {/* 4.1 */}
        <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Podpunkt 4.1 · Stopy terminowe
              </p>
              <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-slate-100 sm:text-lg">
                4.1. Policz wszystkie stopy terminowe (bez ryzyka kredytowego), które wynikają z tej
                krzywej.
              </h3>
            </div>
            <button
              type="button"
              onClick={() => toggleSubpart('4.1')}
              aria-expanded={revealed['4.1']}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 text-sm font-medium text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:h-10 sm:w-auto dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap shrink-0"
            >
              {revealed['4.1'] ? (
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

          {revealed['4.1'] && (
            <div className="mt-5 space-y-4 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
              <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/60">
                <p className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">Wzór</p>
                <MathTex
                  tex="f(t,T) = \left[ \frac{(1 + s_T)^T}{(1 + s_t)^t} \right]^{\frac{1}{T-t}} - 1"
                  display
                />
              </div>

              <div className="space-y-4">
                <MathTex
                  tex="\begin{aligned} f(1,2) &= \dfrac{1{,}07^2}{1{,}06} - 1 = \dfrac{1{,}1449}{1{,}06} - 1 \\ &= \mathbf{8{,}01\%} \quad (8{,}0094\%) \end{aligned}"
                  display
                />
                <MathTex
                  tex="\begin{aligned} f(2,3) &= \dfrac{1{,}08^3}{1{,}07^2} - 1 = \dfrac{1{,}259712}{1{,}1449} - 1 \\ &= \mathbf{10{,}03\%} \quad (10{,}0281\%) \end{aligned}"
                  display
                />
                <MathTex
                  tex="\begin{aligned} f(1,3) &= \left(\dfrac{1{,}08^3}{1{,}06}\right)^{\frac{1}{2}} - 1 = (1{,}188408)^{\frac{1}{2}} - 1 \\ &= \mathbf{9{,}01\%} \quad (9{,}0141\%) \end{aligned}"
                  display
                />
              </div>

              <p className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-900">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  Sprawdzenie:{' '}
                </span>
                <MathTex tex="(1{,}080094 \cdot 1{,}100281)^{1/2} - 1 = 9{,}0141\% = f(1,3)" />.
              </p>
            </div>
          )}
        </article>

        {/* 4.2 */}
        <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Podpunkt 4.2 · Oczekiwane stopy za rok
              </p>
              <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-slate-100 sm:text-lg">
                4.2. Jakich rocznych (annualizowanych) stóp bez ryzyka kredytowego rynek oczekuje za
                rok dla terminów:
              </h3>
              <ul className="list-none space-y-1 pl-1 text-sm text-slate-700 dark:text-slate-300">
                <li>a. 1 rok;</li>
                <li>b. 2 lata.</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => toggleSubpart('4.2')}
              aria-expanded={revealed['4.2']}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 text-sm font-medium text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:h-10 sm:w-auto dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap shrink-0"
            >
              {revealed['4.2'] ? (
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

          {revealed['4.2'] && (
            <div className="mt-5 space-y-4 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
              <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/60">
                <p className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Teoria oczekiwań
                </p>
                <MathTex tex="E({}_t s_n) = f(t, t+n)" display />
              </div>

              <div className="space-y-2">
                <p>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">a. </span>
                  oczekiwana stopa 1-roczna za rok:{' '}
                  <MathTex tex="E({}_1 s_1) = f(1,2) = \mathbf{8{,}01\%}" />
                </p>
                <p>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">b. </span>
                  oczekiwana stopa 2-letnia za rok:{' '}
                  <MathTex tex="E({}_1 s_2) = f(1,3) = \mathbf{9{,}01\%}" />
                </p>
              </div>
            </div>
          )}
        </article>

        {/* 4.3 */}
        <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Podpunkt 4.3 · Roczna stopa zwrotu z obligacji zerokuponowych
              </p>
              <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-slate-100 sm:text-lg">
                4.3. Policz oczekiwaną całkowitą stopę zwrotu (total return) z rocznej inwestycji,
                zaczynającej się dziś, w obligację zerokuponową bez ryzyka kredytowego:
              </h3>
              <ul className="list-none space-y-1 pl-1 text-sm text-slate-700 dark:text-slate-300">
                <li>a. dwuletnią;</li>
                <li>b. trzyletnią.</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => toggleSubpart('4.3')}
              aria-expanded={revealed['4.3']}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 text-sm font-medium text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:h-10 sm:w-auto dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap shrink-0"
            >
              {revealed['4.3'] ? (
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

          {revealed['4.3'] && (
            <div className="mt-5 space-y-5 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
              <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/60">
                <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Wzory (dla przyjętego nominału <MathTex tex="N = 1000" />)
                </p>
                <div className="flex flex-wrap items-center justify-around gap-x-6 gap-y-2">
                  <MathTex tex="P_0 = \dfrac{N}{(1+s_T)^T}" display />
                  <MathTex tex="P_1 = \dfrac{N}{(1+f(1,T))^{T-1}}" display />
                  <MathTex tex="TR_1 = \dfrac{P_1}{P_0} - 1" display />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                  <p className="mb-3 font-semibold text-slate-900 dark:text-slate-100">
                    a. Obligacja dwuletnia
                  </p>
                  <div className="space-y-1.5">
                    <MathTex tex="P_0 = \frac{1000}{1{,}07^2} = 873{,}44" display />
                    <MathTex tex="P_1 = \frac{1000}{1{,}080094} = 925{,}85" display />
                    <MathTex tex="TR_1 = \frac{925{,}85}{873{,}44} - 1 = \mathbf{6{,}00\%}" display />
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                  <p className="mb-3 font-semibold text-slate-900 dark:text-slate-100">
                    b. Obligacja trzyletnia
                  </p>
                  <div className="space-y-1.5">
                    <MathTex tex="P_0 = \frac{1000}{1{,}08^3} = 793{,}83" display />
                    <MathTex tex="P_1 = \frac{1000}{1{,}090141^2} = 841{,}46" display />
                    <MathTex tex="TR_1 = \frac{841{,}46}{793{,}83} - 1 = \mathbf{6{,}00\%}" display />
                  </div>
                </div>
              </div>
            </div>
          )}
        </article>

        {/* 4.4 */}
        <article className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Podpunkt 4.4 · Obligacja kuponowa 3-letnia (N = 1000, C = 90)
              </p>
              <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-slate-100 sm:text-lg">
                4.4. Obligacja 3-letnia bez ryzyka kredytowego, nominał 1000, kupon 9% nominału płatny
                na koniec każdego roku. Policz jej rentowność bieżącą oraz oczekiwaną annualizowaną
                całkowitą stopę zwrotu przy inwestycji w horyzoncie:
              </h3>
              <ul className="list-none space-y-1 pl-1 text-sm text-slate-700 dark:text-slate-300">
                <li>a. trwającej 1 rok od dzisiaj;</li>
                <li>b. trwającej 2 lata od dzisiaj.</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={() => toggleSubpart('4.4')}
              aria-expanded={revealed['4.4']}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 text-sm font-medium text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:h-10 sm:w-auto dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap shrink-0"
            >
              {revealed['4.4'] ? (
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

          {revealed['4.4'] && (
            <div className="mt-5 space-y-5 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
              <div className="rounded-lg bg-slate-50 p-4 space-y-3 dark:bg-slate-950/60">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Cena dziś (każdy przepływ dyskontowany własną stopą spot) oraz rentowność bieżąca
                </p>
                <MathTex
                  tex="\begin{aligned} P_0 &= \dfrac{90}{1{,}06} + \dfrac{90}{1{,}07^2} + \dfrac{1090}{1{,}08^3} \\ &= 84{,}91 + 78{,}61 + 865{,}28 = \mathbf{1028{,}79} \end{aligned}"
                  display
                />
                <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-1">
                  <MathTex tex="CY = \dfrac{90}{1028{,}79} = \mathbf{8{,}75\%}" display />
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    (dla porównania: <MathTex tex="YTM = 7{,}89\%" />)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="rounded-lg border border-slate-200 p-4 space-y-2 dark:border-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    a. Horyzont 1 rok
                  </p>
                  <MathTex
                    tex="\begin{aligned} P_1 &= \dfrac{90}{1{,}080094} + \dfrac{1090}{1{,}090141^2} \\ &= 83{,}33 + 917{,}19 = 1000{,}52 \end{aligned}"
                    display
                  />
                  <MathTex
                    tex="TR_1 = \dfrac{90 + 1000{,}52}{1028{,}79} - 1 = \mathbf{6{,}00\%}"
                    display
                  />
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Oczekiwana rentowność bieżąca za rok: <MathTex tex="90 / 1000{,}52 = 9{,}00\%" />.
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 p-4 space-y-2 dark:border-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-slate-100">
                    b. Horyzont 2 lata
                  </p>
                  <ul className="space-y-1 text-sm">
                    <li>
                      Kupon z roku 1 reinwestowany po 8,01%:{' '}
                      <MathTex tex="90 \cdot 1{,}080094 = 97{,}21" />
                    </li>
                    <li>
                      Kupon z roku 2: <MathTex tex="90" />
                    </li>
                    <li>
                      Cena za 2 lata:{' '}
                      <MathTex tex="P_2 = \frac{1090}{1{,}100281} = 990{,}66" />
                    </li>
                  </ul>
                  <MathTex tex="W_2 = 97{,}21 + 90 + 990{,}66 = 1177{,}86" display />
                  <MathTex
                    tex="TR_2 = \left(\frac{1177{,}86}{1028{,}79}\right)^{1/2} - 1 = \mathbf{7{,}00\%}\text{ rocznie}"
                    display
                  />
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Oczekiwana rentowność bieżąca za 2 lata: <MathTex tex="90 / 990{,}66 = 9{,}08\%" />.
                  </p>
                </div>
              </div>
            </div>
          )}
        </article>
      </div>

      {/* Tabela wyników i Weryfikacja */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section
          aria-labelledby="summary-table-heading"
          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2
            id="summary-table-heading"
            className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100"
          >
            Wyniki w skrócie
          </h2>
          <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600 dark:bg-slate-950/60 dark:text-slate-400">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Pytanie
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    Wynik
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {SUMMARY_ROWS.map((row) => (
                  <tr key={row.pytanie}>
                    <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">{row.pytanie}</td>
                    <td className="px-4 py-2.5 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                      {row.wynik}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          aria-labelledby="verification-heading"
          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-4 flex items-center gap-2">
            <CheckCircle2
              className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400"
              aria-hidden="true"
            />
            <h2
              id="verification-heading"
              className="text-lg font-semibold text-slate-900 dark:text-slate-100"
            >
              Weryfikacja
            </h2>
          </div>

          <ul className="space-y-3.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <li className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-950/60">
              <MathTex tex="f(1,3)" /> policzone dwiema drogami daje ten sam wynik (
              <span className="font-mono-num font-medium">9,0141%</span>).
            </li>
            <li className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-950/60">
              Teoria oczekiwań: oczekiwany zwrot w horyzoncie <MathTex tex="h" /> równa się stopie
              spot <MathTex tex="s_h" />. Horyzont 1 rok (4.3a, 4.3b, 4.4a):{' '}
              <span className="font-mono-num font-medium">6,00% = s₁</span>. Horyzont 2 lata (4.4b):{' '}
              <span className="font-mono-num font-medium">7,00% = s₂</span>. Wyniki zgadzają się
              dokładnie, a nie tylko po zaokrągleniu – to nie przypadek, lecz własność teorii
              oczekiwań (wyprowadzenie w zakładce Krzywa i stopy, temat „Całkowita stopa zwrotu”).
            </li>
            <li className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-950/60">
              Kupon (<span className="font-mono-num">9%</span>) wyższy od stóp rynkowych, więc cena
              powyżej nominału (<span className="font-mono-num font-medium">1028,79</span>). Do
              wykupu cena zbliża się do nominału (
              <span className="font-mono-num">1000,52</span> za rok,{' '}
              <span className="font-mono-num">990,66</span> za 2 lata – spadek poniżej nominału, bo
              oczekiwana stopa na ostatni rok, <span className="font-mono-num">10,03%</span>,
              przewyższa kupon).
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

export type TaskSet = 'wariant2' | 'czesc2' | 'knf' | 'floatery';

const TASK_SETS: readonly { id: TaskSet; label: string }[] = [
  { id: 'wariant2', label: 'Zadanie – wariant 2' },
  { id: 'czesc2', label: 'Podstawy · Wycena · Duration' },
  { id: 'knf', label: 'Zadania KNF' },
  { id: 'floatery', label: 'Floatery' },
];

export function TaskTab({ initialSet = 'wariant2' }: { initialSet?: TaskSet }) {
  const [set, setSet] = useState<TaskSet>(initialSet);
  return (
    <div className="space-y-6">
      <div
        role="note"
        className="flex gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/30 dark:text-amber-100"
      >
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
        <p>
          <strong className="font-semibold">Zadania mają charakter przykładowy.</strong> Zakres
          egzaminu określa sylabus i to do niego należy się przygotować.
        </p>
      </div>
      <div
        role="tablist"
        aria-label="Zestaw zadań"
        className="inline-flex w-full flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 sm:w-auto dark:border-slate-800 dark:bg-slate-950/60"
      >
        {TASK_SETS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={set === t.id}
            onClick={() => setSet(t.id)}
            className={`flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors sm:flex-none ${
              set === t.id
                ? 'bg-white text-sky-800 shadow-sm dark:bg-slate-800 dark:text-sky-300'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {set === 'wariant2' && <Variant2Task />}
      {set === 'czesc2' && <PracticeSet />}
      {set === 'knf' && (
        <PracticeSet
          exercises={KNF_EXERCISES}
          sections={KNF_SECTIONS}
          eyebrow={`Egzamin na doradcę inwestycyjnego · ${KNF_EXERCISES.length} zadań`}
          heading="Zadania KNF: immunizacja i duration"
          intro="Zadania z arkuszy KNF na doradcę inwestycyjnego, opisane własnymi słowami (pełna treść jest w PDF pod linkiem przy zadaniu). KNF nie publikuje kluczy odpowiedzi, więc rozwiązania są własne i przeliczone numerycznie. Przejrzane arkusze: wszystkie I etapy 2009–2026 oraz II etap 2016–2026 (bez 2019-12, 2020 i 2021)."
        />
      )}
      {set === 'floatery' && (
        <PracticeSet
          exercises={FLOATER_EXERCISES}
          sections={FLOATER_SECTIONS}
          eyebrow={`Floatery i obligacje zamienne · ${FLOATER_EXERCISES.length} zadań`}
          heading="Floatery: wycena, ryzyko, cap, floor i obligacje zamienne"
          intro="Trzy zadania z egzaminów KNF na doradcę inwestycyjnego (opisane własnymi słowami, pełna treść w PDF pod linkiem) i dziewięć zadań własnych. KNF nie publikuje kluczy odpowiedzi, więc rozwiązania są własne i przeliczone numerycznie. Teoria jest w zakładce Floatery i opcje."
        />
      )}
    </div>
  );
}

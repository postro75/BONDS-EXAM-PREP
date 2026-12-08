import { Fragment, useMemo, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, RotateCcw, XCircle } from 'lucide-react';
import { MathTex } from './MathTex';
import {
  VALUATION_EXAMPLES,
  VALUATION_PRACTICE,
  VALUATION_SECTIONS,
  solveYtmFromClean,
  valueBond,
} from '../data/valuation';
import { formatPct, formatPl } from '../utils/format';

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
const INPUT =
  'h-10 w-full rounded-lg border border-slate-200 bg-white px-3 font-mono-num text-sm text-slate-900 focus-visible:outline-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100';
const LABEL = 'mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400';

function parseNum(v: string): number {
  const t = v.trim().replace(',', '.');
  return t === '' ? NaN : Number(t);
}

function Calculator() {
  const [nominal, setNominal] = useState('1000');
  const [coupon, setCoupon] = useState('6');
  const [ytm, setYtm] = useState('5');
  const [left, setLeft] = useState('3');
  const [freq, setFreq] = useState('1');
  const [daysSince, setDaysSince] = useState('275');
  const [daysPeriod, setDaysPeriod] = useState('365');
  const [cleanInput, setCleanInput] = useState('');

  const ds = parseNum(daysSince);
  const dp = parseNum(daysPeriod);
  const daysValid = Number.isFinite(ds) && Number.isFinite(dp) && dp > 0 && ds >= 0 && ds < dp;

  const input = useMemo(() => {
    return {
      nominal: parseNum(nominal),
      couponRate: parseNum(coupon) / 100,
      ytm: parseNum(ytm) / 100,
      couponsLeft: Math.max(1, Math.round(parseNum(left))),
      frequency: Number(freq),
      elapsedFraction: daysValid ? ds / dp : 0,
    };
  }, [nominal, coupon, ytm, left, freq, ds, dp, daysValid]);

  const valid =
    [input.nominal, input.couponRate, input.ytm, input.couponsLeft].every(Number.isFinite) &&
    input.nominal > 0 &&
    input.couponRate >= 0 &&
    input.ytm > -0.5 &&
    daysValid;

  const res = valid ? valueBond(input) : null;
  const cleanVal = parseNum(cleanInput);
  const solvedYtm =
    cleanInput.trim() !== '' && Number.isFinite(cleanVal) && cleanVal > 0 && valid
      ? solveYtmFromClean(cleanVal, input)
      : null;

  const fields: { label: string; value: string; set: (v: string) => void }[] = [
    { label: 'Nominał N', value: nominal, set: setNominal },
    { label: 'Kupon roczny (%)', value: coupon, set: setCoupon },
    { label: 'YTM roczna (%)', value: ytm, set: setYtm },
    { label: 'Pozostałe kupony', value: left, set: setLeft },
    { label: 'Dni od ostatniego kuponu', value: daysSince, set: setDaysSince },
    { label: 'Dni w okresie kuponowym', value: daysPeriod, set: setDaysPeriod },
  ];

  return (
    <section aria-labelledby="val-calc-heading" className={CARD}>
      <h2 id="val-calc-heading" className="text-lg font-semibold text-slate-900 dark:text-slate-100">
        Kalkulator: cena brudna, odsetki narosłe, cena czysta
      </h2>
      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
        Domyślne dane odpowiadają przykładowi 6. Ustaw 0 dni od ostatniego kuponu, aby wycenić
        obligację w dniu płatności kuponu.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {fields.slice(0, 4).map((f) => (
          <label key={f.label} className="block">
            <span className={LABEL}>{f.label}</span>
            <input
              inputMode="decimal"
              className={INPUT}
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
            />
          </label>
        ))}
        <label className="block">
          <span className={LABEL}>Kupony w roku</span>
          <select className={INPUT} value={freq} onChange={(e) => setFreq(e.target.value)}>
            <option value="1">1 (roczne)</option>
            <option value="2">2 (półroczne)</option>
            <option value="4">4 (kwartalne)</option>
          </select>
        </label>
        {fields.slice(4).map((f) => (
          <label key={f.label} className="block">
            <span className={LABEL}>{f.label}</span>
            <input
              inputMode="decimal"
              className={INPUT}
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
            />
          </label>
        ))}
      </div>

      {!res && (
        <p role="alert" className="mt-6 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          Uzupełnij wszystkie pola liczbami. Nominał musi być dodatni, a liczba dni od ostatniego
          kuponu musi być mniejsza od liczby dni w okresie kuponowym (0 = dzień płatności kuponu).
        </p>
      )}

      {res && (
        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            ['Cena brudna', formatPl(res.dirty)],
            ['Odsetki narosłe (AI)', formatPl(res.accrued)],
            ['Cena czysta', formatPl(res.clean)],
            ['Kupon na okres', formatPl(res.couponPerPeriod)],
            ['Rentowność bieżąca', formatPct(res.currentYield)],
            ['Efektywna stopa roczna', formatPct(res.effectiveAnnual)],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950/60">
              <dt className="text-xs text-slate-500 dark:text-slate-400">{k}</dt>
              <dd className="mt-0.5 font-mono-num text-base font-semibold text-slate-900 dark:text-slate-100">
                {v}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
        <label className="block max-w-xs">
          <span className={LABEL}>YTM z ceny czystej: wpisz cenę</span>
          <input
            inputMode="decimal"
            className={INPUT}
            placeholder="np. 102,05"
            value={cleanInput}
            onChange={(e) => setCleanInput(e.target.value)}
          />
        </label>
        {solvedYtm !== null && (
          <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
            YTM ={' '}
            <span className="font-mono-num font-semibold text-slate-900 dark:text-slate-100">
              {Number.isFinite(solvedYtm) ? formatPct(solvedYtm, 3) : 'poza zakresem'}
            </span>{' '}
            (pozostałe parametry jak wyżej).
          </p>
        )}
      </div>
    </section>
  );
}

function Practice() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answered = Object.keys(answers).length;
  const correct = VALUATION_PRACTICE.filter((q) => answers[q.id] === q.poprawna).length;

  return (
    <section aria-labelledby="val-practice-heading" className="wide-grid wide-grid-3 space-y-4">
      <div className="wide-span flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="val-practice-heading"
            className="text-lg font-semibold text-slate-900 dark:text-slate-100"
          >
            Zadania do samodzielnego rozwiązania
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Policz na kartce, potem wybierz odpowiedź. Wynik:{' '}
            <span className="font-mono-num font-semibold">
              {correct}/{answered}
            </span>{' '}
            (z {VALUATION_PRACTICE.length}).
          </p>
        </div>
        {answered > 0 && (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Od nowa
          </button>
        )}
      </div>

      {VALUATION_PRACTICE.map((q, idx) => {
        const chosen = answers[q.id];
        const done = chosen !== undefined;
        return (
          <article key={q.id} className={CARD}>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Zadanie {idx + 1} · {q.temat}
            </p>
            <h3 className="mt-1 text-[15px] font-semibold leading-snug text-slate-900 dark:text-slate-100">
              {q.pytanie}
            </h3>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {q.odpowiedzi.map((a, i) => {
                const isCorrect = i === q.poprawna;
                const isChosen = i === chosen;
                let cls =
                  'border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800';
                if (done && isCorrect)
                  cls =
                    'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500/70 dark:bg-emerald-950/40 dark:text-emerald-200';
                else if (done && isChosen)
                  cls =
                    'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500/70 dark:bg-rose-950/40 dark:text-rose-200';
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={done}
                    onClick={() => setAnswers((p) => ({ ...p, [q.id]: i }))}
                    className={`flex min-h-[44px] items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm text-slate-800 transition-colors disabled:cursor-default dark:text-slate-200 ${cls}`}
                  >
                    {done && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    {done && isChosen && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{a}</span>
                  </button>
                );
              })}
            </div>
            {done && (
              <p className="mt-4 rounded-lg bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700 dark:bg-slate-950/60 dark:text-slate-300">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {chosen === q.poprawna ? 'Dobrze. ' : 'Niestety nie. '}
                </span>
                {q.wyjasnienie}
              </p>
            )}
          </article>
        );
      })}
    </section>
  );
}

export function ValuationTab() {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const allRevealed = VALUATION_EXAMPLES.every((e) => revealed[e.id]);

  const toggleAll = () => {
    const next = !allRevealed;
    setRevealed(Object.fromEntries(VALUATION_EXAMPLES.map((e) => [e.id, next])));
  };

  return (
    <div className="space-y-10">
      <div className="space-y-1.5 border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Materiał uzupełniający
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
          Wycena obligacji
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
          Wartość bieżąca przepływów, dyskontowanie YTM i stopami spot, kupony półroczne, wyznaczanie
          YTM oraz wycena między datami kuponów (cena brudna, czysta, odsetki narosłe). Na końcu
          kalkulator i zadania z rozwiązaniami.
        </p>
      </div>

      {/* Teoria */}
      <section aria-label="Teoria wyceny" className="wide-grid space-y-5">
        {VALUATION_SECTIONS.map((s) => (
          <article key={s.id} className={CARD}>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{s.title}</h2>
            <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300 sm:text-[15px]">
              {s.paragraphs.map((p, i) => (
                <p key={i}>
                  <InlineTex text={p} />
                </p>
              ))}
            </div>
            {s.formulas && (
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {s.formulas.map((f, i) => (
                  <div key={i} className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/60">
                    {f.label && (
                      <p className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                        {f.label}
                      </p>
                    )}
                    <MathTex tex={f.tex} display />
                  </div>
                ))}
              </div>
            )}
            {s.keyTakeaway && (
              <p className="mt-4 border-l-2 border-sky-600 pl-3 text-sm font-medium text-slate-800 dark:border-sky-400 dark:text-slate-200">
                {s.keyTakeaway}
              </p>
            )}
          </article>
        ))}
      </section>

      {/* Przykłady */}
      <section aria-labelledby="val-examples-heading" className="wide-grid wide-grid-3 space-y-5">
        <div className="wide-span flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="val-examples-heading"
              className="text-lg font-semibold text-slate-900 dark:text-slate-100"
            >
              Przykłady rozwiązane krok po kroku
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Najpierw spróbuj samodzielnie, potem odsłoń rozwiązanie.
            </p>
          </div>
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            {allRevealed ? (
              <>
                <EyeOff className="h-4 w-4" aria-hidden="true" /> Ukryj wszystkie
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" aria-hidden="true" /> Pokaż wszystkie
              </>
            )}
          </button>
        </div>

        {VALUATION_EXAMPLES.map((ex) => {
          const open = !!revealed[ex.id];
          return (
            <article key={ex.id} className={CARD}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {ex.title}
                  </p>
                  <h3 className="text-base font-semibold leading-snug text-slate-900 dark:text-slate-100">
                    {ex.statement}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setRevealed((p) => ({ ...p, [ex.id]: !open }))}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 text-sm font-medium text-white transition-colors hover:bg-sky-800 sm:h-10 sm:w-auto dark:bg-sky-600 dark:hover:bg-sky-500 whitespace-nowrap shrink-0"
                >
                  {open ? (
                    <>
                      <EyeOff className="h-4 w-4" aria-hidden="true" /> Ukryj rozwiązanie
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" aria-hidden="true" /> Pokaż rozwiązanie
                    </>
                  )}
                </button>
              </div>
              {open && (
                <div className="mt-5 space-y-3 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
                  {ex.steps.map((st, i) => (
                    <div key={i}>
                      {st.text && <p>{st.text}</p>}
                      {st.tex && <MathTex tex={st.tex} display />}
                    </div>
                  ))}
                  <p className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 font-semibold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>{ex.result}</span>
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </section>

      <Calculator />

      <Practice />
    </div>
  );
}

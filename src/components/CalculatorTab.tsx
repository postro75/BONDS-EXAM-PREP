import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { calculateBondMetrics, formatPct, formatPl } from '../utils/format';
import { MathTex } from './MathTex';

interface Preset {
  label: string;
  s1: string;
  s2: string;
  s3: string;
  nominal: string;
  coupon: string;
}

const PRESETS: readonly Preset[] = [
  { label: 'Wariant 2 (domyślne)', s1: '6', s2: '7', s3: '8', nominal: '1000', coupon: '9' },
  { label: 'Krzywa 5% / 6% / 7%', s1: '5', s2: '6', s3: '7', nominal: '1000', coupon: '9' },
  { label: 'Krzywa płaska (7%)', s1: '7', s2: '7', s3: '7', nominal: '1000', coupon: '9' },
  { label: 'Krzywa odwrócona (8/7/6%)', s1: '8', s2: '7', s3: '6', nominal: '1000', coupon: '9' },
];

function parseNumericInput(raw: string): number {
  const normalized = raw.replace(',', '.').trim();
  if (normalized === '' || normalized === '-' || normalized === '.') return NaN;
  return Number(normalized);
}

export function CalculatorTab() {
  const [s1Raw, setS1Raw] = useState('6');
  const [s2Raw, setS2Raw] = useState('7');
  const [s3Raw, setS3Raw] = useState('8');
  const [nominalRaw, setNominalRaw] = useState('1000');
  const [couponRaw, setCouponRaw] = useState('9');

  const parsed = useMemo(() => {
    const s1Pct = parseNumericInput(s1Raw);
    const s2Pct = parseNumericInput(s2Raw);
    const s3Pct = parseNumericInput(s3Raw);
    const nominal = parseNumericInput(nominalRaw);
    const couponPct = parseNumericInput(couponRaw);

    const isValid =
      Number.isFinite(s1Pct) &&
      Number.isFinite(s2Pct) &&
      Number.isFinite(s3Pct) &&
      Number.isFinite(nominal) &&
      Number.isFinite(couponPct) &&
      s1Pct > -90 &&
      s2Pct > -90 &&
      s3Pct > -90 &&
      nominal > 0 &&
      couponPct >= 0;

    return {
      isValid,
      s1: s1Pct / 100,
      s2: s2Pct / 100,
      s3: s3Pct / 100,
      nominal,
      couponRate: couponPct / 100,
    };
  }, [s1Raw, s2Raw, s3Raw, nominalRaw, couponRaw]);

  const results = useMemo(() => {
    if (!parsed.isValid) return null;
    return calculateBondMetrics({
      s1: parsed.s1,
      s2: parsed.s2,
      s3: parsed.s3,
      nominal: parsed.nominal,
      couponRate: parsed.couponRate,
    });
  }, [parsed]);

  const applyPreset = (preset: Preset) => {
    setS1Raw(preset.s1);
    setS2Raw(preset.s2);
    setS3Raw(preset.s3);
    setNominalRaw(preset.nominal);
    setCouponRaw(preset.coupon);
  };

  // Parametry wykresu SVG krzywej spot vs forward
  const chartData = useMemo(() => {
    if (!results || !parsed.isValid) return null;
    const spotPts = [
      { year: 1, val: parsed.s1 * 100, label: 's₁' },
      { year: 2, val: parsed.s2 * 100, label: 's₂' },
      { year: 3, val: parsed.s3 * 100, label: 's₃' },
    ];
    const fwdPts = [
      { year: 1, val: parsed.s1 * 100, label: 's₁' },
      { year: 2, val: results.f12 * 100, label: 'f(1,2)' },
      { year: 3, val: results.f23 * 100, label: 'f(2,3)' },
    ];
    const allVals = [...spotPts.map((p) => p.val), ...fwdPts.map((p) => p.val), results.f13 * 100];
    const rawMin = Math.min(...allVals);
    const rawMax = Math.max(...allVals);
    const span = Math.max(rawMax - rawMin, 2);
    const yMin = Math.floor(rawMin - span * 0.25);
    const yMax = Math.ceil(rawMax + span * 0.25);

    const w = 480;
    const h = 210;
    const padL = 48;
    const padR = 64;
    const padT = 20;
    const padB = 34;

    const xFor = (year: number) => padL + ((year - 1) / 2) * (w - padL - padR);
    const yFor = (val: number) =>
      padT + ((yMax - val) / Math.max(yMax - yMin, 0.001)) * (h - padT - padB);

    const ticksCount = 4;
    const yTicks = Array.from({ length: ticksCount + 1 }, (_, i) => {
      const v = yMin + ((yMax - yMin) * i) / ticksCount;
      return { v, y: yFor(v) };
    });

    return {
      w,
      h,
      padL,
      padR,
      padT,
      padB,
      spotPts: spotPts.map((p) => ({ ...p, x: xFor(p.year), y: yFor(p.val) })),
      fwdPts: fwdPts.map((p) => ({ ...p, x: xFor(p.year), y: yFor(p.val) })),
      yTicks,
    };
  }, [results, parsed]);

  return (
    <div className="space-y-8">
      {/* Nagłówek */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Symulator obliczeń · Kapitalizacja roczna · Teoria oczekiwań
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Kalkulator obligacji i stóp terminowych
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Wpisz własną krzywą stóp spot, nominał i stopę kuponu. Wszystkie wielkości (w tym YTM
            metodą bisekcji) przeliczają się na bieżąco z dokładnością zmiennoprzecinkową.
          </p>
        </div>

        <button
          type="button"
          onClick={() => applyPreset(PRESETS[0])}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Przywróć domyślne
        </button>
      </div>

      {/* Górny układ 2-kolumnowy: Parametry wejściowe + Wykres krzywej */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Panel parametrów */}
        <section
          aria-labelledby="calc-inputs-heading"
          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div>
            <h2
              id="calc-inputs-heading"
              className="text-base font-semibold text-slate-900 dark:text-slate-100"
            >
              Dane wejściowe
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="input-s1"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-400"
                >
                  Stopa spot s₁ (1 rok)
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="input-s1"
                    type="text"
                    inputMode="decimal"
                    value={s1Raw}
                    onChange={(e) => setS1Raw(e.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 pr-8 font-mono-num text-base text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20 sm:text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                    %
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="input-s2"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-400"
                >
                  Stopa spot s₂ (2 lata)
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="input-s2"
                    type="text"
                    inputMode="decimal"
                    value={s2Raw}
                    onChange={(e) => setS2Raw(e.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 pr-8 font-mono-num text-base text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20 sm:text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                    %
                  </span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="input-s3"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-400"
                >
                  Stopa spot s₃ (3 lata)
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="input-s3"
                    type="text"
                    inputMode="decimal"
                    value={s3Raw}
                    onChange={(e) => setS3Raw(e.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 pr-8 font-mono-num text-base text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20 sm:text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                    %
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="input-nominal"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-400"
                >
                  Wartość nominalna N (j.p.)
                </label>
                <input
                  id="input-nominal"
                  type="text"
                  inputMode="decimal"
                  value={nominalRaw}
                  onChange={(e) => setNominalRaw(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono-num text-base text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20 sm:text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400"
                />
              </div>

              <div>
                <label
                  htmlFor="input-coupon"
                  className="block text-xs font-medium text-slate-600 dark:text-slate-400"
                >
                  Stopa kuponu rocznego c
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="input-coupon"
                    type="text"
                    inputMode="decimal"
                    value={couponRaw}
                    onChange={(e) => setCouponRaw(e.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 pr-8 font-mono-num text-base text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20 sm:text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                    %
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Szybkie scenariusze */}
          <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <p className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              Szybkie scenariusze
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="min-h-[40px] rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Interaktywny wykres krzywej */}
        <section
          aria-labelledby="calc-chart-heading"
          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="calc-chart-heading"
              className="text-base font-semibold text-slate-900 dark:text-slate-100"
            >
              Krzywa spot i roczne stopy terminowe
            </h2>
            <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-4 bg-sky-700 dark:bg-sky-400" aria-hidden="true" />
                Spot (s₁, s₂, s₃)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="h-0.5 w-4 border-t-2 border-dashed border-amber-600 dark:border-amber-400"
                  aria-hidden="true"
                />
                Forward (s₁, f(1,2), f(2,3))
              </span>
            </div>
          </div>

          {chartData ? (
            <div className="mt-4 w-full">
              <svg
                viewBox={`0 0 ${chartData.w} ${chartData.h}`}
                className="h-auto w-full xl:max-h-[360px]"
                role="img"
                aria-label="Wykres krzywej stóp spot oraz rocznych stóp terminowych"
              >
                {/* Linie siatki poziomej */}
                {chartData.yTicks.map((t, i) => (
                  <g key={i}>
                    <line
                      x1={chartData.padL}
                      y1={t.y}
                      x2={chartData.w - chartData.padR}
                      y2={t.y}
                      className="stroke-slate-200 dark:stroke-slate-800"
                      strokeWidth="1"
                    />
                    <text
                      x={chartData.padL - 8}
                      y={t.y + 4}
                      textAnchor="end"
                      className="fill-slate-500 text-[10px] dark:fill-slate-400"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {formatPl(t.v, 1)}%
                    </text>
                  </g>
                ))}

                {/* Oś X */}
                {[1, 2, 3].map((yr, idx) => (
                  <text
                    key={yr}
                    x={chartData.spotPts[idx].x}
                    y={chartData.h - 10}
                    textAnchor="middle"
                    className="fill-slate-600 text-[11px] font-medium dark:fill-slate-400"
                  >
                    Rok {yr}
                  </text>
                ))}

                {/* Krzywa forward */}
                <polyline
                  fill="none"
                  className="stroke-amber-600 dark:stroke-amber-400"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  points={chartData.fwdPts.map((p) => `${p.x},${p.y}`).join(' ')}
                />

                {/* Krzywa spot */}
                <polyline
                  fill="none"
                  className="stroke-sky-700 dark:stroke-sky-400"
                  strokeWidth="2.5"
                  points={chartData.spotPts.map((p) => `${p.x},${p.y}`).join(' ')}
                />

                {/* Punkty forward */}
                {chartData.fwdPts.slice(1).map((p) => (
                  <g key={p.label}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="4.5"
                      className="fill-amber-600 stroke-white dark:fill-amber-400 dark:stroke-slate-900"
                      strokeWidth="1.5"
                    />
                    <text
                      x={p.x}
                      y={p.y - 10}
                      textAnchor="middle"
                      className="fill-amber-700 text-[10px] font-semibold dark:fill-amber-300"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {p.label}: {formatPl(p.val, 2)}%
                    </text>
                  </g>
                ))}

                {/* Punkty spot */}
                {chartData.spotPts.map((p) => (
                  <g key={p.label}>
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r="4.5"
                      className="fill-sky-700 stroke-white dark:fill-sky-400 dark:stroke-slate-900"
                      strokeWidth="1.5"
                    />
                    <text
                      x={p.x}
                      y={p.y + 17}
                      textAnchor="middle"
                      className="fill-sky-800 text-[10px] font-semibold dark:fill-sky-300"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {p.label}: {formatPl(p.val, 2)}%
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          ) : (
            <div className="flex h-52 items-center justify-center rounded-lg bg-slate-50 text-sm text-slate-500 dark:bg-slate-950/60 dark:text-slate-400">
              Wpisz poprawne wartości liczbowe, aby wygenerować wykres.
            </div>
          )}
        </section>
      </div>

      {/* Komunikat walidacji lub wyniki */}
      {!results ? (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 p-5 text-sm text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-200"
        >
          Wprowadź poprawne liczby: stopy spot większe od −90%, nominał większy od 0 oraz nieujemną
          stopę kuponu.
        </div>
      ) : (
        <div className="space-y-6">
          {/* 1. Stopy terminowe i oczekiwane */}
          <section
            aria-labelledby="res-forward-heading"
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <h2
                id="res-forward-heading"
                className="text-base font-semibold text-slate-900 dark:text-slate-100"
              >
                Stopy terminowe i oczekiwane stopy za rok (4.1, 4.2)
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Sprawdzenie łączenia: <MathTex tex="f(1,3)" /> = {formatPct(results.f13Check, 4)}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/60">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Roczna <MathTex tex="f(1,2) = E({}_1 s_1)" />
                </p>
                <p className="mt-1 font-mono-num text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {formatPct(results.f12)}
                </p>
                <p className="mt-1 font-mono-num text-xs text-slate-500 dark:text-slate-400">
                  dokładnie: {formatPct(results.f12, 4)}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/60">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Roczna <MathTex tex="f(2,3)" />
                </p>
                <p className="mt-1 font-mono-num text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {formatPct(results.f23)}
                </p>
                <p className="mt-1 font-mono-num text-xs text-slate-500 dark:text-slate-400">
                  dokładnie: {formatPct(results.f23, 4)}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-950/60">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Dwuletnia <MathTex tex="f(1,3) = E({}_1 s_2)" />
                </p>
                <p className="mt-1 font-mono-num text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  {formatPct(results.f13)}
                </p>
                <p className="mt-1 font-mono-num text-xs text-slate-500 dark:text-slate-400">
                  dokładnie: {formatPct(results.f13, 4)}
                </p>
              </div>
            </div>
          </section>

          {/* 2. Obligacje zerokuponowe i kuponowa */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Zerokuponowe */}
            <section
              aria-labelledby="res-zero-heading"
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <h2
                id="res-zero-heading"
                className="mb-4 text-base font-semibold text-slate-900 dark:text-slate-100"
              >
                Obligacje zerokuponowe (4.3)
              </h2>

              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold text-slate-600 dark:bg-slate-950/60 dark:text-slate-400">
                    <tr>
                      <th scope="col" className="px-4 py-3">
                        Parametr
                      </th>
                      <th scope="col" className="px-4 py-3 text-right">
                        2-letnia
                      </th>
                      <th scope="col" className="px-4 py-3 text-right">
                        3-letnia
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    <tr>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                        Cena dziś <MathTex tex="P_0" />
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                        {formatPl(results.zero2P0)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                        {formatPl(results.zero3P0)}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                        Oczekiwana cena za rok <MathTex tex="P_1" />
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-num text-slate-900 dark:text-slate-100">
                        {formatPl(results.zero2P1)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-num text-slate-900 dark:text-slate-100">
                        {formatPl(results.zero3P1)}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                        Roczna stopa zwrotu <MathTex tex="TR_1" />
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-num font-semibold text-sky-700 dark:text-sky-400">
                        {formatPct(results.zero2TR1)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-num font-semibold text-sky-700 dark:text-sky-400">
                        {formatPct(results.zero3TR1)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Kuponowa 3-letnia: wycena i miary rentowności */}
            <section
              aria-labelledby="res-coupon-price-heading"
              className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-4 flex items-baseline justify-between gap-2">
                <h2
                  id="res-coupon-price-heading"
                  className="text-base font-semibold text-slate-900 dark:text-slate-100"
                >
                  Obligacja kuponowa 3-letnia – dziś (4.4)
                </h2>
                <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                  C = {formatPl(results.couponAmount)}
                </span>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    <tr>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                        Cena dziś <MathTex tex="P_0" /> (PV przepływów:{' '}
                        <span className="font-mono-num text-xs text-slate-500 dark:text-slate-400">
                          {formatPl(results.pv1)} + {formatPl(results.pv2)} +{' '}
                          {formatPl(results.pv3)}
                        </span>
                        )
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                        {formatPl(results.couponP0)}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                        Rentowność bieżąca <MathTex tex="CY = C / P_0" />
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                        {formatPct(results.currentYield)}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">
                        Rentowność do wykupu YTM (metodą bisekcji)
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                        {formatPct(results.ytm)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* 3. Horyzonty 1 rok i 2 lata dla obligacji kuponowej */}
          <section
            aria-labelledby="res-horizons-heading"
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <h2
              id="res-horizons-heading"
              className="mb-4 text-base font-semibold text-slate-900 dark:text-slate-100"
            >
              Obligacja kuponowa – horyzont 1 roku i 2 lat (4.4a, 4.4b)
            </h2>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                <p className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Horyzont 1 rok (4.4a)
                </p>
                <dl className="divide-y divide-slate-100 text-sm dark:divide-slate-800">
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-600 dark:text-slate-400">
                      Oczekiwana cena za rok <MathTex tex="P_1" />
                    </dt>
                    <dd className="font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                      {formatPl(results.couponP1)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-600 dark:text-slate-400">
                      Kupon z roku 1 + cena <MathTex tex="C + P_1" />
                    </dt>
                    <dd className="font-mono-num text-slate-900 dark:text-slate-100">
                      {formatPl(results.couponAmount + results.couponP1)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-600 dark:text-slate-400">
                      Oczekiwane CY za rok (<MathTex tex="C / P_1" />)
                    </dt>
                    <dd className="font-mono-num text-slate-700 dark:text-slate-300">
                      {formatPct(results.expectedCY1)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="font-medium text-slate-900 dark:text-slate-100">
                      Całkowita stopa zwrotu <MathTex tex="TR_1" />
                    </dt>
                    <dd className="font-mono-num font-semibold text-sky-700 dark:text-sky-400">
                      {formatPct(results.couponTR1)}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                <p className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Horyzont 2 lata (4.4b)
                </p>
                <dl className="divide-y divide-slate-100 text-sm dark:divide-slate-800">
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-600 dark:text-slate-400">
                      Kupon z roku 1 reinwestowany po <MathTex tex="f(1,2)" />
                    </dt>
                    <dd className="font-mono-num text-slate-900 dark:text-slate-100">
                      {formatPl(results.reinvestedC1)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-600 dark:text-slate-400">
                      Oczekiwana cena za 2 lata <MathTex tex="P_2" />
                    </dt>
                    <dd className="font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                      {formatPl(results.couponP2)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-600 dark:text-slate-400">
                      Wartość końcowa <MathTex tex="W_2" /> (kupony + <MathTex tex="P_2" />)
                    </dt>
                    <dd className="font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                      {formatPl(results.w2)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-slate-600 dark:text-slate-400">
                      Oczekiwane CY za 2 lata (<MathTex tex="C / P_2" />)
                    </dt>
                    <dd className="font-mono-num text-slate-700 dark:text-slate-300">
                      {formatPct(results.expectedCY2)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="font-medium text-slate-900 dark:text-slate-100">
                      Annualizowana stopa zwrotu <MathTex tex="TR_2" />
                    </dt>
                    <dd className="font-mono-num font-semibold text-sky-700 dark:text-sky-400">
                      {formatPct(results.couponTR2)}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          {/* 4. Sprawdzian: zwrot w horyzoncie h = s_h */}
          <section
            aria-labelledby="res-check-heading"
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <h2
                  id="res-check-heading"
                  className="text-base font-semibold text-slate-900 dark:text-slate-100"
                >
                  Sprawdzian z teorii oczekiwań: zwrot w horyzoncie <MathTex tex="h" /> ={' '}
                  <MathTex tex="s_h" />
                </h2>
              </div>
              <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Zgodność dokładna
              </span>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-600 dark:bg-slate-950/60 dark:text-slate-400">
                  <tr>
                    <th scope="col" className="px-4 py-3">
                      Inwestycja i horyzont
                    </th>
                    <th scope="col" className="px-4 py-3 text-right">
                      Obliczony zwrot
                    </th>
                    <th scope="col" className="px-4 py-3 text-right">
                      Stopa spot <MathTex tex="s_h" />
                    </th>
                    <th scope="col" className="px-4 py-3 text-right">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {[
                    {
                      name: 'Zerokuponowa 2-letnia (h = 1 rok)',
                      tr: results.zero2TR1,
                      spotLabel: 's₁',
                      spot: parsed.s1,
                      diff: results.diffZero2TR1,
                    },
                    {
                      name: 'Zerokuponowa 3-letnia (h = 1 rok)',
                      tr: results.zero3TR1,
                      spotLabel: 's₁',
                      spot: parsed.s1,
                      diff: results.diffZero3TR1,
                    },
                    {
                      name: 'Kuponowa 3-letnia (h = 1 rok)',
                      tr: results.couponTR1,
                      spotLabel: 's₁',
                      spot: parsed.s1,
                      diff: results.diffCouponTR1,
                    },
                    {
                      name: 'Kuponowa 3-letnia (h = 2 lata)',
                      tr: results.couponTR2,
                      spotLabel: 's₂',
                      spot: parsed.s2,
                      diff: results.diffCouponTR2,
                    },
                  ].map((row) => (
                    <tr key={row.name}>
                      <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">{row.name}</td>
                      <td className="px-4 py-2.5 text-right font-mono-num font-semibold text-slate-900 dark:text-slate-100">
                        {formatPct(row.tr)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-num text-slate-700 dark:text-slate-300">
                        {row.spotLabel} = {formatPct(row.spot)}
                      </td>
                      <td className="px-4 py-2.5 text-right text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        {row.diff < 1e-10 ? (
                          <span>
                            Zgodne (<MathTex tex="TR_h = s_h" />)
                          </span>
                        ) : (
                          `Różnica ${formatPct(row.diff, 4)}`
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

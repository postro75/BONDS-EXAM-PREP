import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, RotateCcw, XCircle } from 'lucide-react';
import { EXPLAINED_QUIZ } from '../data/explainedQuiz';
import { InlineMath } from './InlineMath';

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'] as const;

interface QState {
  selected: number[];
  checked: boolean;
  showHint: boolean;
}

function emptyState(): QState[] {
  return EXPLAINED_QUIZ.map(() => ({ selected: [], checked: false, showHint: false }));
}

function isFullyCorrect(qi: number, s: QState): boolean {
  const opts = EXPLAINED_QUIZ[qi].options;
  return opts.every((o, i) => o.correct === s.selected.includes(i));
}

export function ExplainedQuiz() {
  const [index, setIndex] = useState(0);
  const [states, setStates] = useState<QState[]>(emptyState);
  const [finished, setFinished] = useState(false);

  const total = EXPLAINED_QUIZ.length;
  const q = EXPLAINED_QUIZ[index];
  const st = states[index];
  const correctCount = q.options.filter((o) => o.correct).length;

  const update = (patch: Partial<QState>) =>
    setStates((prev) => prev.map((s, i) => (i === index ? { ...s, ...patch } : s)));

  const toggle = (oi: number) => {
    if (st.checked) return;
    if (q.multi) {
      update({
        selected: st.selected.includes(oi) ? st.selected.filter((x) => x !== oi) : [...st.selected, oi],
      });
    } else {
      update({ selected: [oi], checked: true });
    }
  };

  const score = useMemo(
    () => states.reduce((acc, s, i) => acc + (s.checked && isFullyCorrect(i, s) ? 1 : 0), 0),
    [states],
  );
  const answered = states.filter((s) => s.checked).length;

  const restart = () => {
    setStates(emptyState());
    setIndex(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / total) * 100);
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Podsumowanie</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Wynik: <strong className="text-slate-900 dark:text-slate-100">{score} / {total}</strong> ({pct}%) ·
          udzielone odpowiedzi: {answered} / {total}
        </p>
        <ul className="mt-5 space-y-2">
          {EXPLAINED_QUIZ.map((qq, i) => {
            const s = states[i];
            const ok = s.checked && isFullyCorrect(i, s);
            return (
              <li key={qq.id}>
                <button
                  type="button"
                  onClick={() => {
                    setIndex(i);
                    setFinished(false);
                  }}
                  className="flex w-full items-start gap-2 rounded-lg border border-slate-200 p-3 text-left text-sm hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                >
                  {ok ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  )}
                  <span className="text-slate-700 dark:text-slate-300">
                    <span className="font-medium">{i + 1}. {qq.topic}</span>
                    {!s.checked && <span className="text-slate-500"> – bez odpowiedzi</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          onClick={restart}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800"
        >
          <RotateCcw className="h-4 w-4" /> Zrób quiz jeszcze raz
        </button>
      </section>
    );
  }

  const nSelectedCorrect = st.selected.filter((i) => q.options[i].correct).length;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
        <span>
          {index + 1} / {total} · {q.topic}
        </span>
        <span>Wynik: {score}</span>
      </div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800">
        <div
          className="h-1.5 rounded-full bg-sky-600 transition-all"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      <h2 className="mt-5 text-base font-semibold leading-relaxed text-slate-900 sm:text-lg dark:text-slate-100">
        <InlineMath text={q.question} />
      </h2>
      {q.multi && (
        <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-400">
          Zaznacz wszystkie pasujące odpowiedzi.
        </p>
      )}

      <ul className="mt-4 space-y-2">
        {q.options.map((o, oi) => {
          const sel = st.selected.includes(oi);
          let cls =
            'border-slate-200 hover:border-sky-400 dark:border-slate-700 dark:hover:border-sky-500';
          if (sel && !st.checked) cls = 'border-sky-500 bg-sky-50 dark:bg-sky-950/40';
          if (st.checked) {
            if (o.correct) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30';
            else if (sel) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/30';
            else cls = 'border-slate-200 opacity-80 dark:border-slate-800';
          }
          const showExpl = st.checked && (sel || o.correct);
          return (
            <li key={oi}>
              <button
                type="button"
                onClick={() => toggle(oi)}
                disabled={st.checked}
                aria-pressed={sel}
                className={`w-full rounded-lg border p-3 text-left text-sm transition-colors ${cls}`}
              >
                <div className="flex items-start gap-2">
                  <span className="font-semibold text-slate-500 dark:text-slate-400">{LETTERS[oi]}.</span>
                  <span className="flex-1 text-slate-800 dark:text-slate-200">
                    <InlineMath text={o.text} />
                  </span>
                  {st.checked && o.correct && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                  {st.checked && sel && !o.correct && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                </div>
                {showExpl && (
                  <p
                    className={`mt-2 border-t pt-2 text-xs leading-relaxed ${
                      o.correct
                        ? 'border-emerald-200 text-emerald-900 dark:border-emerald-900 dark:text-emerald-200'
                        : 'border-rose-200 text-rose-900 dark:border-rose-900 dark:text-rose-200'
                    }`}
                  >
                    <strong>{o.correct ? 'Dokładnie tak. ' : 'Niezupełnie. '}</strong>
                    <InlineMath text={o.explanation} />
                  </p>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {q.multi && st.checked && (
        <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
          Poprawne: {nSelectedCorrect}/{correctCount}
          {st.selected.length > nSelectedCorrect && ` · błędnie zaznaczone: ${st.selected.length - nSelectedCorrect}`}
        </p>
      )}

      {st.showHint && !st.checked && (
        <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <InlineMath text={q.hint} />
        </p>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {!st.checked && (
          <button
            type="button"
            onClick={() => update({ showHint: !st.showHint })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Lightbulb className="h-4 w-4" /> Wskazówka
          </button>
        )}
        {q.multi && !st.checked && (
          <button
            type="button"
            disabled={st.selected.length === 0}
            onClick={() => update({ checked: true })}
            className="rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800 disabled:opacity-50"
          >
            Sprawdź
          </button>
        )}
        <div className="ml-auto flex gap-2">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300"
          >
            <ArrowLeft className="h-4 w-4" /> Wstecz
          </button>
          {index < total - 1 ? (
            <button
              type="button"
              onClick={() => setIndex(index + 1)}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white dark:bg-slate-100 dark:text-slate-900"
            >
              Dalej <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setFinished(true)}
              className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Podsumowanie
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

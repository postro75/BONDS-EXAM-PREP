import { ChangeEvent, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Download, HardDrive, Upload } from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { THEORY_TOPICS } from '../data/theory';
import { StoredProgress, TabId } from '../types';
import {
  downloadProgressFile,
  formatDateTimePl,
  ParsedProgressFile,
  parseProgressFile,
} from '../utils/progressFile';

interface DashboardTabProps {
  progress: StoredProgress;
  badgesDone: number;
  badgesTotal: number;
  lastExportAt: string | null;
  onExported: (iso: string) => void;
  onImportProgress: (progress: StoredProgress) => void;
  onNavigateTab: (tab: TabId) => void;
  onOpenAchievements: () => void;
}

function pct(done: number, total: number): number {
  return total > 0 ? Math.round((done / total) * 100) : 0;
}

function StatCard({
  label,
  value,
  detail,
  percent,
  barClass,
  onClick,
}: {
  label: string;
  value: string;
  detail: string;
  percent?: number;
  barClass?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
    >
      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</span>
      <span className="font-mono-num text-2xl font-bold text-slate-900 dark:text-slate-100">{value}</span>
      {percent !== undefined && (
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div className={`h-full rounded-full ${barClass}`} style={{ width: `${percent}%` }} />
        </div>
      )}
      <span className="text-xs text-slate-500 group-hover:text-sky-700 dark:text-slate-400 dark:group-hover:text-sky-400">
        {detail}
      </span>
    </button>
  );
}

const STUDY_PATH: { tab: TabId; label: string; hint: string }[] = [
  {
    tab: 'podstawy',
    label: 'Podstawy',
    hint: 'Definicje, kupon, rentowność – od zera',
  },
  { tab: 'wycena', label: 'Wycena', hint: 'Cena, YTM, cena czysta i brudna' },
  { tab: 'teoria', label: 'Teoria', hint: 'Krzywa, stopy terminowe, stopa zwrotu' },
  { tab: 'duration', label: 'Duration', hint: 'Duration, wypukłość, immunizacja' },
  { tab: 'floatery', label: 'Floatery', hint: 'Floatery i obligacje zamienne' },
  { tab: 'wzory', label: 'Wzory', hint: 'Wszystkie wzory i oznaczenia' },
  {
    tab: 'zadanie',
    label: 'Zadania',
    hint: 'Przykładowe zadania z rozwiązaniami',
  },
  {
    tab: 'egzaminy',
    label: 'Egzaminy KNF',
    hint: 'Zadania z II etapu z pełnymi rozwiązaniami',
  },
  { tab: 'mapa', label: 'Mapa myśli', hint: 'Cały materiał na jednej mapie z wyjaśnieniami' },
  {
    tab: 'kalkulator',
    label: 'Kalkulator',
    hint: 'Obligacje i stopy terminowe',
  },
  { tab: 'test', label: 'Test', hint: 'Test egzaminacyjny' },
  { tab: 'fiszki', label: 'Fiszki', hint: 'Definicje i wzory' },
];

const STUDY_GROUPS: {
  title: string;
  hint: string;
  steps: typeof STUDY_PATH;
}[] = [
  {
    title: 'Nauka',
    hint: 'Teoria krok po kroku',
    steps: STUDY_PATH.slice(0, 6),
  },
  {
    title: 'Ćwiczenia',
    hint: 'Zadania i obliczenia',
    steps: STUDY_PATH.slice(6, 8),
  },
  {
    title: 'Sprawdzenie wiedzy',
    hint: 'Test i powtórki',
    steps: STUDY_PATH.slice(8),
  },
];

export function DashboardTab({
  progress,
  badgesDone,
  badgesTotal,
  lastExportAt,
  onExported,
  onImportProgress,
  onNavigateTab,
  onOpenAchievements,
}: DashboardTabProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pendingImport, setPendingImport] = useState<ParsedProgressFile | null>(null);
  const [message, setMessage] = useState<{
    kind: 'ok' | 'error';
    text: string;
  } | null>(null);

  const theoryDone = progress.completedTheoryIds.length;
  const knownDone = progress.knownFlashcardIds.length;
  const reviewCount = progress.reviewFlashcardIds.length;
  const attempts = progress.quizHistory.length;
  const lastQuiz = progress.quizHistory[0];
  const bestPercent = attempts > 0 ? Math.max(...progress.quizHistory.map((h) => h.percent)) : null;
  const hasAnyProgress = theoryDone > 0 || knownDone > 0 || reviewCount > 0 || attempts > 0 || badgesDone > 0;

  const handleExport = () => {
    const iso = downloadProgressFile(progress);
    onExported(iso);
    setMessage({
      kind: 'ok',
      text: 'Plik z postępem został pobrany. Zachowaj go w bezpiecznym miejscu (np. Dysk Google, e-mail do siebie).',
    });
  };

  const handleFileChosen = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const parsed = parseProgressFile(await file.text());
      setPendingImport(parsed);
      setMessage(null);
    } catch (err) {
      setPendingImport(null);
      setMessage({
        kind: 'error',
        text: err instanceof Error ? err.message : 'Nie udało się wczytać pliku.',
      });
    }
  };

  const confirmImport = () => {
    if (!pendingImport) return;
    onImportProgress(pendingImport.progress);
    setPendingImport(null);
    setMessage({
      kind: 'ok',
      text: 'Postęp został wczytany z pliku i zapisany w tej przeglądarce.',
    });
  };

  return (
    <div className="space-y-8">
      {/* Nagłówek */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Start · Twój panel nauki</p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl">
            Obligacje
          </h1>
          <p className="text-base font-medium text-slate-700 dark:text-slate-300 sm:text-lg">
            Informacje o obligacjach, ich wycenie i rynkach obligacji – materiał uzupełniający
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Materiał prowadzi od podstaw, przez teorię i wzory, po przykładowe zadania, test i fiszki.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigateTab(hasAnyProgress ? 'test' : 'podstawy')}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-sky-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 sm:self-auto"
        >
          {hasAnyProgress ? 'Sprawdź się w teście' : 'Zacznij od podstaw'}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Postęp */}
      <section aria-labelledby="progress-heading" className="space-y-3">
        <h2 id="progress-heading" className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Twój postęp
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Zagadnienia teorii"
            value={`${theoryDone}/${THEORY_TOPICS.length}`}
            percent={pct(theoryDone, THEORY_TOPICS.length)}
            barClass="bg-sky-700 dark:bg-sky-400"
            detail="Przejdź do teorii →"
            onClick={() => onNavigateTab('teoria')}
          />
          <StatCard
            label="Opanowane fiszki"
            value={`${knownDone}/${FLASHCARDS.length}`}
            percent={pct(knownDone, FLASHCARDS.length)}
            barClass="bg-emerald-600 dark:bg-emerald-400"
            detail={reviewCount > 0 ? `${reviewCount} do powtórki →` : 'Przejdź do fiszek →'}
            onClick={() => onNavigateTab('fiszki')}
          />
          <StatCard
            label="Najlepszy wynik testu"
            value={bestPercent !== null ? `${Math.round(bestPercent)}%` : '—'}
            detail={
              lastQuiz
                ? `Ostatni: ${lastQuiz.score}/${lastQuiz.total} · podejścia: ${attempts} →`
                : 'Jeszcze nie rozwiązano testu →'
            }
            onClick={() => onNavigateTab('test')}
          />
          <StatCard
            label="Odznaki"
            value={`${badgesDone}/${badgesTotal}`}
            percent={pct(badgesDone, badgesTotal)}
            barClass="bg-amber-600 dark:bg-amber-400"
            detail="Zobacz odznaki →"
            onClick={onOpenAchievements}
          />
        </div>
        <p className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
          <HardDrive className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            Postęp zapisuje się tylko w tej przeglądarce.{' '}
            {hasAnyProgress && !lastExportAt ? 'Nie masz jeszcze kopii. ' : ''}
            <a href="#zapis-postepu" className="font-medium text-sky-700 hover:underline dark:text-sky-400">
              Zapisz lub wczytaj postęp z pliku ↓
            </a>
          </span>
        </p>
      </section>

      {/* Ścieżka nauki */}
      <section aria-labelledby="path-heading" className="space-y-3">
        <h2 id="path-heading" className="text-lg font-bold text-slate-900 dark:text-slate-100">
          Ścieżka nauki
        </h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {STUDY_GROUPS.map((group, gi) => (
            <div
              key={group.title}
              className={`rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 ${
                gi === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{group.title}</h3>
              <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">{group.hint}</p>
              <ol className={`grid grid-cols-1 gap-1 sm:grid-cols-2 ${gi === 0 ? 'lg:grid-cols-3' : ''}`}>
                {group.steps.map((step) => {
                  const idx = STUDY_PATH.findIndex((s) => s.tab === step.tab);
                  return (
                    <li key={step.tab}>
                      <button
                        type="button"
                        onClick={() => onNavigateTab(step.tab)}
                        className="group flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:hover:bg-slate-800/60"
                      >
                        <span className="font-mono-num flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {idx + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold text-slate-900 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
                            {step.label}
                          </span>
                          <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                            {step.hint}
                          </span>
                        </span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-slate-300 group-hover:text-sky-700 dark:text-slate-600 dark:group-hover:text-sky-400"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* Zapis postępu */}
      <section
        id="zapis-postepu"
        aria-labelledby="save-progress-heading"
        className="scroll-mt-20 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/60 sm:p-6"
      >
        <div className="flex items-start gap-3">
          <HardDrive className="mt-0.5 h-5 w-5 shrink-0 text-sky-700 dark:text-sky-400" aria-hidden="true" />
          <div className="min-w-0 flex-1 space-y-3">
            <h2 id="save-progress-heading" className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Zapis postępu
            </h2>
            <div className="grid gap-5 lg:grid-cols-2">
              <div className="space-y-3">
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Strona nie ma kont ani logowania. Twój postęp (przerobiona teoria, fiszki, wyniki testów i
                  odznaki) zapisuje się <strong>tylko w tej przeglądarce na tym urządzeniu</strong>. Nikt inny
                  go nie widzi i nie jest nigdzie wysyłany.
                </p>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  <li className="flex gap-2">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <span>
                      Postęp <strong>zniknie</strong>, jeśli wyczyścisz dane przeglądarki (historię, pliki
                      cookie) albo korzystasz z trybu incognito.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <span>
                      Na innym urządzeniu lub w innej przeglądarce (np. telefon i laptop) zaczynasz od zera,
                      dopóki nie wczytasz pliku z postępem.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                  <p className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Jak nie stracić postępu:
                  </p>
                  <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700 dark:text-slate-300">
                    <li>
                      Kliknij <strong>„Pobierz plik z postępem”</strong>. Na urządzenie zapisze się plik{' '}
                      <span className="font-mono-num text-xs">obligacje-postep-RRRR-MM-DD.json</span>.
                    </li>
                    <li>
                      Zachowaj go, np. na Dysku Google albo wyślij sobie mailem. Rób to po każdej sesji nauki.
                    </li>
                    <li>
                      Na innym urządzeniu (albo po wyczyszczeniu przeglądarki) wejdź na tę stronę i kliknij{' '}
                      <strong>„Wczytaj postęp z pliku”</strong>.
                    </li>
                  </ol>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleExport}
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-sky-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Pobierz plik z postępem
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    <Upload className="h-4 w-4" aria-hidden="true" />
                    Wczytaj postęp z pliku
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json,application/json"
                    className="hidden"
                    onChange={handleFileChosen}
                  />
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {lastExportAt
                    ? `Ostatnio pobrano plik z postępem w tej przeglądarce: ${formatDateTimePl(lastExportAt)}.`
                    : hasAnyProgress
                      ? 'Nie pobrano jeszcze pliku z postępem w tej przeglądarce. Zrób to teraz, żeby mieć kopię.'
                      : 'Na razie nie masz zapisanego postępu. Zacznij naukę, a potem pobierz plik.'}
                </p>

                {pendingImport && (
                  <div
                    role="alertdialog"
                    aria-labelledby="import-confirm-heading"
                    className="space-y-3 rounded-lg border border-amber-300 bg-amber-50 p-4 dark:border-amber-700 dark:bg-amber-950/40"
                  >
                    <p
                      id="import-confirm-heading"
                      className="text-sm font-semibold text-slate-900 dark:text-slate-100"
                    >
                      Wczytać ten plik?
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      {pendingImport.exportedAt
                        ? `Plik zapisano ${formatDateTimePl(pendingImport.exportedAt)}. `
                        : ''}
                      Zawiera: teoria {pendingImport.progress.completedTheoryIds.length}/
                      {THEORY_TOPICS.length}, opanowane fiszki{' '}
                      {pendingImport.progress.knownFlashcardIds.length}/{FLASHCARDS.length}, podejścia do
                      testu {pendingImport.progress.quizHistory.length}. Obecny postęp w tej przeglądarce
                      zostanie zastąpiony.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={confirmImport}
                        className="inline-flex h-10 items-center rounded-lg bg-amber-600 px-4 text-sm font-semibold text-white hover:bg-amber-700 dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
                      >
                        Tak, wczytaj
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingImport(null)}
                        className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        Anuluj
                      </button>
                    </div>
                  </div>
                )}

                {message && (
                  <p
                    role="status"
                    className={`flex items-start gap-2 text-sm font-medium ${
                      message.kind === 'ok'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {message.kind === 'ok' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    {message.text}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

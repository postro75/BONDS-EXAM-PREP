import { ArrowRight, BookOpen, Calculator, GraduationCap, HardDrive, Lightbulb, Moon, RotateCcw, Target, Volume2 } from 'lucide-react';
import type { ComponentType, ReactNode } from 'react';
import type { TabId } from '../types';
import { TAB_LABELS } from '../data/navigation';

interface UsageGuideProps {
  /** Rozwinięty od razu (np. dla osoby bez zapisanego postępu). */
  defaultOpen: boolean;
  onNavigateTab: (tab: TabId) => void;
}

type IconType = ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;

const LOOP: { n: number; title: string; where: string; what: string; tabs: TabId[]; icon: IconType }[] = [
  {
    n: 1,
    title: 'Poznaj',
    where: 'Nauka',
    what: 'Czytaj po kolei. Przy każdym temacie masz wyprowadzenie i krótkie „najważniejsze”.',
    tabs: ['podstawy', 'wycena', 'teoria', 'duration', 'floatery'],
    icon: BookOpen,
  },
  {
    n: 2,
    title: 'Przećwicz',
    where: 'Ćwiczenia',
    what: 'Najpierw licz sam, potem porównaj z rozwiązaniem. Kalkulatorem sprawdzaj wyniki.',
    tabs: ['zadanie', 'kalkulator'],
    icon: Calculator,
  },
  {
    n: 3,
    title: 'Zmierz się z egzaminem',
    where: 'Ćwiczenia',
    what: 'Zacznij od przeglądu czterech zadań, potem rozwiązuj je w proponowanej tam kolejności.',
    tabs: ['egzaminy'],
    icon: GraduationCap,
  },
  {
    n: 4,
    title: 'Utrwal',
    where: 'Powtórka',
    what: 'Fiszki po kilka minut dziennie, test na koniec bloku, wzory i mapa myśli przed egzaminem.',
    tabs: ['fiszki', 'test', 'wzory', 'mapa'],
    icon: RotateCcw,
  },
];

const SCREEN_LEGEND: { n: number; title: string; text: string }[] = [
  {
    n: 1,
    title: 'Menu',
    text: 'Trzy grupy w kolejności nauki: Nauka, Ćwiczenia, Powtórka. Na telefonie to przewijany pasek zakładek pod nagłówkiem.',
  },
  { n: 2, title: 'Dźwięk i tryb ciemny', text: 'Wyciszysz dźwięki reakcji i przełączysz motyw jasny/ciemny.' },
  {
    n: 3,
    title: 'Treść i odnośniki',
    text: 'Przy zadaniach odnośniki „Przejdź do teorii →” prowadzą do brakującej wiedzy i pozwalają wrócić.',
  },
  {
    n: 4,
    title: 'Postęp: teoria i fiszki',
    text: 'Pierścienie w stopce pokazują, ile masz za sobą. Kliknięcie przenosi do odpowiedniej zakładki.',
  },
  { n: 5, title: 'Odznaki', text: 'Pierścień z odznakami otwiera listę osiągnięć i tego, co jeszcze zostało.' },
];

const TIPS: { title: string; text: ReactNode; icon: IconType }[] = [
  {
    title: 'Postęp jest tylko w tej przeglądarce',
    text: 'Strona nie ma kont. Raz na jakiś czas pobierz plik z postępem, a na innym urządzeniu go wczytaj.',
    icon: HardDrive,
  },
  {
    title: 'Najpierw licz, potem odkrywaj',
    text: 'W Egzaminach KNF nie klikaj od razu „Pokaż rozwiązanie”. Spróbuj sam, dopiero potem porównaj.',
    icon: Target,
  },
  {
    title: 'Błędy to materiał do nauki',
    text: 'W teście użyj trybu „Powtórka błędnych”. Quiz z wyjaśnieniami pokazuje, dlaczego odpowiedź była zła.',
    icon: RotateCcw,
  },
  {
    title: 'Utknąłeś w zadaniu? Wróć do teorii',
    text: 'W Egzaminach KNF zakładka „Teoria do zadania” zbiera wzory i odnośniki do potrzebnych tematów.',
    icon: BookOpen,
  },
  {
    title: 'Wzory i mapa jako ściąga',
    text: 'Zakładka Wzory zbiera wszystkie wzory w jednym miejscu, a Mapa myśli pokazuje, jak tematy się łączą.',
    icon: Lightbulb,
  },
];

const PLANS: { title: string; subtitle: string; steps: { when: string; what: string }[] }[] = [
  {
    title: 'Sprint: 3 dni',
    subtitle: 'Gdy egzamin jest blisko',
    steps: [
      { when: 'Dzień 1', what: 'Wzory oraz Duration i immunizacja' },
      { when: 'Dzień 2', what: 'Egzaminy KNF: przegląd i cztery zadania' },
      { when: 'Dzień 3', what: 'Fiszki i Test, na końcu „Powtórka błędnych”' },
    ],
  },
  {
    title: 'Spokojnie: 2 tygodnie',
    subtitle: 'Nauka od podstaw',
    steps: [
      { when: 'Tydzień 1', what: 'Jedna zakładka z grupy Nauka dziennie, plus kilka fiszek' },
      { when: 'Tydzień 2', what: 'Zadania, Egzaminy KNF, Test i Mapa myśli' },
    ],
  },
];

function Marker({ n, className = '' }: { n: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`font-mono-num absolute z-10 flex h-6 w-6 items-center justify-center rounded-full bg-sky-700 text-xs font-bold text-white shadow ring-2 ring-white dark:bg-sky-500 dark:text-slate-950 dark:ring-slate-900 ${className}`}
    >
      {n}
    </span>
  );
}

function MockRing({ tone }: { tone: string }) {
  return (
    <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-2 py-1.5 dark:border-slate-800 dark:bg-slate-950/40">
      <span className={`h-5 w-5 shrink-0 rounded-full border-[3px] ${tone}`} />
      <span className="h-1.5 flex-1 rounded bg-slate-200 dark:bg-slate-700" />
    </div>
  );
}

/** Schematyczny „zrzut” ekranu z numerowanymi znacznikami. Czysty HTML/CSS, więc nie wymaga odświeżania obrazków. */
function ScreenMap() {
  return (
    <div
      aria-hidden="true"
      className="relative select-none rounded-xl border border-slate-300 bg-slate-100 p-3 dark:border-slate-700 dark:bg-slate-950/60"
    >
      {/* Nagłówek */}
      <div className="relative flex items-center justify-between gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
        <span className="hidden text-xs font-bold text-slate-900 dark:text-slate-100 sm:inline">Obligacje</span>
        <div className="relative flex items-center gap-2 whitespace-nowrap text-[10px] font-medium text-slate-600 dark:text-slate-300 sm:gap-3 sm:text-[11px]">
          <span>Start</span>
          <span>Nauka ▾</span>
          <span>Ćwiczenia ▾</span>
          <span>Powtórka ▾</span>
          <Marker n={1} className="-top-5 left-1/2 -translate-x-1/2" />
        </div>
        <div className="relative flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
          <Volume2 className="h-3.5 w-3.5" />
          <Moon className="h-3.5 w-3.5" />
          <Marker n={2} className="-right-2 -top-4" />
        </div>
      </div>

      {/* Treść */}
      <div className="relative mt-3 space-y-2 rounded-md border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="h-3 w-2/5 rounded bg-slate-300 dark:bg-slate-600" />
        <div className="h-2 w-full rounded bg-slate-200 dark:bg-slate-700" />
        <div className="h-2 w-5/6 rounded bg-slate-200 dark:bg-slate-700" />
        <div className="h-2 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
        <p className="relative inline-block pt-1 text-[11px] font-medium text-sky-700 dark:text-sky-400">
          Przejdź do teorii →
          <Marker n={3} className="-right-8 -top-1" />
        </p>
      </div>

      {/* Stopka z postępem */}
      <div className="mt-3 grid grid-cols-3 gap-2">
        <div className="relative">
          <MockRing tone="border-sky-600 border-r-slate-200 dark:border-sky-400 dark:border-r-slate-700" />
          <Marker n={4} className="-left-2 -top-3" />
        </div>
        <MockRing tone="border-emerald-600 border-r-slate-200 dark:border-emerald-400 dark:border-r-slate-700" />
        <div className="relative">
          <MockRing tone="border-amber-600 border-r-slate-200 dark:border-amber-400 dark:border-r-slate-700" />
          <Marker n={5} className="-right-2 -top-3" />
        </div>
      </div>
    </div>
  );
}

function TabLink({ tab, onNavigateTab }: { tab: TabId; onNavigateTab: (tab: TabId) => void }) {
  return (
    <button
      type="button"
      onClick={() => onNavigateTab(tab)}
      className="rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-sky-600 hover:text-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-400"
    >
      {TAB_LABELS[tab]}
    </button>
  );
}

export function UsageGuide({ defaultOpen, onNavigateTab }: UsageGuideProps) {
  return (
    <details
      open={defaultOpen}
      id="jak-korzystac"
      className="group scroll-mt-20 rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
    >
      <summary className="flex cursor-pointer list-none flex-col gap-1 p-5 sm:flex-row sm:items-center sm:justify-between">
        <span>
          <span className="block text-lg font-bold text-slate-900 dark:text-slate-100">
            Jak korzystać ze strony
          </span>
          <span className="text-sm text-slate-600 dark:text-slate-400">
            Pętla nauki, mapa ekranu, pięć wskazówek i gotowe plany
          </span>
        </span>
        <span className="text-sm font-medium text-sky-700 group-open:hidden dark:text-sky-400">Pokaż przewodnik ↓</span>
        <span className="hidden text-sm font-medium text-sky-700 group-open:inline dark:text-sky-400">
          Ukryj przewodnik ↑
        </span>
      </summary>

      <div className="space-y-8 border-t border-slate-100 p-5 dark:border-slate-800">
        {/* 1. Pętla nauki */}
        <section aria-labelledby="guide-loop" className="space-y-3">
          <h3 id="guide-loop" className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Cztery kroki: poznaj, przećwicz, sprawdź się, utrwal
          </h3>
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {LOOP.map((s, i) => {
              const Icon = s.icon;
              return (
                <li
                  key={s.n}
                  className="relative flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/40"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono-num flex h-7 w-7 items-center justify-center rounded-full bg-sky-700 text-xs font-bold text-white dark:bg-sky-500 dark:text-slate-950">
                      {s.n}
                    </span>
                    <Icon className="h-4 w-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                    <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      {s.where}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{s.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{s.what}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                    {s.tabs.map((t) => (
                      <TabLink key={t} tab={t} onNavigateTab={onNavigateTab} />
                    ))}
                  </div>
                  {i < LOOP.length - 1 && (
                    <ArrowRight
                      className="absolute -right-2.5 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-slate-400 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ol>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Pętlę powtarzaj przy każdym nowym bloku materiału: kolejne tematy z Nauki, potem ćwiczenia i krótka
            powtórka.
          </p>
        </section>

        {/* 2. Mapa ekranu */}
        <section aria-labelledby="guide-screen" className="space-y-3">
          <h3 id="guide-screen" className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Mapa ekranu
          </h3>
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
            <ScreenMap />
            <ol className="space-y-2.5">
              {SCREEN_LEGEND.map((l) => (
                <li key={l.n} className="flex gap-3">
                  <span className="font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-700 text-xs font-bold text-white dark:bg-sky-500 dark:text-slate-950">
                    {l.n}
                  </span>
                  <span className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    <strong className="font-semibold text-slate-900 dark:text-slate-100">{l.title}.</strong> {l.text}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. Wskazówki */}
        <section aria-labelledby="guide-tips" className="space-y-3">
          <h3 id="guide-tips" className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Pięć wskazówek
          </h3>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {TIPS.map((t, i) => {
              const Icon = t.icon;
              const isSave = i === 0;
              return (
                <li
                  key={t.title}
                  className={`flex gap-3 rounded-xl border p-4 ${
                    isSave
                      ? 'border-sky-300 bg-sky-50 dark:border-sky-800 dark:bg-sky-950/30'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-sky-700 dark:text-sky-400" aria-hidden="true" />
                  <div className="space-y-1">
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{t.title}</h4>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">{t.text}</p>
                    {isSave && (
                      <button
                        type="button"
                        onClick={() =>
                          document.getElementById('zapis-postepu')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }
                        className="text-xs font-medium text-sky-700 hover:underline dark:text-sky-400"
                      >
                        Przejdź do zapisu postępu ↓
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 4. Plany */}
        <section aria-labelledby="guide-plans" className="space-y-3">
          <h3 id="guide-plans" className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Propozycje planów nauki
          </h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {PLANS.map((p) => (
              <div
                key={p.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/40"
              >
                <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{p.title}</h4>
                <p className="mb-2 text-xs text-slate-500 dark:text-slate-400">{p.subtitle}</p>
                <dl className="space-y-1.5">
                  {p.steps.map((s) => (
                    <div key={s.when} className="flex gap-3 text-xs">
                      <dt className="w-16 shrink-0 font-semibold text-sky-700 dark:text-sky-400">{s.when}</dt>
                      <dd className="text-slate-600 dark:text-slate-400">{s.what}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            To propozycje, nie wymagania. Dopasuj tempo do terminu egzaminu.
          </p>
        </section>
      </div>
    </details>
  );
}

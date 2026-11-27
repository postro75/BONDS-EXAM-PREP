import { TabId } from '../types';

interface ProgressRingItemProps {
  label: string;
  done: number;
  total: number;
  accentClass: string;
  barClass: string;
  onClick: () => void;
}

function ProgressRingItem({
  label,
  done,
  total,
  accentClass,
  barClass,
  onClick,
}: ProgressRingItemProps) {
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - percent / 100);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-3.5 rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-left transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700 dark:hover:bg-slate-900"
    >
      {/* Wykres kołowy (pierścieniowy) */}
      <div
        role="progressbar"
        aria-label={`${label}: ${percent}%`}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="relative flex h-11 w-11 shrink-0 items-center justify-center"
      >
        <svg viewBox="0 0 44 44" className="h-11 w-11 -rotate-90" aria-hidden="true">
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            strokeWidth="4"
            className="stroke-slate-200 dark:stroke-slate-800"
          />
          <circle
            cx="22"
            cy="22"
            r={radius}
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className={`transition-[stroke-dashoffset] duration-300 ${accentClass}`}
          />
        </svg>
        <span className="font-mono-num absolute text-[11px] font-semibold text-slate-900 dark:text-slate-100">
          {percent}%
        </span>
      </div>

      {/* Etykieta, licznik i pasek postępu */}
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="truncate text-xs font-semibold text-slate-900 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
            {label}
          </span>
          <span className="font-mono-num shrink-0 text-[11px] text-slate-500 dark:text-slate-400">
            {done}/{total}
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-300 ${barClass}`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </button>
  );
}

interface FooterProgressProps {
  theoryDone: number;
  theoryTotal: number;
  flashcardsDone: number;
  flashcardsTotal: number;
  badgesDone: number;
  badgesTotal: number;
  onNavigateTab: (tab: TabId) => void;
  onOpenAchievements: () => void;
}

export function FooterProgress({
  theoryDone,
  theoryTotal,
  flashcardsDone,
  flashcardsTotal,
  badgesDone,
  badgesTotal,
  onNavigateTab,
  onOpenAchievements,
}: FooterProgressProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <ProgressRingItem
        label="Zagadnienia teorii"
        done={theoryDone}
        total={theoryTotal}
        accentClass="stroke-sky-700 dark:stroke-sky-400"
        barClass="bg-sky-700 dark:bg-sky-400"
        onClick={() => onNavigateTab('teoria')}
      />
      <ProgressRingItem
        label="Opanowane fiszki"
        done={flashcardsDone}
        total={flashcardsTotal}
        accentClass="stroke-emerald-600 dark:stroke-emerald-400"
        barClass="bg-emerald-600 dark:bg-emerald-400"
        onClick={() => onNavigateTab('fiszki')}
      />
      <ProgressRingItem
        label="Odznaki za osiągnięcia"
        done={badgesDone}
        total={badgesTotal}
        accentClass="stroke-amber-600 dark:stroke-amber-400"
        barClass="bg-amber-600 dark:bg-amber-400"
        onClick={onOpenAchievements}
      />
    </div>
  );
}

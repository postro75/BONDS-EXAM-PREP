import { X } from 'lucide-react';
import { EvaluatedAchievement } from '../data/achievements';
import { AchievementIcon } from './AchievementsModal';

interface AchievementToastProps {
  achievement: EvaluatedAchievement | null;
  onDismiss: () => void;
  onOpenModal: () => void;
}

export function AchievementToast({
  achievement,
  onDismiss,
  onOpenModal,
}: AchievementToastProps) {
  if (!achievement) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-sm rounded-xl border border-amber-300 bg-white p-4 shadow-lg sm:left-auto sm:right-6 sm:mx-0 dark:border-amber-800 dark:bg-slate-900"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-300 bg-amber-100 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300">
          <AchievementIcon icon={achievement.icon} className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1 space-y-0.5">
          <p className="text-xs font-medium text-amber-800 dark:text-amber-300">
            Nowa odznaka zdobyta
          </p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {achievement.title}
          </p>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {achievement.description}
          </p>
          <button
            type="button"
            onClick={() => {
              onDismiss();
              onOpenModal();
            }}
            className="mt-1.5 text-xs font-semibold text-sky-700 hover:underline dark:text-sky-400"
          >
            Zobacz wszystkie odznaki
          </button>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Zamknij powiadomienie"
          className="-mr-1 -mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

import { useEffect } from 'react';
import {
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Layers,
  Lock,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import { AchievementIconId, EvaluatedAchievement } from '../data/achievements';

export function AchievementIcon({
  icon,
  className = 'h-5 w-5',
}: {
  icon: AchievementIconId;
  className?: string;
}) {
  switch (icon) {
    case 'book-open':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'graduation-cap':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'brain':
      return <Brain className={className} aria-hidden="true" />;
    case 'clipboard-check':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'award':
      return <Award className={className} aria-hidden="true" />;
    case 'star':
      return <Star className={className} aria-hidden="true" />;
    case 'trophy':
      return <Trophy className={className} aria-hidden="true" />;
  }
}

interface AchievementsModalProps {
  open: boolean;
  onClose: () => void;
  achievements: EvaluatedAchievement[];
}

export function AchievementsModal({ open, onClose, achievements }: AchievementsModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalCount = achievements.length;
  const overallPct = totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievements-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-xl sm:rounded-xl dark:border-slate-800 dark:bg-slate-900">
        {/* Nagłówek */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6 sm:py-5 dark:border-slate-800">
          <div className="space-y-1">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Postęp w nauce · Zdobyte odznaki: <span className="font-mono-num">{unlockedCount}/{totalCount}</span> ({overallPct}%)
            </p>
            <h2
              id="achievements-modal-title"
              className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-xl"
            >
              Odznaki za osiągnięcia
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij okno odznak"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Siatka odznak */}
        <div className="overflow-y-auto p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {achievements.map((item) => (
              <div
                key={item.id}
                className={`flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors ${
                  item.unlocked
                    ? 'border-amber-200 bg-amber-50/40 dark:border-amber-900/70 dark:bg-amber-950/25'
                    : 'border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/40'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${
                      item.unlocked
                        ? 'border-amber-300 bg-amber-100 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'border-slate-200 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-600'
                    }`}
                  >
                    <AchievementIcon icon={item.icon} className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`text-sm font-semibold ${
                          item.unlocked
                            ? 'text-slate-900 dark:text-slate-100'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-medium whitespace-nowrap shrink-0 ${
                          item.unlocked
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {item.unlocked ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Zdobyta
                          </>
                        ) : (
                          <>
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            W trakcie
                          </>
                        )}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Pasek postępu odznaki */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>Postęp</span>
                    <span className="font-mono-num">
                      {item.current}/{item.target} ({item.percent}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        item.unlocked
                          ? 'bg-amber-600 dark:bg-amber-400'
                          : 'bg-sky-700/70 dark:bg-sky-400/70'
                      }`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

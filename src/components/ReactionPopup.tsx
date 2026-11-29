import { useCurrentReaction } from '../utils/sounds';

const TONE: Record<string, string> = {
  correct: 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950 dark:text-emerald-100',
  passed: 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-600 dark:bg-amber-950 dark:text-amber-100',
  wrong: 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950 dark:text-rose-100',
  review: 'border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-100',
};

/** Zabawna emotka z hasłem po odpowiedzi; nie blokuje kliknięć. */
export function ReactionPopup() {
  const reaction = useCurrentReaction();
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4 md:top-24"
    >
      {reaction && (
        <div
          key={reaction.id}
          style={{ animationDuration: reaction.kind === 'passed' ? '2.6s' : '1.5s' }}
          className={`reaction-pop flex items-center gap-3 rounded-2xl border px-5 py-3 shadow-lg ${TONE[reaction.kind]}`}
        >
          <span
            aria-hidden="true"
            className={`text-4xl leading-none ${reaction.kind === 'wrong' ? 'reaction-shake' : 'reaction-bounce'}`}
          >
            {reaction.emoji}
          </span>
          <span className="text-base font-semibold sm:text-lg">{reaction.text}</span>
        </div>
      )}
    </div>
  );
}

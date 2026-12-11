import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { TOUR_STEPS } from '../data/usageGuide';

interface TourOverlayProps {
  open: boolean;
  onClose: () => void;
}

interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
}

const PAD = 6;
const GAP = 12;
const POP_WIDTH = 340;

/** Pierwszy widoczny element pasujący do selektora (np. menu desktopowe albo mobilne). */
function findTarget(selector: string): HTMLElement | null {
  const all = Array.from(document.querySelectorAll<HTMLElement>(selector));
  return (
    all.find((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    }) ?? null
  );
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(Math.max(n, min), Math.max(min, max));
}

/**
 * Krótka wycieczka po ekranie Start: podświetla kolejne elementy i opisuje je w dymku.
 * Bez zewnętrznych bibliotek i bez animacji (działa tak samo przy „ogranicz ruch”).
 */
export function TourOverlay({ open, onClose }: TourOverlayProps) {
  const [step, setStep] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const [popH, setPopH] = useState(200);
  const [viewport, setViewport] = useState({ w: 0, h: 0 });
  const popRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const current = TOUR_STEPS[step];
  const isLast = step === TOUR_STEPS.length - 1;

  // Za każdym otwarciem zaczynamy od pierwszego kroku i zapamiętujemy fokus
  useEffect(() => {
    if (!open) return;
    setStep(0);
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    return () => {
      restoreFocusRef.current?.focus?.();
    };
  }, [open]);

  const measure = useCallback(() => {
    setViewport({ w: window.innerWidth, h: window.innerHeight });
    const el = findTarget(current.selector);
    if (!el) {
      setBox(null);
      return;
    }
    const r = el.getBoundingClientRect();
    setBox({ top: r.top - PAD, left: r.left - PAD, width: r.width + PAD * 2, height: r.height + PAD * 2 });
  }, [current.selector]);

  // Przewiń do elementu (jeśli nie jest w całości widoczny), potem zmierz jego położenie
  useLayoutEffect(() => {
    if (!open) return;
    const el = findTarget(current.selector);
    if (el) {
      const r = el.getBoundingClientRect();
      const fits = r.top >= 72 && r.bottom <= window.innerHeight - 8;
      if (!fits) {
        const tall = r.height > window.innerHeight * 0.5;
        el.scrollIntoView({ block: tall ? 'start' : 'center', behavior: 'instant' });
      }
    }
    measure();
    const raf = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(raf);
  }, [open, current.selector, measure]);

  useEffect(() => {
    if (!open) return;
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [open, measure]);

  // Wysokość dymka do wyboru miejsca (pod albo nad elementem)
  useLayoutEffect(() => {
    if (open && popRef.current) setPopH(popRef.current.offsetHeight);
  }, [open, step, viewport.w]);

  // Fokus na przycisku „Dalej” w każdym kroku
  useEffect(() => {
    if (open) nextRef.current?.focus();
  }, [open, step]);

  const goNext = useCallback(() => {
    if (isLast) onClose();
    else setStep((s) => s + 1);
  }, [isLast, onClose]);
  const goBack = useCallback(() => setStep((s) => Math.max(0, s - 1)), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goBack();
      } else if (e.key === 'Tab' && popRef.current) {
        // Fokus zostaje w dymku
        const items = Array.from(popRef.current.querySelectorAll<HTMLElement>('button'));
        if (items.length === 0) return;
        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        } else if (!popRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, goNext, goBack, onClose]);

  if (!open || viewport.w === 0) return null;

  const popW = Math.min(POP_WIDTH, viewport.w - GAP * 2);
  let popTop: number;
  let popLeft: number;
  if (!box) {
    popTop = Math.max(GAP, (viewport.h - popH) / 2);
    popLeft = (viewport.w - popW) / 2;
  } else {
    popLeft = clamp(box.left, GAP, viewport.w - popW - GAP);
    if (box.top + box.height + GAP + popH <= viewport.h) {
      popTop = box.top + box.height + GAP;
    } else if (box.top - GAP - popH >= GAP) {
      popTop = box.top - GAP - popH;
    } else {
      popTop = viewport.h - popH - GAP; // element zajmuje prawie cały ekran
    }
  }

  return (
    <div className="fixed inset-0 z-[70]">
      {/* Blokada kliknięć w stronę pod spodem */}
      <div className="absolute inset-0" aria-hidden="true" />
      {box ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute rounded-lg outline outline-2 outline-sky-400"
          style={{
            top: box.top,
            left: box.left,
            width: box.width,
            height: box.height,
            boxShadow: '0 0 0 9999px rgba(2, 6, 23, 0.62)',
          }}
        />
      ) : (
        <div className="pointer-events-none absolute inset-0 bg-slate-950/60" aria-hidden="true" />
      )}

      <div
        ref={popRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-title"
        aria-describedby="tour-text"
        className="absolute rounded-xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900"
        style={{ top: popTop, left: popLeft, width: popW }}
      >
        <p className="font-mono-num text-xs font-medium text-slate-500 dark:text-slate-400">
          Krok {step + 1} z {TOUR_STEPS.length}
        </p>
        <h2 id="tour-title" className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
          {current.title}
        </h2>
        <p id="tour-text" className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {current.text}
        </p>

        <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
          {TOUR_STEPS.map((s, i) => (
            <span
              key={s.id}
              className={`h-1.5 rounded-full ${
                i === step ? 'w-5 bg-sky-700 dark:bg-sky-400' : 'w-1.5 bg-slate-300 dark:bg-slate-600'
              }`}
            />
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-500 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:text-slate-400 dark:hover:text-slate-100"
          >
            Pomiń
          </button>
          <div className="flex gap-2">
            {step > 0 && (
              <button
                type="button"
                onClick={goBack}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Wstecz
              </button>
            )}
            <button
              ref={nextRef}
              type="button"
              onClick={goNext}
              className="rounded-lg bg-sky-700 px-3 py-1.5 text-sm font-semibold text-white hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              {isLast ? 'Zakończ' : 'Dalej'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

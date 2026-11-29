import { useSyncExternalStore } from 'react';

/**
 * Krótkie, zabawne reakcje na odpowiedzi: dźwięk (prawdziwe nagrania CC0 z public/sounds/,
 * patrz public/sounds/CREDITS.md) oraz wyskakująca emotka z hasłem.
 * Dźwięki grają wyłącznie w reakcji na kliknięcie użytkownika, więc nie łamią
 * zasad autoodtwarzania przeglądarek.
 */

export type ReactionKind = 'correct' | 'wrong' | 'review' | 'passed';

const MUTE_KEY = 'bonds-sound-muted';

/** Pliki dla każdej reakcji; przy kilku wariantach losujemy jeden. */
const SOUND_FILES: Record<ReactionKind, { files: string[]; volume: number }> = {
  correct: { files: ['applause.mp3'], volume: 0.5 },
  wrong: { files: ['wrong-trombone.mp3', 'wrong-laugh.mp3'], volume: 0.45 },
  review: { files: ['review.mp3'], volume: 0.45 },
  passed: { files: ['fanfare.mp3'], volume: 0.55 },
};

// ---------- Wyciszenie (zapamiętywane w localStorage) ----------

function readMuted(): boolean {
  try {
    return window.localStorage.getItem(MUTE_KEY) === 'true';
  } catch {
    return false;
  }
}

let muted = typeof window !== 'undefined' ? readMuted() : false;
const muteListeners = new Set<() => void>();

export function isSoundMuted(): boolean {
  return muted;
}

export function setSoundMuted(next: boolean): void {
  muted = next;
  try {
    window.localStorage.setItem(MUTE_KEY, String(next));
  } catch {
    // Tryb prywatny: ustawienie obowiązuje do końca sesji
  }
  if (next) stopAll();
  muteListeners.forEach((l) => l());
}

function subscribeMuted(listener: () => void): () => void {
  muteListeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === MUTE_KEY) {
      muted = readMuted();
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    muteListeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function useSoundMuted(): [boolean, (next: boolean) => void] {
  const value = useSyncExternalStore(subscribeMuted, isSoundMuted, () => false);
  return [value, setSoundMuted];
}

// ---------- Odtwarzanie ----------

const audioElements = new Map<string, HTMLAudioElement>();

function getAudio(file: string): HTMLAudioElement {
  let el = audioElements.get(file);
  if (!el) {
    el = new Audio(`${import.meta.env.BASE_URL}sounds/${file}`);
    el.preload = 'auto';
    audioElements.set(file, el);
  }
  return el;
}

function stopAll(): void {
  audioElements.forEach((el) => {
    el.pause();
    el.currentTime = 0;
  });
}

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function playSound(kind: ReactionKind): void {
  if (muted || typeof window === 'undefined') return;
  // Nowa reakcja przerywa poprzednią, żeby dźwięki się nie nakładały
  stopAll();
  const { files, volume } = SOUND_FILES[kind];
  const el = getAudio(pick(files));
  el.volume = volume;
  el.currentTime = 0;
  el.play().catch(() => {
    // Brak pliku albo przeglądarka zablokowała dźwięk: zostaje sama emotka
  });
}

/** Wczytuje pliki z wyprzedzeniem, żeby pierwszy dźwięk nie miał opóźnienia. */
export function preloadSounds(): void {
  if (typeof window === 'undefined') return;
  Object.values(SOUND_FILES).forEach(({ files }) => files.forEach((f) => getAudio(f)));
}

// ---------- Wyskakujące emotki ----------

export interface Reaction {
  id: number;
  kind: ReactionKind;
  emoji: string;
  text: string;
}

const REACTION_TEXTS: Record<ReactionKind, { emoji: string[]; text: string[] }> = {
  correct: {
    emoji: ['👏', '🎉', '🤩', '💪', '🥳'],
    text: [
      'Brawo!',
      'Kupon wypłacony!',
      'Pewne jak obligacja skarbowa!',
      'Rentowność w górę!',
      'Rating AAA!',
      'Duration pod kontrolą!',
      'Tak jest!',
    ],
  },
  wrong: {
    emoji: ['🤦', '🙈', '😬', '📉', '🫠'],
    text: [
      'Ups… default!',
      'Ta odpowiedź ma rating CCC',
      'Cena spadła poniżej nominału',
      'Spread się rozjechał',
      'Emitent nie spłacił…',
      'Nie tym razem!',
    ],
  },
  review: {
    emoji: ['🤔', '🔁', '🧠', '😅'],
    text: [
      'Wróci jak kupon',
      'Odsetki od wiedzy narosną',
      'Do powtórki, bez paniki',
      'Rolujemy na później',
    ],
  },
  passed: {
    emoji: ['🏆', '🎺', '🥇', '🎊'],
    text: ['Test zaliczony!', 'Najwyższy rating!', 'Mistrz obligacji!'],
  },
};

let reactionSeq = 0;
let currentReaction: Reaction | null = null;
let hideTimer: number | undefined;
const reactionListeners = new Set<() => void>();

function emitReaction(next: Reaction | null): void {
  currentReaction = next;
  reactionListeners.forEach((l) => l());
}

function subscribeReaction(listener: () => void): () => void {
  reactionListeners.add(listener);
  return () => reactionListeners.delete(listener);
}

export function useCurrentReaction(): Reaction | null {
  return useSyncExternalStore(subscribeReaction, () => currentReaction, () => null);
}

/** Pokazuje emotkę z hasłem i gra pasujący dźwięk (o ile nie jest wyciszony). */
export function celebrate(kind: ReactionKind): void {
  playSound(kind);
  if (typeof window === 'undefined') return;
  const texts = REACTION_TEXTS[kind];
  reactionSeq += 1;
  emitReaction({ id: reactionSeq, kind, emoji: pick(texts.emoji), text: pick(texts.text) });
  window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => emitReaction(null), kind === 'passed' ? 2600 : 1500);
}

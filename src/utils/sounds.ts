import { useSyncExternalStore } from 'react';

/**
 * Krótkie efekty dźwiękowe nagradzające poprawne odpowiedzi.
 *
 * Najpierw próbujemy odtworzyć plik z public/sounds/ (wygenerowany jednorazowo
 * skryptem scripts/generate-sounds.mjs przez ElevenLabs). Jeśli pliku nie ma albo
 * nie da się go odtworzyć, grany jest krótki dźwięk syntetyzowany w Web Audio.
 * Dźwięki są odtwarzane wyłącznie w reakcji na kliknięcie użytkownika,
 * więc nie łamią zasad autoodtwarzania przeglądarek.
 */

export type SoundName = 'applause' | 'fanfare';

const MUTE_KEY = 'bonds-sound-muted';
const FILE_VOLUME = 0.35;

// ---------- Wyciszenie (zapamiętywane w localStorage) ----------

function readMuted(): boolean {
  try {
    return window.localStorage.getItem(MUTE_KEY) === 'true';
  } catch {
    return false;
  }
}

let muted = typeof window !== 'undefined' ? readMuted() : false;
const listeners = new Set<() => void>();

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
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === MUTE_KEY) {
      muted = readMuted();
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function useSoundMuted(): [boolean, (next: boolean) => void] {
  const value = useSyncExternalStore(subscribe, isSoundMuted, () => false);
  return [value, setSoundMuted];
}

// ---------- Odtwarzanie plików ----------

const fileUnavailable = new Set<SoundName>();
const audioElements = new Map<SoundName, HTMLAudioElement>();

function soundUrl(name: SoundName): string {
  return `${import.meta.env.BASE_URL}sounds/${name}.mp3`;
}

function getAudio(name: SoundName): HTMLAudioElement {
  let el = audioElements.get(name);
  if (!el) {
    el = new Audio(soundUrl(name));
    el.preload = 'auto';
    el.volume = FILE_VOLUME;
    el.addEventListener('error', () => {
      fileUnavailable.add(name);
    });
    audioElements.set(name, el);
  }
  return el;
}

function stopAll(): void {
  audioElements.forEach((el) => {
    el.pause();
    el.currentTime = 0;
  });
  activeSynthNodes.forEach((n) => {
    try {
      n.stop();
    } catch {
      // już zatrzymany
    }
  });
  activeSynthNodes.clear();
}

export function playSound(name: SoundName): void {
  if (muted || typeof window === 'undefined') return;
  // Fanfara ma pierwszeństwo: przerywa oklaski, żeby się nie nakładały
  stopAll();

  if (fileUnavailable.has(name)) {
    playSynth(name);
    return;
  }

  const el = getAudio(name);
  el.currentTime = 0;
  el.play().catch(() => {
    fileUnavailable.add(name);
    playSynth(name);
  });
}

/** Wczytuje pliki z wyprzedzeniem, żeby pierwszy dźwięk nie miał opóźnienia. */
export function preloadSounds(): void {
  if (typeof window === 'undefined') return;
  (['applause', 'fanfare'] as SoundName[]).forEach((n) => getAudio(n));
}

// ---------- Synteza Web Audio (zapas) ----------

let ctx: AudioContext | null = null;
const activeSynthNodes = new Set<AudioScheduledSourceNode>();

function getContext(): AudioContext | null {
  if (ctx) return ctx;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  ctx = new Ctor();
  return ctx;
}

function track(node: AudioScheduledSourceNode): void {
  activeSynthNodes.add(node);
  node.onended = () => activeSynthNodes.delete(node);
}

function playSynth(name: SoundName): void {
  const ac = getContext();
  if (!ac) return;
  if (ac.state === 'suspended') void ac.resume();
  if (name === 'applause') synthApplause(ac);
  else synthFanfare(ac);
}

/** Ok. 1,2 s oklasków: seria krótkich, filtrowanych impulsów szumu. */
function synthApplause(ac: AudioContext): void {
  const now = ac.currentTime;
  const duration = 1.2;
  const master = ac.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.25, now + 0.05);
  master.gain.setValueAtTime(0.25, now + duration - 0.4);
  master.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  master.connect(ac.destination);

  // Bufor z klaśnięciami w losowych momentach
  const sr = ac.sampleRate;
  const buffer = ac.createBuffer(1, Math.floor(sr * duration), sr);
  const data = buffer.getChannelData(0);
  const claps = 70;
  for (let c = 0; c < claps; c++) {
    const start = Math.floor(Math.random() * (data.length - sr * 0.03));
    const len = Math.floor(sr * (0.008 + Math.random() * 0.012));
    const amp = 0.4 + Math.random() * 0.6;
    for (let i = 0; i < len; i++) {
      const env = Math.exp((-6 * i) / len);
      data[start + i] += (Math.random() * 2 - 1) * amp * env;
    }
  }

  const src = ac.createBufferSource();
  src.buffer = buffer;
  const bp = ac.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 1500;
  bp.Q.value = 0.7;
  src.connect(bp).connect(master);
  src.start(now);
  track(src);
}

/** Ok. 1,6 s fanfary: akord łamany C–E–G–C i wybrzmiewający akord. */
function synthFanfare(ac: AudioContext): void {
  const now = ac.currentTime;
  const master = ac.createGain();
  master.gain.value = 0.18;
  const lp = ac.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 2400;
  master.connect(lp).connect(ac.destination);

  const note = (freq: number, start: number, len: number) => {
    for (const detune of [-6, 6]) {
      const osc = ac.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.value = freq;
      osc.detune.value = detune;
      const g = ac.createGain();
      const t0 = now + start;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.03);
      g.gain.setValueAtTime(0.5, t0 + len * 0.6);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
      osc.connect(g).connect(master);
      osc.start(t0);
      osc.stop(t0 + len + 0.05);
      track(osc);
    }
  };

  // C5, E5, G5 krótko, potem C6 z akordem
  note(523.25, 0, 0.16);
  note(659.25, 0.15, 0.16);
  note(783.99, 0.3, 0.16);
  note(1046.5, 0.45, 1.1);
  note(659.25, 0.45, 1.1);
  note(783.99, 0.45, 1.1);
}

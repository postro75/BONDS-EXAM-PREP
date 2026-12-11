import type { TabId } from '../types';

/**
 * Treść przewodnika „Jak korzystać ze strony”: jedno źródło dla sekcji na ekranie Start,
 * wycieczki po stronie i ściągi PDF (scripts/build-cheatsheet-pdf.mjs).
 * Plik zawiera wyłącznie dane (bez JSX i bez importów wartości), żeby skrypt Node mógł go wczytać.
 */

export type GuideIcon = 'book' | 'calculator' | 'exam' | 'repeat' | 'save' | 'target' | 'bulb';

export const GUIDE_LOOP: {
  n: number;
  title: string;
  where: string;
  what: string;
  tabs: TabId[];
  icon: GuideIcon;
}[] = [
  {
    n: 1,
    title: 'Poznaj',
    where: 'Nauka',
    what: 'Czytaj po kolei. Przy każdym temacie masz wyprowadzenie i krótkie „najważniejsze”.',
    tabs: ['podstawy', 'wycena', 'teoria', 'duration', 'floatery'],
    icon: 'book',
  },
  {
    n: 2,
    title: 'Przećwicz',
    where: 'Ćwiczenia',
    what: 'Najpierw licz sam, potem porównaj z rozwiązaniem. Kalkulatorem sprawdzaj wyniki.',
    tabs: ['zadanie', 'kalkulator'],
    icon: 'calculator',
  },
  {
    n: 3,
    title: 'Zmierz się z egzaminem',
    where: 'Ćwiczenia',
    what: 'Zacznij od przeglądu czterech zadań, potem rozwiązuj je w proponowanej tam kolejności.',
    tabs: ['egzaminy'],
    icon: 'exam',
  },
  {
    n: 4,
    title: 'Utrwal',
    where: 'Powtórka',
    what: 'Fiszki po kilka minut dziennie, test na koniec bloku, wzory i mapa myśli przed egzaminem.',
    tabs: ['fiszki', 'test', 'wzory', 'mapa'],
    icon: 'repeat',
  },
];

export const GUIDE_SCREEN_LEGEND: { n: number; title: string; text: string }[] = [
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

export const GUIDE_TIPS: { title: string; text: string; icon: GuideIcon }[] = [
  {
    title: 'Postęp jest tylko w tej przeglądarce',
    text: 'Strona nie ma kont. Raz na jakiś czas pobierz plik z postępem, a na innym urządzeniu go wczytaj.',
    icon: 'save',
  },
  {
    title: 'Najpierw licz, potem odkrywaj',
    text: 'W Egzaminach KNF nie klikaj od razu „Pokaż rozwiązanie”. Spróbuj sam, dopiero potem porównaj.',
    icon: 'target',
  },
  {
    title: 'Błędy to materiał do nauki',
    text: 'W teście użyj trybu „Powtórka błędnych”. Quiz z wyjaśnieniami pokazuje, dlaczego odpowiedź była zła.',
    icon: 'repeat',
  },
  {
    title: 'Utknąłeś w zadaniu? Wróć do teorii',
    text: 'W Egzaminach KNF zakładka „Teoria do zadania” zbiera wzory i odnośniki do potrzebnych tematów.',
    icon: 'book',
  },
  {
    title: 'Wzory i mapa jako ściąga',
    text: 'Zakładka Wzory zbiera wszystkie wzory w jednym miejscu, a Mapa myśli pokazuje, jak tematy się łączą.',
    icon: 'bulb',
  },
];

export const GUIDE_PLANS: { title: string; subtitle: string; steps: { when: string; what: string }[] }[] = [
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

/** Kroki wycieczki po ekranie Start. `selector` wskazuje element; pierwszy widoczny wygrywa. */
export const TOUR_STEPS: { id: string; selector: string; title: string; text: string }[] = [
  {
    id: 'menu',
    selector: '[data-tour="menu"]',
    title: 'Menu w kolejności nauki',
    text: 'Trzy grupy: Nauka, Ćwiczenia, Powtórka. Zaczynaj od lewej i idź w prawo. Na telefonie to przewijany pasek zakładek.',
  },
  {
    id: 'settings',
    selector: '[data-tour="settings"]',
    title: 'Dźwięk i tryb ciemny',
    text: 'Wyciszysz dźwięki reakcji i przełączysz motyw jasny lub ciemny.',
  },
  {
    id: 'progress',
    selector: '[data-tour="progress"]',
    title: 'Twój postęp',
    text: 'Tu widzisz, ile teorii, fiszek i testów masz za sobą. W pozostałych zakładkach te wskaźniki są w stopce jako pierścienie, razem z odznakami.',
  },
  {
    id: 'save',
    selector: '#zapis-postepu',
    title: 'Zapisuj postęp w pliku',
    text: 'Strona nie ma kont. Postęp jest tylko w tej przeglądarce, więc raz na jakiś czas pobierz plik z postępem.',
  },
  {
    id: 'guide',
    selector: '#jak-korzystac > summary',
    title: 'Przewodnik zawsze pod ręką',
    text: 'Tu są cztery kroki nauki, mapa ekranu i plany. Wycieczkę możesz uruchomić ponownie z tej sekcji.',
  },
];

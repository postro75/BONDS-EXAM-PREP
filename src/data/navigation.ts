import type { TabId } from '../types';

/** Nazwy zakładek widoczne w menu i w odnośnikach. */
export const TAB_LABELS: Record<TabId, string> = {
  start: 'Start',
  podstawy: 'Podstawy',
  wycena: 'Wycena',
  teoria: 'Krzywa i stopy',
  duration: 'Duration i immunizacja',
  floatery: 'Floatery i opcje',
  zadanie: 'Zadania',
  egzaminy: 'Egzaminy KNF',
  kalkulator: 'Kalkulator',
  wzory: 'Wzory',
  mapa: 'Mapa myśli',
  fiszki: 'Fiszki',
  test: 'Test',
  prezentacje: 'Prezentacje dodatkowe',
};

export interface NavGroup {
  id: 'nauka' | 'cwiczenia' | 'powtorka';
  label: string;
  hint: string;
  tabs: TabId[];
}

/** Menu: Start + trzy grupy w kolejności nauki. */
export const NAV_GROUPS: readonly NavGroup[] = [
  {
    id: 'nauka',
    label: 'Nauka',
    hint: 'Teoria krok po kroku',
    tabs: ['podstawy', 'wycena', 'teoria', 'duration', 'floatery'],
  },
  {
    id: 'cwiczenia',
    label: 'Ćwiczenia',
    hint: 'Zadania i obliczenia',
    tabs: ['zadanie', 'egzaminy', 'kalkulator'],
  },
  {
    id: 'powtorka',
    label: 'Powtórka',
    hint: 'Wzory, mapa, fiszki, test i prezentacje',
    tabs: ['wzory', 'mapa', 'fiszki', 'test', 'prezentacje'],
  },
];

export function groupOfTab(tab: TabId): NavGroup | undefined {
  return NAV_GROUPS.find((g) => g.tabs.includes(tab));
}

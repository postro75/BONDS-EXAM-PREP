import type { TabId } from '../types';

/**
 * Teoria potrzebna do zadań egzaminacyjnych KNF (zakładka „Egzaminy KNF”).
 * Numery wzorów odpowiadają materiałowi PDF „Obligacje – teoria potrzebna do rozwiązania
 * zadań egzaminacyjnych KNF” (public/materialy/Obligacje_teoria_do_zadan_KNF.pdf).
 */

export const EXAM_THEORY_PDF = 'materialy/Obligacje_teoria_do_zadan_KNF.pdf';
export const EXAM_SOLUTIONS_PDF = 'materialy/Obligacje_zadania_KNF_rozwiazania.pdf';
export const LECTURE_PPTX = 'materialy/Obligacje_v13.pptx';
export const OVERVIEW_PDF = 'materialy/Obligacje_KNF_przeglad_zadan.pdf';
export const GUIDE_CHEATSHEET_PDF = 'materialy/Obligacje_sciaga_jak_korzystac.pdf';

/** ● – temat potrzebny do obliczeń, ○ – do interpretacji lub uzasadnienia, '' – niepotrzebny. */
export type Need = '●' | '○' | '';

export interface TheoryMapRow {
  topic: string;
  /** Rozdział materiału PDF */
  chapter: number;
  tab: TabId;
  /** Kolejność kolumn: marzec 2004, 12.12.2010, maj 2011, 18.12.2011 */
  needs: [Need, Need, Need, Need];
}

export const THEORY_MAP: readonly TheoryMapRow[] = [
  { topic: 'Kapitalizacja roczna, półroczna, ciągła', chapter: 1, tab: 'wycena', needs: ['●', '●', '●', '●'] },
  { topic: 'Renta, wartość przyszła, reinwestycja', chapter: 2, tab: 'wycena', needs: ['●', '●', '', '●'] },
  { topic: 'Cena obligacji', chapter: 3, tab: 'wycena', needs: ['●', '●', '●', '●'] },
  { topic: 'Rentowność do wykupu (YTM)', chapter: 4, tab: 'wycena', needs: ['●', '●', '', '●'] },
  { topic: 'Cena obligacji w czasie', chapter: 5, tab: 'teoria', needs: ['●', '●', '', '●'] },
  { topic: 'Stopy spot i czynniki dyskontowe', chapter: 6, tab: 'teoria', needs: ['●', '', '●', '●'] },
  { topic: 'Bootstrapping', chapter: 7, tab: 'teoria', needs: ['●', '', '', '●'] },
  { topic: 'Stopy forward', chapter: 8, tab: 'teoria', needs: ['●', '', '○', '○'] },
  { topic: 'Kształt i przesunięcia krzywej', chapter: 9, tab: 'teoria', needs: ['●', '○', '○', ''] },
  { topic: 'Duration (Macaulay)', chapter: 10, tab: 'duration', needs: ['●', '●', '●', '○'] },
  { topic: 'Modified duration, DV01', chapter: 11, tab: 'duration', needs: ['●', '○', '', '○'] },
  { topic: 'Convexity', chapter: 12, tab: 'duration', needs: ['●', '○', '●', '●'] },
  { topic: 'Portfel; barbell i bullet', chapter: 13, tab: 'duration', needs: ['●', '', '●', ''] },
  { topic: 'Horizon return', chapter: 14, tab: 'teoria', needs: ['●', '●', '', '●'] },
  { topic: 'Scenariusze krzywej, roll-down', chapter: 15, tab: 'teoria', needs: ['●', '', '', ''] },
  { topic: 'Horyzont równy duration', chapter: 16, tab: 'teoria', needs: ['○', '●', '', ''] },
  { topic: 'Immunizacja (Redington)', chapter: 17, tab: 'duration', needs: ['', '○', '●', ''] },
  { topic: 'Obligacje w walucie obcej', chapter: 18, tab: 'teoria', needs: ['', '', '', '●'] },
  { topic: 'Spread, Z-spread, OAS', chapter: 19, tab: 'floatery', needs: ['', '', '', '●'] },
  { topic: 'Opcje wbudowane, zmienność', chapter: 20, tab: 'floatery', needs: ['', '', '', '●'] },
];

export interface ExamTheoryStep {
  punkt: string;
  kroki: string;
  /** Numery wzorów w materiale PDF */
  wzory: string;
  tabs: TabId[];
}

export interface ExamTheory {
  /** Kluczowe wzory zadania (TeX) */
  keyFormulas: { label: string; tex: string }[];
  steps: ExamTheoryStep[];
}

/** Kolejność jak w pliku egzaminyKnfObligacje.md: 2004, 2010, 2011-05, 2011-12. */
export const EXAM_THEORY: readonly ExamTheory[] = [
  {
    keyFormulas: [
      {
        label: 'Bootstrapping',
        tex: 's_n=\\left(\\frac{C+N}{P_n-\\sum_{t=1}^{n-1}\\frac{C}{(1+s_t)^t}}\\right)^{1/n}-1',
      },
      { label: 'Stopa forward', tex: 'f_{a,b}=\\left[\\frac{(1+s_b)^b}{(1+s_a)^a}\\right]^{\\frac{1}{b-a}}-1' },
      { label: 'Duration i modified duration', tex: 'D=\\frac{1}{P}\\sum_{t=1}^{n}t\\,\\frac{CF_t}{(1+y)^t},\\qquad MD=\\frac{D}{1+y}' },
      { label: 'Convexity', tex: 'CX=\\frac{1}{P(1+y)^2}\\sum_{t=1}^{n}t(t+1)\\frac{CF_t}{(1+y)^t}' },
      { label: 'Stopa zwrotu portfela w horyzoncie H', tex: '1+R_p=\\sum_i u_i\\,\\frac{W_{H,i}}{P_{0,i}},\\qquad r_H=(1+R_p)^{1/H}-1' },
    ],
    steps: [
      { punkt: '1', kroki: 'Cena obligacji 5-letniej = 100 (kupon = YTM); bootstrapping stopy spot 5-letniej.', wzory: '(11), (20), (21)', tabs: ['teoria'] },
      { punkt: '2', kroki: 'Stopy forward f(4,5) i f(4,6) ze stóp spot.', wzory: '(23), (24)', tabs: ['teoria'] },
      { punkt: '3', kroki: 'Duration obligacji 7-letniej, potem modified duration.', wzory: '(29), (32), (35)', tabs: ['duration'] },
      { punkt: '4', kroki: 'Convexity obligacji 7-letniej.', wzory: '(39)', tabs: ['duration'] },
      { punkt: '5', kroki: 'Wartość każdej obligacji po 2 latach przy krzywej +1 p.p.; stopy zwrotu portfeli.', wzory: '(17), (46), (47), (49)', tabs: ['teoria'] },
      { punkt: '6', kroki: 'Porównanie ABC i XYZ: duration, convexity, kupony, kształt krzywej.', wzory: '(43), (44), (45), (50)', tabs: ['duration', 'teoria'] },
      { punkt: '7', kroki: 'Ceny zakupu przy krzywej y = x + 2, wartość po 2 latach, stopy zwrotu.', wzory: '(28), (9), (46), (47), (49)', tabs: ['teoria'] },
      { punkt: '8', kroki: 'Interpretacja: moment zmiany krzywej, roll-down, horyzont a duration.', wzory: '(50), (51)', tabs: ['teoria'] },
    ],
  },
  {
    keyFormulas: [
      { label: 'Cena przy kuponie płatnym m razy w roku', tex: 'P=\\frac{C}{m}\\cdot\\frac{1-(1+i)^{-nm}}{i}+\\frac{N}{(1+i)^{nm}},\\qquad i=\\frac{y}{m}' },
      { label: 'Wartość w horyzoncie i stopa zwrotu', tex: 'W_H=\\sum_{t\\le H}C\\,(1+r_{re})^{H-t}+P_H,\\qquad R_H=\\frac{W_H}{P_0}-1' },
      { label: 'Stopa nominalna przy m okresach w roku', tex: 'r_H=m\\left[\\left(\\frac{W_H}{P_0}\\right)^{\\frac{1}{mH}}-1\\right]' },
      { label: 'Horyzont, w którym stopa zwrotu = YTM z dnia zakupu', tex: 'H^{*}=T_1+\\frac{\\ln\\left(W_{T_1}^{*}/W_{T_1}\\right)}{m\\,\\ln\\left(\\frac{1+i_0}{1+i_1}\\right)}' },
    ],
    steps: [
      { punkt: '1.1', kroki: 'Cena przy YTM 8%, kupon półroczny (20 okresów po 4%).', wzory: '(10)', tabs: ['wycena'] },
      { punkt: '1.2', kroki: 'Cena po roku przy 6%; reinwestycja kuponów po 5%; stopa zwrotu za rok.', wzory: '(10), (8), (46), (47)', tabs: ['wycena', 'teoria'] },
      { punkt: '1.3', kroki: 'Duration przy 8%; wartość inwestycji w horyzoncie H = D; zrealizowana stopa zwrotu.', wzory: '(30), (46), (48)', tabs: ['duration', 'teoria'] },
      { punkt: '1.4', kroki: 'Horyzont, przy którym zrealizowana stopa zwrotu wynosi 8%.', wzory: '(52), (51)', tabs: ['teoria'] },
    ],
  },
  {
    keyFormulas: [
      { label: 'Czynnik dyskontowy przy kapitalizacji ciągłej', tex: 'd_t=e^{-z_t t}' },
      { label: 'Duration i convexity (kapitalizacja ciągła)', tex: 'D=\\sum_t t\\,w_t,\\qquad CX=\\sum_t t^2 w_t,\\qquad w_t=\\frac{CF_t\\,e^{-z_t t}}{P}' },
      { label: 'Warunki Redingtona', tex: 'PV_A=PV_L,\\qquad D_A=D_L,\\qquad CX_A\\ge CX_L' },
      { label: 'Udziały przy dwóch instrumentach', tex: 'u_a=\\frac{D_L-D_b}{D_a-D_b},\\qquad n_a=\\frac{u_a\\,PV_L}{P_a}' },
    ],
    steps: [
      { punkt: '1.1', kroki: 'Czynniki dyskontowe; PV, duration i convexity zobowiązań; ceny, duration i convexity instrumentów; udziały i liczba sztuk; test nadwyżki.', wzory: '(6), (19), (31), (40), (53)–(58), (56)', tabs: ['wycena', 'duration'] },
      { punkt: '1.2', kroki: 'Rodzina portfeli z trzech instrumentów; porównanie convexity aktywów i zobowiązań; ograniczenia immunizacji.', wzory: '(59), (45), (55)', tabs: ['duration'] },
    ],
  },
  {
    keyFormulas: [
      { label: 'Bootstrapping (czynniki dyskontowe)', tex: 'd_n=\\frac{P_n-C\\sum_{t=1}^{n-1}d_t}{C+N},\\qquad s_n=d_n^{-1/n}-1' },
      { label: 'YTM sprzedaży zerująca stopę zwrotu po roku', tex: 'y_1=\\frac{C+N}{P_0-C}-1' },
      { label: 'Kurs zrównujący stopy zwrotu (S – USD za 1 EUR)', tex: 'S_1^{*}=S_0\\cdot\\frac{1+R_{USD}}{1+R_{EUR}}' },
      { label: 'Koszt opcji', tex: '\\text{koszt opcji}=\\text{spread}-OAS' },
    ],
    steps: [
      { punkt: '1.1', kroki: 'Bootstrapping stóp spot 1, 2 i 3 lata; convexity X, Y, Z; YTM sprzedaży Y przy zerowej stopie zwrotu.', wzory: '(20), (21), (39), (16)', tabs: ['teoria', 'duration', 'wycena'] },
      { punkt: '1.2', kroki: 'Stopa zwrotu Y w EUR i U w USD; kurs EUR/USD zrównujący stopy zwrotu.', wzory: '(46), (47), (61), (62)', tabs: ['teoria'] },
      { punkt: '1.3', kroki: 'Koszt opcji = spread − OAS; interpretacja znaku; wpływ zmienności stóp na wartość obligacji z opcją put.', wzory: '(66), (67), (69)', tabs: ['floatery'] },
    ],
  },
];

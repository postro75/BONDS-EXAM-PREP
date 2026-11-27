import { FormulaGroup, NotationItem } from '../types';

export const NOTATION_ITEMS: readonly NotationItem[] = [
  {
    symbolTex: 's_n',
    description: 'stopa spot (YTM obligacji zerokuponowej) na n lat, kapitalizacja roczna',
  },
  {
    symbolTex: 'f(t,T)',
    description: 'stopa terminowa (forward), annualizowana, na okres od roku t do roku T',
  },
  {
    symbolTex: 'E({}_t s_n)',
    description: 'oczekiwana za t lat stopa spot na n lat',
  },
  {
    symbolTex: 'N,\\; C',
    description: 'wartość nominalna (N) oraz kupon roczny (C = c · N)',
  },
  {
    symbolTex: 'P_t',
    description: 'cena obligacji w chwili t (P₀ – cena dziś)',
  },
  {
    symbolTex: 'CF_k',
    description: 'przepływ pieniężny w roku k',
  },
  {
    symbolTex: 'h',
    description: 'horyzont inwestycji w latach',
  },
];

export const FORMULA_GROUPS: readonly FormulaGroup[] = [
  {
    id: 1,
    title: 'Stopy terminowe',
    subpartRef: 'Podpunkt 4.1',
    intro: 'Podstawowa zależność wynikająca z zasady braku arbitrażu:',
    formulas: [
      {
        label: 'Równość braku arbitrażu',
        tex: '(1 + s_T)^T = (1 + s_t)^t \\cdot (1 + f(t,T))^{T-t}',
      },
      {
        label: 'Wzór ogólny na annualizowaną stopę terminową',
        tex: 'f(t,T) = \\left[ \\dfrac{(1 + s_T)^T}{(1 + s_t)^t} \\right]^{\\frac{1}{T-t}} - 1',
      },
      {
        label: 'Roczna stopa terminowa (przypadek szczególny)',
        tex: 'f(t, t+1) = \\dfrac{(1 + s_{t+1})^{t+1}}{(1 + s_t)^t} - 1',
      },
      {
        label: 'Łączenie stóp terminowych',
        tex: '(1 + f(1,3))^2 = (1 + f(1,2)) \\cdot (1 + f(2,3))',
      },
    ],
  },
  {
    id: 2,
    title: 'Teoria oczekiwań',
    subpartRef: 'Podpunkt 4.2',
    intro: 'Stopa terminowa jest nieobciążoną prognozą przyszłej stopy spot:',
    formulas: [
      {
        label: 'Oczekiwana przyszła stopa spot',
        tex: 'E({}_t s_n) = f(t, t+n)',
        note: 'Np. E(₁s₁) = f(1,2) oraz E(₁s₂) = f(1,3).',
      },
    ],
  },
  {
    id: 3,
    title: 'Cena obligacji zerokuponowej',
    subpartRef: 'Podpunkt 4.3',
    formulas: [
      {
        label: 'Cena dziś',
        tex: 'P_0 = \\dfrac{N}{(1 + s_T)^T}',
      },
      {
        label: 'Oczekiwana cena za t lat (zostaje T − t lat do wykupu)',
        tex: '\\begin{aligned} P_t &= \\dfrac{N}{(1 + E({}_t s_{T-t}))^{T-t}} \\\\ &= \\dfrac{N}{(1 + f(t,T))^{T-t}} \\end{aligned}',
      },
    ],
  },
  {
    id: 4,
    title: 'Cena obligacji kuponowej ze stóp spot',
    subpartRef: 'Podpunkt 4.4',
    formulas: [
      {
        label: 'Cena dziś (portfel obligacji zerokuponowych)',
        tex: 'P_0 = \\sum_{k=1}^{T} \\dfrac{CF_k}{(1 + s_k)^k}',
        note: 'Gdzie CF_k = C dla k < T oraz CF_T = C + N.',
      },
      {
        label: 'Oczekiwana cena w chwili t (pozostałe przepływy dyskontowane oczekiwanymi stopami)',
        tex: 'P_t = \\sum_{k > t} \\dfrac{CF_k}{(1 + f(t,k))^{k-t}}',
      },
      {
        label: 'YTM (dla porównania)',
        tex: 'P_0 = \\sum_{k=1}^{T} \\dfrac{CF_k}{(1 + y)^k}',
        note: 'Rentowność do wykupu y to jednolita stopa dyskontowa dająca bieżącą cenę rynkową P₀.',
      },
    ],
  },
  {
    id: 5,
    title: 'Rentowność bieżąca',
    subpartRef: 'Podpunkt 4.4',
    formulas: [
      {
        label: 'Current yield (CY)',
        tex: 'CY = \\dfrac{C}{P_0}',
        note: 'Nie uwzględnia zmiany ceny ani reinwestycji kuponów, więc różni się od YTM i od całkowitej stopy zwrotu.',
      },
    ],
  },
  {
    id: 6,
    title: 'Całkowita stopa zwrotu w horyzoncie',
    subpartRef: 'Podpunkty 4.3, 4.4',
    formulas: [
      {
        label: 'Horyzont 1 rok',
        tex: 'TR_1 = \\dfrac{C + P_1}{P_0} - 1',
        note: 'Dla obligacji zerokuponowej C = 0, zatem TR₁ = P₁ / P₀ − 1.',
      },
      {
        label: 'Wartość końcowa w horyzoncie h lat (z reinwestycją kuponów po oczekiwanych stopach)',
        tex: 'W_h = \\sum_{k \\le h} C \\cdot (1 + f(k,h))^{h-k} + P_h',
      },
      {
        label: 'Dla horyzontu h = 2 lata',
        tex: 'W_2 = C \\cdot (1 + f(1,2)) + C + P_2',
      },
    ],
  },
  {
    id: 7,
    title: 'Annualizacja stopy zwrotu',
    subpartRef: 'Podpunkt 4.4b',
    formulas: [
      {
        label: 'Annualizowana całkowita stopa zwrotu (średnia geometryczna)',
        tex: 'TR_h = \\left( \\dfrac{W_h}{P_0} \\right)^{\\frac{1}{h}} - 1',
      },
    ],
  },
  {
    id: 8,
    title: 'Sprawdzian z teorii oczekiwań',
    subpartRef: 'Weryfikacja (4.3, 4.4)',
    intro:
      'Przy czystej teorii oczekiwań oczekiwana annualizowana stopa zwrotu z dowolnej obligacji wolnej od ryzyka w horyzoncie h lat równa się stopie spot s_h:',
    formulas: [
      {
        label: 'Reguła kontrolna',
        tex: 'TR_h = s_h',
        note: 'W wariancie 2: horyzont 1 rok → 6,00% (= s₁), horyzont 2 lata → 7,00% (= s₂).',
      },
    ],
  },
];

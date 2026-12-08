import { FormulaGroup, NotationItem } from '../types';

export const NOTATION_ITEMS: readonly NotationItem[] = [
  { symbolTex: 'N', description: 'wartość nominalna' },
  { symbolTex: 'c,\\; C', description: 'stopa kuponowa (c) i roczna kwota kuponu (C = c · N)' },
  { symbolTex: 'm', description: 'liczba płatności kuponu w roku (1 – rocznie, 2 – półrocznie)' },
  { symbolTex: 'T,\\; n', description: 'lata do wykupu (T) i liczba okresów kuponowych (n = T · m)' },
  { symbolTex: 'y', description: 'rentowność do wykupu (YTM), stopa roczna nominalna' },
  { symbolTex: 's_n', description: 'stopa spot (YTM obligacji zerokuponowej) na n lat, kapitalizacja roczna' },
  { symbolTex: 'f(t,T)', description: 'stopa terminowa (forward), annualizowana, na okres od roku t do roku T' },
  { symbolTex: 'E({}_t s_n)', description: 'oczekiwana za t lat stopa spot na n lat' },
  { symbolTex: 'P_t', description: 'cena obligacji w chwili t (P₀ – cena dziś)' },
  { symbolTex: 'CF_k', description: 'przepływ pieniężny w roku (okresie) k' },
  { symbolTex: 'AI', description: 'odsetki narosłe (accrued interest)' },
  { symbolTex: 'h', description: 'horyzont inwestycji w latach' },
  { symbolTex: 'D_{Mac},\\; D_{Mod}', description: 'duration Macaulaya (w latach) i duration zmodyfikowane' },
  { symbolTex: 'Conv', description: 'wypukłość (convexity); w konwencji ΔP/P ≈ −D_Mod·Δy + ½·Conv·(Δy)²' },
  { symbolTex: 'q,\\; d', description: 'marża floatera: kwotowana w warunkach emisji (q) i wymagana przez rynek (d)' },
  { symbolTex: '\\tau', description: 'czas do najbliższego resetu kuponu floatera, w latach' },
];


const BASIC_GROUPS: readonly FormulaGroup[] = [
  {
    id: 101,
    section: 'Podstawy i wycena',
    title: 'Cena obligacji',
    subpartRef: 'Podstawy, Wycena',
    formulas: [
      { label: 'Obligacja kuponowa (kupon roczny)', tex: 'P = \\sum_{t=1}^{T} \\dfrac{C}{(1+y)^t} + \\dfrac{N}{(1+y)^T}' },
      { label: 'Postać renty', tex: 'P = C \\cdot \\dfrac{1 - (1+y)^{-T}}{y} + \\dfrac{N}{(1+y)^T}' },
      { label: 'Kupony płacone m razy w roku', tex: 'P = \\sum_{k=1}^{n} \\dfrac{C/m}{(1+y/m)^k} + \\dfrac{N}{(1+y/m)^{n}}, \\qquad n = T \\cdot m' },
      { label: 'Obligacja zerokuponowa i jej YTM', tex: 'P = \\dfrac{N}{(1+y)^T}, \\qquad y = \\left(\\dfrac{N}{P}\\right)^{1/T} - 1' },
      { label: 'Wycena stopami spot', tex: 'P = \\sum_{t=1}^{T} \\dfrac{CF_t}{(1+s_t)^t}' },
    ],
  },
  {
    id: 102,
    section: 'Podstawy i wycena',
    title: 'Miary rentowności',
    subpartRef: 'Podstawy, Wycena',
    formulas: [
      { label: 'Rentowność bieżąca', tex: 'CY = \\dfrac{C}{P}' },
      { label: 'Definicja YTM (rozwiązywana iteracyjnie)', tex: 'P_{\\text{rynk}} = \\sum_{t=1}^{T} \\dfrac{CF_t}{(1+y)^t}' },
      {
        label: 'Interpolacja liniowa YTM',
        tex: 'y \\approx y_1 + \\dfrac{P(y_1) - P}{P(y_1) - P(y_2)} \\cdot (y_2 - y_1)',
        note: 'Cena rynkowa P musi leżeć między P(y₁) a P(y₂); inaczej to ekstrapolacja.',
      },
      { label: 'Przybliżenie kontrolne YTM', tex: 'YTM \\approx \\dfrac{C + (N - P)/T}{(N + P)/2}' },
      { label: 'Efektywna stopa roczna', tex: 'EAR = \\left(1 + \\dfrac{y}{m}\\right)^m - 1' },
      { label: 'Relacje (premia / dyskonto)', tex: 'P > N: \\; c > CY > y, \\qquad P < N: \\; c < CY < y' },
    ],
  },
  {
    id: 103,
    section: 'Podstawy i wycena',
    title: 'Cena czysta, brudna i odsetki narosłe',
    subpartRef: 'Wycena',
    formulas: [
      { label: 'Ułamek okresu do najbliższego kuponu', tex: 'w = \\dfrac{\\text{dni do najbliższego kuponu}}{\\text{dni w okresie kuponowym}}' },
      { label: 'Cena brudna', tex: 'P_{\\text{brudna}} = \\sum_{k=1}^{K} \\dfrac{CF_k}{(1+y/m)^{k-1+w}}' },
      { label: 'Odsetki narosłe i cena czysta', tex: 'AI = \\dfrac{C}{m}\\,(1-w), \\qquad P_{\\text{czysta}} = P_{\\text{brudna}} - AI' },
    ],
  },
];

const DURATION_GROUPS: readonly FormulaGroup[] = [
  {
    id: 201,
    section: 'Duration i wypukłość',
    title: 'Duration',
    subpartRef: 'Duration',
    formulas: [
      { label: 'Duration Macaulaya', tex: 'D_{Mac} = \\dfrac{1}{P_0} \\sum_{t=1}^{T} \\dfrac{t \\cdot CF_t}{(1+y)^t}' },
      { label: 'Duration zmodyfikowane', tex: 'D_{Mod} = \\dfrac{D_{Mac}}{1 + y/m}' },
      { label: 'Duration efektywne', tex: 'D_{Eff} = \\dfrac{P_{-} - P_{+}}{2 \\cdot P_0 \\cdot \\Delta y}' },
      { label: 'DV01 (BPV)', tex: 'DV01 = D_{Mod} \\cdot P_0 \\cdot 0{,}0001' },
      { label: 'Obligacja zerokuponowa i wieczysta', tex: 'D_{Mac}^{zero} = T, \\qquad D_{Mac}^{wieczysta} = \\dfrac{1+y}{y}' },
      { label: 'Portfel (wagi rynkowe)', tex: 'D_p = \\sum_i v_i D_i, \\qquad Conv_p = \\sum_i v_i Conv_i' },
    ],
  },
  {
    id: 202,
    section: 'Duration i wypukłość',
    title: 'Wypukłość i zmiana ceny',
    subpartRef: 'Duration',
    formulas: [
      { label: 'Wypukłość (kapitalizacja roczna)', tex: 'Conv = \\dfrac{1}{P_0 (1+y)^2} \\sum_{t=1}^{T} \\dfrac{t(t+1) \\cdot CF_t}{(1+y)^t}' },
      { label: 'Wypukłość efektywna', tex: 'Conv_{Eff} = \\dfrac{P_{-} + P_{+} - 2P_0}{P_0 \\cdot (\\Delta y)^2}' },
      { label: 'Zmiana ceny: duration + wypukłość', tex: '\\dfrac{\\Delta P}{P_0} \\approx -D_{Mod} \\cdot \\Delta y + \\tfrac{1}{2} \\cdot Conv \\cdot (\\Delta y)^2' },
    ],
  },
  {
    id: 203,
    section: 'Duration i wypukłość',
    title: 'Immunizacja',
    subpartRef: 'Duration',
    formulas: [
      { label: 'Warunki Redingtona', tex: 'PV_A = PV_L, \\qquad D_A = D_L = H, \\qquad Conv_A \\ge Conv_L' },
      { label: 'Wagi z dwóch instrumentów (D₁ < H < D₂; dla obligacji zerokuponowych D = t)', tex: 'w_2 = \\dfrac{H - D_1}{D_2 - D_1}, \\qquad w_1 = 1 - w_2' },
      { label: 'Rozproszenie przepływów', tex: 'M^2 = \\sum_t w_t (t - H)^2' },
      { label: 'Zabezpieczenie przez DV01', tex: 'n_H = \\dfrac{DV01_{\\text{pozycji}}}{DV01_{\\text{instrumentu}}}' },
    ],
  },
];

const FLOATER_GROUPS: readonly FormulaGroup[] = [
  {
    id: 301,
    section: 'Floatery',
    title: 'Wycena floatera',
    subpartRef: 'Floatery',
    formulas: [
      { label: 'Kupon za okres k', tex: 'C_k = N \\cdot \\dfrac{r_{k-1} + q}{m}' },
      { label: 'Cena w dniu resetu (d = q)', tex: 'P = N' },
      { label: 'Cena między resetami (brudna; r nominalna, m płatności w roku, przy m = 1: (1 + r)^τ)', tex: 'P = \\dfrac{N + C_{ustalony}}{(1 + r/m)^{m\\tau}}' },
      { label: 'Duration', tex: 'D_{Mac} = \\tau, \\qquad D_{Mod} = \\dfrac{\\tau}{1 + r/m}' },
      { label: 'Marża wymagana d ≠ q (w dniu resetu)', tex: 'P = N - N \\cdot \\dfrac{d - q}{m} \\cdot \\dfrac{1 - (1+i)^{-n}}{i}, \\qquad i = \\dfrac{r + d}{m}' },
    ],
  },
  {
    id: 302,
    section: 'Floatery',
    title: 'Opcje wbudowane i obligacje zamienne',
    subpartRef: 'Floatery',
    formulas: [
      { label: 'Cap, floor, collar', tex: 'P^{cap} = P^{fl} - \\text{Cap}, \\qquad P^{floor} = P^{fl} + \\text{Floor}' },
      { label: 'Inverse floater', tex: 'P^{inv} = P^{st} - P^{fl}, \\qquad D^{inv} = \\dfrac{P^{st} D^{st} - P^{fl} D^{fl}}{P^{inv}}' },
      { label: 'Obligacja zamienna', tex: 'V = B + k \\cdot C_{BS}, \\qquad K = \\dfrac{N}{k}' },
      { label: 'Wartość i premia konwersyjna', tex: 'WK = k \\cdot S_0, \\qquad \\text{premia} = \\dfrac{V - WK}{WK}' },
    ],
  },
];

const SPREAD_GROUPS: readonly FormulaGroup[] = [
  {
    id: 401,
    section: 'Spready, opcje i waluty',
    title: 'Bootstrapping stóp spot',
    subpartRef: 'Teoria · Bootstrapping',
    formulas: [
      { label: 'Stopa 1-roczna z obligacji 1-rocznej', tex: '1 + s_1 = \\dfrac{C + N}{P_1}' },
      { label: 'Kolejna stopa spot z ceny obligacji n-letniej', tex: '(1+s_n)^n = \\dfrac{C + N}{P_n - \\sum_{t=1}^{n-1} \\dfrac{C}{(1+s_t)^t}}' },
    ],
  },
  {
    id: 402,
    section: 'Spready, opcje i waluty',
    title: 'Miary spreadu',
    subpartRef: 'Teoria · Spread, OAS i opcje wbudowane',
    formulas: [
      { label: 'G-spread (względem obligacji skarbowej o tym samym terminie)', tex: 'G = y - y_{skarb}' },
      { label: 'I-spread (względem stopy swap)', tex: 'I = y - r_{swap}' },
      { label: 'Z-spread (stały spread nad każdą stopą spot)', tex: 'P = \\sum_{t=1}^{n} \\dfrac{CF_t}{(1 + s_t + Z)^t}' },
      { label: 'Koszt opcji', tex: '\\text{koszt opcji} = Z - OAS', note: 'Callable: Z > OAS (koszt dodatni). Putable: Z < OAS (koszt ujemny).' },
      { label: 'Spread duration i DTS', tex: '\\dfrac{\\Delta P}{P} \\approx -D_{spread}\\,\\Delta s, \\qquad DTS = D_{spread}\\cdot s' },
    ],
  },
  {
    id: 403,
    section: 'Spready, opcje i waluty',
    title: 'Obligacje z opcjami wbudowanymi',
    subpartRef: 'Teoria · Spread, OAS i opcje wbudowane',
    formulas: [
      { label: 'Obligacja callable', tex: 'P_{callable} = P_{bez\\,opcji} - V_{call}' },
      { label: 'Obligacja putable', tex: 'P_{putable} = P_{bez\\,opcji} + V_{put}' },
      { label: 'Węzeł drzewa przy indukcji wstecz (callable)', tex: 'V = \\min\\!\\left(\\dfrac{\\tfrac12 (V_u + C) + \\tfrac12 (V_d + C)}{1 + r + OAS},\; K_{call}\\right)' },
    ],
  },
  {
    id: 404,
    section: 'Spready, opcje i waluty',
    title: 'Obligacje w walucie obcej i roll-down',
    subpartRef: 'Teoria · Obligacje w walucie obcej; Roll-down',
    formulas: [
      { label: 'Stopa zwrotu w złotych (e – zmiana kursu waluty obligacji)', tex: '1 + r_{PLN} = (1 + r_{lok})(1 + e)' },
      { label: 'Zwrot w horyzoncie 1 roku przy niezmienionej krzywej', tex: 'r = \\dfrac{P_1 + C - P_0}{P_0}', note: 'P₁ liczone stopami krzywej dla terminu o rok krótszego (efekt roll-down).' },
    ],
  },
];

export const FORMULA_GROUPS: readonly FormulaGroup[] = [
  ...BASIC_GROUPS,
  {
    id: 1,
    title: 'Stopy terminowe',
    section: 'Struktura terminowa',
    subpartRef: 'Teoria · wariant 2, podpunkt 4.1',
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
    section: 'Struktura terminowa',
    subpartRef: 'Teoria · wariant 2, podpunkt 4.2',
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
    section: 'Struktura terminowa',
    subpartRef: 'Teoria · wariant 2, podpunkt 4.3',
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
    section: 'Struktura terminowa',
    subpartRef: 'Teoria · wariant 2, podpunkt 4.4',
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
    section: 'Struktura terminowa',
    subpartRef: 'Teoria · wariant 2, podpunkt 4.4',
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
    section: 'Struktura terminowa',
    subpartRef: 'Teoria · wariant 2, podpunkty 4.3, 4.4',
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
    section: 'Struktura terminowa',
    subpartRef: 'Teoria · wariant 2, podpunkt 4.4b',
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
    section: 'Struktura terminowa',
    subpartRef: 'Teoria · weryfikacja (4.3, 4.4)',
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
  ...DURATION_GROUPS,
  ...FLOATER_GROUPS,
  ...SPREAD_GROUPS,
];

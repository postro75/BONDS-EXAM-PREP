// Materiał: obligacje o zmiennym oprocentowaniu (floatery) i obligacje zamienne.
// Źródło: materiał „Floatery – zadania DI z rozwiązaniami” (zadania z egzaminów KNF na doradcę
// inwestycyjnego) rozszerzony o własne przykłady. Wszystkie liczby przeliczone w Pythonie.
// Konwencja: kapitalizacja roczna z wykładnikiem ułamkowym (1 + r)^τ, o ile nie podano inaczej.

import { DcSection } from './durationConvexity';

export const FL_KNF_2016_I =
  'https://www.knf.gov.pl/knf/pl/komponenty/img/test_DI_I_etap_20_47439.03_47439.2016_47439.pdf';
export const FL_KNF_2009_III =
  'https://bip.knf.gov.pl/knf/pl/komponenty/img/III_etap_egzaminu_z_dnia_16_08_09_12198.pdf';

export const FL_SECTIONS: readonly DcSection[] = [
  {
    id: 'definicja',
    title: 'Czym jest floater',
    subtitle: 'Kupon „płynie” razem ze stopą rynkową',
    description: [
      'Floater (obligacja o zmiennym oprocentowaniu, FRN) to obligacja, której kupon jest ustalany na początku każdego okresu odsetkowego według bieżącej stopy referencyjnej (np. WIBOR 6M) powiększonej o stałą marżę. Kupon ustalony w dniu resetu jest wypłacany na końcu okresu.',
      'Ustalenie kuponu nazywa się resetem. Między resetami kupon jest już znany, więc floater zachowuje się jak krótka obligacja o stałym kuponie, zapadająca w dniu najbliższego resetu.',
      'Przykładem z polskiego rynku są obligacje skarbowe WZ, których kupon zależy od WIBOR 6M.',
    ],
    formulas: [
      {
        label: 'Kupon za okres k (ustalony w dniu resetu k − 1)',
        tex: 'C_k = N \\cdot \\dfrac{r_{k-1} + m}{f}',
        note: 'Dla kuponu rocznego f = 1. W zadaniu KNF z 2016 r. marża m = 0, więc C_k = N · r_(k−1).',
      },
    ],
    symbols: [
      { tex: 'C_k', desc: 'kupon wypłacany na końcu okresu k' },
      { tex: 'N', desc: 'nominał obligacji' },
      { tex: 'r_{k-1}', desc: 'stopa referencyjna z dnia resetu na początku okresu k (np. WIBOR 6M)' },
      { tex: 'm', desc: 'marża kwotowana (stała przez całe życie obligacji), np. 100 p.b. = 1%' },
      { tex: 'f', desc: 'liczba płatności kuponu w roku (1 – rocznie, 2 – półrocznie)' },
    ],
  },
  {
    id: 'reset',
    title: 'Cena w dniu resetu',
    subtitle: 'Podstawowa własność floatera: P = N',
    description: [
      'Jeśli floater nie ma ryzyka kredytowego (albo jego marża równa się marży wymaganej przez rynek), to w dniu resetu, zaraz po wypłacie kuponu, jego cena równa się nominałowi.',
      'Dowód „od końca”: w ostatnim dniu resetu inwestor dostanie za rok N + N·r, a dyskontuje tę kwotę tą samą stopą r, więc cena wynosi N. Ten sam argument powtarzamy dla każdego wcześniejszego resetu.',
    ],
    formulas: [
      {
        label: 'Ostatni reset (kupon roczny)',
        tex: 'P = \\dfrac{N + N \\cdot r}{1 + r} = \\dfrac{N\\,(1 + r)}{1 + r} = N',
      },
      {
        label: 'Każdy dzień resetu',
        tex: 'P(\\text{dzień resetu}) = N',
        note: 'Własność nie zależy od kształtu krzywej ani od przyszłych zmian stóp: kupon zawsze „dogania” stopę dyskontową.',
      },
    ],
    symbols: [
      { tex: 'P', desc: 'cena floatera (bez narosłych odsetek, bo kupon właśnie wypłacono)' },
      { tex: 'r', desc: 'stopa rynkowa ustalona w dniu resetu, równa stopie dyskontowej na ten okres' },
    ],
    example: {
      title: 'Przykład: floater półroczny, nominał 1000 zł, WIBOR 6M = 6%',
      steps: [
        {
          text: 'W ostatnim dniu resetu kupon na ostatnie półrocze wynosi 1000 · 6% / 2 = 30 zł. Stopa na pół roku to 3%:',
          tex: 'P = \\dfrac{1000 + 30}{1{,}03} = 1000{,}00 \\text{ zł}',
        },
      ],
    },
  },
  {
    id: 'miedzy-resetami',
    title: 'Wycena między resetami',
    subtitle: 'Dyskontujemy N + znany kupon o czas do najbliższego resetu',
    description: [
      'W dniu najbliższego resetu dostaniemy znany już kupon i obligację wartą dokładnie N. Wystarczy więc zdyskontować kwotę N + C_ustalony o czas τ, który pozostał do tego dnia.',
      'Ten skrót daje dokładnie ten sam wynik co zdyskontowanie wszystkich przyszłych przepływów (kupony zgodne z prognozą stóp + nominał).',
    ],
    formulas: [
      {
        label: 'Cena brudna (z narosłymi odsetkami)',
        tex: 'P = \\dfrac{N + C_{ustalony}}{(1 + r)^{\\tau}}',
      },
      {
        label: 'Cena czysta',
        tex: 'P_{czysta} = P - NO, \\qquad NO = C_{ustalony} \\cdot \\dfrac{\\text{dni od resetu}}{\\text{dni w okresie}}',
      },
    ],
    symbols: [
      { tex: 'C_{ustalony}', desc: 'kupon ustalony w ostatnim resecie, wypłacany w najbliższym' },
      { tex: '\\tau', desc: 'czas do najbliższego resetu w latach (np. 0,5)' },
      { tex: 'r', desc: 'bieżąca roczna stopa dyskontowa dla tego emitenta' },
      { tex: 'NO', desc: 'narosłe odsetki (część kuponu należna sprzedającemu)' },
    ],
    example: {
      title: 'Przykład: egzamin DI z 20.03.2016, pytanie 32',
      steps: [
        {
          text: 'Floater 3-letni, nominał 100 zł, kupon roczny równy nominałowi razy stopa z dnia poprzedniego kuponu. Stopy dla wszystkich terminów: 3%. Wyceń obligację 18 miesięcy przed wykupem, czyli w roku 1,5.',
        },
        {
          text: 'Metoda I: wszystkie przepływy. Kupon w roku 2 ustalono w roku 1 (3 zł), kupon w roku 3 też wyniesie 3 zł:',
          tex: 'P = \\dfrac{3}{1{,}03^{0{,}5}} + \\dfrac{103}{1{,}03^{1{,}5}} = 2{,}9560 + 98{,}5329 = 101{,}49 \\text{ zł}',
        },
        {
          text: 'Metoda II: skrót floaterowy. W roku 2 nastąpi reset, więc obligacja będzie warta 100 zł plus kupon 3 zł:',
          tex: 'P = \\dfrac{100 + 3}{1{,}03^{0{,}5}} = \\dfrac{103}{1{,}0149} = 101{,}49 \\text{ zł}',
        },
        {
          text: 'Odpowiedź C (101,5 zł). Cena 100 zł obowiązuje tylko w dniu resetu; pół roku po resecie w cenie siedzi już narosła połowa kuponu. Przy kapitalizacji ciągłej 103 · e^(−0,015) = 101,47 zł, więc wybór odpowiedzi się nie zmienia.',
        },
      ],
    },
  },
  {
    id: 'ryzyko',
    title: 'Duration i ryzyko floatera',
    subtitle: 'Wrażliwość na stopy kończy się na najbliższym resecie',
    description: [
      'Między resetami cena zależy od stopy tylko przez czynnik dyskontowy (1 + r)^τ, więc duration Macaulaya floatera bez ryzyka kredytowego równa się czasowi do najbliższego resetu, a nie terminowi do wykupu.',
      'Dlatego floater ma bardzo małe ryzyko stopy procentowej, ale ma ryzyko dochodu: przyszłe kupony nie są znane. Zostaje też ryzyko kredytowe: jeśli rynek zażąda wyższej marży niż kwotowana, cena spadnie poniżej nominału także w dniu resetu (patrz następna sekcja).',
    ],
    formulas: [
      {
        label: 'Duration floatera',
        tex: 'D_{Mac} = \\tau, \\qquad D_{Mod} = \\dfrac{\\tau}{1 + r}',
      },
      {
        label: 'Przybliżona zmiana ceny',
        tex: '\\dfrac{\\Delta P}{P} \\approx -D_{Mod} \\cdot \\Delta r',
      },
    ],
    symbols: [
      { tex: '\\tau', desc: 'czas do najbliższego resetu w latach' },
      { tex: 'D_{Mod}', desc: 'duration zmodyfikowane floatera' },
      { tex: '\\Delta r', desc: 'zmiana stopy rynkowej w ułamku dziesiętnym' },
    ],
    example: {
      title: 'Przykład: floater roczny tuż po resecie vs obligacja stałokuponowa',
      steps: [
        {
          text: 'Floater: nominał 1000 zł, kupon roczny ustalony właśnie na 6%, τ = 1 rok. Obligacja stałokuponowa: 3 lata, kupon 6%. Obie kosztują 1000 zł przy stopie 6%. Stopy rosną natychmiast o 1 p.p.',
        },
        {
          text: 'Floater:',
          tex: 'P = \\dfrac{1060}{1{,}07} = 990{,}65 \\text{ zł} \\;(-0{,}93\\%), \\qquad D_{Mod} = \\dfrac{1}{1{,}06} = 0{,}9434',
        },
        {
          text: 'Obligacja stałokuponowa (D_Mac = 2,8334, D_Mod = 2,6730):',
          tex: 'P = \\dfrac{60}{1{,}07} + \\dfrac{60}{1{,}07^2} + \\dfrac{1060}{1{,}07^3} = 973{,}76 \\text{ zł} \\;(-2{,}62\\%)',
        },
        {
          text: 'Floater stracił prawie trzy razy mniej, bo już przy najbliższym resecie kupon dostosuje się do nowej stopy.',
        },
      ],
    },
  },
  {
    id: 'marza',
    title: 'Marża kwotowana a marża wymagana',
    subtitle: 'Kiedy floater nie jest wart nominału w dniu resetu',
    description: [
      'Marża kwotowana m jest wpisana w warunki emisji. Marża wymagana d (discount margin) to marża, jakiej rynek oczekuje dziś od tego emitenta. Gdy d = m, floater w dniu resetu kosztuje N.',
      'Gdy d > m (np. pogorszyła się ocena kredytowa emitenta), floater płaci w każdym okresie o N·(d − m)/f mniej, niż powinien. Jego cena to nominał minus wartość bieżąca tych „brakujących” płatności. Przy d < m cena jest powyżej nominału.',
      'Brakujące płatności dyskontujemy stopą rynkową dla tego emitenta (stopa referencyjna + d), bo mają takie samo ryzyko kredytowe jak cały floater. Uproszczenie: przyjmujemy, że przyszła stopa referencyjna równa się dzisiejszej.',
    ],
    formulas: [
      {
        label: 'Cena floatera w dniu resetu przy marży wymaganej d',
        tex: 'P = N - N \\cdot \\dfrac{d - m}{f} \\cdot a, \\qquad a = \\dfrac{1 - (1 + i)^{-n}}{i}, \\qquad i = \\dfrac{r + d}{f}',
      },
    ],
    symbols: [
      { tex: 'm', desc: 'marża kwotowana (w warunkach emisji)' },
      { tex: 'd', desc: 'marża wymagana przez rynek (discount margin)' },
      { tex: 'a', desc: 'czynnik renty: wartość bieżąca 1 zł płaconego w każdym z n okresów' },
      { tex: 'i', desc: 'stopa dyskontowa na jeden okres odsetkowy' },
      { tex: 'n', desc: 'liczba pozostałych okresów odsetkowych' },
    ],
    example: {
      title: 'Przykład: 3 lata, kupon półroczny WIBOR 6M + 1%, rynek wymaga 1,5%',
      steps: [
        {
          text: 'Nominał 1000 zł, WIBOR 6M = 6%. Brakująca płatność co pół roku: 1000 · 0,5% / 2 = 2,50 zł przez n = 6 półroczy. Stopa dyskontowa i = (6% + 1,5%) / 2 = 3,75%:',
          tex: 'a = \\dfrac{1 - 1{,}0375^{-6}}{0{,}0375} = 5{,}2851',
        },
        {
          text: 'Cena floatera:',
          tex: 'P = 1000 - 2{,}50 \\cdot 5{,}2851 = 986{,}79 \\text{ zł}',
        },
      ],
    },
  },
  {
    id: 'zamienne',
    title: 'Obligacja zamienna (także floater zamienny)',
    subtitle: 'Obligacja zwykła + opcje kupna na akcje',
    description: [
      'Obligacja zamienna daje posiadaczowi prawo, by w dniu wykupu zamiast nominału wziąć k akcji emitenta. Posiadacz wybiera lepszą możliwość, więc jego wypłata to obligacja plus k europejskich opcji kupna z ceną wykonania K = N / k.',
      'Wartość opcji nie zależy od kuponu, dlatego ten sam rozkład działa dla obligacji o stałym kuponie i dla floatera. Za opcję zamiany inwestor płaci niższym kuponem albo niższą marżą.',
    ],
    formulas: [
      {
        label: 'Wypłata w dniu wykupu',
        tex: '\\max(N;\\, k \\cdot S_T) = N + k \\cdot \\max(S_T - K;\\, 0), \\qquad K = \\dfrac{N}{k}',
      },
      {
        label: 'Wycena',
        tex: 'V = B + k \\cdot C_{BS}',
      },
      {
        label: 'Opcja kupna – wzór Blacka-Scholesa',
        tex: 'C_{BS} = S_0 N(d_1) - K e^{-rT} N(d_2), \\quad d_1 = \\dfrac{\\ln(S_0/K) + (r + \\sigma^2/2)T}{\\sigma\\sqrt{T}}, \\quad d_2 = d_1 - \\sigma\\sqrt{T}',
      },
      {
        label: 'Wartość konwersyjna i premia konwersyjna',
        tex: 'WK = k \\cdot S_0, \\qquad \\text{premia} = \\dfrac{V - WK}{WK}',
      },
    ],
    symbols: [
      { tex: 'k', desc: 'współczynnik zamiany: liczba akcji za jedną obligację' },
      { tex: 'K', desc: 'cena wykonania wbudowanej opcji (N / k)' },
      { tex: 'S_0, S_T', desc: 'kurs akcji dziś i w dniu wykupu' },
      { tex: 'B', desc: 'wartość tej samej obligacji bez prawa zamiany' },
      { tex: 'C_{BS}', desc: 'wartość jednej opcji kupna' },
      { tex: '\\sigma', desc: 'roczna zmienność kursu akcji' },
      { tex: 'N(\\cdot)', desc: 'dystrybuanta standardowego rozkładu normalnego' },
      { tex: 'WK', desc: 'wartość konwersyjna: ile są warte akcje, na które można zamienić obligację' },
    ],
    example: {
      title: 'Przykład: egzamin DI, III etap, 16.08.2009, zadanie 2',
      steps: [
        {
          text: 'N = 1000 zł, 3 lata, k = 20 (K = 50 zł), S₀ = 30 zł, σ = 30%, r = 6%, kupon stały 5% płatny co pół roku, rentowność obligacji bez zamiany 6%.',
        },
        {
          text: 'Część dłużna: 6 kuponów po 25 zł dyskontowanych stopą 3% na pół roku:',
          tex: 'B = \\sum_{t=1}^{6} \\dfrac{25}{1{,}03^t} + \\dfrac{1000}{1{,}03^6} = 135{,}43 + 837{,}48 = 972{,}91 \\text{ zł}',
        },
        {
          text: 'Opcja:',
          tex: 'd_1 = \\dfrac{\\ln 0{,}6 + 0{,}105 \\cdot 3}{0{,}3\\sqrt{3}} = -0{,}3769, \\quad d_2 = -0{,}8965, \\quad C_{BS} = 30 \\cdot 0{,}3531 - 50 e^{-0{,}18} \\cdot 0{,}1850 = 2{,}8679 \\text{ zł}',
        },
        {
          text: 'Obligacja zamienna:',
          tex: 'V = 972{,}91 + 20 \\cdot 2{,}8679 = 972{,}91 + 57{,}36 = 1030{,}27 \\text{ zł}',
        },
        {
          text: 'Floater zamienny z tymi samymi parametrami (porównywalny floater bez zamiany: WIBOR 6M + 300 p.b. po nominale). Marża m, przy której cena = 1000 zł, spełnia 1000 · (0,03 − m)/2 · a = 57,36, gdzie a = 5,1579 (i = 4,5%, n = 6):',
          tex: '0{,}03 - m = \\dfrac{2 \\cdot 57{,}36}{1000 \\cdot 5{,}1579} = 0{,}02224 \\;\\Rightarrow\\; m = 0{,}78\\% \\approx 78 \\text{ p.b.}',
        },
      ],
    },
  },
  {
    id: 'odmiany',
    title: 'Odmiany: cap, floor, inverse floater',
    subtitle: 'Floatery z wbudowanymi opcjami na stopę procentową',
    description: [
      'Floater z capem ma kupon ograniczony od góry: inwestor sprzedał emitentowi serię opcji (cap), więc floater z capem jest wart mniej niż zwykły. Floater z floorem ma kupon ograniczony od dołu: inwestor kupił floor, więc jest wart więcej.',
      'Inverse floater (floater odwrócony) płaci kupon X − r: rośnie, gdy stopy spadają. Jego cena reaguje na stopy mocniej niż cena obligacji stałokuponowej o tym samym terminie, więc ma duże duration.',
    ],
    formulas: [
      {
        label: 'Kupon z ograniczeniami',
        tex: 'C^{cap} = N \\cdot \\min(r + m;\\, c_{max}), \\qquad C^{floor} = N \\cdot \\max(r + m;\\, c_{min})',
      },
      {
        label: 'Wycena przez rozkład',
        tex: 'P^{cap} = P^{floater} - \\text{Cap}, \\qquad P^{floor} = P^{floater} + \\text{Floor}',
      },
      {
        label: 'Inverse floater',
        tex: 'C^{inv} = N \\cdot \\max(X - r;\\, 0)',
      },
    ],
    symbols: [
      { tex: 'c_{max}', desc: 'maksymalna stopa kuponu (cap)' },
      { tex: 'c_{min}', desc: 'minimalna stopa kuponu (floor)' },
      { tex: 'X', desc: 'stała stopa w formule kuponu inverse floatera' },
    ],
  },
];

export const FL_SUMMARY_ROWS: readonly { measure: string; tex: string; value: string }[] = [
  { measure: 'Cena w dniu resetu (d = m)', tex: 'P', value: 'N' },
  { measure: 'Duration Macaulaya (τ – czas do resetu)', tex: 'D_{Mac}', value: 'τ' },
  { measure: 'KNF 2016: cena 18 mies. przed wykupem', tex: 'P', value: '101,49 zł' },
  { measure: 'KNF 2009: obligacja zamienna', tex: 'V', value: '1030,27 zł' },
  { measure: 'KNF 2009: marża floatera zamiennego', tex: 'm', value: '78 p.b.' },
];

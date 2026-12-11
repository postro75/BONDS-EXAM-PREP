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
      'Floater (obligacja o zmiennym oprocentowaniu, FRN) to obligacja, której kupon jest ustalany na początku każdego okresu odsetkowego według bieżącej stopy referencyjnej (np. WIBOR 6M) powiększonej o stałą marżę. Kupon ustalony w dniu resetu jest wypłacany na końcu okresu (z dołu, ang. in arrears).',
      'Ustalenie kuponu nazywa się resetem. Między resetami kupon jest już znany, więc floater zachowuje się jak krótka obligacja o stałym kuponie, zapadająca w dniu najbliższego resetu.',
      'Przykładem z polskiego rynku są obligacje skarbowe WZ, których kupon zależy od WIBOR 6M.',
    ],
    formulas: [
      {
        label: 'Kupon za okres k (ustalony w dniu resetu k − 1)',
        tex: 'C_k = N \\cdot \\dfrac{r_{k-1} + q}{m}',
        note: 'Dla kuponu rocznego m = 1. W zadaniu KNF z 2016 r. marża q = 0, więc C_k = N · r_(k−1). Oznaczenia jak w całej aplikacji: m – liczba płatności w roku, q – marża kwotowana.',
      },
    ],
    symbols: [
      { tex: 'C_k', desc: 'kupon wypłacany na końcu okresu k' },
      { tex: 'N', desc: 'nominał obligacji' },
      { tex: 'r_{k-1}', desc: 'stopa referencyjna z dnia resetu na początku okresu k (np. WIBOR 6M)' },
      { tex: 'q', desc: 'marża kwotowana (stała przez całe życie obligacji), np. 100 p.b. = 1%' },
      { tex: 'm', desc: 'liczba płatności kuponu w roku (1 – rocznie, 2 – półrocznie)' },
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
        tex: 'P_{czysta} = P - AI, \\qquad AI = C_{ustalony} \\cdot \\dfrac{\\text{dni od resetu}}{\\text{dni w okresie}}',
      },
    ],
    symbols: [
      { tex: 'C_{ustalony}', desc: 'kupon ustalony w ostatnim resecie, wypłacany w najbliższym' },
      { tex: '\\tau', desc: 'czas do najbliższego resetu w latach (np. 0,5)' },
      { tex: 'r', desc: 'bieżąca roczna stopa dyskontowa dla tego emitenta' },
      { tex: 'AI', desc: 'odsetki narosłe (accrued interest) (część kuponu należna sprzedającemu)' },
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
          text: 'Metoda II: skrót dla floatera. W roku 2 nastąpi reset, więc obligacja będzie warta 100 zł plus kupon 3 zł:',
          tex: 'P = \\dfrac{100 + 3}{1{,}03^{0{,}5}} = \\dfrac{103}{1{,}0149} = 101{,}49 \\text{ zł}',
        },
        {
          text: 'Odpowiedź C (101,5 zł). Cena 100 zł obowiązuje tylko w dniu resetu; pół roku po resecie cena zawiera już narosłą połowę kuponu. Przy kapitalizacji ciągłej 103 · e^(−0,015) = 101,47 zł, więc wybór odpowiedzi się nie zmienia.',
        },
      ],
    },
  },
  {
    id: 'ryzyko',
    title: 'Duration i ryzyko floatera',
    subtitle: 'Wrażliwość na stopy kończy się na najbliższym resecie',
    description: [
      'Między resetami cena zależy od stopy tylko przez czynnik dyskontowy (1 + r/m)^{mτ} (przy kapitalizacji rocznej (1 + r)^τ), więc duration Macaulaya floatera bez ryzyka kredytowego równa się czasowi do najbliższego resetu, a nie terminowi do wykupu.',
      'Dlatego floater ma bardzo małe ryzyko stopy procentowej, ale ma ryzyko dochodu: przyszłe kupony nie są znane. Zostaje też ryzyko kredytowe: jeśli rynek zażąda wyższej marży niż kwotowana, cena spadnie poniżej nominału także w dniu resetu (patrz następna sekcja).',
    ],
    formulas: [
      {
        label: 'Duration floatera',
        tex: 'D_{Mac} = \\tau, \\qquad D_{Mod} = \\dfrac{\\tau}{1 + r/m}',
        note: 'r – roczna stopa nominalna, m – liczba płatności w roku, dyskonto (1 + r/m)^{mτ}. Przy kapitalizacji rocznej, przyjętej w przykładach tego działu, P = (N + C)/(1 + r)^τ i D_Mod = τ/(1 + r).',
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
      'Marża kwotowana q jest wpisana w warunki emisji. Marża wymagana d (discount margin) to marża, jakiej rynek oczekuje dziś od tego emitenta. Gdy d = q, floater w dniu resetu kosztuje N.',
      'Gdy d > q (np. pogorszyła się ocena kredytowa emitenta), floater płaci w każdym okresie o N·(d − q)/m mniej, niż powinien. Jego cena to nominał minus wartość bieżąca tych „brakujących” płatności. Przy d < q cena jest powyżej nominału.',
      'Brakujące płatności dyskontujemy stopą rynkową dla tego emitenta (stopa referencyjna + d), bo mają takie samo ryzyko kredytowe jak cały floater. Uproszczenie: przyjmujemy, że przyszła stopa referencyjna równa się dzisiejszej.',
    ],
    formulas: [
      {
        label: 'Cena floatera w dniu resetu przy marży wymaganej d',
        tex: 'P = N - N \\cdot \\dfrac{d - q}{m} \\cdot a, \\qquad a = \\dfrac{1 - (1 + i)^{-n}}{i}, \\qquad i = \\dfrac{r + d}{m}',
      },
    ],
    symbols: [
      { tex: 'q', desc: 'marża kwotowana (w warunkach emisji)' },
      { tex: 'm', desc: 'liczba płatności kuponu w roku' },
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
      'Obligacja zamienna daje posiadaczowi prawo, by zamiast nominału wziąć k akcji emitenta. W zadaniach egzaminacyjnych zwykle przyjmuje się uproszczenie: zamiana tylko w dniu wykupu, bez dywidend i bez rozwodnienia kapitału. W praktyce zamiana bywa możliwa przez większą część życia obligacji (opcja amerykańska), a emitent często ma prawo wcześniejszego wykupu. Posiadacz wybiera lepszą możliwość, więc jego wypłata to obligacja plus k europejskich opcji kupna z ceną wykonania K = N / k.',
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
          text: 'Floater zamienny z tymi samymi parametrami (porównywalny floater bez zamiany: WIBOR 6M + 300 p.b. po nominale). Marża q, przy której cena = 1000 zł, spełnia 1000 · (0,03 − q)/2 · a = 57,36, gdzie a = 5,1579 (i = 4,5%, n = 6):',
          tex: '0{,}03 - q = \\dfrac{2 \\cdot 57{,}36}{1000 \\cdot 5{,}1579} = 0{,}02224 \\;\\Rightarrow\\; q = 0{,}78\\% \\approx 78 \\text{ p.b.}',
        },
      ],
    },
  },
  {
    id: 'cap-floor',
    title: 'Cap i floor: opcje wbudowane w kupon',
    subtitle: 'Floater z ograniczeniami = zwykły floater ± opcje na stopę procentową',
    description: [
      'Floater z capem ma kupon ograniczony od góry przez stopę c_max. W każdym okresie, w którym stopa kuponu przekroczyłaby c_max, inwestor traci nadwyżkę. Taka wypłata to opcja kupna na stopę procentową (caplet), a cap to seria capletów. Inwestor sprzedał cap emitentowi, więc floater z capem jest wart mniej niż zwykły floater.',
      'Floater z floorem ma kupon ograniczony od dołu przez c_min. Inwestor dostaje dopłatę, gdy stopa kuponu spadnie poniżej c_min: to opcja sprzedaży na stopę (floorlet), a floor to seria floorletów. Inwestor kupił floor, więc floater z floorem jest wart więcej niż zwykły.',
      'Floater z capem i floorem jednocześnie (collar) to zwykły floater + kupiony floor − sprzedany cap. Tak jak kupon, wypłata opcji jest ustalana w dniu resetu i płacona na końcu okresu.',
      'Skutek dla ceny w dniu resetu: gdy cap jest aktywny (stopa rynkowa powyżej c_max), floater z samym capem kosztuje mniej niż N, nawet bez ryzyka kredytowego. W collarze liczy się różnica wartości opcji: cena jest niższa od N tylko wtedy, gdy Cap > Floor. Własność P = N dotyczy floatera bez opcji.',
    ],
    formulas: [
      {
        label: 'Kupon z ograniczeniami',
        tex: 'C_k = N \\cdot \\dfrac{\\min\\!\\big(\\max(r_{k-1} + q;\\, c_{min});\\, c_{max}\\big)}{m}',
      },
      {
        label: 'Wypłata capletu i floorletu za okres k (płatna na końcu okresu)',
        tex: '\\text{caplet}_k = N \\cdot \\dfrac{\\max(r_{k-1} + q - c_{max};\\, 0)}{m}, \\qquad \\text{floorlet}_k = N \\cdot \\dfrac{\\max(c_{min} - r_{k-1} - q;\\, 0)}{m}',
      },
      {
        label: 'Wycena przez rozkład',
        tex: 'P^{cap} = P^{fl} - \\text{Cap}, \\qquad P^{floor} = P^{fl} + \\text{Floor}, \\qquad P^{collar} = P^{fl} + \\text{Floor} - \\text{Cap}',
      },
    ],
    symbols: [
      { tex: 'c_{max}', desc: 'maksymalna stopa kuponu (cap)' },
      { tex: 'c_{min}', desc: 'minimalna stopa kuponu (floor)' },
      { tex: 'P^{fl}', desc: 'cena takiego samego floatera bez ograniczeń' },
      { tex: '\\text{Cap}, \\text{Floor}', desc: 'wartość bieżąca wszystkich capletów lub floorletów' },
    ],
    example: {
      title: 'Przykład: ostatni okres floatera z capem 7%',
      steps: [
        {
          text: 'Floater o nominale 1000 zł, kupon roczny równy WIBOR (q = 0), cap 7%, został rok do wykupu. Dziś jest reset i WIBOR = 8%. Kupon wyniesie min(8%; 7%) = 7%, czyli 70 zł:',
          tex: 'P^{cap} = \\dfrac{1000 + 70}{1{,}08} = 990{,}74 \\text{ zł}',
        },
        {
          text: 'Zwykły floater kosztowałby 1000 zł. Różnica to wartość capletu, który wypłaci 1000 · (8% − 7%) = 10 zł za rok:',
          tex: '\\text{Cap} = \\dfrac{10}{1{,}08} = 9{,}26 \\text{ zł}, \\qquad 1000 - 9{,}26 = 990{,}74 \\text{ zł}',
        },
      ],
    },
  },
  {
    id: 'inverse',
    title: 'Inverse floater (floater odwrócony)',
    subtitle: 'Kupon rośnie, gdy stopy spadają',
    description: [
      'Inverse floater płaci kupon X − r: gdy stopa referencyjna rośnie, kupon maleje. Zwykle kupon ma dolną granicę 0, czyli wbudowany floor na poziomie 0%.',
      'Inverse floater najłatwiej zrozumieć przez rozkład. Obligację stałokuponową o kuponie c dzielimy na dwie części o tym samym nominale: floater z kuponem r i inverse floater z kuponem 2c − r. Łączny kupon to r + (2c − r) = 2c na połowę nominału, czyli c na cały nominał. Jeśli kupon inverse floatera ma dolną granicę 0 (floor przy r = 2c), to floater musi mieć cap na poziomie 2c – inaczej przy r > 2c kupony obu części nie sumowałyby się do c.',
      'Cena inverse floatera to cena obligacji stałokuponowej minus cena floatera. Floater jest mało wrażliwy na stopy, więc prawie cała zmiana ceny obligacji stałokuponowej przypada na inverse floater. Dlatego jego duration jest wielokrotnością duration obligacji stałokuponowej i może przekroczyć termin do wykupu.',
      'Uwaga na moment pomiaru. Duration floatera to czas do najbliższego resetu: tuż przed ustaleniem nowego kuponu wynosi 0, a tuż po ustaleniu – całą długość okresu odsetkowego (np. 1 rok przy kuponie rocznym). Od tego zależy wynik dla inverse floatera.',
    ],
    formulas: [
      {
        label: 'Kupon inverse floatera',
        tex: 'C^{inv} = N \\cdot \\max(X - r;\\, 0)',
      },
      {
        label: 'Rozkład (połowa nominału na każdą część, X = 2c)',
        tex: 'P^{inv} = P^{st} - P^{fl}',
      },
      {
        label: 'Duration inverse floatera (duration ważone wartością)',
        tex: 'D^{inv} = \\dfrac{P^{st} \\cdot D^{st} - P^{fl} \\cdot D^{fl}}{P^{inv}}',
        note: 'Tuż przed ustaleniem kuponu D_fl = 0, więc D_inv = D_st · P_st / P_inv. Tuż po ustaleniu kuponu D_fl = długość okresu odsetkowego.',
      },
    ],
    symbols: [
      { tex: 'X', desc: 'stała stopa w formule kuponu inverse floatera' },
      { tex: 'P^{st}, D^{st}', desc: 'cena i duration obligacji stałokuponowej, którą podzielono' },
      { tex: 'P^{fl}, D^{fl}', desc: 'cena i duration floatera z tego podziału' },
      { tex: 'P^{inv}, D^{inv}', desc: 'cena i duration inverse floatera' },
    ],
    example: {
      title: 'Przykład: podział obligacji 3-letniej 6% na floater i inverse floater',
      steps: [
        {
          text: 'Obligacja stałokuponowa: 100 mln zł, 3 lata, kupon 6% rocznie, stopa rynkowa 6%. Dzielimy ją na floater 50 mln zł (kupon r) i inverse floater 50 mln zł (kupon 12% − r). Dziś obie części kosztują po 50 mln zł.',
        },
        {
          text: 'Duration Macaulaya obligacji stałokuponowej wynosi 2,8334. Tuż przed ustaleniem kuponów (nowa stopa jeszcze nieznana) duration floatera wynosi 0:',
          tex: 'D^{inv} = \\dfrac{100 \\cdot 2{,}8334 - 50 \\cdot 0}{50} = 5{,}6668 \\text{ roku}',
        },
        {
          text: 'Tuż po ustaleniu kuponów na najbliższy rok floater ma duration 1 rok (czas do następnego resetu):',
          tex: 'D^{inv} = \\dfrac{100 \\cdot 2{,}8334 - 50 \\cdot 1}{50} = 4{,}6668 \\text{ roku}',
        },
        {
          text: 'W obu ujęciach duration przekracza 3 lata do wykupu: inverse floater jest „lewarowaną” obligacją stałokuponową.',
        },
        {
          text: 'Jak czytać 5,67: to nie jest średni termin przepływów inverse floatera przy dzisiejszej stopie (ten wyniósłby 2,83, ale pomija zmianę kuponu wraz ze stopą). To miara wrażliwości ceny w konwencji „duration floatera = czas do resetu”. Po podzieleniu przez 1,06 daje zmodyfikowane (tu: efektywne) duration przed ustaleniem kuponu:',
          tex: 'D^{inv}_{Mod} = \\dfrac{5{,}6668}{1{,}06} = 5{,}35',
        },
      ],
    },
  },
  {
    id: 'oas',
    title: 'Spread, OAS i opcje wbudowane (callable, putable)',
    subtitle: 'Kto posiada opcję, ile jest warta i jak reaguje na zmienność stóp',
    description: [
      'Spread zwykły to różnica YTM obligacji i YTM obligacji skarbowej o podobnym terminie. Zawiera premię za ryzyko kredytowe i płynność oraz wpływ opcji wbudowanej.',
      'OAS (option-adjusted spread) to spread po usunięciu wpływu opcji. Liczy się go w modelu wyceny opcji (np. drzewie dwumianowym stóp) jako stały spread, przy którym cena modelowa równa się rynkowej. Zawiera premię za ryzyko kredytowe i płynności oraz ryzyko modelu.',
      'Koszt opcji = spread − OAS. Precyzyjnie liczy się go względem Z-spreadu (stały spread nad krzywą spot).',
      'Callable: opcję ma emitent, OAS < spread, inwestor dostaje za nią wyższą rentowność. Putable: opcję ma inwestor, OAS > spread, inwestor płaci za nią niższą rentownością.',
      'Wartość posiadanej opcji rośnie ze zmiennością stóp. Wzrost zmienności podnosi cenę obligacji z opcją put i obniża cenę obligacji z opcją call.',
      'Opcja europejska działa tylko w dniu wygaśnięcia. „Gwarancja” odkupu po 100 jest tyle warta, ile wypłacalność emitenta, który ją wystawił.',
      'Ujemny koszt opcji nie oznacza ujemnej wartości opcji, tylko to, że opcję ma inwestor. O kierunku zmiany ceny przy wzroście zmienności decyduje to, kto posiada opcję.',
    ],
    formulas: [
      {
        label: 'Rozkład spreadu',
        tex: '\\text{spread} = OAS + \\text{koszt opcji}',
        note: 'Dokładniej: koszt opcji = Z-spread − OAS. Callable: dodatni, putable: ujemny.',
      },
      {
        label: 'Cena obligacji z opcją',
        tex: 'P_{\\text{z put}} = P_{\\text{bez opcji}} + P_{put}, \\qquad P_{\\text{z call}} = P_{\\text{bez opcji}} - P_{call}',
      },
    ],
    symbols: [
      { tex: 'OAS', desc: 'spread skorygowany o opcję (option-adjusted spread)' },
      { tex: 'P_{put},\; P_{call}', desc: 'wartość wbudowanej opcji sprzedaży lub kupna' },
      { tex: 'P_{\\text{bez opcji}}', desc: 'cena takiej samej obligacji bez opcji' },
    ],
    example: {
      title: 'Przykład: egzamin KNF z 18.12.2011, wartość opcji put w obligacji Y',
      steps: [
        {
          text: 'Spread zwykły 95 p.b., OAS 145 p.b., YTM bonów 3%. Obligacja bez opcji o tym samym ryzyku kredytowym dawałaby 4,45%, a Y daje 3,95%:',
          tex: '\\text{koszt opcji} = 95 - 145 = -50 \\text{ p.b.} \;\\Rightarrow\; \\text{korzyść inwestora} = +50 \\text{ p.b. p.a. (w jednostkach spreadu)}',
        },
        {
          text: 'To miara spreadowa, a nie cena pieniężna opcji. W zadaniu użyto spreadu zwykłego; w wycenie modelowej porównuje się zwykle Z-spread i OAS.',
        },
        {
          text: 'Przeliczenie orientacyjne na cenę przez duration zmodyfikowane:',
          tex: '\\dfrac{\\Delta P}{P} \\approx MD \\cdot 0{,}50\\% = \\dfrac{1{,}95}{1{,}045} \\cdot 0{,}50\\% \\approx 0{,}93\\%',
        },
        {
          text: 'Wycena dokładna przepływów Y (5; 105): przy 3,95% cena 101,98, przy 4,45% cena 101,03, czyli ok. 0,94%. Orientacyjnie opcja jest warta ok. 0,9–1% ceny. Przy pozostałych parametrach niezmienionych wzrost zmienności stóp co do zasady zwiększa wartość opcji put, więc przy niezmienionym OAS modelowa cena Y rośnie (a jej spread zwykły maleje).',
        },
      ],
    },
  },
];

export const FL_SUMMARY_ROWS: readonly { measure: string; tex: string; value: string }[] = [
  { measure: 'Cena w dniu resetu (d = q)', tex: 'P', value: 'N' },
  { measure: 'Duration Macaulaya (τ – czas do resetu)', tex: 'D_{Mac}', value: 'τ' },
  { measure: 'KNF 2016: cena 18 mies. przed wykupem', tex: 'P', value: '101,49 zł' },
  { measure: 'KNF 2009: obligacja zamienna', tex: 'V', value: '1030,27 zł' },
  { measure: 'KNF 2009: marża floatera zamiennego', tex: 'q', value: '78 p.b.' },
  { measure: 'Inverse floater 12% − r (3 lata): duration przed / po ustaleniu kuponu', tex: 'D^{inv}', value: '5,67 / 4,67 (D_Mod przed: 5,35)' },
];

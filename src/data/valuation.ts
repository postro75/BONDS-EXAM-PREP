/**
 * Materiał: wycena obligacji (PV przepływów, YTM, cena czysta/brudna, odsetki narosłe).
 * Wszystkie liczby w przykładach i zadaniach zostały przeliczone numerycznie
 * (dokładność do 0,01; zaokrąglenia dopiero w wyniku końcowym).
 */

export interface ValuationSection {
  id: string;
  title: string;
  /** Akapity tekstu; mogą zawierać wstawki TeX w postaci $...$ */
  paragraphs: string[];
  formulas?: { label?: string; tex: string }[];
  keyTakeaway?: string;
}

export interface WorkedStep {
  text?: string;
  tex?: string;
}

export interface WorkedExample {
  id: string;
  title: string;
  statement: string;
  steps: WorkedStep[];
  result: string;
}

export interface ValuationPractice {
  id: string;
  temat: string;
  pytanie: string;
  odpowiedzi: string[];
  poprawna: number;
  wyjasnienie: string;
}

export const VALUATION_SECTIONS: readonly ValuationSection[] = [
  {
    id: 'pv',
    title: '1. Zasada wyceny: wartość bieżąca przepływów',
    paragraphs: [
      'Cena obligacji to wartość bieżąca (PV) wszystkich przyszłych przepływów pieniężnych: kuponów i nominału wypłacanego w dniu wykupu. Każdy przepływ dyskontujemy do dnia wyceny.',
      'Jeżeli wszystkie przepływy dyskontujemy jedną stopą $y$, to $y$ jest rentownością do wykupu (YTM). Jeżeli każdy przepływ dyskontujemy własną stopą spot $s_t$, otrzymujemy cenę wolną od arbitrażu (obligacja kuponowa = portfel obligacji zerokuponowych).',
    ],
    formulas: [
      {
        label: 'Obligacja kuponowa (kupon roczny)',
        tex: 'P = \\sum_{t=1}^{T} \\frac{C}{(1+y)^t} + \\frac{N}{(1+y)^T}',
      },
      {
        label: 'Ta sama cena w postaci renty',
        tex: 'P = C \\cdot \\frac{1 - (1+y)^{-T}}{y} + \\frac{N}{(1+y)^T}',
      },
      {
        label: 'Wycena stopami spot',
        tex: 'P = \\sum_{t=1}^{T} \\frac{CF_t}{(1+s_t)^t}',
      },
      { label: 'Obligacja zerokuponowa', tex: 'P = \\frac{N}{(1+y)^T}' },
    ],
    keyTakeaway:
      'Cena = suma zdyskontowanych przepływów. Wyższa stopa dyskontowa oznacza niższą cenę (zależność odwrotna i wypukła).',
  },
  {
    id: 'relacje',
    title: '2. Cena a nominał: premia, dyskonto, par',
    paragraphs: [
      'Kupon $c$ > YTM → cena powyżej nominału (obligacja z premią). Kupon $c$ = YTM → cena równa nominałowi (par). Kupon $c$ < YTM → cena poniżej nominału (obligacja z dyskontem).',
      'Przy niezmienionej YTM cena obligacji z premią spada, a z dyskontem rośnie w kierunku nominału wraz ze zbliżaniem się wykupu („pull to par”).',
      'Rentowność bieżąca $CY = C/P$ uwzględnia wyłącznie kupon. Dla obligacji z dyskontem zachodzi $c < CY < YTM$, a dla obligacji z premią $c > CY > YTM$.',
    ],
    keyTakeaway: 'Porównaj kupon z YTM, a od razu wiesz, czy cena jest powyżej, czy poniżej nominału.',
  },
  {
    id: 'polroczne',
    title: '3. Kupony płacone częściej niż raz w roku',
    paragraphs: [
      'Przy $m$ płatnościach w roku kupon okresowy to $C/m$, stopa na okres to $y/m$, a liczba okresów to $T \\cdot m$. YTM podawana na rynku jest wtedy stopą nominalną (roczną, kapitalizowaną $m$ razy).',
      'Efektywna roczna stopa zwrotu jest wyższa od nominalnej: $EAR = (1 + y/m)^m - 1$. Na przykład YTM 8% przy kuponach półrocznych daje $EAR = 1{,}04^2 - 1 = 8{,}16\\%$.',
    ],
    formulas: [
      {
        label: 'Kupony płacone m razy w roku',
        tex: 'P = \\sum_{k=1}^{T m} \\frac{C/m}{(1+y/m)^k} + \\frac{N}{(1+y/m)^{T m}}',
      },
    ],
  },
  {
    id: 'kapitalizacja',
    title: '4. Kapitalizacja ciągła i przeliczanie stóp',
    paragraphs: [
      'Ta sama stopa „w skali roku” daje różny przyrost kapitału zależnie od konwencji kapitalizacji: rocznej, $m$-krotnej albo ciągłej. Przed obliczeniami trzeba ustalić konwencję. W zadaniach KNF występują wszystkie trzy: kupony roczne (marzec 2004, grudzień 2011), półroczne (grudzień 2010) i kapitalizacja ciągła (maj 2011).',
      'Przy kapitalizacji ciągłej czynnik dyskontowy to $e^{-z t}$, gdzie $z$ – stopa ciągła, $t$ – czas w latach. Np. dla $z_1 = 4{,}5\\%$: $d_1 = e^{-0{,}045} = 0{,}95600$, a dla $z_3 = 5\\%$: $d_3 = e^{-0{,}15} = 0{,}86071$. Obligacja 2-letnia z kuponem 5% przy $z_1 = 4{,}5\\%$ i $z_2 = 4{,}8\\%$: $P = 5\\,e^{-0{,}045} + 105\\,e^{-0{,}096} = 100{,}169$.',
      'Stopa ciągła 4,5% odpowiada rocznej stopie efektywnej $e^{0{,}045} - 1 = 4{,}603\\%$, a stopa roczna 8% – stopie ciągłej $\\ln 1{,}08 = 7{,}696\\%$.',
      'Przy kapitalizacji ciągłej stopa forward jest liniowa w stopach spot: $f_{a,b} = \\dfrac{z_b\\,b - z_a\\,a}{b - a}$. Dla danych z maja 2011: $f_{4,5} = 5{,}3\\% \\cdot 5 - 5{,}2\\% \\cdot 4 = 5{,}70\\%$. Duration liczone przy kapitalizacji ciągłej jest równe duration zmodyfikowanemu, a wypukłość to $\\sum t^2 w_t$.',
    ],
    formulas: [
      { label: 'Kapitalizacja m razy w roku', tex: 'FV = PV\\left(1+\\frac{r}{m}\\right)^{mT}' },
      { label: 'Roczna stopa efektywna', tex: 'r_{ef} = \\left(1+\\frac{r}{m}\\right)^{m} - 1' },
      { label: 'Kapitalizacja ciągła', tex: 'FV = PV\\,e^{zT}, \\qquad d_T = e^{-zT}' },
      { label: 'Przeliczanie stopy ciągłej i rocznej', tex: 'z = \\ln(1+r), \\qquad r = e^{z} - 1' },
      { label: 'Cena przy stopach spot z kapitalizacją ciągłą', tex: 'P = \\sum_{t=1}^{T} CF_t\\,e^{-z_t t}' },
    ],
    keyTakeaway:
      'Najpierw ustal konwencję kapitalizacji, potem dyskontuj. Pomyłka w konwencji to najczęstsze źródło błędu w wyniku końcowym.',
  },
  {
    id: 'ytm',
    title: '5. Rentowność do wykupu (YTM)',
    paragraphs: [
      'YTM to wewnętrzna stopa zwrotu (IRR): taka stopa $y$, przy której PV przepływów równa się cenie rynkowej (brudnej). Zakłada trzymanie do wykupu i reinwestycję kuponów po stopie $y$.',
      'Dla obligacji o więcej niż dwóch przepływach YTM wyznacza się iteracyjnie: liczymy cenę dla dwóch stóp, między którymi leży cena rynkowa, i interpolujemy liniowo (albo używamy kalkulatora: bisekcja, Newton).',
      'Szybkie przybliżenie do sprawdzenia wyniku: $YTM \\approx \\dfrac{C + (N-P)/T}{(N+P)/2}$ ($T$ – lata do wykupu).',
      'Dwa przypadki da się policzyć bez iteracji. Jeden przepływ (obligacja zerokuponowa albo kuponowa na rok przed wykupem): $y = (C+N)/P - 1$. Dwa przepływy: po podstawieniu $v = 1/(1+y)$ równanie ceny staje się kwadratowe. Np. obligacja Y z egzaminu KNF z 18.12.2011 (2 lata, kupon 5%, cena 100,94): $105\\,v^2 + 5\\,v - 100{,}94 = 0$, stąd $v = 0{,}95696$ i $y = 4{,}498\\%$.',
      'YTM w chwili sprzedaży, przy której stopa zwrotu w horyzoncie roku jest zerowa: kupon i cena sprzedaży muszą odtworzyć cenę zakupu, czyli $P_1 = P_0 - C$. Dla obligacji Y: $P_1 = 100{,}94 - 5 = 95{,}94$ i $y_1 = 105/95{,}94 - 1 = 9{,}44\\%$.',
    ],
    formulas: [
      { label: 'Definicja YTM', tex: 'P_{\\text{rynk}} = \\sum_{t=1}^{T} \\frac{CF_t}{(1+y)^t}' },
      {
        label: 'Interpolacja liniowa',
        tex: 'y \\approx y_1 + \\frac{P(y_1) - P}{P(y_1) - P(y_2)} \\cdot (y_2 - y_1)',
      },
      {
        label: 'Dwa przepływy, v = 1/(1+y)',
        tex: '(C+N)\\,v^2 + C\\,v - P = 0 \;\\Rightarrow\; v = \\frac{-C + \\sqrt{C^2 + 4P(C+N)}}{2(C+N)}',
      },
      { label: 'YTM sprzedaży zerująca stopę zwrotu po roku', tex: 'y_1 = \\frac{C+N}{P_0 - C} - 1' },
    ],
    keyTakeaway:
      'YTM obligacji kuponowej jest „średnią” stóp spot. Nie jest właściwą stopą do wyceny pojedynczego przepływu.',
  },
  {
    id: 'miedzy-kuponami',
    title: '6. Wycena między datami kuponów: cena brudna, czysta i odsetki narosłe',
    paragraphs: [
      'W dniu rozliczenia, który wypada między kuponami, kupujący płaci cenę brudną (dirty, full price): PV wszystkich pozostałych przepływów na ten dzień. Sprzedający ma prawo do części bieżącego kuponu za czas, w którym trzymał obligację: to odsetki narosłe (AI, accrued interest).',
      'Kwotowana na rynku jest cena czysta (clean): cena brudna minus odsetki narosłe. Cena czysta nie skacze w dniu wypłaty kuponu, a cena brudna rośnie między kuponami i spada o kwotę kuponu w dniu jego wypłaty.',
      'Niech $w$ = (dni do najbliższego kuponu) / (dni w okresie kuponowym). Pierwszy przepływ dyskontujemy na $w$ okresu, kolejne na $1 + w$, $2 + w$, …  Liczbę dni określa konwencja: ACT/ACT (obligacje skarbowe, w tym polskie), ACT/365, 30/360 (wiele obligacji korporacyjnych).',
    ],
    formulas: [
      {
        label: 'Cena brudna',
        tex: 'P_{\\text{brudna}} = \\sum_{k=1}^{K} \\frac{CF_k}{(1+y/m)^{k-1+w}}',
      },
      {
        label: 'Odsetki narosłe',
        tex: 'AI = \\frac{C}{m} \\cdot \\frac{\\text{dni od ostatniego kuponu}}{\\text{dni w okresie kuponowym}} = \\frac{C}{m}\\,(1-w)',
      },
      { label: 'Cena czysta', tex: 'P_{\\text{czysta}} = P_{\\text{brudna}} - AI' },
      {
        label: 'Równoważnie: cena z dnia ostatniego kuponu przesunięta w czasie',
        tex: 'P_{\\text{brudna}} = P_{\\text{ost. kupon}} \\cdot (1+y/m)^{1-w}',
      },
    ],
    keyTakeaway:
      'Płacisz cenę brudną, kwotowana jest cena czysta. Różnica to odsetki narosłe należne sprzedającemu.',
  },
];

export const VALUATION_EXAMPLES: readonly WorkedExample[] = [
  {
    id: 'p1',
    title: 'Przykład 1 · Obligacja kuponowa, kupon roczny',
    statement:
      'Nominał 1000 zł, kupon 5% płatny raz w roku, 3 lata do wykupu, YTM 6%. Wyznacz cenę.',
    steps: [
      { text: 'Przepływy: 50, 50, 1050. Dyskontujemy każdy stopą 6%.' },
      {
        tex: 'P = \\frac{50}{1{,}06} + \\frac{50}{1{,}06^2} + \\frac{1050}{1{,}06^3} = 47{,}17 + 44{,}50 + 881{,}60',
      },
      {
        text: 'Sprawdzenie wzorem renty:',
        tex: '50 \\cdot \\frac{1 - 1{,}06^{-3}}{0{,}06} + \\frac{1000}{1{,}06^3} = 133{,}65 + 839{,}62 = 973{,}27',
      },
      { text: 'Kupon 5% < YTM 6%, więc cena jest poniżej nominału (dyskonto), co się zgadza.' },
    ],
    result: 'P = 973,27 zł',
  },
  {
    id: 'p2',
    title: 'Przykład 2 · Kupony półroczne',
    statement:
      'Nominał 1000 zł, kupon 6% rocznie płatny co pół roku, 5 lat do wykupu, YTM 8% (nominalna, kapitalizacja półroczna). Wyznacz cenę.',
    steps: [
      { text: 'Kupon okresowy 30 zł, stopa na półrocze 4%, liczba okresów 10.' },
      {
        tex: 'P = 30 \\cdot \\frac{1 - 1{,}04^{-10}}{0{,}04} + \\frac{1000}{1{,}04^{10}} = 243{,}33 + 675{,}56',
      },
      { text: 'Efektywna roczna rentowność: 1,04² − 1 = 8,16%.' },
    ],
    result: 'P = 918,89 zł',
  },
  {
    id: 'p3',
    title: 'Przykład 3 · Obligacja zerokuponowa',
    statement: 'Nominał 1000 zł, wykup za 4 lata, YTM 5%. Wyznacz cenę.',
    steps: [{ tex: 'P = \\frac{1000}{1{,}05^4} = \\frac{1000}{1{,}215506}' }],
    result: 'P = 822,70 zł',
  },
  {
    id: 'p4',
    title: 'Przykład 4 · Wycena stopami spot i YTM',
    statement:
      'Krzywa spot: 1 rok 6%, 2 lata 7%, 3 lata 8%. Obligacja: nominał 1000 zł, kupon 5% roczny, 3 lata. Wyznacz cenę wolną od arbitrażu i jej YTM.',
    steps: [
      {
        tex: 'P = \\frac{50}{1{,}06} + \\frac{50}{1{,}07^2} + \\frac{1050}{1{,}08^3} = 47{,}17 + 43{,}67 + 833{,}52 = 924{,}37',
      },
      {
        text: 'YTM to stopa y spełniająca równanie (rozwiązanie iteracyjne):',
        tex: '924{,}37 = \\frac{50}{1+y} + \\frac{50}{(1+y)^2} + \\frac{1050}{(1+y)^3} \\;\\Rightarrow\\; y = 7{,}93\\%',
      },
      {
        text: 'YTM (7,93%) jest bliżej stopy 3-letniej (8%), bo największy przepływ (1050) przypada w 3. roku.',
      },
    ],
    result: 'P = 924,37 zł; YTM = 7,93%',
  },
  {
    id: 'p5',
    title: 'Przykład 5 · YTM z ceny rynkowej (interpolacja)',
    statement: 'Nominał 1000 zł, kupon 8% roczny, 3 lata do wykupu, cena 950 zł. Wyznacz YTM.',
    steps: [
      { text: 'Cena < nominał, więc YTM > 8%. Szukamy dwóch stóp, dla których ceny „otoczą” cenę rynkową 950 zł:' },
      { tex: 'P(9\\%) = 974{,}69, \\qquad P(10\\%) = 950{,}26, \\qquad P(11\\%) = 926{,}69' },
      {
        text: 'Cena 950 zł jest niższa niż P(10%) = 950,26, więc YTM leży między 10% a 11%. Para 9% i 10% dałaby ekstrapolację, a nie interpolację. Interpolujemy między 10% a 11%:',
        tex: 'y \\approx 10\\% + \\frac{950{,}26 - 950}{950{,}26 - 926{,}69} \\cdot 1\\% = 10{,}011\\%',
      },
      { text: 'Reguła: cena rynkowa musi leżeć między P(y₁) a P(y₂). Im węższy przedział, tym dokładniejsza interpolacja – tu wynik zgadza się z dokładnym do trzeciego miejsca po przecinku.' },
      {
        text: 'Przybliżenie kontrolne: (80 + 50/3) / 975 = 9,91%. Rentowność bieżąca: 80/950 = 8,42%, czyli c < CY < YTM.',
      },
    ],
    result: 'YTM ≈ 10,01% (interpolacja między 10% a 11% i rozwiązanie dokładne dają 10,011%)',
  },
  {
    id: 'p6',
    title: 'Przykład 6 · Cena brudna, odsetki narosłe, cena czysta (ACT/ACT)',
    statement:
      'Nominał 100, kupon 6% roczny (15 marca), ostatni kupon 15.03.2026, wykup 15.03.2029 (zostały 3 kupony). Rozliczenie 15.12.2026, YTM 5%. Wyznacz cenę brudną, AI i cenę czystą.',
    steps: [
      {
        text: 'Okres kuponowy 15.03.2026–15.03.2027 ma 365 dni; od ostatniego kuponu minęło 275 dni, do następnego zostało 90 dni.',
        tex: 'w = \\frac{90}{365} = 0{,}2466',
      },
      {
        tex: 'P_{\\text{brudna}} = \\frac{6}{1{,}05^{0{,}2466}} + \\frac{6}{1{,}05^{1{,}2466}} + \\frac{106}{1{,}05^{2{,}2466}} = 5{,}93 + 5{,}65 + 95{,}00 = 106{,}57',
      },
      { tex: 'AI = 6 \\cdot \\frac{275}{365} = 4{,}52' },
      { tex: 'P_{\\text{czysta}} = 106{,}57 - 4{,}52 = 102{,}05' },
      {
        text: 'Sprawdzenie: cena w dniu ostatniego kuponu (3 pełne lata, YTM 5%) to 102,72; 102,72 · 1,05^(275/365) = 106,57.',
      },
    ],
    result: 'Brudna 106,57; AI 4,52; czysta 102,05 (za 100 nominału)',
  },
  {
    id: 'p7',
    title: 'Przykład 7 · Między kuponami, kupony półroczne (30/360)',
    statement:
      'Nominał 1000 zł, kupon 4% rocznie płatny co pół roku, zostało 6 kuponów, od ostatniego kuponu minęło 60 dni (okres 180 dni), YTM 5%. Wyznacz cenę brudną, AI i cenę czystą.',
    steps: [
      { text: 'Kupon okresowy 20 zł, stopa na półrocze 2,5%, w = 1 − 60/180 = 0,6667.' },
      {
        tex: 'P_{\\text{brudna}} = \\sum_{k=1}^{6} \\frac{CF_k}{1{,}025^{\\,k-1+0{,}6667}} = 980{,}50',
      },
      { tex: 'AI = 20 \\cdot \\frac{60}{180} = 6{,}67' },
      { tex: 'P_{\\text{czysta}} = 980{,}50 - 6{,}67 = 973{,}83' },
      {
        text: 'Dla porównania cena w dniu ostatniego kuponu wynosiła 972,46; cena czysta rośnie powoli w stronę nominału (obligacja z dyskontem).',
      },
    ],
    result: 'Brudna 980,50 zł; AI 6,67 zł; czysta 973,83 zł',
  },
];

export const VALUATION_PRACTICE: readonly ValuationPractice[] = [
  {
    id: 'w1',
    temat: 'Zerokuponowa',
    pytanie: 'Obligacja zerokuponowa, nominał 1000 zł, wykup za 2 lata, YTM 7%. Ile wynosi cena?',
    odpowiedzi: ['860,00 zł', '873,44 zł', '934,58 zł', '869,57 zł'],
    poprawna: 1,
    wyjasnienie: 'P = 1000 / 1,07² = 1000 / 1,1449 = 873,44 zł. 934,58 to dyskonto tylko na 1 rok.',
  },
  {
    id: 'w2',
    temat: 'Kuponowa',
    pytanie:
      'Nominał 1000 zł, kupon 10% roczny, 2 lata do wykupu, YTM 8%. Ile wynosi cena?',
    odpowiedzi: ['1035,67 zł', '1000,00 zł', '943,07 zł', '1037,04 zł'],
    poprawna: 0,
    wyjasnienie:
      'P = 100/1,08 + 1100/1,08² = 92,59 + 943,07 = 1035,67 zł. Kupon > YTM, więc cena > nominał.',
  },
  {
    id: 'w3',
    temat: 'Kupony półroczne',
    pytanie:
      'Nominał 1000 zł, kupon 8% rocznie płatny co pół roku, 2 lata do wykupu, YTM 6% (kapitalizacja półroczna). Ile wynosi cena?',
    odpowiedzi: ['1036,67 zł', '1037,17 zł', '1020,00 zł', '1073,34 zł'],
    poprawna: 1,
    wyjasnienie:
      'Kupon 40 zł, stopa 3% na półrocze, 4 okresy: P = 40·(1 − 1,03⁻⁴)/0,03 + 1000/1,03⁴ = 148,68 + 888,49 = 1037,17 zł. 1036,67 to błędne liczenie z kuponem rocznym.',
  },
  {
    id: 'w4',
    temat: 'Premia / dyskonto',
    pytanie:
      'Obligacja ma kupon 7%, a jej YTM wynosi 5%. Co można powiedzieć o cenie (przy założeniu, że nie ma odsetek narosłych)?',
    odpowiedzi: [
      'Cena jest równa nominałowi',
      'Cena jest niższa od nominału',
      'Cena jest wyższa od nominału',
      'Nie da się tego określić bez terminu wykupu',
    ],
    poprawna: 2,
    wyjasnienie:
      'Kupon > YTM → obligacja z premią, cena > nominał, niezależnie od terminu do wykupu (termin wpływa tylko na wielkość premii).',
  },
  {
    id: 'w5',
    temat: 'YTM',
    pytanie:
      'Nominał 1000 zł, kupon 5% roczny, 2 lata do wykupu, cena 981,67 zł. Ile wynosi YTM?',
    odpowiedzi: ['5,00%', '5,09%', '6,00%', '7,00%'],
    poprawna: 2,
    wyjasnienie:
      'Dla y = 6%: 50/1,06 + 1050/1,06² = 47,17 + 934,50 = 981,67 zł, czyli YTM = 6,00%. 5,09% to rentowność bieżąca (50/981,67).',
  },
  {
    id: 'w6',
    temat: 'Stopy spot',
    pytanie:
      'Stopy spot: 1 rok 5%, 2 lata 6%. Obligacja 2-letnia, nominał 1000 zł, kupon 6% roczny. Ile wynosi cena wolna od arbitrażu i jaka jest jej YTM?',
    odpowiedzi: [
      '1000,00 zł; 6,00%',
      '1018,59 zł; 5,00%',
      '1000,54 zł; 5,97%',
      '981,67 zł; 6,03%',
    ],
    poprawna: 2,
    wyjasnienie:
      'P = 60/1,05 + 1060/1,06² = 57,14 + 943,40 = 1000,54 zł. YTM = 5,97% leży między 5% a 6%, bliżej 6%, bo dominuje przepływ z 2. roku.',
  },
  {
    id: 'w7',
    temat: 'Odsetki narosłe',
    pytanie:
      'Nominał 1000 zł, kupon 6% roczny, konwencja ACT/365, od ostatniego kuponu minęło 73 dni (okres 365 dni). Ile wynoszą odsetki narosłe?',
    odpowiedzi: ['12,00 zł', '48,00 zł', '6,00 zł', '0,00 zł'],
    poprawna: 0,
    wyjasnienie: 'AI = 60 · 73/365 = 12,00 zł. 48,00 zł to część kuponu za pozostałe 292 dni.',
  },
  {
    id: 'w8',
    temat: 'Cena czysta / brudna',
    pytanie: 'Cena brudna obligacji wynosi 1015,30 zł, a odsetki narosłe 12,00 zł. Jaka jest cena kwotowana (czysta)?',
    odpowiedzi: ['1027,30 zł', '1015,30 zł', '1003,30 zł', '1000,00 zł'],
    poprawna: 2,
    wyjasnienie: 'P_czysta = P_brudna − AI = 1015,30 − 12,00 = 1003,30 zł. Kupujący płaci 1015,30 zł.',
  },
  {
    id: 'w9',
    temat: 'Cena czysta / brudna',
    pytanie: 'Co dzieje się z ceną brudną i czystą w dniu wypłaty kuponu (przy stałej YTM)?',
    odpowiedzi: [
      'Obie spadają o kwotę kuponu',
      'Cena brudna spada o kwotę kuponu, cena czysta nie zmienia się skokowo',
      'Cena czysta spada o kwotę kuponu, cena brudna się nie zmienia',
      'Obie rosną o kwotę kuponu',
    ],
    poprawna: 1,
    wyjasnienie:
      'Po wypłacie kuponu AI spada do zera, a cena brudna traci wypłacony kupon. Cena czysta = brudna − AI zmienia się płynnie, dlatego to ją kwotuje rynek.',
  },
  {
    id: 'w10',
    temat: 'Wrażliwość ceny',
    pytanie:
      'Nominał 1000 zł, kupon 5% roczny, 3 lata. O ile zmieni się cena, gdy YTM wzrośnie z 6% do 7%?',
    odpowiedzi: ['Spadnie o 25,76 zł', 'Spadnie o 10,00 zł', 'Wzrośnie o 25,76 zł', 'Spadnie o 26,73 zł'],
    poprawna: 0,
    wyjasnienie: 'P(6%) = 973,27 zł, P(7%) = 947,51 zł; zmiana = −25,76 zł (ok. −2,65%).',
  },
  {
    id: 'w11',
    temat: 'Rentowność bieżąca',
    pytanie: 'Kupon 7% od nominału 1000 zł, cena 1050 zł. Ile wynosi rentowność bieżąca?',
    odpowiedzi: ['7,00%', '7,35%', '6,67%', '6,50%'],
    poprawna: 2,
    wyjasnienie: 'CY = 70 / 1050 = 6,67%. Obligacja z premią: c (7%) > CY (6,67%) > YTM.',
  },
  {
    id: 'w12',
    temat: 'Kapitalizacja',
    pytanie: 'YTM obligacji z kuponem półrocznym kwotowana jest jako 8% (nominalnie). Ile wynosi efektywna roczna stopa?',
    odpowiedzi: ['8,00%', '8,16%', '8,24%', '16,00%'],
    poprawna: 1,
    wyjasnienie: 'EAR = (1 + 0,08/2)² − 1 = 1,04² − 1 = 8,16%.',
  },
];

/* ------------------------------------------------------------------ */
/* Obliczenia dla kalkulatora                                          */
/* ------------------------------------------------------------------ */

export interface ValuationInput {
  nominal: number;
  /** stopa kuponowa roczna, ułamek */
  couponRate: number;
  /** YTM roczna nominalna, ułamek */
  ytm: number;
  /** liczba pozostałych kuponów (≥ 1) */
  couponsLeft: number;
  /** płatności w roku: 1, 2, 4 */
  frequency: number;
  /** ułamek okresu, który upłynął od ostatniego kuponu (0 ≤ a < 1) */
  elapsedFraction: number;
}

export interface ValuationResult {
  couponPerPeriod: number;
  dirty: number;
  accrued: number;
  clean: number;
  currentYield: number;
  effectiveAnnual: number;
}

export function dirtyPrice(i: ValuationInput): number {
  const C = (i.nominal * i.couponRate) / i.frequency;
  const r = i.ytm / i.frequency;
  const w = 1 - i.elapsedFraction;
  let total = 0;
  for (let k = 1; k <= i.couponsLeft; k++) {
    const cf = C + (k === i.couponsLeft ? i.nominal : 0);
    total += cf / Math.pow(1 + r, k - 1 + w);
  }
  return total;
}

export function valueBond(i: ValuationInput): ValuationResult {
  const couponPerPeriod = (i.nominal * i.couponRate) / i.frequency;
  const dirty = dirtyPrice(i);
  const accrued = couponPerPeriod * i.elapsedFraction;
  const clean = dirty - accrued;
  return {
    couponPerPeriod,
    dirty,
    accrued,
    clean,
    currentYield: clean > 0 ? (i.nominal * i.couponRate) / clean : NaN,
    effectiveAnnual: Math.pow(1 + i.ytm / i.frequency, i.frequency) - 1,
  };
}

/** YTM z ceny czystej (bisekcja; cena brudna jest malejąca względem y). */
export function solveYtmFromClean(cleanPrice: number, i: Omit<ValuationInput, 'ytm'>): number {
  const accrued = ((i.nominal * i.couponRate) / i.frequency) * i.elapsedFraction;
  const target = cleanPrice + accrued;
  let lo = -0.5;
  let hi = 2;
  if (dirtyPrice({ ...i, ytm: hi }) > target || dirtyPrice({ ...i, ytm: lo }) < target) return NaN;
  for (let it = 0; it < 200; it++) {
    const mid = (lo + hi) / 2;
    if (dirtyPrice({ ...i, ytm: mid }) > target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

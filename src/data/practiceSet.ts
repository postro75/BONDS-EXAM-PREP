/**
 * Zestaw zadań obliczeniowych do części: Podstawy, Wycena, Duration i wypukłość.
 * Fragmenty w $...$ są składane jako wzory (KaTeX).
 * Wszystkie liczby przeliczone numerycznie (kapitalizacja roczna, o ile nie podano inaczej);
 * zaokrąglenia dopiero w wynikach pośrednich pokazywanych w krokach.
 * Konwencja wypukłości jak w zakładkach: ΔP/P ≈ −D_Mod·Δy + ½·Conv·(Δy)², Conv – wypukłość.
 */

export type PracticeSection = string;

export interface PracticeStep {
  text?: string;
  tex?: string;
}

export interface PracticeExercise {
  id: string;
  section: PracticeSection;
  title: string;
  statement: string;
  steps: PracticeStep[];
  result: string;
  /** Kluczowy wynik do samodzielnego sprawdzenia (porównanie z tolerancją) */
  check?: { label: string; value: number; tol: number };
  /** Źródło zadania (np. arkusz egzaminu KNF) – wyświetlane pod treścią */
  source?: { label: string; url: string };
}

export const PRACTICE_SECTIONS: readonly PracticeSection[] = [
  'Podstawy',
  'Wycena',
  'Duration i wypukłość',
];

export const PRACTICE_EXERCISES: readonly PracticeExercise[] = [
  {
    id: 'z1',
    check: { label: 'cena przy YTM 7% (zł)', value: 966.13, tol: 0.02 },
    section: 'Podstawy',
    title: 'Zadanie 1 · Cena, rentowność bieżąca, premia i dyskonto',
    statement:
      'Obligacja: nominał 1000 zł, kupon 6% płatny raz w roku, 4 lata do wykupu. a) Wyznacz cenę przy YTM = 7%. b) Oblicz rentowność bieżącą. c) Jaka byłaby cena przy YTM = 6% i YTM = 5%? Określ w każdym przypadku, czy obligacja jest z dyskontem, al pari, czy z premią.',
    steps: [
      { text: 'a) Przepływy: 60, 60, 60, 1060. Dyskontujemy każdy stopą 7%:' },
      {
        tex: 'P = \\dfrac{60}{1{,}07} + \\dfrac{60}{1{,}07^2} + \\dfrac{60}{1{,}07^3} + \\dfrac{1060}{1{,}07^4} = 56{,}07 + 52{,}41 + 48{,}98 + 808{,}67 = 966{,}13',
      },
      {
        text: 'Kontrola wzorem renty:',
        tex: '60 \\cdot \\dfrac{1 - 1{,}07^{-4}}{0{,}07} + \\dfrac{1000}{1{,}07^4} = 203{,}23 + 762{,}90 = 966{,}13',
      },
      {
        text: 'b) Rentowność bieżąca:',
        tex: 'CY = \\dfrac{C}{P} = \\dfrac{60}{966{,}13} = 6{,}21\\%',
      },
      {
        text: 'Dla obligacji z dyskontem zachodzi $c < CY < YTM$: $6\\% < 6{,}21\\% < 7\\%$ – zgadza się.',
      },
      {
        text: 'c) Przy $y = c = 6\\%$ cena równa się nominałowi; przy $y = 5\\%$:',
        tex: 'P(6\\%) = 1000{,}00, \\qquad P(5\\%) = \\dfrac{60}{1{,}05} + \\dfrac{60}{1{,}05^2} + \\dfrac{60}{1{,}05^3} + \\dfrac{1060}{1{,}05^4} = 1035{,}46',
      },
    ],
    result:
      'P(7%) = 966,13 zł (dyskonto), CY = 6,21%; P(6%) = 1000,00 zł (al pari); P(5%) = 1035,46 zł (premia)',
  },
  {
    id: 'z2',
    check: { label: 'YTM (%)', value: 5.92, tol: 0.01 },
    section: 'Podstawy',
    title: 'Zadanie 2 · YTM obligacji zerokuponowej',
    statement:
      'Obligacja zerokuponowa o nominale 1000 zł z wykupem za 5 lat kosztuje dziś 750 zł. Wyznacz jej rentowność do wykupu.',
    steps: [
      { text: 'Dla obligacji zerokuponowej YTM ma wzór jawny:' },
      {
        tex: 'y = \\left(\\dfrac{N}{P}\\right)^{1/T} - 1 = \\left(\\dfrac{1000}{750}\\right)^{1/5} - 1 = 1{,}3333^{0{,}2} - 1 = 5{,}92\\%',
      },
      {
        text: 'Sprawdzenie: $1000 / 1{,}059224^5 = 750{,}00$. Prosty podział zysku na lata ($33{,}3\\% / 5 = 6{,}67\\%$) pomija kapitalizację i zawyża wynik.',
      },
    ],
    result: 'YTM = 5,92% (równa stopie spot na 5 lat)',
  },
  {
    id: 'z3',
    check: { label: 'cena (zł)', value: 1027.09, tol: 0.02 },
    section: 'Wycena',
    title: 'Zadanie 3 · Kupony półroczne i stopa efektywna',
    statement:
      'Nominał 1000 zł, kupon 7% rocznie płatny co pół roku, 3 lata do wykupu, YTM 6% (nominalna, kapitalizacja półroczna). Wyznacz cenę i efektywną roczną rentowność.',
    steps: [
      { text: 'Kupon okresowy $C/m = 35$ zł, stopa na półrocze $y/m = 3\\%$, liczba okresów $n = T \\cdot m = 6$.' },
      {
        tex: 'P = 35 \\cdot \\dfrac{1 - 1{,}03^{-6}}{0{,}03} + \\dfrac{1000}{1{,}03^6} = 189{,}60 + 837{,}48 = 1027{,}09',
      },
      { text: 'Kupon (7%) > YTM (6%), więc cena jest powyżej nominału.' },
      {
        text: 'Efektywna roczna stopa:',
        tex: 'EAR = \\left(1 + \\dfrac{0{,}06}{2}\\right)^2 - 1 = 1{,}03^2 - 1 = 6{,}09\\%',
      },
    ],
    result: 'P = 1027,09 zł; EAR = 6,09%',
  },
  {
    id: 'z4',
    check: { label: 'cena wolna od arbitrażu (zł)', value: 1029.19, tol: 0.02 },
    section: 'Wycena',
    title: 'Zadanie 4 · Wycena stopami spot i YTM',
    statement:
      'Krzywa spot: 1 rok 4%, 2 lata 5%, 3 lata 6%. Obligacja: nominał 1000 zł, kupon 7% roczny, 3 lata do wykupu. Wyznacz cenę wolną od arbitrażu oraz YTM tej obligacji.',
    steps: [
      { text: 'Każdy przepływ dyskontujemy stopą spot dla jego terminu:' },
      {
        tex: 'P = \\dfrac{70}{1{,}04} + \\dfrac{70}{1{,}05^2} + \\dfrac{1070}{1{,}06^3} = 67{,}31 + 63{,}49 + 898{,}39 = 1029{,}19',
      },
      {
        text: 'YTM to jedna stopa $y$ dająca tę samą cenę (rozwiązanie iteracyjne):',
        tex: '1029{,}19 = \\dfrac{70}{1+y} + \\dfrac{70}{(1+y)^2} + \\dfrac{1070}{(1+y)^3} \\;\\Rightarrow\\; y = 5{,}91\\%',
      },
      {
        text: 'YTM leży między stopami spot, blisko stopy 3-letniej (6%), bo 87% wartości daje przepływ z 3. roku.',
      },
    ],
    result: 'P = 1029,19 zł; YTM = 5,91%',
  },
  {
    id: 'z5',
    check: { label: 'YTM (%)', value: 5.01, tol: 0.01 },
    section: 'Wycena',
    title: 'Zadanie 5 · YTM z ceny rynkowej (interpolacja liniowa)',
    statement:
      'Nominał 1000 zł, kupon 6% roczny, 4 lata do wykupu, cena rynkowa 1035 zł. Wyznacz YTM metodą interpolacji i porównaj z rentownością bieżącą.',
    steps: [
      { text: 'Cena > nominał, więc YTM < 6%. Liczymy cenę dla 5% i 6% (patrz zadanie 1):' },
      { tex: 'P(5\\%) = 1035{,}46, \\qquad P(6\\%) = 1000{,}00' },
      {
        tex: 'y \\approx 5\\% + \\dfrac{1035{,}46 - 1035}{1035{,}46 - 1000{,}00} \\cdot 1\\% = 5\\% + 0{,}013 \\cdot 1\\% = 5{,}01\\%',
      },
      {
        text: 'Przybliżenie kontrolne:',
        tex: 'YTM \\approx \\dfrac{60 + (1000 - 1035)/4}{(1000 + 1035)/2} = \\dfrac{51{,}25}{1017{,}5} = 5{,}04\\%',
      },
      {
        text: 'Rentowność bieżąca: $CY = 60 / 1035 = 5{,}80\\%$. Obligacja z premią: $c > CY > YTM$, czyli $6\\% > 5{,}80\\% > 5{,}01\\%$.',
      },
    ],
    result: 'YTM ≈ 5,01% (dokładnie 5,013%); CY = 5,80%',
  },
  {
    id: 'z6',
    check: { label: 'cena czysta (zł)', value: 1014.68, tol: 0.02 },
    section: 'Wycena',
    title: 'Zadanie 6 · Cena brudna, odsetki narosłe i cena czysta',
    statement:
      'Nominał 1000 zł, kupon 8% roczny, zostały 2 kupony: najbliższy za 245 dni, drugi (razem z wykupem) rok później. Od ostatniego kuponu minęło 120 dni, okres kuponowy ma 365 dni (ACT/365), YTM 7%. Wyznacz cenę brudną, odsetki narosłe i cenę czystą.',
    steps: [
      {
        text: 'Ułamek okresu do najbliższego kuponu:',
        tex: 'w = \\dfrac{365 - 120}{365} = \\dfrac{245}{365} = 0{,}6712',
      },
      {
        tex: 'P_{\\text{brudna}} = \\dfrac{80}{1{,}07^{0{,}6712}} + \\dfrac{1080}{1{,}07^{1{,}6712}} = 76{,}45 + 964{,}53 = 1040{,}98',
      },
      { tex: 'AI = 80 \\cdot \\dfrac{120}{365} = 26{,}30' },
      { tex: 'P_{\\text{czysta}} = 1040{,}98 - 26{,}30 = 1014{,}68' },
      {
        text: 'Sprawdzenie: cena w dniu ostatniego kuponu (2 pełne lata) to 1018,08 zł; $1018{,}08 \\cdot 1{,}07^{120/365} = 1040{,}98$.',
      },
    ],
    result: 'Brudna 1040,98 zł (płaci kupujący); AI 26,30 zł; czysta (kwotowana) 1014,68 zł',
  },
  {
    id: 'z7',
    check: { label: 'duration Macaulaya (lata)', value: 3.6667, tol: 0.005 },
    section: 'Duration i wypukłość',
    title: 'Zadanie 7 · Duration Macaulaya, zmodyfikowane i DV01',
    statement:
      'Dla obligacji z zadania 1 (nominał 1000 zł, kupon 6% roczny, 4 lata, YTM 7%, cena 966,13 zł) wyznacz duration Macaulaya, duration zmodyfikowane i DV01.',
    steps: [
      {
        text: 'Wartości bieżące przepływów i iloczyny $t \\cdot PV_t$:',
        tex: '\\begin{array}{c|c|c|c} t & CF_t & PV_t & t \\cdot PV_t \\\\ \\hline 1 & 60 & 56{,}07 & 56{,}07 \\\\ 2 & 60 & 52{,}41 & 104{,}81 \\\\ 3 & 60 & 48{,}98 & 146{,}93 \\\\ 4 & 1060 & 808{,}67 & 3234{,}68 \\\\ \\hline \\Sigma & & 966{,}13 & 3542{,}50 \\end{array}',
      },
      { tex: 'D_{Mac} = \\dfrac{3542{,}50}{966{,}13} = 3{,}6667 \\text{ roku}' },
      {
        text: 'Kontrola wzorem zamkniętym ($c = 0{,}06$, $y = 0{,}07$, $T = 4$):',
        tex: 'D_{Mac} = \\dfrac{1{,}07}{0{,}07} - \\dfrac{1{,}07 + 4\\,(0{,}06 - 0{,}07)}{0{,}06\\,(1{,}07^4 - 1) + 0{,}07} = 3{,}6667',
      },
      { tex: 'D_{Mod} = \\dfrac{3{,}6667}{1{,}07} = 3{,}4268' },
      { tex: 'DV01 = 3{,}4268 \\cdot 966{,}13 \\cdot 0{,}0001 = 0{,}3311 \\text{ zł}' },
    ],
    result: 'D_Mac = 3,6667 roku; D_Mod = 3,4268; DV01 = 0,3311 zł na obligację',
  },
  {
    id: 'z8',
    check: { label: 'wypukłość Conv', value: 15.54, tol: 0.01 },
    section: 'Duration i wypukłość',
    title: 'Zadanie 8 · Wypukłość i zmiana ceny przy ±2 p.p.',
    statement:
      'Dla tej samej obligacji (P = 966,13 zł, D_Mod = 3,4268) oblicz wypukłość, a następnie oszacuj cenę po wzroście i po spadku YTM o 2 p.p.: samym duration oraz duration z wypukłością. Porównaj z ceną dokładną.',
    steps: [
      {
        text: 'Składniki $t(t+1) \\cdot PV_t$:',
        tex: '\\begin{array}{c|c|c|c} t & t(t+1) & PV_t & t(t+1) \\cdot PV_t \\\\ \\hline 1 & 2 & 56{,}07 & 112{,}15 \\\\ 2 & 6 & 52{,}41 & 314{,}44 \\\\ 3 & 12 & 48{,}98 & 587{,}73 \\\\ 4 & 20 & 808{,}67 & 16\\,173{,}38 \\\\ \\hline \\Sigma & & & 17\\,187{,}70 \\end{array}',
      },
      {
        tex: 'Conv = \\dfrac{17\\,187{,}70}{966{,}13 \\cdot 1{,}07^2} = \\dfrac{17\\,187{,}70}{1106{,}12} = 15{,}5387',
      },
      {
        text: 'Wzrost YTM o 2 p.p. ($\\Delta y = +0{,}02$):',
        tex: '\\dfrac{\\Delta P}{P_0} \\approx -3{,}4268 \\cdot 0{,}02 + \\tfrac{1}{2} \\cdot 15{,}5387 \\cdot 0{,}02^2 = -6{,}8536\\% + 0{,}3108\\% = -6{,}5429\\%',
      },
      {
        text: 'Spadek YTM o 2 p.p. ($\\Delta y = -0{,}02$):',
        tex: '\\dfrac{\\Delta P}{P_0} \\approx +6{,}8536\\% + 0{,}3108\\% = +7{,}1644\\%',
      },
      {
        text: 'Porównanie z ceną dokładną (przeliczenie przy nowym YTM):',
        tex: '\\begin{array}{l|c|c} & y = 9\\% & y = 5\\% \\\\ \\hline \\text{Tylko duration} & 899{,}91 & 1032{,}34 \\\\ \\text{Duration + wypukłość} & 902{,}92 & 1035{,}35 \\\\ \\text{Cena dokładna} & 902{,}81 & 1035{,}46 \\end{array}',
      },
      {
        text: 'Samo duration myli się o ok. 3 zł w obu kierunkach (zawsze zaniża cenę). Z wypukłością błąd spada do ok. 0,11 zł.',
      },
    ],
    result: 'Conv = 15,5387; przy +2 p.p. cena ≈ 902,92 zł (dokładnie 902,81); przy −2 p.p. ≈ 1035,35 zł (dokładnie 1035,46)',
  },
  {
    id: 'z9',
    check: { label: 'duration efektywne (4 miejsca po przecinku)', value: 3.4282, tol: 0.0005 },
    section: 'Duration i wypukłość',
    title: 'Zadanie 9 · Duration i wypukłość efektywna',
    statement:
      'Dla tej samej obligacji oblicz duration efektywne i wypukłość efektywną przy przesunięciu rentowności o Δy = 1 p.p. (ceny przy 6% i 8%). Porównaj z miarami analitycznymi.',
    steps: [
      {
        text: 'Ceny (4 miejsca po przecinku):',
        tex: 'P_{-} = P(6\\%) = 1000{,}0000, \\qquad P_{+} = P(8\\%) = 933{,}7575, \\qquad P_0 = 966{,}1279',
      },
      {
        tex: 'D_{Eff} = \\dfrac{P_{-} - P_{+}}{2 \\cdot P_0 \\cdot \\Delta y} = \\dfrac{66{,}2425}{2 \\cdot 966{,}1279 \\cdot 0{,}01} = \\dfrac{66{,}2425}{19{,}3226} = 3{,}4282',
      },
      {
        tex: 'Conv_{Eff} = \\dfrac{P_{-} + P_{+} - 2P_0}{P_0 \\cdot (\\Delta y)^2} = \\dfrac{1{,}5017}{966{,}1279 \\cdot 0{,}0001} = 15{,}54',
      },
      {
        text: 'Wyniki są bardzo bliskie $D_{Mod} = 3{,}4268$ i $Conv = 15{,}5387$, bo obligacja nie ma opcji wbudowanych.',
      },
    ],
    result: 'D_Eff = 3,4282; Conv_Eff = 15,54',
  },
  {
    id: 'z10',
    check: { label: 'udział obligacji zerokuponowej 1-letniej (%)', value: 25.0, tol: 0.1 },
    section: 'Duration i wypukłość',
    title: 'Zadanie 10 · Immunizacja portfela',
    statement:
      'Inwestor ma zobowiązanie za 3 lata i 1 mln zł do zainwestowania. Do dyspozycji: obligacja zerokuponowa 1-letnia (D = 1) oraz obligacja z zadania 7 (D_Mac = 3,6667). Jak podzielić kwotę, aby portfel był uodporniony na równoległą zmianę stóp?',
    steps: [
      { text: 'Warunek immunizacji: duration Macaulaya portfela = horyzont inwestycji.' },
      { tex: 'v \\cdot 1 + (1 - v) \\cdot 3{,}6667 = 3' },
      { tex: 'v = \\dfrac{3{,}6667 - 3}{3{,}6667 - 1} = \\dfrac{0{,}6667}{2{,}6667} = 0{,}25' },
      {
        text: 'Czyli 25% (250 000 zł) w obligacji zerokuponowej i 75% (750 000 zł) w obligacji 4-letniej.',
        tex: 'D_p = 0{,}25 \\cdot 1 + 0{,}75 \\cdot 3{,}6667 = 3{,}00',
      },
      {
        text: 'Immunizacja działa przy jednorazowej, równoległej zmianie stóp; po upływie czasu i zmianach stóp portfel trzeba okresowo rebalansować.',
      },
    ],
    result: '25% (250 000 zł) w 1-letniej obligacji zerokuponowej, 75% (750 000 zł) w obligacji 4-letniej',
  },
  {
    id: 'z11',
    check: { label: 'liczba obligacji do sprzedaży (szt.)', value: 4969, tol: 1 },
    section: 'Duration i wypukłość',
    title: 'Zadanie 11 · Zabezpieczenie pozycji przez DV01',
    statement:
      'Bank ma 5000 sztuk obligacji z zadania 7 (nominał 5 mln zł, DV01 = 0,3311 zł na sztukę). Zabezpiecza się sprzedażą obligacji zerokuponowych 5-letnich (nominał 1000 zł, YTM 7%). Ile sztuk należy sprzedać?',
    steps: [
      { tex: 'DV01_{\\text{pozycji}} = 5000 \\cdot 0{,}3311 = 1655{,}37 \\text{ zł}' },
      {
        text: 'Instrument zabezpieczający:',
        tex: 'P_z = \\dfrac{1000}{1{,}07^5} = 712{,}99, \\qquad D_{Mod} = \\dfrac{5}{1{,}07} = 4{,}6729, \\qquad DV01_z = 4{,}6729 \\cdot 712{,}99 \\cdot 0{,}0001 = 0{,}3332',
      },
      { tex: 'n_H = \\dfrac{1655{,}37}{0{,}3332} \\approx 4969' },
      {
        text: 'Przy wzroście stóp o 1 p.b. pozycja traci ok. 1655 zł, a krótka pozycja w obligacjach zerokuponowych zyskuje tyle samo (dla równoległej zmiany krzywej).',
      },
    ],
    result: 'Sprzedać ok. 4969 obligacji zerokuponowych (dokładnie 4968,5)',
  },
];

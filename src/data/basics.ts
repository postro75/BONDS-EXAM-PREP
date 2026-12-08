/**
 * Zakładka „Podstawy” – fundamenty rynku obligacji.
 * Fragmenty w $...$ są składane jako wzory (KaTeX).
 * Liczby w przykładach policzone dla obligacji: N = 1000, kupon 5% rocznie, 3 lata, YTM = 6%.
 */

export interface BasicsFormula {
  label?: string;
  tex: string;
  note?: string;
}

export interface BasicsSection {
  id: string;
  title: string;
  subtitle: string;
  points: string[];
  formulas?: BasicsFormula[];
  example?: { title: string; lines: string[] };
  keyTakeaway: string;
}

export const BASICS_SECTIONS: readonly BasicsSection[] = [
  {
    id: 'definicja',
    title: 'Czym jest obligacja',
    subtitle: 'Dłużny papier wartościowy: emitent pożycza, inwestor otrzymuje przepływy pieniężne',
    points: [
      'Obligacja to papier wartościowy, w którym emitent (dłużnik) zobowiązuje się wobec obligatariusza (wierzyciela) do wypłaty określonych świadczeń – zwykle odsetek (kuponów) i zwrotu nominału w dniu wykupu.',
      'Wartość nominalna $N$ (par value) – kwota zwracana przy wykupie; od niej liczy się kupon.',
      'Termin wykupu $T$ (maturity) – data, w której emitent spłaca nominał; po niej obligacja wygasa.',
      'Emitenci: Skarb Państwa (obligacje skarbowe), jednostki samorządu terytorialnego (komunalne), przedsiębiorstwa (korporacyjne), banki (np. listy zastawne).',
      'Rynek pierwotny (emisja, zakup od emitenta) vs rynek wtórny (obrót między inwestorami, np. Catalyst, Treasury BondSpot Poland).',
    ],
    keyTakeaway:
      'Kupując obligację, kupujesz strumień przyszłych przepływów pieniężnych – jej cena to wartość bieżąca tych przepływów.',
  },
  {
    id: 'rodzaje',
    title: 'Rodzaje obligacji',
    subtitle: 'Podział według sposobu oprocentowania i ryzyka',
    points: [
      'Zerokuponowe (dyskontowe) – brak kuponów; kupowane poniżej nominału, zysk to różnica między nominałem a ceną zakupu.',
      'Stałokuponowe – kupon ustalony z góry jako stały procent nominału (np. 5% rocznie).',
      'Zmiennokuponowe (floatery) – kupon = stawka referencyjna (np. WIBOR / WIRON) + stała marża; cena mało wrażliwa na zmiany stóp.',
      'Indeksowane inflacją – kupon i/lub nominał powiązane z inflacją (np. CPI), chronią realną wartość inwestycji.',
      'Z opcjami: callable (emitent może wcześniej wykupić), putable (inwestor może żądać wcześniejszego wykupu), zamienne na akcje.',
      'Zabezpieczone vs niezabezpieczone, uprzywilejowane (senior) vs podporządkowane (subordinated) – różnią się kolejnością zaspokojenia przy upadłości.',
    ],
    keyTakeaway:
      'Konstrukcja kuponu decyduje o tym, jak cena obligacji reaguje na zmiany stóp procentowych.',
  },
  {
    id: 'kupon',
    title: 'Kupon i rentowność bieżąca',
    subtitle: 'Odsetki płacone przez emitenta i prosta miara dochodu',
    points: [
      'Stopa kuponowa $c$ to roczne oprocentowanie nominału; kwota kuponu $C = c \\cdot N$.',
      'Kupon może być płacony raz w roku, co pół roku lub kwartalnie – przy płatności $m$ razy w roku pojedyncza płatność wynosi $C/m$.',
      'Rentowność bieżąca (current yield) odnosi kupon do aktualnej ceny rynkowej, a nie do nominału. Pomija zysk/stratę kapitałową do wykupu i wartość pieniądza w czasie.',
    ],
    formulas: [
      { label: 'Kupon', tex: 'C = c \\cdot N' },
      { label: 'Rentowność bieżąca', tex: 'CY = \\dfrac{C}{P}' },
    ],
    example: {
      title: 'Przykład',
      lines: [
        '$N = 1000$, $c = 5\\%$ → $C = 50$ rocznie.',
        'Przy cenie $P = 973{,}27$: $CY = 50 / 973{,}27 = 5{,}14\\%$.',
      ],
    },
    keyTakeaway:
      'Stopa kuponowa jest stała (dla obligacji stałokuponowej), a rentowność bieżąca zmienia się razem z ceną.',
  },
  {
    id: 'cena',
    title: 'Wycena obligacji',
    subtitle: 'Cena = suma zdyskontowanych przepływów pieniężnych',
    points: [
      'Każdy kupon i nominał dyskontuje się na dziś odpowiednią stopą procentową (jedną stopą $y$ – YTM – albo stopami spot dla każdego terminu).',
      'Cena = nominał (wycena „al pari”), gdy $y = c$; poniżej nominału (z dyskontem), gdy $y > c$; powyżej nominału (z premią), gdy $y < c$.',
      'Ceny obligacji zwykle kwotuje się w procentach nominału (np. 97,33 = 97,33% nominału).',
      'Cena czysta (clean) nie zawiera narosłych odsetek; cena brudna (dirty) = cena czysta + narosłe odsetki (accrued interest). Kupujący płaci cenę brudną.',
      'Narosłe odsetki ≈ kupon × (dni od ostatniego kuponu / dni w okresie kuponowym) – dokładna konwencja liczenia dni zależy od rynku.',
    ],
    formulas: [
      {
        label: 'Cena obligacji kuponowej',
        tex: 'P = \\sum_{t=1}^{T} \\dfrac{C}{(1+y)^t} + \\dfrac{N}{(1+y)^T}',
      },
      {
        label: 'Obligacja zerokuponowa',
        tex: 'P = \\dfrac{N}{(1+y)^T}',
      },
      {
        label: 'Cena brudna',
        tex: 'P_{\\text{brudna}} = P_{\\text{czysta}} + AI',
      },
    ],
    example: {
      title: 'Przykład: N = 1000, kupon 5%, 3 lata',
      lines: [
        '$y = 6\\%$: $P = \\dfrac{50}{1{,}06} + \\dfrac{50}{1{,}06^2} + \\dfrac{1050}{1{,}06^3} = 973{,}27$ (dyskonto, bo $y > c$).',
        '$y = 5\\%$: $P = 1000{,}00$ (al pari, bo $y = c$).',
        '$y = 4\\%$: $P = 1027{,}75$ (premia, bo $y < c$).',
      ],
    },
    keyTakeaway:
      'Porównanie YTM ze stopą kuponową od razu mówi, czy obligacja jest notowana poniżej, na poziomie, czy powyżej nominału.',
  },
  {
    id: 'ytm',
    title: 'Rentowność do wykupu (YTM)',
    subtitle: 'Wewnętrzna stopa zwrotu z obligacji',
    points: [
      'YTM (yield to maturity) to stopa $y$, przy której wartość bieżąca wszystkich przepływów równa się bieżącej cenie rynkowej – czyli IRR inwestycji w obligację.',
      'YTM wyznacza się iteracyjnie (metodą prób i błędów albo numerycznie) – poza obligacją zerokuponową nie ma wzoru jawnego.',
      'YTM zostanie faktycznie zrealizowana tylko, gdy: obligacja jest trzymana do wykupu, emitent płaci w terminie, a wszystkie kupony są reinwestowane po stopie równej YTM.',
      'Dla obligacji zerokuponowej YTM = stopa spot dla danego terminu.',
      'Rentowność a stopa zwrotu: zrealizowana stopa zwrotu w horyzoncie krótszym niż termin wykupu zależy od ceny sprzedaży i stopy reinwestycji kuponów.',
    ],
    formulas: [
      {
        label: 'Definicja YTM',
        tex: 'P_{\\text{rynk}} = \\sum_{t=1}^{T} \\dfrac{CF_t}{(1+y)^t}',
      },
      {
        label: 'YTM obligacji zerokuponowej',
        tex: 'y = \\left(\\dfrac{N}{P}\\right)^{1/T} - 1',
      },
    ],
    keyTakeaway:
      'YTM to jedna „średnia” stopa dyskontowa dla wszystkich przepływów – miara obiecanej, a nie gwarantowanej stopy zwrotu.',
  },
  {
    id: 'cena-rentownosc',
    title: 'Zależność cena – rentowność',
    subtitle: 'Odwrotna i wypukła relacja',
    points: [
      'Cena i rentowność poruszają się w przeciwnych kierunkach: wzrost stóp rynkowych obniża cenę obligacji, spadek – podnosi.',
      'Relacja jest wypukła: spadek rentowności o 1 p.p. podnosi cenę bardziej, niż wzrost o 1 p.p. ją obniża.',
      'Im dłuższy termin do wykupu, tym większa wrażliwość ceny na zmianę stóp (przy pozostałych czynnikach bez zmian).',
      'Im niższy kupon, tym większa wrażliwość ceny – obligacje zerokuponowe są najbardziej wrażliwe przy danym terminie wykupu.',
      'Wraz ze zbliżaniem się terminu wykupu cena obligacji (przy niezmienionej rentowności) zbiega do nominału (pull to par).',
    ],
    example: {
      title: 'Przykład: N = 1000, kupon 5%, 3 lata',
      lines: [
        'Wzrost $y$ z 6% do 7%: cena spada z 973,27 do 947,51 (−25,76).',
        'Spadek $y$ z 6% do 5%: cena rośnie z 973,27 do 1000,00 (+26,73).',
        'Ta sama zmiana stopy o 1 p.p. daje większy wzrost niż spadek ceny – to efekt wypukłości.',
      ],
    },
    keyTakeaway:
      'Długie obligacje o niskim kuponie są najbardziej wrażliwe na zmiany stóp procentowych.',
  },
  {
    id: 'duration',
    title: 'Duration (czas trwania)',
    subtitle: 'Średni ważony czas otrzymania przepływów i miara wrażliwości ceny',
    points: [
      'Duration Macaulaya $D_{Mac}$ – średni ważony czas (w latach) do otrzymania przepływów; wagami są udziały wartości bieżącej każdego przepływu w cenie.',
      'Dla obligacji zerokuponowej $D_{Mac} = T$; dla obligacji kuponowej $D_{Mac} < T$.',
      'Duration rośnie wraz z terminem wykupu (dla typowych obligacji; wyjątkiem bywają bardzo długie obligacje z głębokim dyskontem), maleje wraz ze wzrostem kuponu i wraz ze wzrostem rentowności.',
      'Duration zmodyfikowane $D_{Mod}$ przybliża procentową zmianę ceny przy małej zmianie rentowności.',
      'DV01 (BPV) – zmiana wartości obligacji przy zmianie rentowności o 1 punkt bazowy (0,01 p.p.).',
      'Zastosowanie: porównywanie ryzyka stopy procentowej, immunizacja portfela (dopasowanie duration aktywów do horyzontu inwestycji).',
    ],
    formulas: [
      {
        label: 'Duration Macaulaya',
        tex: 'D_{Mac} = \\dfrac{1}{P} \\sum_{t=1}^{T} t \\cdot \\dfrac{CF_t}{(1+y)^t}',
      },
      {
        label: 'Duration zmodyfikowana',
        tex: 'D_{Mod} = \\dfrac{D_{Mac}}{1+y}',
      },
      {
        label: 'Przybliżona zmiana ceny',
        tex: '\\dfrac{\\Delta P}{P} \\approx -D_{Mod} \\cdot \\Delta y',
      },
      {
        label: 'DV01',
        tex: 'DV01 \\approx D_{Mod} \\cdot P \\cdot 0{,}0001',
      },
    ],
    example: {
      title: 'Przykład: N = 1000, kupon 5%, 3 lata, y = 6%',
      lines: [
        '$D_{Mac} = \\dfrac{1 \\cdot 47{,}17 + 2 \\cdot 44{,}50 + 3 \\cdot 881{,}60}{973{,}27} = 2{,}86$ roku.',
        '$D_{Mod} = 2{,}86 / 1{,}06 = 2{,}70$.',
        'Wzrost $y$ o 1 p.p. → $\\Delta P / P \\approx -2{,}70\\%$ (faktycznie −2,65%).',
        '$DV01 \\approx 2{,}70 \\cdot 973{,}27 \\cdot 0{,}0001 = 0{,}26$ zł na obligację.',
      ],
    },
    keyTakeaway:
      'Duration zmodyfikowane mówi, o ile procent w przybliżeniu zmieni się cena przy zmianie rentowności o 1 p.p.',
  },
  {
    id: 'wypuklosc',
    title: 'Wypukłość (convexity)',
    subtitle: 'Poprawka drugiego rzędu do przybliżenia przez duration',
    points: [
      'Duration traktuje zależność cena–rentowność jak linię prostą, więc przy większych zmianach stóp popełnia błąd.',
      'Wypukłość mierzy krzywiznę tej zależności; dodatni składnik wypukłości poprawia oszacowanie zarówno przy wzroście, jak i spadku stóp.',
      'Zwykła obligacja (bez opcji) ma wypukłość dodatnią – dla inwestora to korzystna cecha.',
      'Obligacje z opcją wcześniejszego wykupu (callable) mogą mieć wypukłość ujemną przy niskich stopach.',
    ],
    formulas: [
      {
        label: 'Wypukłość',
        tex: 'Conv = \\dfrac{1}{P (1+y)^2} \\sum_{t=1}^{T} t (t+1) \\dfrac{CF_t}{(1+y)^t}',
      },
      {
        label: 'Zmiana ceny z poprawką',
        tex: '\\dfrac{\\Delta P}{P} \\approx -D_{Mod} \\cdot \\Delta y + \\tfrac{1}{2} \\cdot Conv \\cdot (\\Delta y)^2',
      },
    ],
    example: {
      title: 'Przykład: ta sama obligacja, Conv = 10,00',
      lines: [
        'Wzrost $y$ o 1 p.p.: $-2{,}70\\% + \\tfrac{1}{2} \\cdot 10{,}00 \\cdot 0{,}01^2 = -2{,}65\\%$ (faktycznie −2,65%).',
        'Spadek $y$ o 1 p.p.: $+2{,}70\\% + 0{,}05\\% = +2{,}75\\%$ (faktycznie +2,75%).',
      ],
    },
    keyTakeaway:
      'Duration + wypukłość dają bardzo dokładne oszacowanie zmiany ceny także przy większych ruchach stóp.',
  },
  {
    id: 'ryzyka',
    title: 'Ryzyka inwestowania w obligacje',
    subtitle: 'Co może obniżyć zrealizowaną stopę zwrotu',
    points: [
      'Ryzyko stopy procentowej (cenowe) – wzrost stóp obniża cenę obligacji sprzedawanej przed wykupem.',
      'Ryzyko reinwestycji – kupony mogą być reinwestowane po niższej stopie niż zakładana; działa przeciwnie do ryzyka cenowego.',
      'Ryzyko kredytowe (niewypłacalności) – emitent może nie zapłacić kuponu lub nominału; rekompensatą jest spread kredytowy ponad rentowność obligacji skarbowych.',
      'Ryzyko inflacji – inflacja wyższa od oczekiwanej obniża realną stopę zwrotu z obligacji stałokuponowych.',
      'Ryzyko płynności – trudność sprzedaży bez istotnego obniżenia ceny (szeroki spread bid–ask).',
      'Ryzyko walutowe (dla obligacji w obcej walucie) oraz ryzyko wcześniejszego wykupu (callable).',
    ],
    formulas: [
      {
        label: 'Spread kredytowy',
        tex: '\\text{spread} = y_{\\text{korporacyjna}} - y_{\\text{skarbowa}}',
        note: 'dla obligacji o porównywalnym terminie wykupu',
      },
    ],
    keyTakeaway:
      'Obligacje skarbowe we własnej walucie traktuje się jako wolne od ryzyka kredytowego – pozostaje głównie ryzyko stopy procentowej.',
  },
];

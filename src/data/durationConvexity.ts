// Materiał: duration i wypukłość (convexity) – pełne wzory z opisami.
// Wszystkie liczby w przykładach zweryfikowane numerycznie (kapitalizacja roczna).

export interface DcSymbol {
  tex: string;
  desc: string;
}

export interface DcFormula {
  label: string;
  tex: string;
  note?: string;
}

export interface DcExampleStep {
  text: string;
  tex?: string;
}

export interface DcSection {
  id: string;
  title: string;
  subtitle: string;
  description: string[];
  formulas: DcFormula[];
  symbols: DcSymbol[];
  example?: {
    title: string;
    steps: DcExampleStep[];
  };
}

/** Obligacja wykorzystywana we wszystkich przykładach liczbowych. */
export const DC_EXAMPLE_BOND = {
  description:
    'Obligacja 3-letnia, nominał N = 1000 zł, kupon roczny 8% (80 zł), rentowność do wykupu y = 10%, kupony płatne raz w roku.',
  priceTex:
    'P_0 = \\dfrac{80}{1{,}10} + \\dfrac{80}{1{,}10^2} + \\dfrac{1080}{1{,}10^3} = 72{,}73 + 66{,}12 + 811{,}42 = 950{,}26',
};

export const DC_SECTIONS: readonly DcSection[] = [
  {
    id: 'macaulay',
    title: 'Duration Macaulaya',
    subtitle: 'Średni ważony czas otrzymania przepływów pieniężnych',
    description: [
      'Duration Macaulaya to średnia ważona terminów przepływów pieniężnych obligacji, gdzie wagami są udziały wartości bieżącej każdego przepływu w cenie obligacji. Wyrażona jest w latach.',
      'Interpretacja: „środek ciężkości” przepływów pieniężnych na osi czasu. Dla obligacji kuponowej jest zawsze krótsze od terminu do wykupu, dla zerokuponowej równe terminowi do wykupu.',
    ],
    formulas: [
      {
        label: 'Definicja',
        tex: 'D_{Mac} = \\sum_{t=1}^{T} t \\cdot w_t, \\qquad w_t = \\dfrac{CF_t / (1+y)^t}{P_0}',
        note: 'Wagi sumują się do 1: Σ wₜ = 1.',
      },
      {
        label: 'Postać równoważna',
        tex: 'D_{Mac} = \\dfrac{1}{P_0} \\sum_{t=1}^{T} \\dfrac{t \\cdot CF_t}{(1+y)^t}, \\qquad P_0 = \\sum_{t=1}^{T} \\dfrac{CF_t}{(1+y)^t}',
      },
      {
        label: 'Wzór zamknięty dla obligacji kuponowej (w dniu płatności kuponu)',
        tex: 'D_{Mac} = \\dfrac{1+y}{y} - \\dfrac{1 + y + T(c - y)}{c\\left[(1+y)^T - 1\\right] + y}',
        note: 'c – stopa kuponowa (C/N). Dla c = y (obligacja po nominale) wzór upraszcza się do D = (1+y)/y · [1 − 1/(1+y)ᵀ].',
      },
    ],
    symbols: [
      { tex: 'D_{Mac}', desc: 'duration Macaulaya (w latach)' },
      { tex: 't', desc: 'termin przepływu w latach (1, 2, …, T)' },
      { tex: 'T', desc: 'liczba lat do wykupu' },
      { tex: 'CF_t', desc: 'przepływ w roku t: kupon, a w roku T kupon + nominał N' },
      { tex: 'y', desc: 'rentowność do wykupu (YTM), stopa roczna w ułamku dziesiętnym' },
      { tex: 'P_0', desc: 'bieżąca cena obligacji (suma zdyskontowanych przepływów)' },
      { tex: 'w_t', desc: 'waga przepływu t: udział jego wartości bieżącej w cenie' },
      { tex: 'c', desc: 'stopa kuponowa, c = C / N' },
    ],
    example: {
      title: 'Przykład: obligacja 3-letnia, kupon 8%, y = 10%',
      steps: [
        {
          text: 'Wartości bieżące przepływów (PV) i ich wagi w cenie 950,26:',
          tex: '\\begin{array}{c|c|c|c|c} t & CF_t & PV_t & w_t & t \\cdot PV_t \\\\ \\hline 1 & 80 & 72{,}73 & 7{,}65\\% & 72{,}73 \\\\ 2 & 80 & 66{,}12 & 6{,}96\\% & 132{,}23 \\\\ 3 & 1080 & 811{,}42 & 85{,}39\\% & 2434{,}26 \\\\ \\hline \\Sigma & & 950{,}26 & 100\\% & 2639{,}22 \\end{array}',
        },
        {
          text: 'Duration Macaulaya:',
          tex: 'D_{Mac} = \\dfrac{2639{,}22}{950{,}26} = 2{,}7774 \\text{ lat}',
        },
        {
          text: 'Kontrola wzorem zamkniętym (c = 0,08, y = 0,10, T = 3):',
          tex: 'D_{Mac} = \\dfrac{1{,}10}{0{,}10} - \\dfrac{1{,}10 + 3(0{,}08 - 0{,}10)}{0{,}08\\,(1{,}10^3 - 1) + 0{,}10} = 11 - \\dfrac{1{,}04}{0{,}12648} = 2{,}7774',
        },
      ],
    },
  },
  {
    id: 'modified',
    title: 'Duration zmodyfikowane',
    subtitle: 'Procentowa wrażliwość ceny na zmianę rentowności',
    description: [
      'Duration zmodyfikowane mierzy, o ile procent zmieni się cena obligacji przy zmianie rentowności o 1 punkt procentowy (przybliżenie liniowe). Wynika z pochodnej ceny po rentowności.',
      'Znak minus we wzorze na zmianę ceny oznacza odwrotną zależność: wzrost rentowności obniża cenę, spadek ją podnosi.',
    ],
    formulas: [
      {
        label: 'Definicja (kapitalizacja roczna)',
        tex: 'D_{Mod} = \\dfrac{D_{Mac}}{1+y} = -\\dfrac{1}{P_0} \\cdot \\dfrac{dP}{dy}',
      },
      {
        label: 'Przybliżona procentowa zmiana ceny',
        tex: '\\dfrac{\\Delta P}{P_0} \\approx -D_{Mod} \\cdot \\Delta y',
      },
      {
        label: 'Kupony płatne m razy w roku',
        tex: 'D_{Mod} = \\dfrac{D_{Mac}}{1 + \\frac{y}{m}}',
        note: 'D_Mac liczone w latach (liczba okresów podzielona przez m), y – roczna rentowność nominalna.',
      },
    ],
    symbols: [
      { tex: 'D_{Mod}', desc: 'duration zmodyfikowane (w latach, interpretowane jako % zmiany ceny na 1 p.p. rentowności)' },
      { tex: 'dP/dy', desc: 'pochodna ceny po rentowności (nachylenie krzywej cena–rentowność)' },
      { tex: '\\Delta y', desc: 'zmiana rentowności w ułamku dziesiętnym (np. +1 p.p. = 0,01)' },
      { tex: '\\Delta P', desc: 'zmiana ceny obligacji w złotych' },
      { tex: 'm', desc: 'liczba płatności kuponowych w roku (1 – rocznie, 2 – półrocznie)' },
    ],
    example: {
      title: 'Przykład: ta sama obligacja (D_Mac = 2,7774, y = 10%)',
      steps: [
        {
          text: 'Duration zmodyfikowane:',
          tex: 'D_{Mod} = \\dfrac{2{,}7774}{1{,}10} = 2{,}5249',
        },
        {
          text: 'Wzrost rentowności o 1 p.p. (Δy = +0,01) – przybliżenie liniowe:',
          tex: '\\dfrac{\\Delta P}{P_0} \\approx -2{,}5249 \\cdot 0{,}01 = -2{,}525\\% \\;\\Rightarrow\\; P \\approx 950{,}26 \\cdot (1 - 0{,}02525) = 926{,}27',
        },
        {
          text: 'Dokładna cena przy y = 11% wynosi 926,69 zł. Różnicę 0,42 zł wyjaśnia wypukłość (sekcja niżej).',
        },
      ],
    },
  },
  {
    id: 'effective',
    title: 'Duration efektywne',
    subtitle: 'Miara numeryczna, także dla obligacji z opcjami',
    description: [
      'Duration efektywne liczy się z cen wyznaczonych przy przesunięciu rentowności (lub całej krzywej) w górę i w dół o tę samą wartość Δy. Nie wymaga znajomości wzoru na pochodną.',
      'Stosowane dla obligacji z opcjami wbudowanymi (callable, putable), MBS i innych instrumentów, których przepływy zależą od poziomu stóp. Dla obligacji bez opcji daje wynik praktycznie równy duration zmodyfikowanemu.',
    ],
    formulas: [
      {
        label: 'Definicja (różnica centralna)',
        tex: 'D_{Eff} = \\dfrac{P_{-} - P_{+}}{2 \\cdot P_0 \\cdot \\Delta y}',
      },
    ],
    symbols: [
      { tex: 'D_{Eff}', desc: 'duration efektywne' },
      { tex: 'P_{-}', desc: 'cena po spadku rentowności o Δy (cena przy y − Δy)' },
      { tex: 'P_{+}', desc: 'cena po wzroście rentowności o Δy (cena przy y + Δy)' },
      { tex: 'P_0', desc: 'cena wyjściowa (przy rentowności y)' },
      { tex: '\\Delta y', desc: 'wielkość przesunięcia rentowności (w ułamku dziesiętnym)' },
    ],
    example: {
      title: 'Przykład: Δy = 0,5 p.p. (0,005)',
      steps: [
        {
          text: 'Ceny przy y = 9,5% i y = 10,5% (4 miejsca po przecinku, aby wynik był dokładny):',
          tex: 'P_{-} = 962{,}3664, \\qquad P_{+} = 938{,}3719, \\qquad P_0 = 950{,}2630',
        },
        {
          text: 'Duration efektywne:',
          tex: 'D_{Eff} = \\dfrac{962{,}3664 - 938{,}3719}{2 \\cdot 950{,}2630 \\cdot 0{,}005} = \\dfrac{23{,}9945}{9{,}5026} = 2{,}5250',
        },
        {
          text: 'Wynik jest praktycznie równy D_Mod = 2,5249, bo obligacja nie ma opcji wbudowanych.',
        },
      ],
    },
  },
  {
    id: 'dv01',
    title: 'DV01 / PVBP i duration pieniężne',
    subtitle: 'Zmiana wartości w złotych na 1 punkt bazowy',
    description: [
      'DV01 (dollar value of 01) inaczej PVBP (price value of a basis point) to zmiana ceny obligacji w jednostkach pieniężnych przy zmianie rentowności o 1 punkt bazowy (1 p.b. = 0,01% = 0,0001).',
      'Duration pieniężne (money / dollar duration) to zmiana wartości w złotych przypadająca na jednostkową zmianę rentowności. Obie miary służą do porównywania i zabezpieczania pozycji o różnej wielkości.',
    ],
    formulas: [
      {
        label: 'DV01 z duration zmodyfikowanego',
        tex: 'DV01 = D_{Mod} \\cdot P_0 \\cdot 0{,}0001',
      },
      {
        label: 'DV01 numerycznie',
        tex: 'DV01 \\approx \\dfrac{P_{-1bp} - P_{+1bp}}{2}',
      },
      {
        label: 'Duration pieniężne',
        tex: 'D_{\\$} = D_{Mod} \\cdot P_0, \\qquad \\Delta P \\approx -D_{\\$} \\cdot \\Delta y',
      },
      {
        label: 'Współczynnik zabezpieczenia (hedge ratio)',
        tex: 'n_H = \\dfrac{DV01_{\\text{pozycji}}}{DV01_{\\text{instrumentu zabezpieczającego}}}',
        note: 'Liczba jednostek instrumentu zabezpieczającego, które należy sprzedać (lub kupić), aby wyzerować wrażliwość pozycji na równoległe przesunięcie stóp.',
      },
    ],
    symbols: [
      { tex: 'DV01', desc: 'zmiana ceny (w zł) przy zmianie rentowności o 1 p.b.; podawana jako wartość dodatnia' },
      { tex: 'P_{\\pm 1bp}', desc: 'cena przy rentowności wyższej / niższej o 1 p.b.' },
      { tex: 'D_{\\$}', desc: 'duration pieniężne (w zł na jednostkę zmiany rentowności)' },
      { tex: 'n_H', desc: 'liczba jednostek instrumentu zabezpieczającego' },
    ],
    example: {
      title: 'Przykład: D_Mod = 2,5249, P₀ = 950,26',
      steps: [
        {
          text: 'DV01 na jedną obligację o nominale 1000 zł:',
          tex: 'DV01 = 2{,}5249 \\cdot 950{,}26 \\cdot 0{,}0001 = 0{,}2399 \\text{ zł}',
        },
        {
          text: 'Pozycja o nominale 10 mln zł (10 000 obligacji) traci ok. 2 399 zł na każdy 1 p.b. wzrostu rentowności.',
          tex: 'DV01_{\\text{pozycji}} = 10\\,000 \\cdot 0{,}2399 = 2\\,399 \\text{ zł}',
        },
        {
          text: 'Duration pieniężne jednej obligacji:',
          tex: 'D_{\\$} = 2{,}5249 \\cdot 950{,}26 = 2\\,399{,}29',
        },
      ],
    },
  },
  {
    id: 'convexity',
    title: 'Wypukłość (convexity) analityczna',
    subtitle: 'Druga pochodna ceny po rentowności',
    description: [
      'Zależność ceny od rentowności nie jest liniowa, lecz wypukła. Duration opisuje tylko nachylenie (styczną) tej krzywej, a wypukłość opisuje jej zakrzywienie.',
      'Obligacje bez opcji mają wypukłość dodatnią: przy spadku rentowności cena rośnie bardziej, a przy wzroście spada mniej, niż wynika z samego duration. Przy tym samym duration wyższa wypukłość jest korzystna dla inwestora.',
    ],
    formulas: [
      {
        label: 'Definicja',
        tex: 'Conv = \\dfrac{1}{P_0} \\cdot \\dfrac{d^2 P}{dy^2}',
      },
      {
        label: 'Wzór dla kapitalizacji rocznej',
        tex: 'Conv = \\dfrac{1}{P_0 \\,(1+y)^2} \\sum_{t=1}^{T} \\dfrac{t\\,(t+1) \\cdot CF_t}{(1+y)^t}',
      },
      {
        label: 'Kupony płatne m razy w roku (k – numer okresu, n – liczba okresów)',
        tex: 'Conv = \\dfrac{1}{m^2} \\cdot \\dfrac{1}{P_0 \\left(1 + \\frac{y}{m}\\right)^2} \\sum_{k=1}^{n} \\dfrac{k\\,(k+1) \\cdot CF_k}{\\left(1 + \\frac{y}{m}\\right)^k}',
        note: 'Dzielenie przez m² zamienia wypukłość liczoną w okresach na wypukłość w latach.',
      },
      {
        label: 'Wypukłość pieniężna',
        tex: 'Conv_{\\$} = Conv \\cdot P_0',
      },
    ],
    symbols: [
      { tex: 'Conv', desc: 'wypukłość (w latach²); w całej aplikacji Conv oznacza wypukłość, a C – kwotę kuponu' },
      { tex: 'd^2P/dy^2', desc: 'druga pochodna ceny po rentowności (krzywizna)' },
      { tex: 't(t+1)', desc: 'czynnik z drugiej pochodnej czynnika dyskontującego 1/(1+y)ᵗ' },
      { tex: 'Conv_{\\$}', desc: 'wypukłość pieniężna (w zł)' },
    ],
    example: {
      title: 'Przykład: ta sama obligacja, y = 10%',
      steps: [
        {
          text: 'Składniki t(t+1)·PVₜ:',
          tex: '\\begin{array}{c|c|c|c} t & t(t+1) & PV_t & t(t+1) \\cdot PV_t \\\\ \\hline 1 & 2 & 72{,}73 & 145{,}45 \\\\ 2 & 6 & 66{,}12 & 396{,}69 \\\\ 3 & 12 & 811{,}42 & 9737{,}04 \\\\ \\hline \\Sigma & & & 10\\,279{,}19 \\end{array}',
        },
        {
          text: 'Wypukłość:',
          tex: 'Conv = \\dfrac{10\\,279{,}19}{950{,}26 \\cdot 1{,}10^2} = \\dfrac{10\\,279{,}19}{1149{,}82} = 8{,}9398',
        },
      ],
    },
  },
  {
    id: 'effective-convexity',
    title: 'Wypukłość efektywna',
    subtitle: 'Numeryczne przybliżenie drugiej pochodnej',
    description: [
      'Wypukłość efektywną liczy się z tych samych trzech cen co duration efektywne (P₋, P₀, P₊). Jest stosowana dla obligacji z opcjami wbudowanymi, które mogą mieć wypukłość ujemną (np. obligacja callable przy niskich stopach).',
    ],
    formulas: [
      {
        label: 'Definicja (druga różnica centralna)',
        tex: 'Conv_{Eff} = \\dfrac{P_{-} + P_{+} - 2P_0}{P_0 \\cdot (\\Delta y)^2}',
      },
    ],
    symbols: [
      { tex: 'Conv_{Eff}', desc: 'wypukłość efektywna' },
      { tex: 'P_{-},\\; P_{+}', desc: 'ceny przy rentowności y − Δy oraz y + Δy' },
      { tex: '(\\Delta y)^2', desc: 'kwadrat przesunięcia rentowności' },
    ],
    example: {
      title: 'Przykład: Δy = 0,005 (ceny jak przy duration efektywnym)',
      steps: [
        {
          text: 'Wypukłość efektywna:',
          tex: 'Conv_{Eff} = \\dfrac{962{,}3664 + 938{,}3719 - 2 \\cdot 950{,}2630}{950{,}2630 \\cdot 0{,}005^2} = \\dfrac{0{,}2123}{0{,}023757} = 8{,}94',
        },
        {
          text: 'Wynik zgodny z wypukłością analityczną 8,9398 (różnica dopiero na trzecim miejscu po przecinku).',
        },
      ],
    },
  },
  {
    id: 'approximation',
    title: 'Aproksymacja zmiany ceny: duration + wypukłość',
    subtitle: 'Rozwinięcie Taylora drugiego rzędu',
    description: [
      'Łącząc duration (pierwsza pochodna) i wypukłość (druga pochodna) otrzymujemy rozwinięcie Taylora ceny względem rentowności. Składnik z wypukłością jest zawsze dodatni dla Conv > 0, niezależnie od kierunku zmiany stóp.',
      'Uwaga na konwencje: część podręczników (np. Fabozzi) liczy „miarę wypukłości” z czynnikiem ½ już w definicji, np. (P₋ + P₊ − 2P₀) / (2·P₀·(Δy)²), i wtedy pisze ΔP/P ≈ −D_Mod·Δy + CM·(Δy)², gdzie CM = ½·Conv. Wynik liczbowy zmiany ceny jest ten sam, różni się tylko zapis. W zadaniu sprawdź, jak zdefiniowano wypukłość: jeśli podana wartość jest już „połówką”, nie mnóż jej przez ½.',
    ],
    formulas: [
      {
        label: 'Procentowa zmiana ceny',
        tex: '\\dfrac{\\Delta P}{P_0} \\approx -D_{Mod} \\cdot \\Delta y + \\dfrac{1}{2} \\cdot Conv \\cdot (\\Delta y)^2',
      },
      {
        label: 'Zmiana ceny w złotych',
        tex: '\\Delta P \\approx -D_{Mod} \\cdot P_0 \\cdot \\Delta y + \\dfrac{1}{2} \\cdot Conv \\cdot P_0 \\cdot (\\Delta y)^2',
      },
      {
        label: 'Nowa cena',
        tex: 'P_1 \\approx P_0 \\left[ 1 - D_{Mod} \\cdot \\Delta y + \\dfrac{1}{2} \\cdot Conv \\cdot (\\Delta y)^2 \\right]',
      },
    ],
    symbols: [
      { tex: '-D_{Mod}\\,\\Delta y', desc: 'efekt duration (liniowy): zmiana ceny wzdłuż stycznej' },
      { tex: '\\tfrac{1}{2} Conv (\\Delta y)^2', desc: 'korekta wypukłości: zawsze ≥ 0 dla Conv > 0' },
      { tex: 'P_1', desc: 'przybliżona cena po zmianie rentowności' },
    ],
    example: {
      title: 'Przykład: D_Mod = 2,5249, Conv = 8,9398, P₀ = 950,26',
      steps: [
        {
          text: 'Wzrost rentowności o 1 p.p. (Δy = +0,01):',
          tex: '\\dfrac{\\Delta P}{P_0} \\approx -2{,}5249 \\cdot 0{,}01 + \\tfrac{1}{2} \\cdot 8{,}9398 \\cdot 0{,}01^2 = -2{,}5249\\% + 0{,}0447\\% = -2{,}4802\\%',
        },
        {
          text: 'Spadek rentowności o 1 p.p. (Δy = −0,01):',
          tex: '\\dfrac{\\Delta P}{P_0} \\approx +2{,}5249\\% + 0{,}0447\\% = +2{,}5696\\%',
        },
        {
          text: 'Porównanie z ceną dokładną (przeliczenie przy nowym YTM):',
          tex: '\\begin{array}{l|c|c} & y = 11\\% & y = 9\\% \\\\ \\hline \\text{Tylko duration} & 926{,}27 & 974{,}26 \\\\ \\text{Duration + wypukłość} & 926{,}69 & 974{,}68 \\\\ \\text{Cena dokładna} & 926{,}69 & 974{,}69 \\end{array}',
        },
        {
          text: 'Samo duration zaniża cenę w obu kierunkach (o ok. 0,42 zł). Po dodaniu wypukłości błąd spada poniżej 0,01 zł.',
        },
      ],
    },
  },
  {
    id: 'properties',
    title: 'Przypadki szczególne i własności',
    subtitle: 'Zerokuponowe, wieczyste, portfel, krzywa spot',
    description: [
      'Duration rośnie wraz z terminem do wykupu (dla typowych obligacji), maleje wraz ze wzrostem kuponu i maleje wraz ze wzrostem rentowności.',
      'Wypukłość rośnie wraz z terminem do wykupu i duration, maleje wraz ze wzrostem kuponu i rentowności. Przy tym samym duration większą wypukłość ma portfel o bardziej rozproszonych przepływach (barbell) niż skoncentrowanych (bullet).',
      'Immunizacja: jeśli duration Macaulaya portfela równa się horyzontowi inwestycji, to przy jednorazowej, równoległej zmianie stóp ryzyko ceny i ryzyko reinwestycji kuponów wzajemnie się znoszą.',
    ],
    formulas: [
      {
        label: 'Obligacja zerokuponowa',
        tex: 'D_{Mac} = T, \\qquad D_{Mod} = \\dfrac{T}{1+y}, \\qquad Conv = \\dfrac{T\\,(T+1)}{(1+y)^2}',
        note: 'Np. T = 5, y = 10%: D_Mac = 5; D_Mod = 4,5455; Conv = 30 / 1,21 = 24,79.',
      },
      {
        label: 'Obligacja wieczysta (perpetuity)',
        tex: 'D_{Mac} = \\dfrac{1+y}{y}, \\qquad D_{Mod} = \\dfrac{1}{y}',
        note: 'Np. y = 10%: D_Mac = 11 lat, D_Mod = 10.',
      },
      {
        label: 'Duration i wypukłość portfela',
        tex: 'D_p = \\sum_{i} v_i \\, D_i, \\qquad Conv_p = \\sum_{i} v_i \\, Conv_i, \\qquad v_i = \\dfrac{V_i}{\\sum_j V_j}',
        note: 'Wagi rynkowe vᵢ. Np. 60% w obligacji z przykładu (D = 2,7774) i 40% w zerokuponowej 5-letniej (D = 5): D_p = 0,6·2,7774 + 0,4·5 = 3,6664. Ściśle obowiązuje dla równoległej zmiany rentowności wszystkich składników.',
      },
      {
        label: 'Duration Fishera–Weila (dyskontowanie stopami spot)',
        tex: 'D_{FW} = \\dfrac{1}{P_0} \\sum_{t=1}^{T} \\dfrac{t \\cdot CF_t}{(1+s_t)^t}, \\qquad P_0 = \\sum_{t=1}^{T} \\dfrac{CF_t}{(1+s_t)^t}',
        note: 'Np. obligacja 3-letnia z kuponem 9% przy krzywej spot 6%, 7%, 8%: P₀ = 1028,79, D_FW = 2,7585 lat.',
      },
      {
        label: 'Duration Macaulaya z duration zmodyfikowanego',
        tex: 'D_{Mac} = D_{Mod} \\cdot (1 + y)',
      },
    ],
    symbols: [
      { tex: 'D_p,\\; Conv_p', desc: 'duration i wypukłość portfela' },
      { tex: 'V_i,\\; v_i', desc: 'wartość rynkowa i-tego składnika oraz jego udział w wartości portfela' },
      { tex: 's_t', desc: 'stopa spot na t lat (YTM obligacji zerokuponowej)' },
      { tex: 'D_{FW}', desc: 'duration Fishera–Weila, liczone ze stóp spot zamiast jednej rentowności' },
    ],
  },
  {
    id: 'immunization',
    title: 'Immunizacja: barbell vs bullet',
    subtitle: 'Warunki Redingtona, rozproszenie przepływów M², rebalansowanie',
    description: [
      'Immunizacja chroni wartość portfela w horyzoncie przed jednorazową, równoległą zmianą stóp. Gdy stopy rosną, cena obligacji spada (ryzyko cenowe), ale kupony reinwestujemy drożej (ryzyko reinwestycji). Przy duration równym horyzontowi oba efekty się znoszą.',
      'Bullet to portfel z przepływami skupionymi blisko horyzontu, np. obligacja zerokuponowa zapadająca w dniu zobowiązania. Barbell ma to samo duration, ale przepływy rozdzielone na krótki i długi koniec krzywej, np. obligacje zerokuponowe 2- i 20-letnie przy horyzoncie 10 lat.',
      'Przy równoległym przesunięciu krzywej barbell wygrywa: ma większą wypukłość, więc po każdej zmianie stóp zostaje nadwyżka. Przy zmianie nachylenia wynik zależy od kierunku. Gdy krzywa staje się bardziej stroma (krótkie stopy spadają, długie rosną), barbell nie pokrywa zobowiązania; przy spłaszczeniu zostaje nadwyżka (tabela w przykładzie). Wyższa wypukłość barbella chroni tylko przy ruchach równoległych.',
      'Ryzyko immunizacji mierzy M², czyli rozproszenie przepływów wokół horyzontu (Fong i Vasicek, 1984). Spośród portfeli spełniających warunki PV i duration najbezpieczniejszy jest ten o najmniejszym M². Bullet ma M² bliskie zera.',
      'Immunizacja nie jest jednorazowa. Duration zmienia się wraz ze stopami i upływem czasu (dla obligacji kuponowych maleje wolniej niż horyzont), więc portfel trzeba okresowo rebalansować. Częstsze rebalansowanie zmniejsza ryzyko, ale zwiększa koszty transakcyjne.',
    ],
    formulas: [
      {
        label: 'Warunki immunizacji (Redington)',
        tex: 'PV_A = PV_L, \\qquad D_A = D_L = H, \\qquad Conv_A \\ge Conv_L',
        note: 'Dla jednego zobowiązania płatnego w H jego duration równa się H. Trzeci warunek sprawia, że przy małej, równoległej zmianie stóp nadwyżka nie spada poniżej zera.',
      },
      {
        label: 'Wagi barbella z dwóch obligacji zerokuponowych (t₁ < H < t₂)',
        tex: 'w_2 = \\dfrac{H - t_1}{t_2 - t_1}, \\qquad w_1 = 1 - w_2',
        note: 'Np. H = 10, t₁ = 2, t₂ = 20: w₂ = 8/18 = 44,44%, w₁ = 55,56% wartości bieżącej portfela.',
      },
      {
        label: 'Rozproszenie przepływów',
        tex: 'M^2 = \\sum_{t} w_t \\, (t - H)^2',
        note: 'Barbell z przykładu: M² = 0,5556·(2 − 10)² + 0,4444·(20 − 10)² = 80. Bullet (10-letnia obligacja zerokuponowa): M² = 0.',
      },
      {
        label: 'Wypukłość obligacji zerokuponowej i portfela',
        tex: 'Conv_t = \\dfrac{t\\,(t+1)}{(1+y)^2}, \\qquad Conv_p = \\sum_i w_i \\, Conv_i',
        note: 'Przy y = 6%: bullet Conv = 110/1,1236 = 97,90; barbell Conv = 0,5556·5,34 + 0,4444·373,80 = 169,10.',
      },
    ],
    symbols: [
      { tex: 'PV_A,\\;PV_L', desc: 'wartość bieżąca aktywów i zobowiązania' },
      { tex: 'D_A,\\;D_L', desc: 'duration Macaulaya aktywów i zobowiązania' },
      { tex: 'Conv_A,\\;Conv_L', desc: 'wypukłość aktywów i zobowiązania' },
      { tex: 'H', desc: 'horyzont inwestycji, czyli termin płatności zobowiązania' },
      { tex: 'w_t', desc: 'udział wartości bieżącej przepływu z chwili t w wartości portfela' },
      { tex: 'M^2', desc: 'miara rozproszenia przepływów wokół horyzontu (ryzyko immunizacji)' },
    ],
    example: {
      title: 'Przykład własny: zobowiązanie 1 000 000 zł za 10 lat, krzywa płaska 6%',
      steps: [
        {
          text: 'PV zobowiązania i nominały obligacji zerokuponowych potrzebne w obu wariantach:',
          tex: 'PV_L = \\dfrac{1\\,000\\,000}{1{,}06^{10}} = 558\\,394{,}78 \\text{ zł}; \\qquad \\text{barbell: } N_2 = 348\\,562{,}43, \\;\\; N_{20} = 795\\,932{,}31',
        },
        {
          text: 'Porównanie portfeli o tym samym duration (10 lat):',
          tex: '\\begin{array}{l|c|c} & \\text{Bullet} & \\text{Barbell} \\\\ \\hline \\text{Skład} & \\text{zerokuponowa 10 l.} & 55{,}56\\%\\text{ w 2 l.} + 44{,}44\\%\\text{ w 20 l.} \\\\ D_{Mac} & 10 & 10 \\\\ Conv & 97{,}90 & 169{,}10 \\\\ M^2 & 0 & 80 \\end{array}',
        },
        {
          text: 'Wartość w horyzoncie (t = 10) po natychmiastowym, równoległym przesunięciu krzywej:',
          tex: '\\begin{array}{c|c|c|c} \\text{Szok} & \\text{Bullet} & \\text{Barbell} & \\text{Nadwyżka} \\\\ \\hline -300\\text{ p.b.} & 1\\,000\\,000 & 1\\,033\\,797 & +33\\,797 \\\\ -100\\text{ p.b.} & 1\\,000\\,000 & 1\\,003\\,619 & +3\\,619 \\\\ +100\\text{ p.b.} & 1\\,000\\,000 & 1\\,003\\,507 & +3\\,507 \\\\ +300\\text{ p.b.} & 1\\,000\\,000 & 1\\,030\\,743 & +30\\,743 \\end{array}',
        },
        {
          text: 'Zmiana nachylenia (stopa 10-letnia bez zmian): PV barbella wobec PV zobowiązania 558 395 zł.',
          tex: '\\begin{array}{l|c|c} \\text{Scenariusz} & PV_{\\text{barbell}} & \\text{Nadwyżka} \\\\ \\hline \\text{wzrost nachylenia: 2 l. } -100, \\text{ 20 l. } +100 & 521\\,840 & -36\\,554 \\\\ \\text{spłaszczenie: 2 l. } +100, \\text{ 20 l. } -100 & 604\\,426 & +46\\,032 \\end{array}',
        },
        {
          text: 'Rebalansowanie: po wzroście stóp o 100 p.b. udział obligacji zerokuponowej 20-letniej spada z 44,4% do 40,3%, a duration portfela z 10 do 9,26 roku, choć horyzont się nie zmienił. Po spadku o 100 p.b. udział rośnie do 48,7%, a duration do 10,76. W obu przypadkach trzeba przywrócić wagi.',
        },
      ],
    },
  },
  {
    id: 'immunization-multi',
    title: 'Immunizacja kilku zobowiązań',
    subtitle: 'Udziały i liczba sztuk, rodzina portfeli z trzech instrumentów, test nadwyżki',
    description: [
      'Kilka zobowiązań traktujemy jak jeden portfel zobowiązań: liczymy jego wartość bieżącą PV_L, duration D_L i wypukłość C_L, a następnie dobieramy aktywa spełniające warunki Redingtona: PV_A = PV_L, D_A = D_L, C_A ≥ C_L.',
      'Przy dwóch instrumentach udziały wynikają wprost z równości duration. Udział ujemny oznacza krótką sprzedaż, zwykle niedopuszczalną przy zabezpieczaniu zobowiązań.',
      'Przy trzech instrumentach warunki na PV i duration dają rodzinę rozwiązań z jednym stopniem swobody. Wypukłość aktywów rośnie wraz z rozproszeniem przepływów (większy udział instrumentu najkrótszego i najdłuższego), więc warunek C_A ≥ C_L wyznacza minimalny udział instrumentów skrajnych.',
      'Uzasadnienie warunku wypukłości: przy kapitalizacji ciągłej nadwyżka aktywów po przesunięciu krzywej o Δ to w przybliżeniu ½·(PV_A·C_A − PV_L·C_L)·Δ², o ile spełnione są dwa pierwsze warunki. Dla każdego małego Δ jest więc nieujemna.',
      'Dokładne dopasowanie przepływów (cash-flow matching) wymaga instrumentów zapadających w terminach zobowiązań. Gdy ich brak, stosuje się immunizację i okresowe rebalansowanie.',
    ],
    formulas: [
      { label: 'Udziały przy dwóch instrumentach', tex: 'u_a = \\dfrac{D_L - D_b}{D_a - D_b}, \\qquad u_b = 1 - u_a' },
      { label: 'Wartość i liczba sztuk', tex: 'V_a = u_a\\,PV_L, \\qquad n_a = \\dfrac{V_a}{P_a}' },
      {
        label: 'Trzy instrumenty (parametr u₁)',
        tex: 'u_3 = \\dfrac{D_L - u_1 D_1 - (1-u_1) D_2}{D_3 - D_2}, \\qquad u_2 = 1 - u_1 - u_3, \\qquad C_A = \\sum_i u_i C_i',
      },
      {
        label: 'Nadwyżka po przesunięciu krzywej (kapitalizacja ciągła)',
        tex: 'S(\\Delta) \\approx \\tfrac12\\left(PV_A\\,C_A - PV_L\\,C_L\\right)\\Delta^2',
      },
    ],
    symbols: [
      { tex: 'PV_L,\; D_L,\; C_L', desc: 'wartość bieżąca, duration i wypukłość zobowiązań' },
      { tex: 'u_a', desc: 'udział wartościowy instrumentu a w portfelu aktywów' },
      { tex: 'V_a,\; n_a,\; P_a', desc: 'wartość pozycji, liczba sztuk i cena instrumentu a' },
      { tex: 'S(\\Delta)', desc: 'nadwyżka aktywów nad zobowiązaniami po równoległym przesunięciu krzywej o Δ' },
    ],
    example: {
      title: 'Przykład (egzamin KNF, maj 2011): zobowiązania 210, 200 i 150 tys. zł na koniec lat 1–3, stopy zerokuponowe ciągłe 4,5–5,3%',
      steps: [
        {
          text: 'Zobowiązania (dyskonto e^(−z·t), wypukłość Σ t²·w):',
          tex: 'PV_L = 210\\,000\\,e^{-0{,}045} + 200\\,000\\,e^{-0{,}096} + 150\\,000\\,e^{-0{,}15} = 511\\,558{,}47; \\quad D_L = 1{,}860; \\quad C_L = 4{,}085',
        },
        {
          text: 'Instrumenty (nominał 100):',
          tex: '\\begin{array}{l|c|c|c} & \\text{Cena} & D & C \\\\ \\hline \\text{bon 1-roczny} & 95{,}600 & 1{,}000 & 1{,}000 \\\\ \\text{obligacja 2-letnia, 5\\%} & 100{,}169 & 1{,}952 & 3{,}857 \\\\ \\text{obligacja 5-letnia, 5\\%} & 98{,}244 & 4{,}538 & 21{,}788 \\end{array}',
        },
        {
          text: 'Para bon + obligacja 5-letnia:',
          tex: 'u_{bon} = \\dfrac{1{,}860 - 4{,}538}{1 - 4{,}538} = 75{,}69\\%, \\quad n_{bon} = \\dfrac{387\\,211{,}7}{95{,}600} = 4050{,}3, \\quad n_5 = \\dfrac{124\\,346{,}7}{98{,}244} = 1265{,}7',
        },
        {
          text: 'Wypukłość aktywów 6,05 > 4,085, więc warunek jest spełniony. Pozostałe pary go nie spełniają: bon + obligacja 2-letnia (C_A = 3,58) oraz obligacja 2-letnia + 5-letnia (C_A = 3,22, krótka sprzedaż obligacji 5-letniej).',
        },
        {
          text: 'Test pełną wyceną – nadwyżka po przesunięciu całej krzywej:',
          tex: '\\begin{array}{c|c|c|c|c} \\Delta & -2\\text{ p.p.} & -1\\text{ p.p.} & +1\\text{ p.p.} & +2\\text{ p.p.} \\\\ \\hline S(\\Delta)\\text{, zł} & +213{,}1 & +51{,}8 & +49{,}0 & +190{,}4 \\end{array}',
        },
        {
          text: 'Rodzina portfeli z trzech instrumentów: warunek C_A ≥ C_L jest spełniony, gdy udział bonu wynosi co najmniej 23,2%.',
        },
      ],
    },
  },
];

export const DC_SUMMARY_ROWS: readonly { measure: string; tex: string; value: string }[] = [
  { measure: 'Cena', tex: 'P_0', value: '950,26 zł' },
  { measure: 'Duration Macaulaya', tex: 'D_{Mac}', value: '2,7774 lat' },
  { measure: 'Duration zmodyfikowane', tex: 'D_{Mod}', value: '2,5249' },
  { measure: 'Duration efektywne (Δy = 0,5 p.p.)', tex: 'D_{Eff}', value: '2,5250' },
  { measure: 'DV01 / PVBP', tex: 'DV01', value: '0,2399 zł' },
  { measure: 'Wypukłość', tex: 'Conv', value: '8,9398' },
  { measure: 'Wypukłość efektywna (Δy = 0,5 p.p.)', tex: 'Conv_{Eff}', value: '8,94' },
];

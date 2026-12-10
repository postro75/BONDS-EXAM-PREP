import { TheoryTopic } from '../types';

export const THEORY_TOPICS: readonly TheoryTopic[] = [
  {
    id: 2,
    title: 'Stopy spot i krzywa dochodowości',
    subtitle: 'Struktura terminowa stóp procentowych i kształty krzywej',
    relatedParts: 'Zadanie wariant 2: dane wejściowe',
    points: [
      'Stopa spot = YTM obligacji zerokuponowej o danym terminie.',
      'Krzywa dochodowości (struktura terminowa stóp): zależność stopy od terminu do wykupu.',
      'Kształty krzywej: rosnąca (normalna), płaska, odwrócona. Przykłady w tej zakładce używają krzywej rosnącej 6%, 7%, 8% (jak w zadaniu wariant 2).',
    ],
    derivation: {
      title: 'Przykład: od stopy spot do ceny i z powrotem',
      steps: [
        { text: 'Przy s₃ = 8% trzyletnia obligacja zerokuponowa o nominale 1000 kosztuje:', tex: 'P_0 = \\dfrac{1000}{1{,}08^3} = 793{,}83' },
        { text: 'Odwrotnie, z ceny wyznaczamy stopę spot (YTM obligacji zerokuponowej):', tex: 's_3 = \\left(\\dfrac{1000}{793{,}83}\\right)^{1/3} - 1 = 8{,}00\\%' },
      ],
    },
    keyTakeaway:
      'Krzywa spot wyznacza punkt odniesienia dla wyceny każdego pojedynczego przepływu pieniężnego przypadającego w danym roku.',
  },
  {
    id: 10,
    title: 'Bootstrapping: stopy spot z cen obligacji kuponowych',
    subtitle: 'Wyznaczanie krzywej spot krok po kroku, od najkrótszego terminu',
    relatedParts: 'Egzaminy KNF: marzec 2004 (pyt. 1), 18.12.2011 (pkt 1.1)',
    points: [
      'Obligacje zerokuponowe rzadko są dostępne na każdy termin, więc stopy spot wyznacza się z cen obligacji kuponowych.',
      'Liczymy kolejno od najkrótszego terminu. Dla obligacji n-letniej znamy już stopy spot na lata 1, …, n − 1, więc jedyną niewiadomą jest s_n.',
      'Od ceny odejmujemy wartość bieżącą kuponów zdyskontowanych znanymi stopami spot. Reszta to wartość bieżąca ostatniego przepływu (kupon + nominał).',
      'Obligacja z kuponem równym YTM kosztuje 100 (par). Krzywa takich obligacji to krzywa rentowności par, a nie krzywa spot.',
    ],
    derivation: {
      title: 'Przykład (egzamin KNF, marzec 2004): pięcioletnia stopa spot',
      steps: [
        { text: 'Wzór ogólny dla obligacji n-letniej:', tex: 's_n = \\left(\\dfrac{C + N}{P_n - \\sum_{t=1}^{n-1} \\frac{C}{(1+s_t)^t}}\\right)^{1/n} - 1' },
        { text: 'Obligacja 5-letnia: kupon 7, cena 100, znane s₁–s₄ = 5,00%; 5,51%; 6,04%; 6,59%. Wartość bieżąca kuponów z lat 1–4:', tex: '\\dfrac{7}{1{,}05} + \\dfrac{7}{1{,}0551^2} + \\dfrac{7}{1{,}0604^3} + \\dfrac{7}{1{,}0659^4} = 24{,}2482' },
        { tex: '(1+s_5)^5 = \\dfrac{107}{100 - 24{,}2482} = 1{,}41251 \;\\Rightarrow\; s_5 = 7{,}15\\%' },
        { text: 'Egzamin 18.12.2011: z cen obligacji X (100,49), Y (100,94) i Z (106,81) wychodzi s₁ = 2,995%, s₂ = 4,536%, s₃ = 6,124%.' },
      ],
    },
    keyTakeaway:
      'Każdy kolejny termin dokłada jedno równanie z jedną niewiadomą. Błąd w krótszej stopie spot przenosi się na wszystkie dłuższe, więc zaokrąglaj dopiero na końcu.',
  },
  {
    id: 3,
    title: 'Stopy terminowe (forward)',
    subtitle: 'Wyprowadzenie z warunku braku arbitrażu oraz łączenie stóp',
    relatedParts: 'Zadanie wariant 2: 4.1',
    points: [
      'Definicja: stopa ustalona dziś na okres zaczynający się w przyszłości.',
      'Wyprowadzenie z krzywej spot na podstawie braku arbitrażu (inwestycja na 2 lata = inwestycja na rok + reinwestycja po stopie terminowej).',
      'Stopy terminowe roczne i wieloletnie (annualizowane), ich łączenie.',
      'Przy krzywej rosnącej stopy terminowe są wyższe od stóp spot.',
      'Przy kapitalizacji ciągłej wzór jest liniowy: f(a,b) = (z_b·b − z_a·a)/(b − a) (zakładka Wycena, sekcja 4).',
    ],
    derivation: {
      title: 'Wyprowadzenie: dwie drogi do tego samego horyzontu',
      steps: [
        { text: 'Droga A: 1000 zł na 2 lata po s₂ = 7%. Droga B: 1000 zł na rok po s₁ = 6%, a potem na drugi rok po stopie f(1,2) ustalonej dziś.' },
        { tex: '\\text{A: } 1000 \\cdot 1{,}07^2 = 1144{,}90, \\qquad \\text{B: } 1000 \\cdot 1{,}06 \\cdot (1 + f(1,2))' },
        { text: 'Gdyby wyniki się różniły, można by pożyczyć tańszą drogą i zainwestować droższą bez ryzyka (arbitraż). Zatem:', tex: '1060 \\cdot (1 + f(1,2)) = 1144{,}90 \\;\\Rightarrow\\; f(1,2) = \\dfrac{1{,}07^2}{1{,}06} - 1 = 8{,}01\\%' },
      ],
    },
    keyTakeaway:
      'Dla rosnącej krzywej spot (s₁ < s₂ < s₃) zachodzi f(1,2) > s₂ oraz f(2,3) > s₃, a dwuletnia stopa f(1,3) jest średnią geometryczną f(1,2) i f(2,3).',
  },
  {
    id: 4,
    title: 'Teorie struktury terminowej stóp procentowych',
    subtitle: 'Teoria czystych oczekiwań na tle alternatywnych wyjaśnień rynku',
    relatedParts: 'Zadanie wariant 2: 4.2–4.4',
    points: [
      'Teoria (czystych) oczekiwań – kluczowa w zadaniu: stopy terminowe są nieobciążonymi prognozami przyszłych stóp spot; oczekiwana stopa zwrotu z obligacji o różnych terminach w tym samym horyzoncie jest taka sama.',
      'Dla kontekstu: teoria preferencji płynności (premia za termin), teoria segmentacji rynku, teoria preferowanego habitatu. Pozwalają wyjaśnić, dlaczego w praktyce stopy terminowe mogą różnić się od oczekiwanych.',
      'Wniosek z teorii czystych oczekiwań: rosnąca krzywa oznacza, że rynek oczekuje wzrostu stóp. W teorii preferencji płynności tak być nie musi: stopa terminowa = oczekiwana stopa + premia za termin, więc krzywa może rosnąć nawet przy stałych oczekiwaniach.',
    ],
    derivation: {
      title: 'Przykład: ta sama krzywa, dwie interpretacje',
      steps: [
        { text: 'Niech s₁ = 6%, a rynek oczekuje, że za rok stopa roczna nadal wyniesie 6%. Inwestorzy żądają jednak premii za termin 0,5 p.p., więc f(1,2) = 6% + 0,5% = 6,5%.' },
        { tex: 's_2 = \\sqrt{1{,}06 \\cdot 1{,}065} - 1 = 6{,}25\\% > s_1' },
        { text: 'Krzywa rośnie (6% → 6,25%), choć nikt nie oczekuje wzrostu stóp. Zwolennik czystych oczekiwań odczytałby z niej oczekiwaną stopę 6,5%, czyli prognozę zawyżoną o premię.' },
      ],
    },
    keyTakeaway:
      'W teorii czystych oczekiwań E(ₜsₙ) = f(t, t+n), a dowolna obligacja wolna od ryzyka przynosi oczekiwany zwrot równy s_h w horyzoncie h lat.',
  },
  {
    id: 5,
    title: 'Wycena stopami spot i cena w przyszłości',
    subtitle: 'Dyskontowanie krzywą spot, oczekiwana cena za t lat i efekt pull to par',
    relatedParts: 'Zadanie wariant 2: 4.3, 4.4',
    points: [
      'Cena obligacji zerokuponowej z jej stopy spot.',
      'Cena obligacji kuponowej jako portfela obligacji zerokuponowych: każdy przepływ dyskontowany własną stopą spot (nie jedną YTM).',
      'Wycena w przyszłości: oczekiwana cena za t lat wyliczona z oczekiwanych stóp spot (= stóp terminowych).',
      'Relacja ceny do nominału: kupon wyższy niż stopy rynkowe → cena powyżej nominału (premia); np. obligacja 9% przy krzywej 6/7/8% kosztuje 1028,79 > 1000.',
      '„Pull to par”: wraz ze zbliżaniem się wykupu cena zmierza do nominału.',
    ],
    derivation: {
      title: 'Przykład: obligacja 3-letnia, kupon 9%, krzywa 6%, 7%, 8%',
      steps: [
        { text: 'Dziś każdy przepływ dyskontujemy własną stopą spot:', tex: 'P_0 = \\dfrac{90}{1{,}06} + \\dfrac{90}{1{,}07^2} + \\dfrac{1090}{1{,}08^3} = 84{,}91 + 78{,}61 + 865{,}28 = 1028{,}79' },
        { text: 'Za rok (po wypłacie kuponu) pozostałe przepływy dyskontujemy oczekiwanymi stopami f(1,2) = 8,01% i f(1,3) = 9,01%:', tex: 'P_1 = \\dfrac{90}{1{,}080094} + \\dfrac{1090}{1{,}090141^2} = 1000{,}52' },
        { text: 'Cena spadła z 1028,79 do 1000,52 – premia zanika w miarę zbliżania się wykupu.' },
      ],
    },
    keyTakeaway:
      'Zasada braku arbitrażu wymaga wyceny każdego przepływu kuponowego właściwą stopą spot; wycena jedną YTM służy tylko do opisu średniej rentowności.',
  },
  {
    id: 6,
    title: 'Miary rentowności',
    subtitle: 'Rentowność bieżąca (CY) vs rentowność do wykupu (YTM) vs zwrot z horyzontu',
    relatedParts: 'Zadanie wariant 2: 4.4',
    points: [
      'Rentowność bieżąca (current yield) = kupon / cena; ignoruje zmianę ceny i reinwestycję.',
      'Rentowność do wykupu (YTM) – wewnętrzna stopa zwrotu przy trzymaniu do wykupu i założeniu reinwestycji kuponów po YTM; dla obligacji kuponowej to „średnia” stóp spot.',
      'Różnice między CY, YTM i faktyczną stopą zwrotu: każda miara odpowiada na inne pytanie (dochód z kuponu, obiecany zwrot do wykupu, zwrot w wybranym horyzoncie).',
    ],
    derivation: {
      title: 'Przykład: ta sama obligacja 9% (cena 1028,79), cztery różne liczby',
      steps: [
        { tex: 'c = 9{,}00\\%, \\qquad CY = \\dfrac{90}{1028{,}79} = 8{,}75\\%, \\qquad YTM = 7{,}89\\%, \\qquad TR_1 = \\dfrac{90 + 1000{,}52}{1028{,}79} - 1 = 6{,}00\\%' },
        { text: 'CY jest wyższa od YTM, bo pomija stratę kapitałową (cena zbiega do 1000). TR₁ jest jeszcze niższa, bo w pierwszym roku obligacja traci na cenie więcej, niż wynika ze średniej YTM.' },
      ],
    },
    keyTakeaway:
      'Dla obligacji z premią: c > CY > YTM. Oczekiwany zwrot w horyzoncie (tu 6,00%) zależy od horyzontu i przy teorii oczekiwań równa się stopie spot dla tego horyzontu.',
  },
  {
    id: 7,
    title: 'Całkowita stopa zwrotu (total return / horizon return)',
    subtitle: 'Składniki zwrotu, horyzont krótszy niż termin wykupu i annualizacja',
    relatedParts: 'Zadanie wariant 2: 4.3, 4.4',
    points: [
      'Składniki: kupony + odsetki od reinwestycji kuponów + zmiana ceny (zysk/strata kapitałowa).',
      'Stopa zwrotu w horyzoncie krótszym niż termin wykupu: wymaga prognozy ceny na koniec horyzontu.',
      'Annualizacja stopy zwrotu dla horyzontu wieloletniego (średnia geometryczna).',
    ],
    derivation: {
      title: 'Wyprowadzenie: dlaczego przy teorii oczekiwań TR_h = s_h',
      steps: [
        { text: 'Przepływ CF_k kosztuje dziś tyle, ile jego wartość zdyskontowana stopą spot s_k. Z warunku braku arbitrażu:', tex: '(1+s_k)^k = (1+s_h)^h \\cdot (1+f(h,k))^{k-h}' },
        { text: 'Dlatego oczekiwana wartość tego przepływu w chwili h (zdyskontowanego albo zreinwestowanego po stopach terminowych) wynosi:', tex: 'V_h(CF_k) = CF_k \\cdot \\dfrac{(1+s_h)^h}{(1+s_k)^k}' },
        { text: 'Sumując po wszystkich przepływach:', tex: 'W_h = (1+s_h)^h \\sum_k \\dfrac{CF_k}{(1+s_k)^k} = P_0 \\cdot (1+s_h)^h \\;\\Rightarrow\\; \\left(\\dfrac{W_h}{P_0}\\right)^{1/h} - 1 = s_h' },
        { text: 'Sprawdzenie na obligacji 9%: 1028,79 · 1,07² = 1177,86 = W₂, więc TR₂ = 7,00% = s₂.' },
      ],
    },
    keyTakeaway:
      'Przy horyzoncie wieloletnim annualizujemy geometrycznie: (W_h / P₀)^(1/h) − 1, nigdy arytmetycznie przez dzielenie przez h.',
  },
  {
    id: 11,
    title: 'Roll-down: zjazd po krzywej dochodowości',
    subtitle: 'Dodatkowy zysk przy rosnącej krzywej, która się nie zmienia',
    relatedParts: 'Egzaminy KNF: marzec 2004 (pyt. 7–8)',
    points: [
      'Przy rosnącej (normalnej) krzywej obligacja z upływem czasu staje się krótsza, więc jest wyceniana przy niższej rentowności z krzywej.',
      'Jeśli krzywa się nie zmienia, cena rośnie i stopa zwrotu w horyzoncie przekracza YTM z dnia zakupu.',
      'Zysk z roll-down znika, gdy krzywa się spłaszczy albo przesunie w górę. To nie jest zysk bez ryzyka.',
      'Ważny jest moment zmiany krzywej: zmiana przed zakupem zmienia cenę zakupu, zmiana po zakupie daje zysk lub stratę kapitałową.',
    ],
    derivation: {
      title: 'Przykład (dane z egzaminu KNF, marzec 2004)',
      steps: [
        { text: 'Kupujemy obligację 7-letnią po 100 (kupon 8%, YTM 8%). Po roku jest to obligacja 6-letnia, a przy niezmienionej krzywej YTM obligacji 6-letnich wynosi 7,5%:', tex: 'P_1 = \\sum_{t=1}^{6} \\dfrac{8}{1{,}075^t} + \\dfrac{100}{1{,}075^6} = 102{,}35' },
        { tex: 'R_1 = \\dfrac{8 + 102{,}35}{100} - 1 = 10{,}35\\% > 8\\%' },
        { text: 'W zadaniu z 2004 r. portfel z obligacji 4-letnich po wzroście nachylenia krzywej do y = x + 2 (przed zakupem) zarobił 7,66% rocznie wobec 6,48% przy równoległym wzroście stóp po zakupie. Główne źródło różnicy to zjazd z 6% (4 lata) do 4% (2 lata).' },
      ],
    },
    keyTakeaway:
      'Przy stromej krzywej, która się nie zmienia, stopa zwrotu w horyzoncie krótszym niż termin wykupu jest wyższa od YTM z dnia zakupu.',
  },
  {
    id: 8,
    title: 'Ryzyko stopy procentowej i reinwestycji',
    subtitle: 'Ryzyko cenowe vs ryzyko reinwestycji oraz rola duration',
    relatedParts: 'Zadanie wariant 2: kontekst',
    points: [
      'Ryzyko cenowe: wzrost stóp obniża cenę obligacji przed wykupem.',
      'Ryzyko reinwestycji: kupony reinwestowane po nieznanych przyszłych stopach.',
      'Przy teorii oczekiwań i zrealizowaniu się oczekiwań oba efekty są już „w cenie” – oczekiwany zwrot = stopa spot dla horyzontu.',
      '(Uzupełniająco) duration jako miara wrażliwości na zmianę stóp i horyzont immunizacji.',
    ],
    keyTakeaway:
      'Zmiana stóp działa na cenę i reinwestycję w przeciwnych kierunkach; przy spełnieniu oczekiwań rynkowych efekt netto daje dokładnie s_h.',
  },
  {
    id: 13,
    title: 'Horyzont równy duration i optymalny horyzont inwestycyjny',
    subtitle: 'Kiedy efekt cenowy i efekt reinwestycji się znoszą',
    relatedParts: 'Egzaminy KNF: 12.12.2010 (pkt 1.3–1.4)',
    points: [
      'Po zmianie stóp efekt cenowy przeważa w krótkim horyzoncie, a efekt reinwestycji w długim. Istnieje horyzont, w którym oba się znoszą.',
      'Przy małej, równoległej zmianie stóp tuż po zakupie tym horyzontem jest duration Macaulaya: wartość inwestycji w chwili H, równa P(y)·(1+y)ᴴ, ma wtedy minimum względem y, więc zrealizowana stopa zwrotu jest w przybliżeniu równa YTM z dnia zakupu.',
      'Przy dużej zmianie stóp albo zmianie odłożonej w czasie dokładny horyzont wyznacza się z równości ścieżki bez zmiany stóp i ścieżki po zmianie (wzór w przykładzie). Wynik jest bliski duration, ale nie równy.',
      'Przy spadku stóp horyzont krótszy od optymalnego daje wynik powyżej YTM z dnia zakupu (zysk kapitałowy), a dłuższy – poniżej (niższa reinwestycja).',
    ],
    derivation: {
      title: 'Przykład (egzamin KNF, 12.12.2010): obligacja 10-letnia, kupon 10% półrocznie, YTM 8%, po roku 6%',
      steps: [
        { text: 'Uzasadnienie reguły H = D (wszystkie przepływy reinwestowane po stopie y):', tex: 'W_H(y) = P(y)\\,(1+y)^H, \\qquad \\frac{dW_H}{dy} = 0 \;\\Rightarrow\; H = -\\frac{(1+y)\\,P^{\\prime}(y)}{P(y)} = D' },
        { text: 'Cena zakupu 1135,90 zł, duration 6,77 roku. Wartość po roku, gdy YTM spadła do 6% (kupony do końca roku reinwestowane po 4% na półrocze):', tex: 'W_1^{*} = 1275{,}07 + 50 \\cdot 1{,}04 + 50 = 1377{,}07' },
        { text: 'Od tej chwili cała wartość rośnie po 3% na półrocze. W horyzoncie H = D = 6,77 roku:', tex: 'W(H) = 1377{,}07 \\cdot 1{,}03^{2(6{,}77-1)} = 1937{,}13, \\qquad r_H = 2\\left[\\left(\\tfrac{1937{,}13}{1135{,}90}\\right)^{1/13{,}54} - 1\\right] = 8{,}04\\%' },
        { text: 'Horyzont, w którym zrealizowana stopa zwrotu jest dokładnie równa 8% (W₁ = 1228,59 to wartość po roku, gdyby stopy zostały na poziomie 8%):', tex: 'H^{*} = 1 + \\frac{\\ln(W_1^{*}/W_1)}{2\\ln(1{,}04/1{,}03)} = 1 + \\frac{\\ln(1377{,}07/1228{,}59)}{2 \\cdot 0{,}009662} = 6{,}90 \\text{ roku}' },
        { text: 'Zrealizowana stopa zwrotu (nominalna) dla horyzontu 1, 3, 5, 6,90, 8 i 10 lat: 20,21%; 10,63%; 8,77%; 8,00%; 7,72%; 7,38%.' },
      ],
    },
    keyTakeaway:
      'Horyzont równy duration chroni przed małą, natychmiastową zmianą stóp. Przy dużej lub odłożonej zmianie dokładny horyzont trzeba policzyć: jest bliski duration, ale nie równy.',
  },
  {
    id: 12,
    title: 'Obligacje w walucie obcej',
    subtitle: 'Stopa zwrotu w walucie inwestora: wynik obligacji razy wynik walutowy',
    relatedParts: 'Egzaminy KNF: 18.12.2011 (pkt 1.2)',
    points: [
      'Inwestor liczy stopę zwrotu w swojej walucie. Wynik obligacji i zmiana kursu mnożą się, a nie dodają.',
      'Suma stopy zwrotu w walucie obcej i zmiany kursu to tylko przybliżenie dla małych wartości.',
      'Sprawdź, jak podano kurs. Przy kursie w jednostkach waluty obcej za 1 jednostkę krajowej (np. USD za 1 EUR dla inwestora ze strefy euro) dzielimy przez kurs końcowy.',
      'Z warunku równości stóp zwrotu można wyznaczyć kurs progowy: przy kursie lepszym dla waluty krajowej opłaca się obligacja krajowa.',
    ],
    derivation: {
      title: 'Przykład (egzamin KNF, 18.12.2011): kurs EUR/USD zrównujący stopy zwrotu',
      steps: [
        { text: 'Ogólnie, gdy e to procentowa zmiana wartości waluty obcej w walucie krajowej:', tex: '1 + R_{\\text{dom}} = (1 + R_{\\text{zagr}})(1 + e)' },
        { text: 'Np. +8% w walucie obcej i spadek waluty o 10%: dokładnie 1,08 · 0,90 − 1 = −2,8%, a przybliżenie addytywne daje −2%. Przy kursie S w USD za 1 EUR:', tex: '1 + R_U^{EUR} = (1 + R_U^{USD}) \\cdot \\dfrac{S_0}{S_1}' },
        { text: 'Obligacja Y (EUR) daje 5,946%, obligacja U (USD) 7,923%, kurs dziś 1,34 USD/EUR. Warunek równości stóp zwrotu:', tex: 'S_1 = S_0 \\cdot \\dfrac{1 + R_U^{USD}}{1 + R_Y} = 1{,}34 \\cdot \\dfrac{1{,}07923}{1{,}05946} = 1{,}3650' },
        { text: 'Przewaga dochodowa obligacji w USD znika, jeśli euro umocni się o ok. 1,87%.' },
      ],
    },
    keyTakeaway:
      'Przy inwestycji zagranicznej licz stopę zwrotu w walucie inwestora, mnożąc wynik obligacji przez wynik walutowy.',
  },
];

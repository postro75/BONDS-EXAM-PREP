import { FL_KNF_2009_III, FL_KNF_2016_I } from './floaters';
import { PracticeExercise, PracticeSection } from './practiceSet';

/**
 * Zestaw zadań: floatery i obligacje zamienne.
 * Zadania KNF opisane własnymi słowami, z linkiem do arkusza; KNF nie publikuje kluczy
 * odpowiedzi, więc rozwiązania są własne. Pozostałe zadania są własne.
 * Wszystkie liczby przeliczone w Pythonie (kapitalizacja roczna z wykładnikiem ułamkowym,
 * o ile nie podano inaczej).
 */

export const FLOATER_SECTIONS: readonly PracticeSection[] = [
  'Wycena floatera',
  'Ryzyko i marża',
  'Cap, floor i inverse floater',
  'Obligacje zamienne',
];

export const FLOATER_EXERCISES: readonly PracticeExercise[] = [
  {
    id: 'fl-knf2016',
    check: { label: 'wartość obligacji (zł)', value: 101.49, tol: 0.01 },
    section: 'Wycena floatera',
    title: 'KNF 2016 · Floater 18 miesięcy przed wykupem',
    statement:
      'Streszczenie: stopy dla wszystkich terminów wynoszą 3% rocznie. Inwestor kupił 3-letnią obligację skarbową o nominale 100 zł z kuponem rocznym równym nominałowi razy roczna stopa rynkowa z dnia wypłaty poprzedniego kuponu. Zakładając, że struktura stóp się nie zmieni, oszacuj wartość obligacji 18 miesięcy przed wykupem. Odpowiedzi: A) 97 zł, B) 100 zł, C) 101,5 zł, D) 102,8 zł.',
    source: { label: 'I etap, 20.03.2016, pytanie 32', url: FL_KNF_2016_I },
    steps: [
      {
        text: 'Kupon ustalany według stopy z początku okresu to floater. Wykup w roku 3, więc wyceniamy w roku 1,5. Kupon za rok 1 już wypłacono; zostają kupon w roku 2 (za 0,5 roku) i kupon z nominałem w roku 3 (za 1,5 roku).',
      },
      {
        text: 'Kupon w roku 2 ustalono w roku 1 przy stopie 3%: $C_2 = 3$ zł. Stopy się nie zmieniają, więc także $C_3 = 3$ zł.',
      },
      {
        text: 'Metoda I – wszystkie przepływy:',
        tex: 'P = \\dfrac{3}{1{,}03^{0{,}5}} + \\dfrac{103}{1{,}03^{1{,}5}} = 2{,}9560 + 98{,}5329 = 101{,}49 \\text{ zł}',
      },
      {
        text: 'Metoda II – skrót dla floatera: w roku 2 nastąpi reset, więc obligacja będzie wtedy warta 100 zł, a do tego dostaniemy kupon 3 zł:',
        tex: 'P = \\dfrac{100 + 3}{1{,}03^{0{,}5}} = \\dfrac{103}{1{,}0149} = 101{,}49 \\text{ zł}',
      },
      {
        text: 'Dlaczego nie B (100 zł)? Cena równa nominałowi obowiązuje tylko w dniu resetu. Pół roku po resecie cena zawiera już narosłą mniej więcej połowę kuponu 3 zł.',
      },
    ],
    result: 'P ≈ 101,49 zł, odpowiedź C (101,5 zł).',
  },
  {
    id: 'fl-reset',
    check: { label: 'cena dziś (zł)', value: 1000.0, tol: 0.01 },
    section: 'Wycena floatera',
    title: 'Własne · Dlaczego w dniu resetu P = N',
    statement:
      'Floater 2-letni, nominał 1000 zł, kupon roczny równy stopie rynkowej z początku roku. Dziś stopa wynosi 5%. Rynek oczekuje, że za rok stopa wzrośnie do 7%. Wyceń floater dziś, dyskontując każdy przepływ stopą obowiązującą w danym roku. Czy wynik zależy od przyszłej stopy?',
    steps: [
      {
        text: 'Za rok (dzień resetu) kupon na drugi rok wyniesie 1000 · 7% = 70 zł. Wartość obligacji w tym dniu, zaraz po wypłacie pierwszego kuponu:',
        tex: 'P_1 = \\dfrac{1000 + 70}{1{,}07} = 1000{,}00 \\text{ zł}',
      },
      {
        text: 'Dziś: kupon za pierwszy rok wynosi 1000 · 5% = 50 zł, a za rok mamy jeszcze obligację wartą 1000 zł:',
        tex: 'P_0 = \\dfrac{50 + 1000}{1{,}05} = 1000{,}00 \\text{ zł}',
      },
      {
        text: 'Przyszła stopa się skraca: kupon rośnie dokładnie o tyle, o ile rośnie stopa dyskontowa. Dowolna inna prognoza (np. 3% zamiast 7%) też da 1000 zł.',
      },
    ],
    result: 'P₀ = 1000,00 zł niezależnie od przyszłej stopy.',
  },
  {
    id: 'fl-clean',
    check: { label: 'cena czysta (zł)', value: 996.42, tol: 0.02 },
    section: 'Wycena floatera',
    title: 'Własne · Cena brudna i czysta między resetami',
    statement:
      'Floater o nominale 1000 zł płaci kupon roczny równy stopie referencyjnej powiększonej o marżę 1%. Ostatni reset był 4 miesiące temu przy stopie referencyjnej 5%. Dziś stopa referencyjna wzrosła tak, że rynkowa stopa dyskontowa dla tego emitenta wynosi 6,5%. Wyznacz cenę brudną, narosłe odsetki i cenę czystą.',
    steps: [
      {
        text: 'Kupon ustalony w ostatnim resecie: $C = 1000 \\cdot (5\\% + 1\\%) = 60$ zł. Do najbliższego resetu zostało 8 miesięcy, czyli $\\tau = 2/3$ roku.',
      },
      {
        text: 'Cena brudna (skrót dla floatera):',
        tex: 'P = \\dfrac{1000 + 60}{1{,}065^{2/3}} = \\dfrac{1060}{1{,}0429} = 1016{,}42 \\text{ zł}',
      },
      {
        text: 'Narosłe odsetki za 4 z 12 miesięcy:',
        tex: 'AI = 60 \\cdot \\dfrac{4}{12} = 20{,}00 \\text{ zł}',
      },
      {
        text: 'Cena czysta:',
        tex: 'P_{czysta} = 1016{,}42 - 20{,}00 = 996{,}42 \\text{ zł}',
      },
      {
        text: 'Cena czysta jest poniżej nominału, bo ustalony kupon 6% jest niższy od dzisiejszej stopy 6,5%. Strata dotyczy jednak tylko 8 miesięcy do resetu, dlatego jest mała.',
      },
    ],
    result: 'Cena brudna 1016,42 zł, narosłe odsetki 20,00 zł, cena czysta 996,42 zł.',
  },
  {
    id: 'fl-duration',
    check: { label: 'zmiana ceny floatera (%)', value: -0.93, tol: 0.01 },
    section: 'Ryzyko i marża',
    title: 'Własne · Floater a obligacja stałokuponowa przy wzroście stóp',
    statement:
      'Floater o nominale 1000 zł, kupon roczny właśnie ustalony na 6%, do następnego resetu 1 rok. Obligacja stałokuponowa: 3 lata, kupon 6% rocznie, nominał 1000 zł. Stopa rynkowa wynosi 6% dla wszystkich terminów i natychmiast rośnie do 7%. Porównaj procentowe zmiany cen i duration zmodyfikowane.',
    steps: [
      {
        text: 'Przed zmianą obie obligacje kosztują 1000 zł. Floater po zmianie (dyskontujemy N + ustalony kupon o 1 rok):',
        tex: 'P^{fl} = \\dfrac{1060}{1{,}07} = 990{,}65 \\text{ zł} \\;\\Rightarrow\\; -0{,}93\\%',
      },
      {
        text: 'Obligacja stałokuponowa po zmianie:',
        tex: 'P^{st} = \\dfrac{60}{1{,}07} + \\dfrac{60}{1{,}07^2} + \\dfrac{1060}{1{,}07^3} = 973{,}76 \\text{ zł} \\;\\Rightarrow\\; -2{,}62\\%',
      },
      {
        text: 'Duration zmodyfikowane przy 6%:',
        tex: 'D_{Mod}^{fl} = \\dfrac{\\tau}{1+r} = \\dfrac{1}{1{,}06} = 0{,}9434, \\qquad D_{Mod}^{st} = \\dfrac{2{,}8334}{1{,}06} = 2{,}6730',
      },
    ],
    result: 'Floater −0,93% (D_Mod = 0,9434), obligacja stałokuponowa −2,62% (D_Mod = 2,6730).',
  },
  {
    id: 'fl-margin',
    check: { label: 'cena w punkcie a) (zł)', value: 986.79, tol: 0.02 },
    section: 'Ryzyko i marża',
    title: 'Własne · Marża kwotowana a marża wymagana',
    statement:
      'Floater o nominale 1000 zł płaci kupon półroczny WIBOR 6M + 1% (marża kwotowana). Do wykupu zostały 3 lata, dziś jest dzień resetu, WIBOR 6M = 6%. Przyjmij, że WIBOR się nie zmieni. a) Ile kosztuje floater, jeśli rynek wymaga od emitenta marży 1,5%? b) A jeśli wymaga 0,5%?',
    steps: [
      {
        text: 'a) Floater płaci co pół roku o $1000 \\cdot (1{,}5\\% - 1\\%) / 2 = 2{,}50$ zł mniej, niż wymaga rynek, przez $n = 6$ półroczy. Dyskontujemy stopą rynkową dla emitenta: $i = (6\\% + 1{,}5\\%)/2 = 3{,}75\\%$:',
        tex: 'a = \\dfrac{1 - 1{,}0375^{-6}}{0{,}0375} = 5{,}2851, \\qquad P = 1000 - 2{,}50 \\cdot 5{,}2851 = 986{,}79 \\text{ zł}',
      },
      {
        text: 'b) Teraz floater płaci o 2,50 zł więcej, niż wymaga rynek; $i = (6\\% + 0{,}5\\%)/2 = 3{,}25\\%$:',
        tex: 'a = \\dfrac{1 - 1{,}0325^{-6}}{0{,}0325} = 5{,}3726, \\qquad P = 1000 + 2{,}50 \\cdot 5{,}3726 = 1013{,}43 \\text{ zł}',
      },
      {
        text: 'Wniosek: przy zmianie marży wymaganej floater traci lub zyskuje na wartości tak jak obligacja o stałym kuponie z terminem do wykupu – ryzyko spreadu kredytowego nie znika przy resecie.',
      },
    ],
    result: 'a) 986,79 zł (poniżej nominału), b) 1013,43 zł (powyżej nominału).',
  },
  {
    id: 'fl-credit',
    check: { label: 'cena w punkcie b) (zł)', value: 957.88, tol: 0.02 },
    section: 'Ryzyko i marża',
    title: 'Własne · Wzrost stóp a obniżenie ratingu emitenta',
    statement:
      'Floater o nominale 1000 zł płaci kupon roczny WIBOR + 1% (marża kwotowana). Do wykupu zostało 5 lat, dziś jest dzień resetu, WIBOR = 4%. a) WIBOR rośnie o 1 p.p. do 5%, a marża wymagana przez rynek pozostaje równa 1%. Ile kosztuje floater? b) WIBOR zostaje na 4%, ale po obniżeniu ratingu rynek żąda marży 2%. Ile kosztuje floater i o ile procent spadła jego cena? Przyjmij, że WIBOR się dalej nie zmieni.',
    steps: [
      {
        text: 'a) Marża wymagana równa się kwotowanej, a kupon zostaje właśnie ustalony według nowej stopy: $C = 1000 \\cdot (5\\% + 1\\%) = 60$ zł, stopa dyskontowa 6%. W dniu resetu cena wynosi nominał:',
        tex: 'P = N = 1000{,}00 \\text{ zł}',
      },
      {
        text: 'b) Floater płaci co roku $1000 \\cdot (2\\% - 1\\%) = 10$ zł mniej, niż wymaga rynek, przez $n = 5$ lat. Dyskontujemy stopą dla emitenta $i = 4\\% + 2\\% = 6\\%$:',
        tex: 'a = \\dfrac{1 - 1{,}06^{-5}}{0{,}06} = 4{,}2124, \\qquad P = 1000 - 10 \\cdot 4{,}2124 = 957{,}88 \\text{ zł}',
      },
      {
        text: 'Zmiana ceny: $957{,}88 / 1000 - 1 = -4{,}21\\%$.',
      },
      {
        text: 'Wniosek: kupon floatera „dogania” stopę referencyjną, ale nie marżę. Ryzyko stopy procentowej znika przy resecie, a ryzyko kredytowe (spreadu) działa przez cały okres do wykupu.',
      },
    ],
    result: 'a) 1000,00 zł; b) 957,88 zł, czyli −4,21%.',
  },
  {
    id: 'fl-collar',
    check: { label: 'suma kuponów (zł)', value: 225, tol: 0.01 },
    section: 'Cap, floor i inverse floater',
    title: 'Własne · Kupony floatera z capem i floorem',
    statement:
      'Floater o nominale 1000 zł, 4 lata, kupon roczny WIBOR + 1%, ale nie więcej niż 7% (cap) i nie mniej niż 4% (floor). WIBOR w kolejnych dniach resetu wyniósł: 2,5%, 4,0%, 5,5%, 6,8%. Wyznacz kupony, wypłaty z floora i capa oraz porównaj sumę kuponów ze zwykłym floaterem WIBOR + 1%.',
    steps: [
      {
        text: 'Stopa kuponu przed ograniczeniami (WIBOR + 1%): 3,5%, 5,0%, 6,5%, 7,8%. Zwykły floater zapłaciłby 35, 50, 65 i 78 zł, razem 228 zł.',
      },
      {
        text: 'Rok 1: 3,5% < 4%, działa floor. Kupon 40 zł, floorlet wypłaca $1000 \\cdot (4\\% - 3{,}5\\%) = 5$ zł.',
      },
      {
        text: 'Lata 2 i 3: 5,0% i 6,5% mieszczą się w przedziale 4–7%, kupony 50 zł i 65 zł, opcje nic nie wypłacają.',
      },
      {
        text: 'Rok 4: 7,8% > 7%, działa cap. Kupon 70 zł, a caplet zabiera inwestorowi $1000 \\cdot (7{,}8\\% - 7\\%) = 8$ zł.',
      },
      {
        text: 'Suma kuponów:',
        tex: '40 + 50 + 65 + 70 = 225 \\text{ zł} = 228 + 5 - 8',
      },
      {
        text: 'Każdy kupon jest ustalany w dniu resetu na początku okresu i płacony na jego końcu, tak samo jak wypłaty z capletów i floorletów.',
      },
    ],
    result: 'Kupony 40, 50, 65, 70 zł (razem 225 zł); floor dopłacił 5 zł w roku 1, cap zabrał 8 zł w roku 4.',
  },
  {
    id: 'fl-caplet',
    check: { label: 'cena floatera z capem (zł)', value: 990.74, tol: 0.02 },
    section: 'Cap, floor i inverse floater',
    title: 'Własne · Wartość capa i floora w ostatnim okresie',
    statement:
      'Floater o nominale 1000 zł, kupon roczny równy WIBOR (marża 0), został rok do wykupu i dziś jest dzień resetu. Emitent nie ma ryzyka kredytowego. a) Floater ma cap 7%, a dziś WIBOR = 8%. Wyceń floater z capem i sam cap. b) Inny floater ma floor 5%, a dziś WIBOR = 3%. Wyceń floater z floorem i sam floor.',
    steps: [
      {
        text: 'a) Kupon: $\\min(8\\%;\\, 7\\%) = 7\\%$, czyli 70 zł. Dyskontujemy stopą rynkową 8%:',
        tex: 'P^{cap} = \\dfrac{1000 + 70}{1{,}08} = 990{,}74 \\text{ zł}',
      },
      {
        text: 'Zwykły floater w dniu resetu kosztuje 1000 zł. Caplet wypłaci za rok $1000 \\cdot (8\\% - 7\\%) = 10$ zł:',
        tex: '\\text{Cap} = \\dfrac{10}{1{,}08} = 9{,}26 \\text{ zł}, \\qquad P^{cap} = 1000 - 9{,}26 = 990{,}74 \\text{ zł}',
      },
      {
        text: 'b) Kupon: $\\max(3\\%;\\, 5\\%) = 5\\%$, czyli 50 zł. Dyskontujemy stopą 3%:',
        tex: 'P^{floor} = \\dfrac{1000 + 50}{1{,}03} = 1019{,}42 \\text{ zł}',
      },
      {
        text: 'Floorlet wypłaci $1000 \\cdot (5\\% - 3\\%) = 20$ zł:',
        tex: '\\text{Floor} = \\dfrac{20}{1{,}03} = 19{,}42 \\text{ zł}, \\qquad P^{floor} = 1000 + 19{,}42 = 1019{,}42 \\text{ zł}',
      },
      {
        text: 'W ostatnim okresie wypłata opcji jest już znana w dniu resetu, więc opcja ma wartość wewnętrzną bez wartości czasowej. Przy dłuższym floaterze cap i floor mają też wartość czasową, którą wycenia się modelem opcji na stopę procentową.',
      },
    ],
    result: 'a) 990,74 zł, Cap = 9,26 zł; b) 1019,42 zł, Floor = 19,42 zł.',
  },
  {
    id: 'fl-inverse',
    check: { label: 'zmiana ceny inverse floatera (%)', value: -5.25, tol: 0.01 },
    section: 'Cap, floor i inverse floater',
    title: 'Własne · Inverse floater z podziału obligacji stałokuponowej',
    statement:
      'Bank ma obligację stałokuponową: 100 mln zł, 3 lata, kupon 6% rocznie. Stopa rynkowa wynosi 6% dla wszystkich terminów. Bank dzieli ją na floater 50 mln zł z kuponem równym WIBOR i inverse floater 50 mln zł z kuponem 12% − WIBOR (kupony roczne, dziś dzień resetu). a) Sprawdź, że kupony się sumują. b) Oblicz duration inverse floatera (ważone wartością części, duration floatera = czas do resetu) oraz jego duration zmodyfikowane. c) Stopy natychmiast rosną do 7% (przed ustaleniem kuponów). O ile procent zmieni się cena obligacji stałokuponowej, a o ile inverse floatera?',
    steps: [
      {
        text: 'a) Łączny kupon: $50 \\cdot r + 50 \\cdot (12\\% - r) = 50 \\cdot 12\\% = 6$ mln zł, czyli 6% od 100 mln zł, niezależnie od r.',
      },
      {
        text: 'b) Przy 6% obligacja stałokuponowa kosztuje 100 mln zł, floater w dniu resetu 50 mln zł, więc inverse floater 50 mln zł. Duration Macaulaya obligacji stałokuponowej wynosi 2,8334. Kupony nie są jeszcze ustalone, więc duration floatera wynosi 0 (po ustaleniu rocznego kuponu byłoby to 1 rok i D_inv = (283,34 − 50)/50 = 4,67):',
        tex: 'D^{inv} = \\dfrac{100 \\cdot 2{,}8334 - 50 \\cdot 0}{50} = 5{,}6668',
      },
      {
        text: 'To nie jest średni termin przepływów inverse floatera (przy dzisiejszych kuponach 3, 3 i 53 mln zł wyszłoby 2,83, ale kupon zmienia się razem ze stopą). Wrażliwość ceny opisuje duration zmodyfikowane (tu równe efektywnemu):',
        tex: 'D^{inv}_{Mod} = \\dfrac{5{,}6668}{1{,}06} = 5{,}35',
      },
      {
        text: 'c) Obligacja stałokuponowa przy 7%:',
        tex: 'P^{st} = \\dfrac{6}{1{,}07} + \\dfrac{6}{1{,}07^2} + \\dfrac{106}{1{,}07^3} = 97{,}3757 \\text{ mln zł} \\;\\Rightarrow\\; -2{,}62\\%',
      },
      {
        text: 'Floater po resecie przy 7% nadal kosztuje 50 mln zł, więc:',
        tex: 'P^{inv} = 97{,}3757 - 50 = 47{,}3757 \\text{ mln zł} \\;\\Rightarrow\\; -5{,}25\\%',
      },
      {
        text: 'Sprawdzenie przepływami: kupon inverse floatera to 12% − 7% = 5%, czyli 2,5 mln zł rocznie: $2{,}5/1{,}07 + 2{,}5/1{,}07^2 + 52{,}5/1{,}07^3 = 47{,}3757$ mln zł.',
      },
      {
        text: 'Inverse floater stracił dwa razy więcej niż obligacja stałokuponowa, bo przejął całą jej zmianę ceny przy połowie wartości. Zgadza się to z D_Mod: −5,35 · 1 pkt proc. ≈ −5,35%, a dokładnie −5,25% (różnica to wypukłość). Duration (5,67 przed ustaleniem kuponu) jest dłuższe niż termin do wykupu (3 lata). Rozkład działa dla każdego r tylko wtedy, gdy floater ma cap 12% – wtedy kupon inverse floatera nie spada poniżej 0.',
      },
    ],
    result: 'Kupony sumują się do 6 mln zł; D_inv ≈ 5,67 przed ustaleniem kuponu (4,67 po ustaleniu), D_Mod ≈ 5,35; przy wzroście stóp do 7%: obligacja −2,62%, inverse floater −5,25% (47,38 mln zł).',
  },
  {
    id: 'fl-knf2009-3',
    check: { label: 'wartość obligacji zamiennej (zł)', value: 1030.27, tol: 0.05 },
    section: 'Obligacje zamienne',
    title: 'KNF 2009 · Obligacja zamienna z kuponem stałym',
    statement:
      'Streszczenie: obligacja zamienna spółki XYZ, nominał 1000 zł, 3 lata, współczynnik zamiany 20 (w dniu wykupu zamiast nominału można wziąć 20 akcji). Pkt 1: podaj dolną granicę wartości w dniu wykupu i kursy akcji, przy których opłaca się zamiana. Pkt 3: kurs akcji 30 zł, zmienność 30% rocznie, kupon stały 5% płatny co pół roku, rentowność takiej samej obligacji bez zamiany 6% i taka sama stopa wolna od ryzyka, brak dywidendy. Wyceń obligację.',
    source: { label: 'III etap, 16.08.2009, zadanie 2', url: FL_KNF_2009_III },
    steps: [
      {
        text: 'Założenia (egzamin ich nie podaje): rentowność 6% to stopa nominalna z kapitalizacją półroczną, a we wzorze Blacka-Scholesa r = 6% z kapitalizacją ciągłą.',
      },
      {
        text: 'Pkt 1. Wartość w dniu wykupu to $\\max(1000;\\, 20 S_T)$. Dolna granica wynosi 1000 zł, a zamiana opłaca się, gdy $20 S_T > 1000$, czyli przy $S_T > 50$ zł.',
      },
      {
        text: 'Rozkład: $\\max(1000;\\, 20 S_T) = 1000 + 20 \\cdot \\max(S_T - 50;\\, 0)$, czyli obligacja zwykła + 20 opcji kupna z $K = 50$ zł.',
      },
      {
        text: 'Część dłużna: kupon 25 zł co pół roku, stopa 3% na półrocze, 6 okresów:',
        tex: 'B = \\sum_{t=1}^{6} \\dfrac{25}{1{,}03^t} + \\dfrac{1000}{1{,}03^6} = 135{,}4298 + 837{,}4843 = 972{,}91 \\text{ zł}',
      },
      {
        text: 'Opcja kupna (S₀ = 30, K = 50, T = 3, r = 0,06, σ = 0,30):',
        tex: 'd_1 = \\dfrac{\\ln(0{,}6) + (0{,}06 + 0{,}045) \\cdot 3}{0{,}30\\sqrt{3}} = \\dfrac{-0{,}1958}{0{,}5196} = -0{,}3769, \\qquad d_2 = -0{,}8965',
      },
      {
        tex: 'C = 30 \\cdot N(-0{,}3769) - 50 \\cdot e^{-0{,}18} \\cdot N(-0{,}8965) = 30 \\cdot 0{,}3531 - 50 \\cdot 0{,}8353 \\cdot 0{,}1850 = 2{,}8679 \\text{ zł}',
      },
      {
        text: 'Obligacja zamienna:',
        tex: 'V = B + 20 \\cdot C = 972{,}91 + 57{,}36 = 1030{,}27 \\text{ zł}',
      },
      {
        text: 'Przy innych konwencjach stopy w modelu opcji (np. r = ln 1,06) wartość 20 opcji wynosi od 56,56 do 57,36 zł.',
      },
    ],
    result: 'Dolna granica 1000 zł, zamiana przy S_T > 50 zł; V ≈ 1030,27 zł (972,91 + 57,36).',
  },
  {
    id: 'fl-knf2009-4',
    check: { label: 'marża (p.b.)', value: 78, tol: 1 },
    section: 'Obligacje zamienne',
    title: 'KNF 2009 · Floater zamienny: marża, przy której cena = nominał',
    statement:
      'Streszczenie: kolejna emisja ma te same parametry co obligacja z poprzedniego zadania (20 akcji, 3 lata, S₀ = 30 zł, σ = 30%), ale kupon zmienny 6M WIBOR + marża, płatny co pół roku. Porównywalne floatery bez prawa zamiany są emitowane po nominale z marżą 300 p.b. Stopa wolna od ryzyka i 6M WIBOR wynoszą 6%. Jaka marża sprawi, że cena będzie równa nominałowi?',
    source: { label: 'III etap, 16.08.2009, zadanie 2 pkt 4', url: FL_KNF_2009_III },
    steps: [
      {
        text: 'Floater zamienny = zwykły floater z marżą q + 20 opcji kupna. Opcje są takie same jak w poprzednim zadaniu (ich wartość nie zależy od kuponu): 57,36 zł. Warunek: $F(q) + 57{,}36 = 1000$.',
      },
      {
        text: 'Floater z marżą 300 p.b. jest wart 1000 zł. Floater z marżą q płaci co pół roku mniej o $1000 \\cdot (0{,}03 - q)/2$. Te płatności mają ryzyko emitenta, więc dyskontujemy je stopą WIBOR + 300 p.b.: $i = 9\\%/2 = 4{,}5\\%$, $n = 6$:',
        tex: 'a = \\dfrac{1 - 1{,}045^{-6}}{0{,}045} = 5{,}1579',
      },
      {
        text: 'Równanie:',
        tex: '1000 \\cdot \\dfrac{0{,}03 - q}{2} \\cdot 5{,}1579 = 57{,}36 \\;\\Rightarrow\\; 0{,}03 - q = \\dfrac{114{,}72}{5157{,}9} = 0{,}02224 \\;\\Rightarrow\\; q = 0{,}78\\%',
      },
      {
        text: 'Sprawdzenie: brakująca płatność 11,12 zł co pół roku, $F(q) = 1000 - 11{,}12 \\cdot 5{,}1579 = 942{,}64$ zł, a $942{,}64 + 57{,}36 = 1000{,}00$ zł.',
      },
      {
        text: 'Wrażliwość: opcja 56,56 zł (r = ln 1,06) daje 81 p.b.; dyskontowanie brakującej marży stopą wolną od ryzyka 6% (a = 5,4172) daje 88 p.b., ale to słabszy wariant, bo te płatności są ryzykowne.',
      },
    ],
    result: 'Marża ≈ 78 p.b. ponad 6M WIBOR; inwestor płaci za opcję zamiany rezygnacją z ok. 222 p.b. rocznie.',
  },
  {
    id: 'fl-premium',
    check: { label: 'premia konwersyjna (%)', value: 71.71, tol: 0.02 },
    section: 'Obligacje zamienne',
    title: 'Własne · Wartość konwersyjna i premia konwersyjna',
    statement:
      'Dla obligacji zamiennej z zadania KNF 2009 (V = 1030,27 zł, k = 20, S₀ = 30 zł) oblicz wartość konwersyjną, premię konwersyjną w złotych i procentach oraz efektywną cenę akcji, jaką płaci inwestor kupujący obligację.',
    steps: [
      {
        text: 'Wartość konwersyjna – ile są dziś warte akcje, na które można zamienić obligację:',
        tex: 'WK = k \\cdot S_0 = 20 \\cdot 30 = 600{,}00 \\text{ zł}',
      },
      {
        text: 'Premia konwersyjna:',
        tex: 'V - WK = 1030{,}27 - 600{,}00 = 430{,}27 \\text{ zł}, \\qquad \\dfrac{430{,}27}{600} = 71{,}71\\%',
      },
      {
        text: 'Efektywna cena akcji:',
        tex: '\\dfrac{V}{k} = \\dfrac{1030{,}27}{20} = 51{,}51 \\text{ zł}',
      },
      {
        text: 'Wysoka premia oznacza, że obligacja zachowuje się głównie jak dług: kurs 30 zł jest daleko od ceny wykonania 50 zł, więc opcja jest głęboko „poza pieniądzem”.',
      },
    ],
    result: 'WK = 600 zł, premia 430,27 zł (71,71%), efektywna cena akcji 51,51 zł.',
  },
];

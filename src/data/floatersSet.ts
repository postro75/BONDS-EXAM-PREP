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
  'Obligacje zamienne',
];

export const FLOATER_EXERCISES: readonly PracticeExercise[] = [
  {
    id: 'fl-knf2016',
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
        text: 'Metoda II – skrót floaterowy: w roku 2 nastąpi reset, więc obligacja będzie wtedy warta 100 zł, a do tego dostaniemy kupon 3 zł:',
        tex: 'P = \\dfrac{100 + 3}{1{,}03^{0{,}5}} = \\dfrac{103}{1{,}0149} = 101{,}49 \\text{ zł}',
      },
      {
        text: 'Dlaczego nie B (100 zł)? Cena równa nominałowi obowiązuje tylko w dniu resetu. Pół roku po resecie w cenie siedzi już narosła mniej więcej połowa kuponu 3 zł.',
      },
    ],
    result: 'P ≈ 101,49 zł, odpowiedź C (101,5 zł).',
  },
  {
    id: 'fl-reset',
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
    section: 'Wycena floatera',
    title: 'Własne · Cena brudna i czysta między resetami',
    statement:
      'Floater o nominale 1000 zł płaci kupon roczny równy stopie referencyjnej powiększonej o marżę 1%. Ostatni reset był 4 miesiące temu przy stopie referencyjnej 5%. Dziś stopa referencyjna wzrosła tak, że rynkowa stopa dyskontowa dla tego emitenta wynosi 6,5%. Wyznacz cenę brudną, narosłe odsetki i cenę czystą.',
    steps: [
      {
        text: 'Kupon ustalony w ostatnim resecie: $C = 1000 \\cdot (5\\% + 1\\%) = 60$ zł. Do najbliższego resetu zostało 8 miesięcy, czyli $\\tau = 2/3$ roku.',
      },
      {
        text: 'Cena brudna (skrót floaterowy):',
        tex: 'P = \\dfrac{1000 + 60}{1{,}065^{2/3}} = \\dfrac{1060}{1{,}0429} = 1016{,}42 \\text{ zł}',
      },
      {
        text: 'Narosłe odsetki za 4 z 12 miesięcy:',
        tex: 'NO = 60 \\cdot \\dfrac{4}{12} = 20{,}00 \\text{ zł}',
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
    id: 'fl-knf2009-3',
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
    section: 'Obligacje zamienne',
    title: 'KNF 2009 · Floater zamienny: marża, przy której cena = nominał',
    statement:
      'Streszczenie: kolejna emisja ma te same parametry co obligacja z poprzedniego zadania (20 akcji, 3 lata, S₀ = 30 zł, σ = 30%), ale kupon zmienny 6M WIBOR + marża, płatny co pół roku. Porównywalne floatery bez prawa zamiany są emitowane po nominale z marżą 300 p.b. Stopa wolna od ryzyka i 6M WIBOR wynoszą 6%. Jaka marża sprawi, że cena będzie równa nominałowi?',
    source: { label: 'III etap, 16.08.2009, zadanie 2 pkt 4', url: FL_KNF_2009_III },
    steps: [
      {
        text: 'Floater zamienny = zwykły floater z marżą m + 20 opcji kupna. Opcje są takie same jak w poprzednim zadaniu (ich wartość nie zależy od kuponu): 57,36 zł. Warunek: $F(m) + 57{,}36 = 1000$.',
      },
      {
        text: 'Floater z marżą 300 p.b. jest wart 1000 zł. Floater z marżą m płaci co pół roku mniej o $1000 \\cdot (0{,}03 - m)/2$. Te płatności mają ryzyko emitenta, więc dyskontujemy je stopą WIBOR + 300 p.b.: $i = 9\\%/2 = 4{,}5\\%$, $n = 6$:',
        tex: 'a = \\dfrac{1 - 1{,}045^{-6}}{0{,}045} = 5{,}1579',
      },
      {
        text: 'Równanie:',
        tex: '1000 \\cdot \\dfrac{0{,}03 - m}{2} \\cdot 5{,}1579 = 57{,}36 \\;\\Rightarrow\\; 0{,}03 - m = \\dfrac{114{,}72}{5157{,}9} = 0{,}02224 \\;\\Rightarrow\\; m = 0{,}78\\%',
      },
      {
        text: 'Sprawdzenie: brakująca płatność 11,12 zł co pół roku, $F(m) = 1000 - 11{,}12 \\cdot 5{,}1579 = 942{,}64$ zł, a $942{,}64 + 57{,}36 = 1000{,}00$ zł.',
      },
      {
        text: 'Wrażliwość: opcja 56,56 zł (r = ln 1,06) daje 81 p.b.; dyskontowanie brakującej marży stopą wolną od ryzyka 6% (a = 5,4172) daje 88 p.b., ale to słabszy wariant, bo te płatności są ryzykowne.',
      },
    ],
    result: 'Marża ≈ 78 p.b. ponad 6M WIBOR; inwestor płaci za opcję zamiany rezygnacją z ok. 222 p.b. rocznie.',
  },
  {
    id: 'fl-premium',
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

import { RawQuizQuestion } from '../types';

/**
 * Pula 36 pytań do części: Podstawy, Wycena, Duration i wypukłość (23 obliczeniowe, 13 teoretycznych).
 * Pytania 131–136 (immunizacja: barbell vs bullet) są własne, nie pochodzą z egzaminów KNF.
 * Identyfikatory 101–136, aby nie kolidowały z pulą zadania (1–30).
 * Wszystkie wyniki przeliczone numerycznie. Konwencja: ΔP/P ≈ −D_Mod·Δy + ½·Conv·(Δy)².
 */
export const QUIZ_QUESTIONS_PART2: readonly RawQuizQuestion[] = [
  {
    id: 101,
    typ: 'obliczeniowe',
    temat: 'Podstawy',
    pytanie: 'Obligacja o nominale 1000 zł ma kupon 6% rocznie i kosztuje 960 zł. Ile wynosi rentowność bieżąca?',
    odpowiedzi: ['6,25%', '5,66%', '6,40%', '6,00%'],
    poprawna: 0,
    wyjasnienie: 'CY = C / P = 60 / 960 = 6,25%. 6,00% to stopa kuponowa (odniesiona do nominału, nie do ceny).',
  },
  {
    id: 102,
    typ: 'obliczeniowe',
    temat: 'Podstawy',
    pytanie: 'Nominał 1000 zł, kupon 4% roczny, 2 lata do wykupu, YTM 6%. Ile wynosi cena obligacji?',
    odpowiedzi: ['1000,00 zł', '981,13 zł', '963,33 zł', '925,60 zł'],
    poprawna: 2,
    wyjasnienie:
      'P = 40/1,06 + 1040/1,06² = 37,74 + 925,60 = 963,33 zł. 925,60 zł to tylko PV ostatniego przepływu (pominięty pierwszy kupon), a 981,13 zł to przepływ 1040 zł zdyskontowany tylko o 1 rok.',
  },
  {
    id: 103,
    typ: 'obliczeniowe',
    temat: 'Podstawy',
    pytanie: 'Obligacja zerokuponowa o nominale 1000 zł z wykupem za 3 lata kosztuje 800 zł. Ile wynosi YTM?',
    odpowiedzi: ['25,00%', '7,50%', '8,33%', '7,72%'],
    poprawna: 3,
    wyjasnienie:
      'y = (1000/800)^(1/3) − 1 = 1,25^(1/3) − 1 = 7,72%. 8,33% to zysk 25% podzielony liniowo na 3 lata (bez kapitalizacji).',
  },
  {
    id: 104,
    typ: 'obliczeniowe',
    temat: 'Wycena',
    pytanie: 'Nominał 1000 zł, kupon 9% roczny, 3 lata do wykupu, YTM 7%. Ile wynosi cena?',
    odpowiedzi: ['1000,00 zł', '1052,49 zł', '1086,30 zł', '889,76 zł'],
    poprawna: 1,
    wyjasnienie:
      'P = 90/1,07 + 90/1,07² + 1090/1,07³ = 84,11 + 78,61 + 889,76 = 1052,49 zł. Kupon > YTM, więc premia. 1086,30 zł to błąd: kupony dodane bez dyskontowania.',
  },
  {
    id: 105,
    typ: 'obliczeniowe',
    temat: 'Wycena',
    pytanie:
      'Nominał 1000 zł, kupon 5% rocznie płatny co pół roku, 2 lata do wykupu, YTM 6% (nominalna, kapitalizacja półroczna). Ile wynosi cena?',
    odpowiedzi: ['1000,00 zł', '981,67 zł', '981,41 zł', '878,72 zł'],
    poprawna: 2,
    wyjasnienie:
      'Kupon 25 zł, stopa 3% na półrocze, 4 okresy: P = 25·(1 − 1,03⁻⁴)/0,03 + 1000/1,03⁴ = 981,41 zł. 981,67 zł to wynik przy kuponie rocznym; 878,72 zł – dyskontowanie półrocznych kuponów pełną stopą 6% na okres.',
  },
  {
    id: 106,
    typ: 'obliczeniowe',
    temat: 'Wycena',
    pytanie: 'Rentowność nominalna obligacji z kuponem kwartalnym wynosi 6%. Ile wynosi efektywna roczna stopa?',
    odpowiedzi: ['6,14%', '6,25%', '6,00%', '6,09%'],
    poprawna: 0,
    wyjasnienie: 'EAR = (1 + 0,06/4)⁴ − 1 = 1,015⁴ − 1 = 6,14%. 6,09% to wynik dla kapitalizacji półrocznej.',
  },
  {
    id: 107,
    typ: 'obliczeniowe',
    temat: 'Wycena',
    pytanie:
      'Stopy spot: 1 rok 3%, 2 lata 4%. Obligacja 2-letnia, nominał 1000 zł, kupon 5% roczny. Ile wynosi cena wolna od arbitrażu?',
    odpowiedzi: ['1000,00 zł', '1018,86 zł', '1038,27 zł', '1019,33 zł'],
    poprawna: 3,
    wyjasnienie:
      'P = 50/1,03 + 1050/1,04² = 48,54 + 970,78 = 1019,33 zł (YTM tej obligacji = 3,98%). 1018,86 zł to dyskontowanie obu przepływów stopą 4%, a 1038,27 zł – stopą 3%.',
  },
  {
    id: 108,
    typ: 'obliczeniowe',
    temat: 'Wycena',
    pytanie: 'Nominał 1000 zł, kupon 6% roczny, 2 lata do wykupu, cena 1018,59 zł. Ile wynosi YTM?',
    odpowiedzi: ['6,00%', '5,00%', '5,50%', '5,89%'],
    poprawna: 1,
    wyjasnienie:
      'Dla y = 5%: 60/1,05 + 1060/1,05² = 57,14 + 961,45 = 1018,59 zł, więc YTM = 5,00%. 5,89% to rentowność bieżąca (60/1018,59). Premia: c > CY > YTM.',
  },
  {
    id: 109,
    typ: 'obliczeniowe',
    temat: 'Cena czysta i brudna',
    pytanie:
      'Nominał 1000 zł, kupon 5% rocznie płatny co pół roku, konwencja 30/360. Od ostatniego kuponu minęło 45 dni (okres 180 dni). Ile wynoszą odsetki narosłe?',
    odpowiedzi: ['6,25 zł', '18,75 zł', '6,16 zł', '12,50 zł'],
    poprawna: 0,
    wyjasnienie:
      'Kupon półroczny 25 zł; AI = 25 · 45/180 = 6,25 zł. 12,50 zł to błąd użycia kuponu rocznego (50 zł), a 18,75 zł – część kuponu za pozostałe 135 dni.',
  },
  {
    id: 110,
    typ: 'obliczeniowe',
    temat: 'Cena czysta i brudna',
    pytanie:
      'Cena czysta obligacji wynosi 98,40 (za 100 nominału), kupon 4% roczny, ACT/365, od ostatniego kuponu minęło 146 dni. Ile zapłaci kupujący (za 100 nominału)?',
    odpowiedzi: ['98,40', '96,80', '100,00', '102,40'],
    poprawna: 2,
    wyjasnienie:
      'AI = 4 · 146/365 = 1,60; kupujący płaci cenę brudną = 98,40 + 1,60 = 100,00. 98,40 to cena kwotowana (czysta), bez odsetek narosłych.',
  },
  {
    id: 111,
    typ: 'obliczeniowe',
    temat: 'Duration',
    pytanie: 'Obligacja zerokuponowa, 7 lat do wykupu, YTM 5%. Ile wynosi duration zmodyfikowane?',
    odpowiedzi: ['7,3500', '6,3492', '7,0000', '6,6667'],
    poprawna: 3,
    wyjasnienie: 'Dla obligacji zerokuponowej D_Mac = T = 7, więc D_Mod = 7 / 1,05 = 6,6667. 7,0000 to duration Macaulaya.',
  },
  {
    id: 112,
    typ: 'obliczeniowe',
    temat: 'Duration',
    pytanie: 'Nominał 1000 zł, kupon 10% roczny, 2 lata do wykupu, YTM 10%. Ile wynosi duration Macaulaya?',
    odpowiedzi: ['1,5000', '1,9091', '1,7355', '2,0000'],
    poprawna: 1,
    wyjasnienie:
      'P = 1000; PV₁ = 100/1,1 = 90,91; PV₂ = 1100/1,1² = 909,09. D = (1·90,91 + 2·909,09)/1000 = 1,9091 roku. 1,7355 to duration zmodyfikowane (1,9091/1,1).',
  },
  {
    id: 113,
    typ: 'obliczeniowe',
    temat: 'Duration',
    pytanie:
      'Obligacja kosztuje 1040 zł, jej duration zmodyfikowane wynosi 6,2. O ile w przybliżeniu zmieni się cena, gdy YTM wzrośnie o 0,5 p.p. (pomijając wypukłość)?',
    odpowiedzi: ['−3,10 zł', '−64,48 zł', '−32,24 zł', '+32,24 zł'],
    poprawna: 2,
    wyjasnienie: 'ΔP ≈ −D_Mod · P · Δy = −6,2 · 1040 · 0,005 = −32,24 zł (ok. −3,1%). −64,48 zł odpowiada zmianie o 1 p.p.',
  },
  {
    id: 114,
    typ: 'obliczeniowe',
    temat: 'Duration',
    pytanie:
      'Pozycja: 2000 obligacji, każda o cenie 980 zł i duration zmodyfikowanym 4,0. Ile wynosi DV01 całej pozycji?',
    odpowiedzi: ['784 zł', '800 zł', '7840 zł', '0,39 zł'],
    poprawna: 0,
    wyjasnienie:
      'DV01 jednej obligacji = 4,0 · 980 · 0,0001 = 0,392 zł; pozycja: 2000 · 0,392 = 784 zł na 1 p.b. 800 zł to błąd liczenia od nominału zamiast od ceny.',
  },
  {
    id: 115,
    typ: 'obliczeniowe',
    temat: 'Duration',
    pytanie: 'Ile wynosi duration Macaulaya obligacji wieczystej (perpetuity) przy rentowności 8%?',
    odpowiedzi: ['8,0 roku', 'Jest nieskończone', '12,5 roku', '13,5 roku'],
    poprawna: 3,
    wyjasnienie:
      'D_Mac = (1 + y)/y = 1,08/0,08 = 13,5 roku. Mimo nieskończonego terminu duration jest skończone, bo odległe przepływy mają znikomą wartość bieżącą. 12,5 = 1/y to duration zmodyfikowane.',
  },
  {
    id: 116,
    typ: 'obliczeniowe',
    temat: 'Duration',
    pytanie:
      'Portfel: 70% wartości w obligacji o duration 2 lata i 30% w obligacji o duration 8 lat. Ile wynosi duration portfela?',
    odpowiedzi: ['5,0 roku', '3,8 roku', '6,2 roku', '10,0 roku'],
    poprawna: 1,
    wyjasnienie: 'D_p = 0,7 · 2 + 0,3 · 8 = 1,4 + 2,4 = 3,8 roku (średnia ważona wartością rynkową). 6,2 to wynik przy zamienionych wagach.',
  },
  {
    id: 117,
    typ: 'obliczeniowe',
    temat: 'Wypukłość',
    pytanie:
      'Obligacja ma duration zmodyfikowane 5 i wypukłość 40. Jaka jest przybliżona procentowa zmiana ceny przy wzroście YTM o 1 p.p.?',
    odpowiedzi: ['−4,80%', '−5,20%', '−4,60%', '−5,00%'],
    poprawna: 0,
    wyjasnienie:
      'ΔP/P ≈ −5 · 0,01 + ½ · 40 · 0,01² = −5,00% + 0,20% = −4,80%. −5,20% to błąd znaku przy wypukłości, −4,60% – pominięcie ½.',
  },
  {
    id: 118,
    typ: 'obliczeniowe',
    temat: 'Wypukłość',
    pytanie: 'Ile wynosi wypukłość obligacji zerokuponowej z wykupem za 4 lata przy YTM 6%?',
    odpowiedzi: ['14,24', '20,00', '17,80', '18,87'],
    poprawna: 2,
    wyjasnienie:
      'Dla zerokuponowej Conv = T(T+1)/(1+y)² = 4·5/1,06² = 20/1,1236 = 17,80. 20,00 to licznik bez dzielenia przez (1+y)².',
  },
  {
    id: 119,
    typ: 'obliczeniowe',
    temat: 'Duration',
    pytanie:
      'Obligacja kosztuje 1000,00 zł. Przy spadku YTM o 1 p.p. jej cena wyniosłaby 1026,73 zł, a przy wzroście o 1 p.p. – 974,23 zł. Ile wynosi duration efektywne?',
    odpowiedzi: ['5,2500', '2,8080', '0,0263', '2,6250'],
    poprawna: 3,
    wyjasnienie:
      'D_Eff = (P₋ − P₊)/(2 · P₀ · Δy) = (1026,73 − 974,23)/(2 · 1000 · 0,01) = 52,50/20 = 2,6250. 5,2500 to wynik bez 2 w mianowniku. (To obligacja 3-letnia z kuponem 7% przy YTM 7%: D_Mod = 2,6243, D_Mac = 2,8080.)',
  },
  {
    id: 120,
    typ: 'obliczeniowe',
    temat: 'Wypukłość',
    pytanie:
      'Obligacja kosztuje 950 zł, D_Mod = 7, wypukłość Conv = 60. Oszacuj cenę po wzroście YTM o 1,5 p.p. (duration + wypukłość).',
    odpowiedzi: ['850,25 zł', '856,66 zł', '843,84 zł', '863,08 zł'],
    poprawna: 1,
    wyjasnienie:
      'ΔP/P ≈ −7 · 0,015 + ½ · 60 · 0,015² = −10,50% + 0,675% = −9,825%; P ≈ 950 · 0,90175 = 856,66 zł. 850,25 zł – samo duration; 863,08 zł – wypukłość bez ½; 843,84 zł – wypukłość z błędnym znakiem.',
  },
  {
    id: 121,
    typ: 'teoria',
    temat: 'Podstawy',
    pytanie: 'Kiedy inwestor faktycznie zrealizuje stopę zwrotu równą YTM z dnia zakupu?',
    odpowiedzi: [
      'Gdy stopy nie zmienią się do dnia wypłaty pierwszego kuponu obligacji',
      'Zawsze, gdy emitentem obligacji jest Skarb Państwa',
      'Gdy trzyma do wykupu, emitent płaci, a kupony reinwestuje po YTM',
      'Gdy kupił obligację po cenie równej nominałowi i trzyma ją rok',
    ],
    poprawna: 2,
    wyjasnienie:
      'YTM to obiecana, nie gwarantowana stopa zwrotu. Wymaga trzymania do wykupu, braku niewypłacalności i reinwestycji kuponów po stopie YTM (ryzyko reinwestycji).',
  },
  {
    id: 122,
    typ: 'teoria',
    temat: 'Podstawy',
    pytanie: 'Obligacja jest notowana poniżej nominału (z dyskontem). Która relacja jest prawdziwa?',
    odpowiedzi: ['c < CY < YTM', 'CY < c < YTM', 'c > CY > YTM', 'c = CY = YTM'],
    poprawna: 0,
    wyjasnienie:
      'Cena < nominał ⇒ CY = C/P > C/N = c, a YTM dodatkowo uwzględnia zysk kapitałowy do wykupu, więc c < CY < YTM. Dla obligacji z premią odwrotnie: c > CY > YTM.',
  },
  {
    id: 123,
    typ: 'teoria',
    temat: 'Cena czysta i brudna',
    pytanie: 'Jaką cenę płaci kupujący obligację w dniu rozliczenia przypadającym między datami kuponów?',
    odpowiedzi: [
      'Cenę czystą pomniejszoną o odsetki narosłe',
      'Nominał powiększony o odsetki narosłe',
      'Cenę czystą, bo to ona jest kwotowana na rynku',
      'Cenę czystą powiększoną o odsetki narosłe',
    ],
    poprawna: 3,
    wyjasnienie:
      'Kwotowana jest cena czysta, ale kupujący płaci cenę brudną = czysta + AI. Odsetki narosłe należą się sprzedającemu za okres, w którym trzymał obligację.',
  },
  {
    id: 124,
    typ: 'teoria',
    temat: 'Wycena',
    pytanie: 'Co dzieje się z ceną obligacji z premią w miarę zbliżania się terminu wykupu, jeśli YTM się nie zmienia?',
    odpowiedzi: [
      'Nie zmienia się, bo YTM jest stała',
      'Spada w kierunku nominału',
      'Spada poniżej nominału przed wykupem',
      'Rośnie, bo kupony są wyższe od YTM',
    ],
    poprawna: 1,
    wyjasnienie:
      'W dniu wykupu cena musi równać się nominałowi, więc przy stałej YTM premia stopniowo zanika. Cena obligacji z dyskontem zbiega do nominału od dołu.',
  },
  {
    id: 125,
    typ: 'teoria',
    temat: 'Duration',
    pytanie: 'Ile wynosi duration Macaulaya obligacji zerokuponowej z wykupem za T lat?',
    odpowiedzi: ['T', 'Mniej niż T', '(1 + y) / y', 'T / (1 + y)'],
    poprawna: 0,
    wyjasnienie:
      'Jedyny przepływ przypada w roku T i ma wagę 100%, więc D_Mac = T. T/(1+y) to duration zmodyfikowane, a (1+y)/y – duration obligacji wieczystej.',
  },
  {
    id: 126,
    typ: 'teoria',
    temat: 'Duration',
    pytanie: 'Jak zmienia się duration obligacji przy wyższym kuponie (termin i YTM bez zmian)?',
    odpowiedzi: ['Zawsze równa się terminowi do wykupu', 'Rośnie', 'Maleje', 'Nie zmienia się'],
    poprawna: 2,
    wyjasnienie:
      'Wyższy kupon przesuwa wartość bieżącą w stronę wcześniejszych przepływów, więc „środek ciężkości” przepływów zbliża się do dziś i duration maleje. Duration maleje także przy wyższej YTM.',
  },
  {
    id: 127,
    typ: 'teoria',
    temat: 'Duration',
    pytanie: 'Do jakich instrumentów przede wszystkim stosuje się duration efektywne zamiast zmodyfikowanego?',
    odpowiedzi: [
      'Do obligacji stałokuponowych z kuponem rocznym',
      'Do lokat bankowych o stałym oprocentowaniu',
      'Do obligacji zerokuponowych o długim terminie',
      'Do obligacji z opcjami (np. callable) i MBS',
    ],
    poprawna: 3,
    wyjasnienie:
      'Duration efektywne liczy się z cen przy przesunięciu stóp w górę i w dół, więc uwzględnia zmianę przepływów (np. wcześniejszy wykup). Dla obligacji bez opcji daje praktycznie ten sam wynik co D_Mod.',
  },
  {
    id: 128,
    typ: 'teoria',
    temat: 'Wypukłość',
    pytanie: 'Dwie obligacje bez opcji mają tę samą cenę i duration, ale różną wypukłość. Którą woli inwestor i dlaczego?',
    odpowiedzi: [
      'Tę o mniejszej wypukłości, bo jest mniej ryzykowna',
      'Tę o większej, bo zyskuje więcej i traci mniej',
      'Jest mu to obojętne, bo o ryzyku decyduje tylko duration',
      'Tę o większej wypukłości, ale tylko gdy stopy rosną',
    ],
    poprawna: 1,
    wyjasnienie:
      'Składnik ½·Conv·(Δy)² jest dodatni niezależnie od kierunku zmiany stóp, więc większa wypukłość poprawia wynik zarówno przy spadku, jak i przy wzroście rentowności.',
  },
  {
    id: 129,
    typ: 'teoria',
    temat: 'Wypukłość',
    pytanie: 'Jaką wypukłość może mieć obligacja z opcją wcześniejszego wykupu (callable) przy niskich stopach procentowych?',
    odpowiedzi: [
      'Równą wypukłości obligacji zerokuponowej o tym samym terminie',
      'Zawsze dodatnią i większą niż zwykła obligacja',
      'Ujemną, bo wzrost ceny jest ograniczony przez cenę wykupu',
      'Równą zeru',
    ],
    poprawna: 2,
    wyjasnienie:
      'Gdy stopy spadają, rośnie szansa, że emitent wykupi obligację po cenie wykupu, więc cena przestaje rosnąć (price compression) i krzywa cena–rentowność staje się wklęsła.',
  },
  {
    id: 130,
    typ: 'teoria',
    temat: 'Duration',
    pytanie: 'Jaki jest warunek immunizacji portfela obligacji względem jednorazowej, równoległej zmiany stóp?',
    odpowiedzi: [
      'Duration Macaulaya portfela równe horyzontowi inwestycji',
      'Duration zmodyfikowane portfela równe zero',
      'Wypukłość portfela równa zero',
      'Termin wykupu każdej obligacji równy horyzontowi inwestycji',
    ],
    poprawna: 0,
    wyjasnienie:
      'Gdy D_Mac portfela = horyzont, ryzyko cenowe i ryzyko reinwestycji kuponów wzajemnie się znoszą. Wymaga rebalansowania, bo duration zmienia się z upływem czasu i ze zmianą stóp.',
  },
  {
    id: 131,
    typ: 'teoria',
    temat: 'Immunizacja',
    pytanie: 'Dwa portfele mają tę samą wartość bieżącą i to samo duration równe horyzontowi zobowiązania: bullet (obligacja zerokuponowa zapadająca w horyzoncie) i barbell (krótka i długa obligacja zerokuponowa). Który ma większą wypukłość?',
    odpowiedzi: [
      'Bullet, bo jego przepływ leży dokładnie w horyzoncie',
      'Barbell, bo jego przepływy są bardziej rozproszone',
      'Oba mają taką samą wypukłość, bo mają równe duration',
      'Zależy to wyłącznie od poziomu stóp procentowych',
    ],
    poprawna: 1,
    wyjasnienie:
      'Przy tym samym duration wypukłość rośnie z rozproszeniem przepływów. Np. przy H = 10 i y = 6%: bullet Conv = 97,90, barbell 2 + 20 lat Conv = 169,10. Dlatego barbell zyskuje przy równoległych przesunięciach krzywej.',
  },
  {
    id: 132,
    typ: 'obliczeniowe',
    temat: 'Immunizacja',
    pytanie: 'Zobowiązanie przypada za 10 lat. Portfel ma się składać z obligacji zerokuponowych 2- i 20-letnich i mieć duration 10 lat. Jaki udział (w wartości bieżącej) powinna mieć 20-letnia obligacja zerokuponowa?',
    odpowiedzi: ['50,00%', '55,56%', '44,44%', '40,00%'],
    poprawna: 2,
    wyjasnienie:
      'w₂₀ = (H − t₁)/(t₂ − t₁) = (10 − 2)/(20 − 2) = 8/18 = 44,44%. Kontrola: 0,5556·2 + 0,4444·20 = 10. 55,56% to udział obligacji zerokuponowej 2-letniej.',
  },
  {
    id: 133,
    typ: 'obliczeniowe',
    temat: 'Immunizacja',
    pytanie: 'Portfel ma 55,56% wartości w 2-letniej obligacji zerokuponowej i 44,44% w 20-letniej, horyzont H = 10 lat. Ile wynosi miara rozproszenia M² = Σ wₜ(t − H)²?',
    odpowiedzi: ['0', '10', '64', '80'],
    poprawna: 3,
    wyjasnienie:
      'M² = 0,5556·(2 − 10)² + 0,4444·(20 − 10)² = 0,5556·64 + 0,4444·100 = 35,56 + 44,44 = 80. Bullet (10-letnia obligacja zerokuponowa) ma M² = 0, więc niesie najmniejsze ryzyko immunizacji.',
  },
  {
    id: 134,
    typ: 'teoria',
    temat: 'Immunizacja',
    pytanie: 'Portfel immunizowany w strukturze barbell (obligacje zerokuponowe 2- i 20-letnie, horyzont 10 lat). Krzywa staje się bardziej stroma: stopa 2-letnia spada, 20-letnia rośnie, 10-letnia bez zmian. Co się dzieje?',
    odpowiedzi: [
      'Wartość barbella spada poniżej wartości zobowiązania',
      'Barbell zyskuje dzięki większej wypukłości portfela',
      'Nic, bo duration portfela nadal równa się horyzontowi',
      'Zyskuje tylko część krótka, a wynik netto zawsze wynosi zero',
    ],
    poprawna: 0,
    wyjasnienie:
      'Większa wypukłość pomaga tylko przy przesunięciu równoległym. Przy wzroście nachylenia długi koniec traci więcej, niż zyskuje krótki. W przykładzie z zakładki Duration i immunizacja (±100 p.b.) PV barbella to 521 840 zł wobec 558 395 zł zobowiązania. Bullet byłby na to odporny.',
  },
  {
    id: 135,
    typ: 'teoria',
    temat: 'Immunizacja',
    pytanie: 'Dlaczego portfel immunizowany trzeba okresowo rebalansować?',
    odpowiedzi: [
      'Bo wypukłość portfela z czasem staje się ujemna',
      'Bo duration przestaje równać się pozostałemu horyzontowi',
      'Bo przepisy wymagają zmiany składu portfela co roku',
      'Bo wartość bieżąca zobowiązania pozostaje stała w czasie',
    ],
    poprawna: 1,
    wyjasnienie:
      'Duration zależy od poziomu stóp i maleje wolniej niż horyzont (dla obligacji kuponowych). Np. barbell 2 + 20 lat po wzroście stóp o 100 p.b. ma duration 9,26 zamiast 10. Częstsze rebalansowanie to mniejsze ryzyko, ale wyższe koszty.',
  },
  {
    id: 136,
    typ: 'obliczeniowe',
    temat: 'Immunizacja',
    pytanie: 'Krzywa płaska 5%. Dostępne są: 4-letnia obligacja z kuponem 5% rocznie (D_Mac = 3,7232) i 1-roczny bon (D = 1). Jaki udział obligacji w wartości portfela zapewnia immunizację zobowiązania płatnego za 2 lata?',
    odpowiedzi: ['36,72%', '50,00%', '73,44%', '63,28%'],
    poprawna: 0,
    wyjasnienie:
      'w·3,7232 + (1 − w)·1 = 2, więc w = (2 − 1)/(3,7232 − 1) = 36,72%. 73,44% to udział dla horyzontu 3 lat (wariant z egzaminu KNF z 21.05.2017), a 63,28% to udział bonów.',
  },
];

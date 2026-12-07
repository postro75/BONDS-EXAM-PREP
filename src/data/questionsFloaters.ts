import { RawQuizQuestion } from '../types';

/**
 * Pula pytań: floatery i obligacje zamienne (zakładka Floatery).
 * Identyfikatory 201–220, aby nie kolidowały z pulą zadania (1–30) i pulą części 2 (101–136).
 * Pytania własne, oparte na materiale z zadań KNF (I etap 20.03.2016, III etap 16.08.2009).
 * Wszystkie wyniki przeliczone numerycznie; kapitalizacja roczna z wykładnikiem ułamkowym.
 */
export const QUIZ_QUESTIONS_FLOATERS: readonly RawQuizQuestion[] = [
  {
    id: 201,
    typ: 'teoria',
    temat: 'Floatery',
    pytanie: 'Ile wynosi cena floatera bez ryzyka kredytowego w dniu ustalenia kuponu (resetu), zaraz po wypłacie kuponu?',
    odpowiedzi: [
      'Nominał plus ostatni kupon',
      'Zależy od oczekiwanych przyszłych stóp procentowych',
      'Nominał',
      'Nominał zdyskontowany o termin do wykupu',
    ],
    poprawna: 2,
    wyjasnienie:
      'Kupon ustalany według bieżącej stopy „dogania” stopę dyskontową, więc w dniu resetu P = N. Rozumowanie od końca: (N + N·r)/(1 + r) = N, niezależnie od przyszłych stóp.',
  },
  {
    id: 202,
    typ: 'obliczeniowe',
    temat: 'Floatery',
    pytanie:
      'Stopy dla wszystkich terminów wynoszą 4% rocznie. Floater skarbowy o nominale 100 zł płaci kupon roczny równy nominałowi razy stopa z dnia poprzedniego kuponu. Do najbliższego kuponu zostało 6 miesięcy. Ile wynosi cena (z narosłymi odsetkami)?',
    odpowiedzi: [
      '101,98 zł',
      '100,00 zł',
      '104,00 zł',
      '98,06 zł',
    ],
    poprawna: 0,
    wyjasnienie:
      'P = (100 + 4)/1,04^0,5 = 104/1,0198 = 101,98 zł. 100 zł obowiązuje tylko w dniu resetu, 104 zł to przepływ bez dyskonta, a 98,06 zł to dyskonto o 1,5 roku.',
  },
  {
    id: 203,
    typ: 'obliczeniowe',
    temat: 'Floatery',
    pytanie:
      'Floater o nominale 1000 zł ma kupon roczny ustalony w ostatnim resecie na 50 zł. Do najbliższego resetu zostały 3 miesiące, bieżąca stopa dyskontowa dla emitenta wynosi 5%. Ile wynosi cena brudna?',
    odpowiedzi: [
      '1050,00 zł',
      '987,88 zł',
      '1037,27 zł',
      '1000,00 zł',
    ],
    poprawna: 2,
    wyjasnienie:
      'P = (1000 + 50)/1,05^0,25 = 1050/1,0123 = 1037,27 zł. 987,88 zł to sam nominał zdyskontowany (pominięty kupon).',
  },
  {
    id: 204,
    typ: 'teoria',
    temat: 'Floatery',
    pytanie: 'Duration Macaulaya floatera bez ryzyka kredytowego jest w przybliżeniu równe:',
    odpowiedzi: [
      'czasowi do najbliższego resetu kuponu',
      'terminowi pozostałemu do wykupu',
      'połowie terminu pozostałego do wykupu',
      'zeru w każdym momencie życia obligacji',
    ],
    poprawna: 0,
    wyjasnienie:
      'Między resetami cena zależy od stopy tylko przez dyskonto (1 + r)^τ kwoty N + C, więc D_Mac = τ. Termin do wykupu wpływa tylko na ryzyko marży (spreadu kredytowego).',
  },
  {
    id: 205,
    typ: 'obliczeniowe',
    temat: 'Floatery',
    pytanie: 'Do najbliższego resetu floatera zostały 3 miesiące, a stopa rynkowa wynosi 5% (kapitalizacja roczna). Ile wynosi duration zmodyfikowane floatera?',
    odpowiedzi: [
      '0,2500',
      '0,2625',
      '2,3810',
      '0,2381',
    ],
    poprawna: 3,
    wyjasnienie: 'D_Mod = τ/(1 + r) = 0,25/1,05 = 0,2381. 0,25 to duration Macaulaya.',
  },
  {
    id: 206,
    typ: 'obliczeniowe',
    temat: 'Floatery',
    pytanie:
      'Floater o nominale 1000 zł ma kupon roczny właśnie ustalony na 6%, a do następnego resetu został 1 rok. Stopa rynkowa natychmiast rośnie z 6% do 7%. O ile procent zmieni się cena floatera?',
    odpowiedzi: [
      '−0,93%',
      '−2,62%',
      '0,00%',
      '−1,00%',
    ],
    poprawna: 0,
    wyjasnienie:
      'Przed zmianą P = 1060/1,06 = 1000 zł, po zmianie P = 1060/1,07 = 990,65 zł, czyli −0,93%. −2,62% to zmiana ceny 3-letniej obligacji stałokuponowej 6% przy tym samym szoku.',
  },
  {
    id: 207,
    typ: 'teoria',
    temat: 'Floatery',
    pytanie: 'Które ryzyko jest dla inwestora we floaterze skarbowym (WIBOR 6M, bez marży) najistotniejsze?',
    odpowiedzi: [
      'Duże ryzyko cenowe przy wzroście stóp procentowych',
      'Ryzyko przymusowej zamiany obligacji na akcje emitenta',
      'Ryzyko, że cena w dniu resetu będzie wyższa od nominału',
      'Ryzyko dochodu: przyszłe kupony nie są znane',
    ],
    poprawna: 3,
    wyjasnienie:
      'Floater ma małe ryzyko cenowe (krótkie duration), ale niepewny dochód odsetkowy: przy spadku stóp kolejne kupony będą niższe.',
  },
  {
    id: 208,
    typ: 'teoria',
    temat: 'Floatery',
    pytanie: 'Rynek zaczął wymagać od emitenta floatera wyższej marży niż marża kwotowana w warunkach emisji. Co się stanie z ceną floatera w dniu resetu?',
    odpowiedzi: [
      'Nadal będzie równa nominałowi',
      'Wzrośnie powyżej nominału',
      'Spadnie poniżej nominału',
      'Spadnie do zera',
    ],
    poprawna: 2,
    wyjasnienie:
      'Floater płaci wtedy w każdym okresie mniej, niż wymaga rynek. Cena = N − PV brakujących płatności, czyli poniżej nominału. Własność P = N działa tylko, gdy marża wymagana równa się kwotowanej.',
  },
  {
    id: 209,
    typ: 'obliczeniowe',
    temat: 'Floatery',
    pytanie:
      'Floater: nominał 1000 zł, kupon półroczny WIBOR 6M + 1%, 3 lata do wykupu, dziś dzień resetu, WIBOR 6M = 6% (zakładamy stały). Rynek wymaga marży 1,5%. Ile wynosi cena?',
    odpowiedzi: [
      '1000,00 zł',
      '985,00 zł',
      '1013,43 zł',
      '986,79 zł',
    ],
    poprawna: 3,
    wyjasnienie:
      'Brakuje 2,50 zł co pół roku przez 6 półroczy. a = [1 − 1,0375^(−6)]/0,0375 = 5,2851 (i = 7,5%/2), więc P = 1000 − 2,50 · 5,2851 = 986,79 zł. 985,00 zł to odjęcie 6 · 2,50 bez dyskonta.',
  },
  {
    id: 210,
    typ: 'obliczeniowe',
    temat: 'Floatery',
    pytanie:
      'Floater: nominał 1000 zł, kupon półroczny WIBOR 6M + 0,5%, 2 lata do wykupu, dziś dzień resetu, WIBOR 6M = 6% (zakładamy stały). Rynek wymaga marży 1,5%. Ile wynosi cena?',
    odpowiedzi: [
      '981,74 zł',
      '980,00 zł',
      '963,49 zł',
      '1000,00 zł',
    ],
    poprawna: 0,
    wyjasnienie:
      'Brakuje 1000 · 1%/2 = 5 zł co pół roku przez 4 półrocza; i = 3,75%, a = 3,6514, więc P = 1000 − 5 · 3,6514 = 981,74 zł. 963,49 zł to błąd: brakująca płatność liczona rocznie (10 zł) zamiast półrocznie.',
  },
  {
    id: 211,
    typ: 'teoria',
    temat: 'Floatery',
    pytanie: 'Dlaczego w zadaniu KNF z 2016 r. (floater, stopy 3%, wycena 18 miesięcy przed wykupem) cena nie wynosi 100 zł?',
    odpowiedzi: [
      'Bo od ostatniego resetu stopy procentowe wzrosły',
      'Bo obligacja skarbowa niesie ryzyko kredytowe',
      'Bo w cenie jest już narosła część kuponu',
      'Bo cena floatera zawsze przekracza jego nominał',
    ],
    poprawna: 2,
    wyjasnienie:
      'P = 103/1,03^0,5 = 101,49 zł. Cena 100 zł obowiązuje w dniu resetu; pół roku później cena zawiera mniej więcej połowę kuponu 3 zł.',
  },
  {
    id: 212,
    typ: 'obliczeniowe',
    temat: 'Floatery',
    pytanie:
      'Floater skarbowy, nominał 100 zł, kupon roczny równy stopie z dnia poprzedniego kuponu, stopy dla wszystkich terminów 5%. Ile wynosi wartość obligacji 6 miesięcy przed wykupem?',
    odpowiedzi: [
      '100,00 zł',
      '105,00 zł',
      '97,59 zł',
      '102,47 zł',
    ],
    poprawna: 3,
    wyjasnienie:
      'Został ostatni przepływ: kupon 5 zł (ustalony w ostatnim resecie) + nominał. P = 105/1,05^0,5 = 102,47 zł. 97,59 zł to sam nominał zdyskontowany.',
  },
  {
    id: 213,
    typ: 'obliczeniowe',
    temat: 'Floatery',
    pytanie:
      'Floater roczny, nominał 1000 zł, kupon ustalony 4 miesiące temu na 60 zł, cena brudna 1016,42 zł. Ile wynosi cena czysta?',
    odpowiedzi: [
      '956,42 zł',
      '996,42 zł',
      '1016,42 zł',
      '1006,42 zł',
    ],
    poprawna: 1,
    wyjasnienie:
      'Narosłe odsetki: 60 · 4/12 = 20 zł, więc cena czysta = 1016,42 − 20 = 996,42 zł. 956,42 zł to odjęcie całego kuponu.',
  },
  {
    id: 214,
    typ: 'teoria',
    temat: 'Floatery',
    pytanie: 'Floater z capem (maksymalną stopą kuponu) można wycenić jako:',
    odpowiedzi: [
      'zwykły floater minus cap sprzedany emitentowi',
      'zwykły floater plus kupiony od emitenta cap',
      'obligację zerokuponową o tym samym terminie',
      'zwykły floater plus floor kupiony od emitenta',
    ],
    poprawna: 0,
    wyjasnienie:
      'Cap ogranicza kupon od góry na korzyść emitenta, więc inwestor jest wystawcą capa: P = P_floater − Cap. Floor działa odwrotnie i podnosi cenę.',
  },
  {
    id: 215,
    typ: 'teoria',
    temat: 'Floatery',
    pytanie: 'Inverse floater płaci kupon 12% − WIBOR. Co się dzieje z jego ceną przy wzroście stóp?',
    odpowiedzi: [
      'Rośnie, bo rośnie stopa WIBOR w formule',
      'Spada mocniej niż obligacja stałokuponowa',
      'Nie zmienia się, bo to rodzaj floatera',
      'Spada słabiej niż cena zwykłego floatera WIBOR',
    ],
    poprawna: 1,
    wyjasnienie:
      'Przy wzroście stóp kupon inverse floatera spada, a jednocześnie rośnie stopa dyskontowa. Oba efekty działają w tę samą stronę, więc duration jest duże.',
  },
  {
    id: 216,
    typ: 'teoria',
    temat: 'Obligacje zamienne',
    pytanie: 'Obligację zamienną na akcje (zamiana w dniu wykupu) można rozłożyć na:',
    odpowiedzi: [
      'zwykłą obligację i k opcji sprzedaży na akcje',
      'k akcji i opcję sprzedaży obligacji emitentowi',
      'obligację zerokuponową i kontrakt forward na akcje',
      'zwykłą obligację i k opcji kupna z K = N/k',
    ],
    poprawna: 3,
    wyjasnienie: 'max(N; k·S_T) = N + k · max(S_T − N/k; 0): obligacja plus k opcji kupna z K = N/k.',
  },
  {
    id: 217,
    typ: 'obliczeniowe',
    temat: 'Obligacje zamienne',
    pytanie:
      'Obligacja zamienna o nominale 1000 zł pozwala w dniu wykupu wziąć 25 akcji zamiast nominału. Powyżej jakiego kursu akcji opłaca się zamiana?',
    odpowiedzi: [
      '40 zł',
      '25 zł',
      '50 zł',
      '1000 zł',
    ],
    poprawna: 0,
    wyjasnienie: 'Zamiana opłaca się, gdy 25·S_T > 1000, czyli S_T > 1000/25 = 40 zł (cena wykonania wbudowanej opcji).',
  },
  {
    id: 218,
    typ: 'obliczeniowe',
    temat: 'Obligacje zamienne',
    pytanie:
      'Obligacja zamienna: nominał 1000 zł, współczynnik zamiany 20. W dniu wykupu kurs akcji wynosi 60 zł. Ile otrzyma racjonalny posiadacz?',
    odpowiedzi: [
      '1000 zł',
      '2200 zł',
      '1200 zł',
      '200 zł',
    ],
    poprawna: 2,
    wyjasnienie:
      'max(1000; 20 · 60) = max(1000; 1200) = 1200 zł. Inaczej: 1000 + 20 · max(60 − 50; 0) = 1000 + 200 = 1200 zł.',
  },
  {
    id: 219,
    typ: 'obliczeniowe',
    temat: 'Obligacje zamienne',
    pytanie:
      'Obligacja bez prawa zamiany jest warta 972,91 zł, a jedna wbudowana opcja kupna 2,8679 zł. Ile jest warta obligacja zamienna na 20 akcji?',
    odpowiedzi: [
      '975,78 zł',
      '915,55 zł',
      '1000,00 zł',
      '1030,27 zł',
    ],
    poprawna: 3,
    wyjasnienie:
      'V = 972,91 + 20 · 2,8679 = 972,91 + 57,36 = 1030,27 zł (zadanie KNF z 16.08.2009). 975,78 zł to dodanie tylko jednej opcji, 915,55 zł to odjęcie opcji.',
  },
  {
    id: 220,
    typ: 'teoria',
    temat: 'Obligacje zamienne',
    pytanie:
      'Porównywalne floatery emitenta bez prawa zamiany płacą WIBOR + 300 p.b. Jaką marżę zaoferuje ten emitent na floaterze zamiennym na akcje sprzedawanym po nominale?',
    odpowiedzi: [
      'Wyższą niż 300 p.b., bo opcja zwiększa ryzyko',
      'Niższą niż 300 p.b.: inwestor płaci za opcję marżą',
      'Dokładnie 300 p.b., bo ryzyko emitenta jest takie samo',
      'Zero, bo wartość opcji zastępuje całą marżę',
    ],
    poprawna: 1,
    wyjasnienie:
      'Floater zamienny = floater + opcje kupna. Żeby cena wyniosła nominał, PV utraconej marży musi równać się wartości opcji. W zadaniu KNF z 2009 r. wychodzi ok. 78 p.b. zamiast 300 p.b.',
  },
];

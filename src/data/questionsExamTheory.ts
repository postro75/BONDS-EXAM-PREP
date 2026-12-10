import { RawQuizQuestion } from '../types';

/**
 * Pula 15 pytań „Teoria do zadań KNF”: tematy z zadań egzaminacyjnych (marzec 2004, 12.12.2010,
 * maj 2011, 18.12.2011), których brakowało w pozostałych pulach: kapitalizacja ciągła, YTM bez
 * iteracji, horyzont równy duration, immunizacja kilku zobowiązań, waluta obca, OAS.
 * Identyfikatory 401–415. Wszystkie wyniki przeliczone numerycznie.
 */
export const QUIZ_QUESTIONS_EXAM_THEORY: readonly RawQuizQuestion[] = [
  {
    id: 401,
    typ: 'obliczeniowe',
    temat: 'Kapitalizacja ciągła',
    pytanie: 'Stopa zerokuponowa na 3 lata wynosi 5% przy kapitalizacji ciągłej. Ile wynosi czynnik dyskontowy dla 3 lat?',
    odpowiedzi: ['0,86384', '0,86071', '0,85000', '0,95123'],
    poprawna: 1,
    wyjasnienie:
      'd₃ = e^(−0,05·3) = e^(−0,15) = 0,86071. 0,86384 to 1/1,05³ (kapitalizacja roczna), 0,85 to dyskonto liniowe, a 0,95123 to czynnik dla jednego roku.',
  },
  {
    id: 402,
    typ: 'obliczeniowe',
    temat: 'Kapitalizacja ciągła',
    pytanie: 'Jakiej rocznej stopie efektywnej odpowiada stopa 4,5% z kapitalizacją ciągłą?',
    odpowiedzi: ['4,500%', '4,400%', '4,603%', '4,550%'],
    poprawna: 2,
    wyjasnienie: 'r = e^z − 1 = e^0,045 − 1 = 4,603%. 4,400% to 1 − e^(−0,045), czyli stopa dyskontowa, a nie procentowa.',
  },
  {
    id: 403,
    typ: 'obliczeniowe',
    temat: 'Kapitalizacja ciągła',
    pytanie: 'Stopy zerokuponowe z kapitalizacją ciągłą: 4 lata – 5,2%, 5 lat – 5,3% (dane z egzaminu KNF, maj 2011). Ile wynosi roczna stopa forward od roku 4 do 5?',
    odpowiedzi: ['5,25%', '5,30%', '5,70%', '0,10%'],
    poprawna: 2,
    wyjasnienie:
      'Przy kapitalizacji ciągłej f(4,5) = (z₅·5 − z₄·4)/(5 − 4) = 26,5% − 20,8% = 5,70%. Stopa forward jest wyższa od stóp spot, bo krzywa rośnie.',
  },
  {
    id: 404,
    typ: 'obliczeniowe',
    temat: 'YTM',
    pytanie: 'Obligacja 2-letnia z kuponem rocznym 5% kosztuje 100,94 (nominał 100). Ile wynosi jej YTM? (Wskazówka: równanie kwadratowe względem v = 1/(1+y).)',
    odpowiedzi: ['4,498%', '4,953%', '5,000%', '4,536%'],
    poprawna: 0,
    wyjasnienie:
      '105v² + 5v − 100,94 = 0, stąd v = 0,95696 i y = 1/v − 1 = 4,498%. 4,953% to rentowność bieżąca 5/100,94, a 4,536% to stopa spot 2-letnia z egzaminu z 18.12.2011.',
  },
  {
    id: 405,
    typ: 'obliczeniowe',
    temat: 'YTM',
    pytanie: 'Obligację z pytania wyżej (kupon 5%, cena 100,94) sprzedajemy po roku, tuż po wypłacie kuponu. Przy jakiej YTM w chwili sprzedaży roczna stopa zwrotu wyniesie zero?',
    odpowiedzi: ['4,02%', '5,00%', '9,44%', '4,50%'],
    poprawna: 2,
    wyjasnienie:
      'Kupon i cena sprzedaży muszą dać cenę zakupu: P₁ = 100,94 − 5 = 95,94. Po roku zostaje jeden przepływ 105: y = 105/95,94 − 1 = 9,44%. 4,02% to wynik z pominięciem kuponu.',
  },
  {
    id: 406,
    typ: 'teoria',
    temat: 'Horyzont i duration',
    pytanie: 'Dlaczego przy horyzoncie równym duration zrealizowana stopa zwrotu jest w przybliżeniu równa YTM z dnia zakupu?',
    odpowiedzi: [
      'Bo w tym horyzoncie efekt cenowy i efekt reinwestycji kuponów znoszą się przy małej, natychmiastowej, równoległej zmianie stóp',
      'Bo duration jest równe terminowi do wykupu',
      'Bo w horyzoncie równym duration nie trzeba reinwestować kuponów',
      'Bo zmiana stóp nie wpływa na cenę obligacji przed wykupem',
    ],
    poprawna: 0,
    wyjasnienie:
      'Wartość inwestycji P(y)·(1+y)^H ma dla H = D minimum względem y. Mała zmiana stóp nie obniża więc wartości końcowej: strata cenowa kompensuje zysk z reinwestycji (i odwrotnie).',
  },
  {
    id: 407,
    typ: 'obliczeniowe',
    temat: 'Horyzont i duration',
    pytanie: 'Egzamin KNF 12.12.2010: obligacja kupiona przy YTM 8% (4% na półrocze), po roku YTM spada do 6% (3% na półrocze). Wartość po roku: 1377,07 zł, a gdyby stopy zostały na 8%: 1228,59 zł. Przy jakim horyzoncie zrealizowana stopa zwrotu wynosi dokładnie 8%?',
    odpowiedzi: ['6,77 roku', '6,90 roku', '7,32 roku', '5,90 roku'],
    poprawna: 1,
    wyjasnienie:
      'H* = 1 + ln(1377,07/1228,59)/(2·ln(1,04/1,03)) = 1 + 0,11409/0,019324 = 6,90 roku. 6,77 to duration z dnia zakupu: reguła H = D jest dokładna tylko dla małych zmian stóp tuż po zakupie.',
  },
  {
    id: 408,
    typ: 'teoria',
    temat: 'Horyzont i duration',
    pytanie: 'Rentowność obligacji spadła tuż po zakupie. Jaka będzie zrealizowana stopa zwrotu przy horyzoncie krótszym od optymalnego (immunizującego)?',
    odpowiedzi: [
      'Niższa od YTM z dnia zakupu, bo przeważa niższa reinwestycja',
      'Wyższa od YTM z dnia zakupu, bo przeważa zysk kapitałowy',
      'Dokładnie równa YTM z dnia zakupu',
      'Równa nowej, niższej YTM',
    ],
    poprawna: 1,
    wyjasnienie:
      'W krótkim horyzoncie dominuje efekt cenowy: spadek rentowności podnosi cenę sprzedaży. W 2010 r. przy H = 1 rok stopa zwrotu wyniosła 20,21%, przy H = 10 lat już tylko 7,38%.',
  },
  {
    id: 409,
    typ: 'obliczeniowe',
    temat: 'Immunizacja',
    pytanie: 'Zobowiązania mają duration 1,860. Portfel immunizujący budujemy z bonu (D = 1) i obligacji 5-letniej (D = 4,538). Jaki jest udział wartościowy bonu?',
    odpowiedzi: ['24,31%', '50,00%', '75,69%', '18,60%'],
    poprawna: 2,
    wyjasnienie:
      'u_bon = (D_L − D₅)/(D_bon − D₅) = (1,860 − 4,538)/(1 − 4,538) = 75,69%. 24,31% to udział obligacji 5-letniej.',
  },
  {
    id: 410,
    typ: 'obliczeniowe',
    temat: 'Immunizacja',
    pytanie: 'PV zobowiązań wynosi 511 558,47 zł, udział obligacji 5-letniej w portfelu to 24,31%, a jej cena 98,244 zł. Ile sztuk obligacji trzeba kupić?',
    odpowiedzi: ['1243,5', '1265,7', '5207,0', '4050,3'],
    poprawna: 1,
    wyjasnienie:
      'V₅ = 0,2431 · 511 558,47 = 124 346,7 zł; n₅ = 124 346,7/98,244 = 1265,7. 1243,5 to podział przez nominał zamiast ceny, a 4050,3 to liczba bonów.',
  },
  {
    id: 411,
    typ: 'teoria',
    temat: 'Immunizacja',
    pytanie: 'Portfel immunizujący budujemy z trzech instrumentów. Co wynika z warunków na PV i duration?',
    odpowiedzi: [
      'Istnieje dokładnie jedno rozwiązanie',
      'Rozwiązanie nie istnieje, bo równań jest mniej niż niewiadomych',
      'Istnieje rodzina rozwiązań z jednym stopniem swobody; wybór ogranicza warunek C_A ≥ C_L',
      'Udziały muszą być równe (po 1/3)',
    ],
    poprawna: 2,
    wyjasnienie:
      'Dwa równania liniowe i trzy niewiadome dają rodzinę portfeli. W zadaniu z maja 2011 warunek wypukłości jest spełniony, gdy udział bonu wynosi co najmniej 23,2%.',
  },
  {
    id: 412,
    typ: 'obliczeniowe',
    temat: 'Waluta obca',
    pytanie: 'Inwestor ze strefy euro: obligacja w USD daje za rok 7,923% w USD, obligacja w EUR 5,946%. Kurs EUR/USD wynosi dziś 1,34 USD za 1 EUR. Przy jakim kursie za rok stopy zwrotu w EUR będą równe?',
    odpowiedzi: ['1,3155', '1,3400', '1,3650', '1,3598'],
    poprawna: 2,
    wyjasnienie:
      'S₁ = S₀·(1 + R_USD)/(1 + R_EUR) = 1,34 · 1,07923/1,05946 = 1,3650. 1,3155 to wynik z odwróconym ilorazem. Przewaga obligacji w USD znika, jeśli euro umocni się o 1,87%.',
  },
  {
    id: 413,
    typ: 'teoria',
    temat: 'Waluta obca',
    pytanie: 'Kurs EUR/USD (USD za 1 EUR) wzrósł. Jak wpływa to na wynik inwestora ze strefy euro, który trzyma obligację w USD?',
    odpowiedzi: [
      'Poprawia wynik, bo dolar się umocnił',
      'Pogarsza wynik, bo za te same dolary dostaje mniej euro',
      'Nie wpływa, bo liczy się tylko stopa zwrotu w USD',
      'Zmienia wynik o różnicę stóp procentowych',
    ],
    poprawna: 1,
    wyjasnienie:
      '1 + R_EUR = (1 + R_USD)·S₀/S₁. Wzrost S₁ (więcej USD za 1 EUR) oznacza umocnienie euro, więc wynik w EUR spada.',
  },
  {
    id: 414,
    typ: 'obliczeniowe',
    temat: 'OAS i opcje',
    pytanie: 'Egzamin KNF 18.12.2011: obligacja Y z wbudowaną opcją put ma spread nominalny 95 p.b. i OAS 145 p.b. Ile jest warta opcja put?',
    odpowiedzi: ['145 p.b. p.a.', '50 p.b. p.a.', '240 p.b. p.a.', '95 p.b. p.a.'],
    poprawna: 1,
    wyjasnienie:
      'Koszt opcji = spread − OAS = 95 − 145 = −50 p.b. Znak ujemny oznacza, że opcja działa na korzyść inwestora: płaci on za nią rentownością niższą o 50 p.b. rocznie.',
  },
  {
    id: 415,
    typ: 'teoria',
    temat: 'OAS i opcje',
    pytanie: 'Jak zmieni się cena obligacji z wbudowaną opcją put po wzroście zmienności stóp procentowych (przy pozostałych parametrach bez zmian)?',
    odpowiedzi: [
      'Spadnie, bo rośnie ryzyko',
      'Nie zmieni się, bo opcja jest europejska',
      'Wzrośnie, bo wzrośnie wartość opcji put należącej do inwestora',
      'Spadnie, bo wzrośnie wartość opcji należącej do emitenta',
    ],
    poprawna: 2,
    wyjasnienie:
      'P_put = P_bez opcji + V_put, a wartość opcji rośnie ze zmiennością. Odwrotnie przy obligacji callable: opcja należy do emitenta, więc jej cena spada.',
  },
];

import { RawQuizQuestion } from '../types';

export const QUIZ_QUESTIONS: readonly RawQuizQuestion[] = [
  {
    id: 1,
    typ: 'obliczeniowe',
    temat: 'Stopy terminowe',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Ile wynosi roczna stopa terminowa f(1,2)?',
    odpowiedzi: ['10,03%', '8,00%', '8,01%', '7,00%'],
    poprawna: 2,
    wyjasnienie:
      'f(1,2) = 1,07²/1,06 − 1 = 8,01%. 8,00% to przybliżenie arytmetyczne (2·7% − 6%), nie wynik dokładny.',
  },
  {
    id: 2,
    typ: 'obliczeniowe',
    temat: 'Stopy terminowe',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Ile wynosi roczna stopa terminowa f(2,3)?',
    odpowiedzi: ['10,00%', '9,01%', '8,01%', '10,03%'],
    poprawna: 3,
    wyjasnienie: 'f(2,3) = 1,08³/1,07² − 1 = 10,03%.',
  },
  {
    id: 3,
    typ: 'obliczeniowe',
    temat: 'Stopy terminowe',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Ile wynosi dwuletnia (annualizowana) stopa terminowa f(1,3)?',
    odpowiedzi: ['9,00%', '9,01%', '18,84%', '10,03%'],
    poprawna: 1,
    wyjasnienie:
      'f(1,3) = (1,08³/1,06)^(1/2) − 1 = 9,01%. 18,84% to stopa dwuletnia bez annualizacji.',
  },
  {
    id: 4,
    typ: 'obliczeniowe',
    temat: 'Teoria oczekiwań',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Jaka jest oczekiwana za rok stopa spot dla terminu 1 roku, E(₁s₁)?',
    odpowiedzi: ['9,01%', '7,00%', '8,01%', '6,00%'],
    poprawna: 2,
    wyjasnienie: 'Teoria oczekiwań: E(₁s₁) = f(1,2) = 8,01%.',
  },
  {
    id: 5,
    typ: 'obliczeniowe',
    temat: 'Teoria oczekiwań',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Jaka jest oczekiwana za rok annualizowana stopa spot dla terminu 2 lat, E(₁s₂)?',
    odpowiedzi: ['8,00%', '9,01%', '7,00%', '8,01%'],
    poprawna: 1,
    wyjasnienie: 'E(₁s₂) = f(1,3) = 9,01%.',
  },
  {
    id: 6,
    typ: 'obliczeniowe',
    temat: 'Wycena obligacji',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Jaka jest dzisiejsza cena dwuletniej obligacji zerokuponowej o nominale 1000?',
    odpowiedzi: ['934,58', '890,00', '873,44', '877,19'],
    poprawna: 2,
    wyjasnienie: 'P₀ = 1000/1,07² = 873,44.',
  },
  {
    id: 7,
    typ: 'obliczeniowe',
    temat: 'Wycena obligacji',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Jaka jest oczekiwana za rok cena trzyletniej obligacji zerokuponowej o nominale 1000?',
    odpowiedzi: ['857,34', '873,44', '793,83', '841,46'],
    poprawna: 3,
    wyjasnienie: 'Zostają 2 lata; dyskonto po E(₁s₂) = f(1,3): 1000/1,090141² = 841,46 (f(1,3) = 9,0141%).',
  },
  {
    id: 8,
    typ: 'obliczeniowe',
    temat: 'Całkowita stopa zwrotu',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Ile wynosi oczekiwana roczna całkowita stopa zwrotu z trzyletniej obligacji zerokuponowej (horyzont 1 rok)?',
    odpowiedzi: ['9,01%', '6,00%', '7,00%', '8,00%'],
    poprawna: 1,
    wyjasnienie:
      'P₁/P₀ − 1 = 841,46/793,83 − 1 = 6,00% = s₁. Przy teorii oczekiwań każda obligacja daje w horyzoncie 1 roku stopę s₁.',
  },
  {
    id: 9,
    typ: 'obliczeniowe',
    temat: 'Wycena obligacji',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Trzyletnia obligacja kuponowa: nominał 1000, kupon roczny 9% (płatny na koniec roku). Ile wynosi jej cena dziś?',
    odpowiedzi: ['1000,00', '1025,77', '1028,79', '1080,19'],
    poprawna: 2,
    wyjasnienie:
      'P₀ = 90/1,06 + 90/1,07² + 1090/1,08³ = 1028,79. Każdy przepływ dyskontujemy własną stopą spot.',
  },
  {
    id: 10,
    typ: 'obliczeniowe',
    temat: 'Miary rentowności',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Trzyletnia obligacja kuponowa: nominał 1000, kupon roczny 9% (płatny na koniec roku). Ile wynosi jej rentowność bieżąca (current yield)?',
    odpowiedzi: ['9,00%', '6,00%', '7,89%', '8,75%'],
    poprawna: 3,
    wyjasnienie: 'CY = 90/1028,79 = 8,75%. 9% to stopa kuponowa, a 7,89% to YTM.',
  },
  {
    id: 11,
    typ: 'obliczeniowe',
    temat: 'Miary rentowności',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Trzyletnia obligacja kuponowa: nominał 1000, kupon roczny 9% (płatny na koniec roku). Ile wynosi jej rentowność do wykupu (YTM)?',
    odpowiedzi: ['7,00%', '7,89%', '8,00%', '8,75%'],
    poprawna: 1,
    wyjasnienie:
      'YTM to stopa y, przy której suma zdyskontowanych przepływów = 1028,79; y = 7,89%.',
  },
  {
    id: 12,
    typ: 'obliczeniowe',
    temat: 'Wycena obligacji',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Trzyletnia obligacja kuponowa: nominał 1000, kupon roczny 9% (płatny na koniec roku). Ile wynosi oczekiwana cena tej obligacji za rok (po wypłacie kuponu)?',
    odpowiedzi: ['1000,00', '1028,79', '1018,61', '1000,52'],
    poprawna: 3,
    wyjasnienie: 'P₁ = 90/1,080094 + 1090/1,090141² = 1000,52 (dyskonto oczekiwanymi stopami).',
  },
  {
    id: 13,
    typ: 'obliczeniowe',
    temat: 'Całkowita stopa zwrotu',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Trzyletnia obligacja kuponowa: nominał 1000, kupon roczny 9% (płatny na koniec roku). Ile wynosi oczekiwana całkowita stopa zwrotu w horyzoncie 1 roku?',
    odpowiedzi: ['9,00%', '-2,75%', '6,00%', '8,75%'],
    poprawna: 2,
    wyjasnienie: '(90 + 1000,52)/1028,79 − 1 = 6,00%. -2,75% to sama zmiana ceny bez kuponu.',
  },
  {
    id: 14,
    typ: 'obliczeniowe',
    temat: 'Reinwestycja kuponów',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Trzyletnia obligacja kuponowa: nominał 1000, kupon roczny 9% (płatny na koniec roku). Ile będzie warty za 2 lata kupon otrzymany po 1 roku, reinwestowany po oczekiwanej stopie?',
    odpowiedzi: ['95,40', '90,00', '97,21', '96,30'],
    poprawna: 2,
    wyjasnienie: '90 · (1 + f(1,2)) = 90 · 1,080094 = 97,21.',
  },
  {
    id: 15,
    typ: 'obliczeniowe',
    temat: 'Wycena obligacji',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Trzyletnia obligacja kuponowa: nominał 1000, kupon roczny 9% (płatny na koniec roku). Ile wynosi oczekiwana cena tej obligacji za 2 lata (po wypłacie kuponu)?',
    odpowiedzi: ['1028,30', '1000,00', '1009,26', '990,66'],
    poprawna: 3,
    wyjasnienie: 'Został przepływ 1090 za rok; P₂ = 1090/1,10 = 990,66.',
  },
  {
    id: 16,
    typ: 'obliczeniowe',
    temat: 'Całkowita stopa zwrotu',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Trzyletnia obligacja kuponowa: nominał 1000, kupon roczny 9% (płatny na koniec roku). Ile wynosi oczekiwana wartość końcowa inwestycji po 2 latach (kupony z reinwestycją + cena)?',
    odpowiedzi: ['1177,86', '1170,66', '1087,86', '1176,06'],
    poprawna: 0,
    wyjasnienie: 'W₂ = 90·1,080094 + 90 + 990,66 = 1177,86.',
  },
  {
    id: 17,
    typ: 'obliczeniowe',
    temat: 'Całkowita stopa zwrotu',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Trzyletnia obligacja kuponowa: nominał 1000, kupon roczny 9% (płatny na koniec roku). Ile wynosi oczekiwana annualizowana całkowita stopa zwrotu w horyzoncie 2 lat?',
    odpowiedzi: ['7,00%', '6,00%', '7,25%', '14,49%'],
    poprawna: 0,
    wyjasnienie:
      '(W₂/P₀)^(1/2) − 1 = (1177,86/1028,79)^(1/2) − 1 = 7,00% = s₂. 7,25% to błędna annualizacja arytmetyczna.',
  },
  {
    id: 18,
    typ: 'obliczeniowe',
    temat: 'Stopy terminowe',
    pytanie:
      'Krzywa spot: 1 rok 5%, 2 lata 6%, 3 lata 7%. Obowiązuje teoria oczekiwań. Ile wynosi roczna stopa terminowa f(1,2)?',
    odpowiedzi: ['9,03%', '7,01%', '7,00%', '6,00%'],
    poprawna: 1,
    wyjasnienie: 'f(1,2) = 1,06²/1,05 − 1 = 7,01%.',
  },
  {
    id: 19,
    typ: 'obliczeniowe',
    temat: 'Teoria oczekiwań',
    pytanie:
      'Krzywa spot: 1 rok 5%, 2 lata 6%, 3 lata 7%. Obowiązuje teoria oczekiwań. Ile wynosi oczekiwana annualizowana całkowita stopa zwrotu z dowolnej obligacji wolnej od ryzyka w horyzoncie 2 lat?',
    odpowiedzi: ['7,01%', '6,00%', '7,00%', '5,00%'],
    poprawna: 1,
    wyjasnienie:
      'Przy teorii oczekiwań oczekiwany zwrot w horyzoncie h = stopa spot s_h; tu s₂ = 6%.',
  },
  {
    id: 20,
    typ: 'obliczeniowe',
    temat: 'Wycena obligacji',
    pytanie:
      'Krzywa spot (obligacje zerokuponowe, wolne od ryzyka): 1 rok 6%, 2 lata 7%, 3 lata 8%. Obowiązuje teoria oczekiwań. Trzyletnia obligacja kuponowa: nominał 1000, kupon 5%. Ile wynosi jej cena dziś?',
    odpowiedzi: ['973,27', '1000,00', '922,69', '924,37'],
    poprawna: 3,
    wyjasnienie:
      'P₀ = 50/1,06 + 50/1,07² + 1050/1,08³ = 924,37 (poniżej nominału, bo kupon niższy od stóp rynkowych).',
  },
  {
    id: 21,
    typ: 'teoria',
    temat: 'Teoria',
    pytanie: 'Co zakłada teoria czystych oczekiwań?',
    odpowiedzi: [
      'Stopy terminowe są nieobciążonymi prognozami przyszłych stóp spot',
      'Rynki obligacji krótkich i długich są od siebie całkowicie niezależne',
      'Inwestorzy zawsze wymagają dodatkowej premii za dłuższy termin',
      'Krzywa dochodowości jest zawsze płaska, bo stopy się nie zmieniają',
    ],
    poprawna: 0,
    wyjasnienie:
      'To definicja teorii czystych oczekiwań. Premia za termin to teoria preferencji płynności, niezależne rynki to teoria segmentacji.',
  },
  {
    id: 22,
    typ: 'teoria',
    temat: 'Teoria',
    pytanie: 'Krzywa dochodowości jest rosnąca. Co według teorii oczekiwań przewiduje rynek?',
    odpowiedzi: [
      'Spadek przyszłych stóp krótkoterminowych',
      'Wzrost przyszłych stóp krótkoterminowych',
      'Wzrost ryzyka kredytowego',
      'Brak zmian stóp',
    ],
    poprawna: 1,
    wyjasnienie:
      'Rosnąca krzywa oznacza stopy terminowe powyżej bieżących stóp spot, czyli oczekiwany wzrost stóp.',
  },
  {
    id: 23,
    typ: 'teoria',
    temat: 'Teoria',
    pytanie: 'Przy rosnącej krzywej dochodowości stopa terminowa f(1,2) jest:',
    odpowiedzi: ['Między s₁ a s₂', 'Niższa od s₁', 'Równa s₂', 'Wyższa od s₂'],
    poprawna: 3,
    wyjasnienie: '(1+s₂)² = (1+s₁)(1+f(1,2)); skoro s₁ < s₂, to f(1,2) > s₂.',
  },
  {
    id: 24,
    typ: 'teoria',
    temat: 'Teoria',
    pytanie: 'Czego NIE uwzględnia rentowność bieżąca (current yield)?',
    odpowiedzi: [
      'Ceny rynkowej, po której kupujemy obligację',
      'Zmiany ceny i reinwestycji kuponów',
      'Relacji kuponu do bieżącej ceny rynkowej',
      'Wysokości kuponu wypłacanego co roku',
    ],
    poprawna: 1,
    wyjasnienie: 'CY = kupon/cena; pomija zysk/stratę kapitałową i reinwestycję.',
  },
  {
    id: 25,
    typ: 'teoria',
    temat: 'Teoria',
    pytanie: 'Obligacja ma kupon wyższy niż stopy rynkowe dla wszystkich terminów. Jej cena jest:',
    odpowiedzi: [
      'Równa nominałowi',
      'Powyżej nominału (z premią)',
      'Poniżej nominału (z dyskontem)',
      'Nie da się określić',
    ],
    poprawna: 1,
    wyjasnienie:
      'Wyższe przepływy niż wymagana stopa → wartość bieżąca powyżej nominału (w wariancie 2: 1028,79).',
  },
  {
    id: 26,
    typ: 'teoria',
    temat: 'Teoria',
    pytanie: 'Dlaczego obligację kuponową wycenia się stopami spot dla każdego przepływu?',
    odpowiedzi: [
      'Bo tak wymaga definicja rentowności bieżącej (CY)',
      'Bo YTM obligacji jest zawsze równe stopie 3-letniej',
      'Bo kupony są wolne od ryzyka, a nominał nie jest',
      'Bo to portfel obligacji zerokuponowych; inna cena pozwala na arbitraż',
    ],
    poprawna: 3,
    wyjasnienie:
      'Każdy przepływ to osobna obligacja zerokuponowa; zasada braku arbitrażu wymusza wycenę stopami spot.',
  },
  {
    id: 27,
    typ: 'teoria',
    temat: 'Teoria',
    pytanie:
      'Przy teorii oczekiwań oczekiwana roczna stopa zwrotu z obligacji 3-letniej (horyzont 1 rok) jest:',
    odpowiedzi: [
      'Równa stopie spot 1-rocznej',
      'Równa stopie spot 3-letniej',
      'Równa stopie terminowej f(2,3)',
      'Równa YTM obligacji',
    ],
    poprawna: 0,
    wyjasnienie:
      'Wszystkie obligacje wolne od ryzyka dają w horyzoncie h oczekiwany zwrot s_h.',
  },
  {
    id: 28,
    typ: 'teoria',
    temat: 'Teoria',
    pytanie: 'Według teorii preferencji płynności stopy terminowe są:',
    odpowiedzi: [
      'Wyższe od oczekiwanych stóp spot o premię za termin',
      'Równe oczekiwanym przyszłym stopom spot w każdym okresie',
      'Niższe od oczekiwanych przyszłych stóp spot o premię',
      'Niezależne od oczekiwań, bo rynki są rozdzielone',
    ],
    poprawna: 0,
    wyjasnienie:
      'Inwestorzy żądają premii za dłuższe zaangażowanie, więc forward = oczekiwanie + premia.',
  },
  {
    id: 29,
    typ: 'teoria',
    temat: 'Teoria',
    pytanie: 'Czym jest ryzyko reinwestycji?',
    odpowiedzi: [
      'Ryzykiem spadku ceny obligacji przy wzroście stóp',
      'Ryzykiem, że emitent nie wypłaci kuponu w terminie',
      'Ryzykiem braku płynności rynku przy sprzedaży kuponów',
      'Niepewnością stopy, po której zainwestujemy kupony',
    ],
    poprawna: 3,
    wyjasnienie:
      'Dotyczy przyszłych przepływów reinwestowanych po nieznanych stopach; spadek ceny to ryzyko cenowe.',
  },
  {
    id: 30,
    typ: 'teoria',
    temat: 'Teoria',
    pytanie: 'Jak poprawnie annualizować całkowitą stopę zwrotu dla horyzontu h lat?',
    odpowiedzi: [
      '(W_h / P₀ − 1) / h',
      '(W_h / P₀)^(1/h) − 1',
      'W_h / P₀ − 1',
      '(W_h − P₀) / h',
    ],
    poprawna: 1,
    wyjasnienie: 'Przy kapitalizacji rocznej używamy średniej geometrycznej.',
  },
];

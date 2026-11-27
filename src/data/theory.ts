import { TheoryTopic } from '../types';

export const THEORY_TOPICS: readonly TheoryTopic[] = [
  {
    id: 1,
    title: 'Obligacje – podstawy',
    subtitle: 'Instrumenty zerokuponowe i kuponowe, ryzyko oraz wartość pieniądza w czasie',
    relatedParts: 'Podstawy do 4.1–4.4',
    points: [
      'Obligacja zerokuponowa (dyskontowa) vs kuponowa: przepływy pieniężne, nominał, kupon, termin wykupu.',
      'Obligacje wolne od ryzyka kredytowego (skarbowe) – jedynym ryzykiem jest ryzyko stopy procentowej.',
      'Wartość pieniądza w czasie: dyskontowanie, kapitalizacja roczna.',
    ],
    keyTakeaway:
      'Obligacja zerokuponowa wypłaca wyłącznie nominał w dniu wykupu, a obligacja kuponowa dodatkowo okresowe odsetki (kupony).',
  },
  {
    id: 2,
    title: 'Stopy spot i krzywa dochodowości',
    subtitle: 'Struktura terminowa stóp procentowych i kształty krzywej',
    relatedParts: 'Dane wejściowe 4.1–4.4',
    points: [
      'Stopa spot = YTM obligacji zerokuponowej o danym terminie.',
      'Krzywa dochodowości (struktura terminowa stóp): zależność stopy od terminu do wykupu.',
      'Kształty krzywej: rosnąca (normalna), płaska, odwrócona. W zadaniu krzywa rosnąca (6%, 7%, 8%).',
    ],
    keyTakeaway:
      'Krzywa spot wyznacza punkt odniesienia dla wyceny każdego pojedynczego przepływu pieniężnego przypadającego w danym roku.',
  },
  {
    id: 3,
    title: 'Stopy terminowe (forward)',
    subtitle: 'Wyprowadzenie z warunku braku arbitrażu oraz łączenie stóp',
    relatedParts: 'Podpunkt 4.1',
    points: [
      'Definicja: stopa ustalona dziś na okres zaczynający się w przyszłości.',
      'Wyprowadzenie z krzywej spot na podstawie braku arbitrażu (inwestycja na 2 lata = inwestycja na rok + reinwestycja po stopie terminowej).',
      'Stopy terminowe roczne i wieloletnie (annualizowane), ich łączenie.',
      'Przy krzywej rosnącej stopy terminowe są wyższe od stóp spot.',
    ],
    keyTakeaway:
      'Dla rosnącej krzywej spot (s₁ < s₂ < s₃) zachodzi f(1,2) > s₂ oraz f(2,3) > s₃, a dwuletnia stopa f(1,3) jest średnią geometryczną f(1,2) i f(2,3).',
  },
  {
    id: 4,
    title: 'Teorie struktury terminowej stóp procentowych',
    subtitle: 'Teoria czystych oczekiwań na tle alternatywnych wyjaśnień rynku',
    relatedParts: 'Podpunkty 4.2, 4.3, 4.4',
    points: [
      'Teoria (czystych) oczekiwań – kluczowa w zadaniu: stopy terminowe są nieobciążonymi prognozami przyszłych stóp spot; oczekiwana stopa zwrotu z obligacji o różnych terminach w tym samym horyzoncie jest taka sama.',
      'Dla kontekstu: teoria preferencji płynności (premia za termin), teoria segmentacji rynku, teoria preferowanego habitatu. Pozwalają wyjaśnić, dlaczego w praktyce stopy terminowe mogą różnić się od oczekiwanych.',
      'Wniosek z teorii oczekiwań: rosnąca krzywa oznacza, że rynek oczekuje wzrostu stóp.',
    ],
    keyTakeaway:
      'W teorii czystych oczekiwań E(ₜsₙ) = f(t, t+n), a dowolna obligacja wolna od ryzyka przynosi oczekiwany zwrot równy s_h w horyzoncie h lat.',
  },
  {
    id: 5,
    title: 'Wycena obligacji',
    subtitle: 'Dyskontowanie stopami spot, wycena przyszła oraz efekt pull to par',
    relatedParts: 'Podpunkty 4.3, 4.4',
    points: [
      'Cena obligacji zerokuponowej z jej stopy spot.',
      'Cena obligacji kuponowej jako portfela obligacji zerokuponowych: każdy przepływ dyskontowany własną stopą spot (nie jedną YTM).',
      'Wycena w przyszłości: oczekiwana cena za t lat wyliczona z oczekiwanych stóp spot (= stóp terminowych).',
      'Relacja ceny do nominału: kupon wyższy niż stopy rynkowe → cena powyżej nominału (premia); w zadaniu cena ≈ 1028,79 > 1000.',
      '„Pull to par”: wraz ze zbliżaniem się wykupu cena zmierza do nominału.',
    ],
    keyTakeaway:
      'Zasada braku arbitrażu wymaga wyceny każdego przepływu kuponowego właściwą stopą spot; wycena jedną YTM służy tylko do opisu średniej rentowności.',
  },
  {
    id: 6,
    title: 'Miary rentowności',
    subtitle: 'Rentowność bieżąca (CY) vs rentowność do wykupu (YTM) vs zwrot z horyzontu',
    relatedParts: 'Podpunkt 4.4',
    points: [
      'Rentowność bieżąca (current yield) = kupon / cena; ignoruje zmianę ceny i reinwestycję.',
      'Rentowność do wykupu (YTM) – wewnętrzna stopa zwrotu przy trzymaniu do wykupu i założeniu reinwestycji kuponów po YTM; dla obligacji kuponowej to „średnia” stóp spot.',
      'Różnice między CY, YTM i faktyczną stopą zwrotu.',
    ],
    keyTakeaway:
      'W zadaniu (wariant 2): stopa kuponowa = 9,00%, rentowność bieżąca CY = 8,75%, YTM = 7,89%, a oczekiwany zwrot w horyzoncie 1 roku wynosi 6,00%.',
  },
  {
    id: 7,
    title: 'Całkowita stopa zwrotu (total return / horizon return)',
    subtitle: 'Składniki zwrotu, horyzont krótszy niż termin wykupu i annualizacja',
    relatedParts: 'Podpunkty 4.3, 4.4',
    points: [
      'Składniki: kupony + odsetki od reinwestycji kuponów + zmiana ceny (zysk/strata kapitałowa).',
      'Stopa zwrotu w horyzoncie krótszym niż termin wykupu: wymaga prognozy ceny na koniec horyzontu.',
      'Annualizacja stopy zwrotu dla horyzontu wieloletniego (średnia geometryczna).',
    ],
    keyTakeaway:
      'Przy horyzoncie wieloletnim annualizujemy geometrycznie: (W_h / P₀)^(1/h) − 1, nigdy arytmetycznie przez dzielenie przez h.',
  },
  {
    id: 8,
    title: 'Ryzyko stopy procentowej i reinwestycji',
    subtitle: 'Ryzyko cenowe vs ryzyko reinwestycji oraz rola duration',
    relatedParts: 'Kontekst egzaminacyjny',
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
    id: 9,
    title: 'Umiejętności rachunkowe sprawdzane w zadaniu',
    subtitle: 'Kompletna lista kroków wymaganych na egzaminie (wariant 2)',
    relatedParts: 'Podpunkty 4.1–4.4 i weryfikacja',
    points: [
      'Liczenie stóp terminowych z krzywej spot (4.1).',
      'Odczyt oczekiwanej krzywej za rok (4.2).',
      'Wycena zerokuponowych dziś i za rok, stopa zwrotu w horyzoncie 1 roku (4.3).',
      'Wycena obligacji kuponowej stopami spot, rentowność bieżąca, stopa zwrotu w horyzoncie 1 i 2 lat z reinwestycją kuponu i annualizacją (4.4).',
      'Weryfikacja wyników regułą „oczekiwany zwrot = stopa spot dla horyzontu”.',
    ],
    keyTakeaway:
      'Reguła TR_h = s_h jest najszybszym i najpewniejszym sprawdzianem poprawności obliczeń na egzaminie.',
  },
];

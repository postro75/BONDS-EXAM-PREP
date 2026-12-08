import { TheoryTopic } from '../types';

export const THEORY_TOPICS: readonly TheoryTopic[] = [
  {
    id: 1,
    title: 'Obligacje – podstawy',
    subtitle: 'Instrumenty zerokuponowe i kuponowe, ryzyko oraz wartość pieniądza w czasie',
    relatedParts: 'Zadanie wariant 2: podstawa do 4.1–4.4',
    points: [
      'Obligacja zerokuponowa (dyskontowa) vs kuponowa: przepływy pieniężne, nominał, kupon, termin wykupu.',
      'Obligacje skarbowe we własnej walucie traktuje się jako wolne od ryzyka kredytowego. Nie są jednak wolne od ryzyka: pozostaje ryzyko stopy procentowej (cenowe i reinwestycji), ryzyko inflacji i ryzyko płynności.',
      'Wartość pieniądza w czasie: dyskontowanie, kapitalizacja roczna.',
    ],
    derivation: {
      title: 'Przykład: wartość pieniądza w czasie',
      steps: [
        { text: 'Ile jest dziś warte 1000 zł płatne za 2 lata przy stopie 7% (kapitalizacja roczna)? To cena 2-letniej obligacji zerokuponowej:', tex: 'P_0 = \\dfrac{1000}{1{,}07^2} = \\dfrac{1000}{1{,}1449} = 873{,}44' },
        { text: 'Odwrotnie: 873,44 zł zainwestowane na 2 lata po 7% urośnie do 873,44 · 1,1449 = 1000 zł.' },
      ],
    },
    keyTakeaway:
      'Obligacja zerokuponowa wypłaca wyłącznie nominał w dniu wykupu, a obligacja kuponowa dodatkowo okresowe odsetki (kupony).',
  },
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
        { text: 'Odwrotnie, z ceny wyznaczamy stopę spot (YTM zerokuponu):', tex: 's_3 = \\left(\\dfrac{1000}{793{,}83}\\right)^{1/3} - 1 = 8{,}00\\%' },
      ],
    },
    keyTakeaway:
      'Krzywa spot wyznacza punkt odniesienia dla wyceny każdego pojedynczego przepływu pieniężnego przypadającego w danym roku.',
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
    title: 'Wycena obligacji',
    subtitle: 'Dyskontowanie stopami spot, wycena przyszła oraz efekt pull to par',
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
    id: 9,
    title: 'Umiejętności rachunkowe z tej zakładki',
    subtitle: 'Lista kroków na przykładzie zadania wariant 2',
    relatedParts: 'Zadanie wariant 2: 4.1–4.4',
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

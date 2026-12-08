import { PracticeExercise, PracticeSection } from './practiceSet';

/**
 * Zadania z egzaminów KNF na doradcę inwestycyjnego związane z immunizacją i duration.
 * Treść to własne streszczenie (nie cytat): arkusze KNF są chronione prawem autorskim,
 * dlatego przy każdym zadaniu jest link do oryginalnego PDF.
 * KNF nie publikuje kluczy odpowiedzi – rozwiązania są własne, przeliczone numerycznie.
 * Konwencja wypukłości: ΔP/P ≈ −D_Mod·Δy + ½·Conv·(Δy)².
 */

const KNF_2017_II =
  'https://www.knf.gov.pl/knf/pl/komponenty/img/Test_DI_II_etap_21_05_2017_59023.pdf';
const KNF_I_2024 = 'https://www.knf.gov.pl/knf/pl/komponenty/img/DI_I_etap_17_03_3024.pdf';
const KNF_I_2023 = 'https://www.knf.gov.pl/knf/pl/komponenty/img/2023_I_83224.DI_83224.pdf';
const KNF_I_2019 =
  'https://www.knf.gov.pl/knf/pl/komponenty/img/test_DI_I_etap_24_03_2019_65757.pdf';
const KNF_I_2016 =
  'https://www.knf.gov.pl/knf/pl/komponenty/img/test_DI_I_etap_23_10_2016_49212.pdf';
const KNF_I_2012_10 =
  'https://www.knf.gov.pl/knf/pl/komponenty/img/test_DI_I_etap_%2028_10_2012_32854.pdf';
const KNF_I_2012_03 = 'https://www.knf.gov.pl/knf/pl/komponenty/img/test_di_25_03_2012_31153.pdf';
const KNF_2026_I = 'https://www.knf.gov.pl/knf/pl/komponenty/img/I_DI_29_03_2026_98888.pdf';
const KNF_2025_II =
  'https://www.knf.gov.pl/knf/pl/komponenty/img/2025_06_22_DI_II_etap_94857.pdf';

export const KNF_SECTIONS: readonly PracticeSection[] = [
  'Immunizacja (II etap)',
  'Immunizacja (I etap, pytania testowe)',
  'Duration i stopa zwrotu w horyzoncie (I etap)',
  'Ryzyko cenowe a ryzyko reinwestycji (II etap)',
];

export const KNF_EXERCISES: readonly PracticeExercise[] = [
  {
    id: 'knf2017-4',
    check: { label: 'udział obligacji 4-letniej w portfelu (%)', value: 73.44, tol: 0.02 },
    section: 'Immunizacja (II etap)',
    title: 'KNF 2017 · Immunizacja zobowiązania portfelem z bonu i obligacji',
    statement:
      'Streszczenie: na rynku są tylko 4-letnia obligacja skarbowa (nominał 100 zł, kupon 5% rocznie) i 1-roczny bon skarbowy (nominał 100 zł), krzywa płaska 5%. a) Wyznacz cenę, duration Macaulaya i wypukłość obu instrumentów. b) Zbuduj portfel, którego wartość za 3 lata wyniesie 150 000 zł niezależnie od zmiany stóp. c) Podaj PV i BPV portfela. d) Jaki portfel o tej samej PV ma najmniejszą wrażliwość na stopy?',
    source: { label: 'II etap, 21.05.2017, zadanie 4 (s. 6)', url: KNF_2017_II },
    steps: [
      { text: 'a) Obligacja 4-letnia: przepływy 5, 5, 5, 105 przy $y = 5\\%$ (kupon = rentowność, więc cena al pari):' },
      {
        tex: 'P = 100{,}00, \\qquad D_{Mac} = \\dfrac{1}{P}\\sum_t \\dfrac{t \\cdot CF_t}{1{,}05^t} = 3{,}7232, \\qquad Conv = \\dfrac{1}{P}\\sum_t \\dfrac{t(t+1)\\,CF_t}{1{,}05^{t+2}} = 16{,}474',
      },
      {
        text: 'Bon 1-roczny (zerokuponowy):',
        tex: 'P = \\dfrac{100}{1{,}05} = 95{,}238, \\qquad D_{Mac} = 1, \\qquad Conv = \\dfrac{1 \\cdot 2}{1{,}05^2} = 1{,}814',
      },
      {
        text: 'b) Zobowiązanie to 150 000 zł za 3 lata, więc jego PV i duration:',
        tex: 'PV_L = \\dfrac{150\\,000}{1{,}05^3} = 129\\,575{,}64 \\text{ zł}, \\qquad D_L = 3',
      },
      {
        text: 'Warunek immunizacji: PV aktywów = PV zobowiązania i duration portfela = 3:',
        tex: 'w \\cdot 3{,}7232 + (1-w) \\cdot 1 = 3 \\;\\Rightarrow\\; w = \\dfrac{3-1}{3{,}7232-1} = 73{,}44\\%',
      },
      {
        text: 'Obligacje: $0{,}7344 \\cdot 129\\,575{,}64 = 95\\,162{,}57$ zł, czyli ok. 951,6 szt. Bony: 34 413,07 zł, czyli ok. 361,3 szt.',
      },
      {
        text: 'c) BPV portfela (zmiana wartości przy zmianie stóp o 1 p.b.):',
        tex: 'BPV = \\dfrac{D}{1+y} \\cdot PV \\cdot 0{,}0001 = \\dfrac{3}{1{,}05} \\cdot 129\\,575{,}64 \\cdot 0{,}0001 = 37{,}02 \\text{ zł}',
      },
      {
        text: 'd) Najmniejszą wrażliwość przy tej samej PV daje instrument o najkrótszym duration, czyli same bony:',
        tex: 'n = \\dfrac{129\\,575{,}64}{95{,}238} = 1360{,}5 \\text{ szt.}, \\qquad BPV = \\dfrac{1}{1{,}05} \\cdot 129\\,575{,}64 \\cdot 0{,}0001 = 12{,}34 \\text{ zł}',
      },
      {
        text: 'Kontrola: wypukłość portfela $0{,}7344 \\cdot 16{,}474 + 0{,}2656 \\cdot 1{,}814 = 12{,}58$ jest większa niż wypukłość zobowiązania $3 \\cdot 4 / 1{,}05^2 = 10{,}88$. Dlatego po natychmiastowym szoku ±100 p.b. wartość portfela za 3 lata wynosi ok. 150 013 zł, a przy ±200 p.b. ok. 150 050 zł, czyli zawsze co najmniej 150 000 zł.',
      },
      {
        text: 'To konstrukcja typu barbell: krótki (1 rok) i długi (4 lata) instrument wokół horyzontu 3 lat. Bulletem byłaby 3-letnia obligacja zerokuponowa, ale takiej obligacji tu nie ma.',
      },
    ],
    result:
      'Obligacja: P = 100, D_Mac = 3,7232, Conv = 16,474; bon: P = 95,238, D_Mac = 1, Conv = 1,814. Portfel: 73,44% obligacji (≈951,6 szt.) i 26,56% bonów (≈361,3 szt.), PV = 129 575,64 zł, BPV ≈ 37,02 zł. Najmniej wrażliwy: same bony (1360,5 szt., BPV ≈ 12,34 zł)',
  },
  {
    id: 'knfI2024-74',
    check: { label: 'udział obligacji 15-letnich (ułamek, 3 miejsca po przecinku)', value: 0.181, tol: 0.001 },
    section: 'Immunizacja (I etap, pytania testowe)',
    title: 'KNF 2024 · Renta odroczona immunizowana obligacjami zerokuponowymi 5- i 15-letnimi',
    statement:
      'Streszczenie: instytucja ma wypłacić 200 000 zł rocznie przez 5 lat, pierwsza płatność za 5 lat (t = 5, …, 9). Zobowiązanie immunizuje portfelem obligacji zerokuponowych 5- i 15-letnich, stopa 10% dla wszystkich. Jaki jest udział obligacji 15-letnich w wartości portfela? Warianty: 0,181 / 0,253 / 0,486 / 0,819.',
    source: { label: 'I etap, 17.03.2024, pytanie 74', url: KNF_I_2024 },
    steps: [
      {
        text: 'PV zobowiązania (płatności w latach 5–9):',
        tex: 'PV_L = 200\\,000 \\cdot \\sum_{t=5}^{9} 1{,}1^{-t} = 200\\,000 \\cdot 2{,}58916 = 517\\,831{,}67 \\text{ zł}',
      },
      {
        text: 'Duration zobowiązania:',
        tex: 'D_L = \\dfrac{\\sum_{t=5}^{9} t \\cdot 1{,}1^{-t}}{\\sum_{t=5}^{9} 1{,}1^{-t}} = \\dfrac{17{,}6325}{2{,}5892} = 6{,}8101',
      },
      {
        text: 'Warunek D portfela = D zobowiązania, obligacje zerokuponowe mają D równe terminowi:',
        tex: 'w_{15} = \\dfrac{6{,}8101 - 5}{15 - 5} = 0{,}181',
      },
      {
        text: 'To barbell: krótka i długa obligacja zerokuponowa wokół duration zobowiązania. Wariant 0,819 to udział obligacji 5-letnich.',
      },
    ],
    result: 'Odpowiedź A: 0,181 (18,1% w obligacjach 15-letnich, 81,9% w obligacjach 5-letnich)',
  },
  {
    id: 'knfI2023-50',
    check: { label: 'udział obligacji A (%)', value: 57.39, tol: 0.1 },
    section: 'Immunizacja (I etap, pytania testowe)',
    title: 'KNF 2023 · Wydatek za 2 lata: obligacja 3-letnia + roczna obligacja zerokuponowa',
    statement:
      'Streszczenie: spółka za 2 lata potrzebuje 1 000 000 zł. Dostępne są obligacja A (3 lata, kupon 10% rocznie) i roczna obligacja zerokuponowa B, obie o nominale 1000 zł, rentowność 8%. Jakie udziały A i B immunizują wydatek? Warianty: 70,73/29,27 · 57,47/42,53 · 19,85/80,15 · 42,53/57,47 (%).',
    source: { label: 'I etap, 16.04.2023, pytanie 50', url: KNF_I_2023 },
    steps: [
      {
        text: 'Obligacja A: przepływy 100, 100, 1100 przy 8%:',
        tex: 'P_A = 92{,}59 + 85{,}73 + 873{,}22 = 1051{,}54, \\qquad D_A = \\dfrac{1 \\cdot 92{,}59 + 2 \\cdot 85{,}73 + 3 \\cdot 873{,}22}{1051{,}54} = 2{,}742',
      },
      {
        text: 'Roczna obligacja zerokuponowa ma D_B = 1. Warunek D portfela = 2:',
        tex: 'w_A \\cdot 2{,}742 + (1 - w_A) \\cdot 1 = 2 \\;\\Rightarrow\\; w_A = \\dfrac{1}{1{,}742} = 57{,}4\\%, \\qquad w_B = 42{,}6\\%',
      },
      {
        text: 'Najbliższy wariant to 57,47% / 42,53% (różnica wynika z zaokrągleń). Wariant D to te same liczby zamienione miejscami.',
      },
    ],
    result: 'Odpowiedź B: w_A ≈ 57,5%, w_B ≈ 42,5% (dokładnie 57,39% / 42,61%)',
  },
  {
    id: 'knfI2016-72',
    check: { label: 'udział obligacji 5-letnich (ułamek, 4 miejsca po przecinku)', value: 0.7516, tol: 0.0005 },
    section: 'Immunizacja (I etap, pytania testowe)',
    title: 'KNF 2016 i 2019 · Świadczenie przez 10 lat, obligacje zerokuponowe 5- i 20-letnie',
    statement:
      'Streszczenie: fundusz emerytalny wypłaca 10 000 zł rocznie przez 10 lat, pierwsza płatność za 5 lat (t = 5, …, 14). Immunizuje to portfelem obligacji zerokuponowych 5- i 20-letnich, YTM 10% dla wszystkich. W 2016 pytano o udział obligacji 5-letnich (warianty 0,2472 / 0,6945 / 0,7258 / 0,7516), w 2019 o udział 20-letnich (0,1941 / 0,2484 / 0,3150 / 0,7516).',
    source: { label: 'I etap, 23.10.2016, pyt. 72 (to samo zadanie: I etap 24.03.2019, pyt. 8)', url: KNF_I_2016 },
    steps: [
      {
        text: 'PV i duration zobowiązania (płatności w latach 5–14):',
        tex: 'PV_L = 10\\,000 \\cdot \\sum_{t=5}^{14} 1{,}1^{-t} = 41\\,968{,}22 \\text{ zł}, \\qquad D_L = \\dfrac{36{,}6192}{4{,}1968} = 8{,}7255',
      },
      {
        tex: 'w_{20} = \\dfrac{8{,}7255 - 5}{20 - 5} = 0{,}2484, \\qquad w_5 = 1 - 0{,}2484 = 0{,}7516',
      },
      {
        text: 'W 2019 r. KNF podała jako wariant D liczbę 0,7516, czyli udział obligacji 5-letnich. To typowa pułapka: pytanie dotyczy obligacji 20-letnich.',
      },
    ],
    result: '2016: odpowiedź D (w₅ = 0,7516); 2019: odpowiedź B (w₂₀ = 0,2484)',
  },
  {
    id: 'knfI2012-94',
    check: { label: 'kwota w obligacjach 5-letnich (zł)', value: 22767, tol: 2 },
    section: 'Immunizacja (I etap, pytania testowe)',
    title: 'KNF 2012 · Kwota w obligacjach zerokuponowych 5-letnich',
    statement:
      'Streszczenie: fundusz wypłaca 10 000 zł rocznie przez 5 lat, pierwsza płatność za 5 lat. Immunizuje to obligacjami zerokuponowymi 5- i 20-letnimi, YTM 10%. Ile złotych należy zainwestować w obligacje 5-letnie? Warianty: 21 592 / 22 766 / 24 715 / 33 331 zł.',
    source: { label: 'I etap, 25.03.2012, pytanie 94', url: KNF_I_2012_03 },
    steps: [
      {
        tex: 'PV_L = 10\\,000 \\cdot \\sum_{t=5}^{9} 1{,}1^{-t} = 25\\,891{,}58 \\text{ zł}, \\qquad D_L = 6{,}8101',
      },
      {
        tex: 'w_{20} = \\dfrac{6{,}8101 - 5}{15} = 0{,}1207, \\qquad w_5 = 0{,}8793',
      },
      {
        tex: 'V_5 = 0{,}8793 \\cdot 25\\,891{,}58 = 22\\,767 \\text{ zł}',
      },
      {
        text: 'Zobowiązanie ma ten sam kształt co w zadaniu KNF 2024 (5 płatności od roku 5), więc D_L = 6,8101 jest takie samo. Zmienia się tylko długa noga: 20 lat zamiast 15.',
      },
    ],
    result: 'Odpowiedź B: ok. 22 766 zł (dokładnie 22 767 zł)',
  },
  {
    id: 'knfI2012-76',
    check: { label: 'udział obligacji zerokuponowych 5-letnich (%)', value: 27, tol: 0.5 },
    section: 'Immunizacja (I etap, pytania testowe)',
    title: 'KNF 2012 · Duration 8,65 z obligacji zerokuponowych 5- i 10-letnich',
    statement:
      'Streszczenie: portfel dłużny ma duration 8,65 roku. Zarządzający chce go zabezpieczyć środkami z emisji obligacji zerokuponowych 5- i 10-letnich. W jakiej proporcji? Warianty (5-letnie/10-letnie): 13/87 · 27/73 · 35/65 · 47/53 (%).',
    source: { label: 'I etap, 25.03.2012, pytanie 76', url: KNF_I_2012_03 },
    steps: [
      { tex: 'w_5 \\cdot 5 + (1 - w_5) \\cdot 10 = 8{,}65 \\;\\Rightarrow\\; w_5 = \\dfrac{10 - 8{,}65}{10 - 5} = 27\\%' },
      { text: 'Sprawdzenie: 0,27·5 + 0,73·10 = 8,65.' },
    ],
    result: 'Odpowiedź B: 27% w 5-letnich, 73% w 10-letnich',
  },
  {
    id: 'knfI2012-77',
    check: { label: 'udział depozytów 6-miesięcznych (%)', value: 30, tol: 0.5 },
    section: 'Immunizacja (I etap, pytania testowe)',
    title: 'KNF 2012 · Duration 0,85 z depozytów 6-miesięcznych i rocznych',
    statement:
      'Streszczenie: portfel dłużny ma duration 0,85 roku. Zabezpieczenie ma powstać z depozytów 6-miesięcznych i rocznych. W jakiej proporcji? Warianty (6M/12M): 23/77 · 30/70 · 46/54 · 70/30 (%).',
    source: { label: 'I etap, 28.10.2012, pytanie 77', url: KNF_I_2012_10 },
    steps: [
      { text: 'Depozyt to przepływ jednorazowy, więc jego duration równa się terminowi: 0,5 i 1 rok.' },
      { tex: 'w_{6M} \\cdot 0{,}5 + (1 - w_{6M}) \\cdot 1 = 0{,}85 \\;\\Rightarrow\\; w_{6M} = \\dfrac{1 - 0{,}85}{1 - 0{,}5} = 30\\%' },
      { text: 'Wariant 70/30 to te same liczby zamienione miejscami.' },
    ],
    result: 'Odpowiedź B: 30% depozytów 6-miesięcznych, 70% rocznych',
  },
  {
    id: 'knf2026-1',
    check: { label: 'duration nowego portfela (wariant z arkusza)', value: 2.61, tol: 0.01 },
    section: 'Duration i stopa zwrotu w horyzoncie (I etap)',
    title: 'KNF 2026 · Duration portfela po dokupieniu obligacji',
    statement:
      'Streszczenie: portfel funduszu ma duration 3 lata. Fundusz dokupuje 2-letnią obligację stałokuponową (kupon 8% płatny co pół roku, YTM 5%) w kwocie 10% wartości portfela sprzed zakupu oraz obligację zmiennokuponową (kupon ustalany co 6 miesięcy) w kwocie 10% wartości portfela po zakupie. Ile wynosi duration nowego portfela? Warianty: 2,79 / 2,81 / 2,61 / 2,49.',
    source: { label: 'I etap, 29.03.2026, pytanie 1', url: KNF_2026_I },
    steps: [
      {
        text: 'Obligacja stałokuponowa: 4 półroczne kupony po 4 zł, stopa na pół roku 2,5%:',
        tex: 'P = \\sum_{k=1}^{4} \\dfrac{4}{1{,}025^k} + \\dfrac{100}{1{,}025^4} = 105{,}64, \\qquad D = \\dfrac{1}{P}\\sum_{k=1}^{4} \\dfrac{k}{2} \\cdot \\dfrac{CF_k}{1{,}025^k} = 1{,}891 \\text{ roku}',
      },
      {
        text: 'Obligacja zmiennokuponowa ma duration równe w przybliżeniu czasowi do najbliższego ustalenia kuponu: ok. 0,5 roku (w uproszczeniu bywa przyjmowane 0).',
      },
      {
        text: 'Wagi: portfel 100, obligacja stała 10. Zmienna to 10% portfela po zakupie, więc $x = 0{,}1 \\cdot (110 + x)$, czyli $x = 12{,}22$. Razem 122,22.',
      },
      {
        tex: 'D_p = \\dfrac{100 \\cdot 3 + 10 \\cdot 1{,}891 + 12{,}22 \\cdot 0{,}5}{122{,}22} = 2{,}66 \\qquad \\left(\\text{przy } D_{zm} = 0: \\; 2{,}61\\right)',
      },
      {
        text: 'Z podanych wariantów najbliższy w obu ujęciach jest 2,61.',
      },
    ],
    result: 'Odpowiedź C: ok. 2,61 (dokładnie 2,61 przy D zmiennokuponowej = 0; 2,66 przy D = 0,5)',
  },
  {
    id: 'knf2026-57',
    check: { label: 'duration Macaulaya', value: 7.875, tol: 0.005 },
    section: 'Duration i stopa zwrotu w horyzoncie (I etap)',
    title: 'KNF 2026 · Duration z wrażliwości ceny',
    statement:
      'Streszczenie: obligacja z kuponem rocznym 5% kosztuje 1000 zł. Przy zmianie YTM o 40 p.b. jej cena zmienia się o ok. 30 zł (wypukłość pomijamy). Ile wynosi duration Macaulaya? Warianty: 6,15 / 7,88 / 8,75 / 9,05.',
    source: { label: 'I etap, 29.03.2026, pytanie 57', url: KNF_2026_I },
    steps: [
      { text: 'Cena 1000 zł przy kuponie 5% oznacza YTM = 5% (obligacja al pari).' },
      {
        tex: '\\Delta P \\approx -\\dfrac{D_{Mac}}{1+y} \\cdot \\Delta y \\cdot P \\;\\Rightarrow\\; 30 = \\dfrac{D_{Mac}}{1{,}05} \\cdot 0{,}004 \\cdot 1000',
      },
      { tex: 'D_{Mac} = \\dfrac{30 \\cdot 1{,}05}{4} = 7{,}875' },
    ],
    result: 'Odpowiedź B: D_Mac = 7,875 (D_Mod = 7,5)',
  },
  {
    id: 'knf2026-100',
    check: { label: 'roczna stopa zwrotu (%, 3 miejsca po przecinku)', value: -0.975, tol: 0.002 },
    section: 'Duration i stopa zwrotu w horyzoncie (I etap)',
    title: 'KNF 2026 · Stopa zwrotu z obligacji zerokuponowej sprzedanej przed wykupem',
    statement:
      'Streszczenie: inwestor kupuje 10-letnią obligację zerokuponową przy YTM −0,15% i sprzedaje ją po 6 latach, gdy 4-letnie obligacje zerokuponowe mają YTM 1,1%. Ile wynosi roczna stopa zwrotu? Warianty: 0,975% / −0,975% / −1,225% / −1,175%.',
    source: { label: 'I etap, 29.03.2026, pytanie 100', url: KNF_2026_I },
    steps: [
      {
        text: 'Ceny na 1 zł nominału:',
        tex: 'P_{\\text{kupna}} = \\dfrac{1}{(1 - 0{,}0015)^{10}} = 1{,}01512, \\qquad P_{\\text{sprzedaży}} = \\dfrac{1}{1{,}011^4} = 0{,}95718',
      },
      {
        tex: 'r = \\left(\\dfrac{0{,}95718}{1{,}01512}\\right)^{1/6} - 1 = -0{,}975\\%',
      },
      {
        text: 'Horyzont 6 lat jest krótszy niż duration 10 lat, więc dominuje ryzyko cenowe: wzrost stóp daje stratę. Przy horyzoncie równym duration (10 lat) inwestor dostałby dokładnie −0,15%.',
      },
    ],
    result: 'Odpowiedź B: −0,975% rocznie',
  },
  {
    id: 'knf2025-4',
    check: { label: 'cena przy YTM 9% (zł)', value: 918.56, tol: 0.02 },
    section: 'Ryzyko cenowe a ryzyko reinwestycji (II etap)',
    title: 'KNF 2025 · Horyzont krótszy i dłuższy niż duration',
    statement:
      'Streszczenie: 15-letnia obligacja, nominał 1000 zł, kupon 8% rocznie płatny co pół roku. 1) Cena przy YTM 9%. 2) Stopa zwrotu w horyzoncie 1 roku, jeśli YTM od razu spadnie do 6%, a kupony reinwestujemy po 5%. 3) Roczna stopa zwrotu przy trzymaniu do wykupu, jeśli przez pierwszy rok stopy wynoszą 9%, a potem 6%. 4) Jakie miary opisują ryzyko tej obligacji?',
    source: { label: 'II etap, 22.06.2025, zadanie 4', url: KNF_2025_II },
    steps: [
      {
        text: '1) 30 półrocznych kuponów po 40 zł, stopa 4,5% na pół roku:',
        tex: 'P_0 = \\sum_{k=1}^{30} \\dfrac{40}{1{,}045^k} + \\dfrac{1000}{1{,}045^{30}} = 918{,}56 \\text{ zł}, \\qquad D_{Mac} = 8{,}721, \\qquad D_{Mod} = \\dfrac{8{,}721}{1{,}045} = 8{,}345',
      },
      {
        text: '2) Po roku zostaje 28 półroczy, YTM 6% (3% na pół roku). Pierwszy kupon reinwestowany przez pół roku po 2,5%:',
        tex: 'P_1 = 1187{,}64, \\qquad V_1 = 1187{,}64 + 40 \\cdot 1{,}025 + 40 = 1268{,}64, \\qquad HPR = \\dfrac{1268{,}64}{918{,}56} - 1 = 38{,}11\\%',
      },
      {
        text: '3) Do wykupu: kupony z pierwszego roku rosną po 4,5% na pół roku, później po 3%. Wartość końcowa wszystkich przepływów to 2904,39 zł:',
        tex: 'r = 2 \\cdot \\left[\\left(\\dfrac{2904{,}39}{918{,}56}\\right)^{1/30} - 1\\right] = 7{,}82\\% \\;(\\text{efektywnie } 7{,}98\\%) < 9\\%',
      },
      {
        text: 'Wniosek: horyzont 1 rok jest dużo krótszy od duration (8,7 roku), więc dominuje zysk cenowy. Horyzont 15 lat jest dłuższy od duration, więc dominuje strata na reinwestycji kuponów.',
      },
      {
        text: 'Własne uzupełnienie (nie ma go w arkuszu): przy horyzoncie równym duration, 8,72 roku, i natychmiastowej zmianie YTM do 6% albo 12% zrealizowana stopa wynosi ok. 9,14% w obu przypadkach, czyli nie mniej niż 9%. Tak działa immunizacja z dodatnią wypukłością.',
      },
      {
        text: '4) Miary ryzyka: duration (Macaulaya i zmodyfikowane), wypukłość, BPV/DV01, a przy emitencie korporacyjnym także ryzyko kredytowe (spread).',
      },
    ],
    result:
      'P₀ = 918,56 zł, D_Mac = 8,721, D_Mod = 8,345; HPR (1 rok) = 38,11%; stopa do wykupu 7,82% nominalnie (7,98% efektywnie)',
  },
];

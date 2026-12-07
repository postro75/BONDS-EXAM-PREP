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
const KNF_2026_I = 'https://www.knf.gov.pl/knf/pl/komponenty/img/I_DI_29_03_2026_98888.pdf';
const KNF_2025_II =
  'https://www.knf.gov.pl/knf/pl/komponenty/img/2025_06_22_DI_II_etap_94857.pdf';

export const KNF_SECTIONS: readonly PracticeSection[] = [
  'Immunizacja (II etap)',
  'Duration i stopa zwrotu w horyzoncie (I etap)',
  'Ryzyko cenowe a ryzyko reinwestycji (II etap)',
];

export const KNF_EXERCISES: readonly PracticeExercise[] = [
  {
    id: 'knf2017-4',
    check: { label: 'udział obligacji 4-letniej w portfelu (%)', value: 73.44, tol: 0.02 },
    section: 'Immunizacja (II etap)',
    title: 'KNF 2017 · Immunizacja zobowiązania portfelem bon + obligacja',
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
        text: 'To konstrukcja typu barbell: krótki (1 rok) i długi (4 lata) instrument wokół horyzontu 3 lat. Bulletem byłby 3-letni zerokupon, ale tu go nie ma.',
      },
    ],
    result:
      'Obligacja: P = 100, D_Mac = 3,7232, Conv = 16,474; bon: P = 95,238, D_Mac = 1, Conv = 1,814. Portfel: 73,44% obligacji (≈951,6 szt.) i 26,56% bonów (≈361,3 szt.), PV = 129 575,64 zł, BPV ≈ 37,02 zł. Najmniej wrażliwy: same bony (1360,5 szt., BPV ≈ 12,34 zł)',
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
    title: 'KNF 2026 · Stopa zwrotu z zerokuponu sprzedanego przed wykupem',
    statement:
      'Streszczenie: inwestor kupuje 10-letnią obligację zerokuponową przy YTM −0,15% i sprzedaje ją po 6 latach, gdy 4-letnie zerokupony mają YTM 1,1%. Ile wynosi roczna stopa zwrotu? Warianty: 0,975% / −0,975% / −1,225% / −1,175%.',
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

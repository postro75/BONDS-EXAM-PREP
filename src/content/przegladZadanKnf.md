### Krótko o każdym zadaniu

| Zadanie | O czym jest | Teoria potrzebna do obliczeń |
|---|---|---|
| **1. Marzec 2004, zad. 2** | Krzywa rentowności „par”: stopy spot i forward, MD i wypukłość obligacji 7-letniej. Porównanie portfeli barbell (ABC: 7Y + 2Y) i bullet (XYZ: 4Y) w dwóch scenariuszach krzywej. | Bootstrapping, stopy forward, Macaulay/MD, convexity, duration portfela, stopa zwrotu w horyzoncie, roll-down |
| **2. Grudzień 2010, zad. 4** | Obligacja 10-letnia z kuponem 10% płatnym co pół roku. Cena, stopa zwrotu w horyzoncie 1 roku, stopa zrealizowana przy horyzoncie równym duration, horyzont optymalny. | Kapitalizacja półroczna, renta, reinwestycja kuponów, Macaulay, ryzyko ceny a ryzyko reinwestycji |
| **3. Maj 2011, zad. 4** | Spółka ma zobowiązania w latach 1–3 i ma je zabezpieczyć portfelem z bonu, obligacji 2Y i 5Y. | Kapitalizacja ciągła, czynniki dyskontowe, PV, duration i wypukłość zobowiązań, warunki Redingtona |
| **4. Grudzień 2011, zad. 4** | Obligacje w EUR: stopy zerokuponowe, wypukłość, rentowność sprzedaży przy zerowej stopie zwrotu. Porównanie z obligacją w USD. Opcja put i OAS. | Bootstrapping, convexity, stopa zwrotu w horyzoncie, przeliczenie stopy zwrotu na walutę inwestora, spread, OAS, opcja wbudowana |

### Co je łączy

1. **Wycena to dyskontowanie przepływów.** Każde zadanie zaczyna się od policzenia ceny, czyli PV kuponów i nominału.
2. **Duration jest centralnym pojęciem.** Pojawia się wszędzie: do liczenia MD, do budowy portfela o zadanym duration (zad. 1 i 3), do horyzontu inwestycyjnego (zad. 2) i do przybliżonej zmiany ceny (zad. 4).
3. **Wypukłość jako drugi poziom analizy.** Służy do porównania barbell z bullet (zad. 1), do warunku Redingtona (zad. 3) i do wskazania obligacji o największej wypukłości (zad. 4).
4. **Stopa zwrotu w horyzoncie.** Wartość końcowa to kupony z reinwestycją plus cena w horyzoncie. Pojawia się w zad. 1 (pkt 5 i 7), w zad. 2 (wszystkie punkty) i w zad. 4 (pkt 1.1 i 1.2). To najczęściej powtarzający się schemat obliczeń.
5. **Ryzyko ceny i ryzyko reinwestycji działają przeciwnie.** Gdy stopy rosną, cena spada, ale kupony reinwestuje się drożej. Ten mechanizm wyjaśnia zad. 2, zad. 3 i interpretację w zad. 1.
6. **Każde ma część opisową** (20–40% punktów): interpretacja, uzasadnienie, dyskusja. Samo liczenie nie wystarczy do zaliczenia (minimum 51 pkt).

### Co je wyróżnia

- **Zad. 1** to jedyne zadanie, które wymaga **scenariuszy krzywej**: równoległego przesunięcia po zakupie i wystromienia przed zakupem. Tylko tu ważny jest **roll-down**. Ma najwięcej podpunktów (8) i najszerszy zakres teorii.
- **Zad. 2** to jedna obligacja, ale z **kapitalizacją półroczną**. Problemem są tu konwencje (stopa roczna nominalna czy efektywna), a nie złożoność.
- **Zad. 3** jest jedynym zadaniem **ALM / immunizacji** i jedynym z **kapitalizacją ciągłą** ($DF_t=e^{-z_t t}$). Instrumenty są trzy, a warunki dwa, więc istnieje cała rodzina portfeli i trzeba wybrać spośród nich.
- **Zad. 4** wychodzi poza rynek krajowy: dochodzi **waluta** (stopa zwrotu w EUR z inwestycji w USD) i **obligacja z opcją** (OAS, wpływ zmienności). Jako jedyne dotyczy ryzyka kredytowego i opcji.

### Gdzie są trudniejsze elementy

#### Zad. 1, marzec 2004 (najtrudniejsze w całości)

- **Pkt 5:** trzeba przyjąć założenia, których treść nie podaje. Po 2 latach obligację wycenia się rentownością dla **pozostałego** terminu (7Y staje się 5Y, 4Y staje się 2Y), a kupon reinwestuje się po stopie z nowej krzywej. Łatwo przez pomyłkę wycenić obligację rentownością pierwotnego terminu (to wariant „bez roll-down”).
- **Pkt 6:** pułapka interpretacyjna. ABC wygrywa dzięki **wyższemu średniemu kuponowi**, a nie większej wypukłości, bo ceny w horyzoncie wynoszą 100.
- **Pkt 7:** zakup po nowych cenach (różnych od 100) i zysk kapitałowy z roll-down na stromej krzywej. To najbardziej pracochłonny punkt (25 pkt).

#### Zad. 2, grudzień 2010

- **Pkt 1.3:** treść **nie podaje stopy reinwestycji**. Trzeba przyjąć i nazwać założenie (bieżąca YTM).
- **Pkt 1.4:** słowo „optymalny” jest niejednoznaczne. W tym zadaniu oznacza **horyzont immunizujący**, a nie maksymalizujący zwrot. Wychodzi 6,90 roku, a nie 6,77 (duration), bo zmiana stóp jest duża (200 p.b.) i następuje po roku. Wyjaśnienie tej różnicy to sedno punktu.

#### Zad. 3, maj 2011

- Łatwo przeoczyć kapitalizację ciągłą. Policzenie jej jak rocznej psuje wszystkie wyniki.
- Trzeba policzyć duration i wypukłość **zobowiązań**, nie tylko aktywów.
- Należy sprawdzić wszystkie pary instrumentów. Tylko para bon + 5Y spełnia $C_A \ge C_L$, a para 2Y + 5Y wymaga krótkiej sprzedaży.
- **Pkt 1.2** (40 pkt): dyskusja rodziny portfeli i ograniczeń immunizacji (przesunięcia nierównoległe, konieczność rebalansowania).

#### Zad. 4, grudzień 2011

- **Pkt 1.2:** kierunek kursu. Inwestor liczy w EUR, a kotowanie to USD za EUR, więc mnoży się przez $S_0/S_1$. Pomyłka w kierunku odwraca wynik.
- **Pkt 1.3:** dane w treści są nietypowe. OAS (145 p.b.) jest **większy** od zwykłego spreadu (95 p.b.), czyli „koszt opcji” wychodzi ujemny. Dla obligacji z putem to logiczne: opcja należy do inwestora, więc jest dla niego korzyścią. Trzeba to poprawnie zinterpretować, a nie tylko odjąć liczby.

### Sugerowana kolejność nauki

1. **Zad. 2:** jedna obligacja, a uczy ceny, stopy zwrotu w horyzoncie i duration.
2. **Zad. 4, pkt 1.1:** bootstrapping i wypukłość na małych danych.
3. **Zad. 1:** wszystko razem plus scenariusze krzywej.
4. **Zad. 3:** immunizacja jako zastosowanie duration i wypukłości.
5. **Zad. 4, pkt 1.2–1.3:** waluta i opcje jako temat osobny.

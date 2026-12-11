# 1. Egzamin II etap, marzec 2004 – Zadanie 2

## A. Treść zadania

Zadanie 2

*(Za całe zadanie można otrzymać: od 0 do 100 pkt; minimalna liczba punktów zaliczająca zadanie: 51 pkt).*

Dla rynku obligacji skarbowych podane są następujące dane dla obligacji o rocznych płatnościach kuponowych:

| lata do wykupu | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Stopa kuponowa | 5,00 | 5,50 | 6,00 | 6,50 | 7,00 | 7,50 | 8,00 | 8,50 | 9,00 | 9,50 |
| YTM | 5,00% | 5,50% | 6,00% | 6,50% | 7,00% | 7,50% | 8,00% | 8,50% | 9,00% | 9,50% |
| Stopa spot | 5,00% | 5,51% | 6,04% | 6,59% | | 7,75% | 8,37% | 9,05% | 9,78% | 10,59% |
| stopa forward jednoroczna | 5,00% | 6,03% | 7,10% | 8,24% | | 10,76% | 12,22% | 13,88% | 15,81% | 18,13% |
| Czas trwania (Duration) | 1,00 | 1,95 | 2,83 | 3,65 | 4,39 | 5,05 | | 6,12 | 6,53 | 6,88 |
| Zmodyfikowany czas trwania (Modified Duration) | 0,95 | 1,85 | 2,67 | 3,43 | 4,10 | 4,69 | | 5,64 | 6,00 | 6,28 |

W każdym punkcie pokaż obliczenia.

1. Oblicz pięcioletnią stopę spot. (od 0 do 5 pkt)
2. Oblicz roczną stopę forward zaczynającą się za cztery lata, oraz dwuletnią stopę forward zaczynającą się za cztery lata. (od 0 do 8 pkt)
3. Oblicz zmodyfikowany czas trwania (ang. modified duration) dla obligacji siedmioletniej. (od 0 do 5 pkt)
4. Oblicz wypukłość (ang. convexity) dla obligacji siedmioletniej. (od 0 do 7 pkt)
5. Oblicz roczną stopę zwrotu portfela ABC obligacji składającego się w 46,3% z obligacji siedmioletniej i w 53,7% z obligacji dwuletniej, oraz drugiego portfela XYZ składającego się w całości z obligacji czteroletnich, zakupionych i utrzymywanych dokładnie przez dwa lata, gdy krzywa dochodowości opisywana w powyższej tabeli przez stopę YTM, ulegnie równoległemu przesunięciu o 100 punktów bazowych w górę <u>tuż po zbudowaniu portfeli</u> i następnie pozostanie na tym poziomie przez dalszy okres inwestycji.(od 0 do 20 pkt)
6. Wskaż czynniki różnicujące oraz czynniki upodabniające portfele ABC i XYZ i scharakteryzuj ich wpływ na stopę zwrotu. (od 0 do 20 pkt)
7. Oblicz roczną stopę zwrotu portfela ABC obligacji składającego się w 46,3% z obligacji siedmioletniej i w 53,7% z obligacji dwuletniej, oraz drugiego portfela XYZ składającego się w całości z obligacji czteroletnich, zakupionych i utrzymywanych dokładnie przez dwa lata. Załóż, że krzywa dochodowości opisywana w powyższej tabeli przez stopę YTM ulegnie wystromieniu, <u>tuż przed zbudowaniem tych portfeli</u>, w taki sposób, że gdybyśmy przyjęli, że krzywą dochodowości opisywaną przez stopę YTM można opisać funkcją, funkcja ta miałaby następujący opis y=x+2; gdzie y=YTM dla danego x, zaś x= czas życia w latach danej obligacji. Następnie krzywa dochodowości pozostanie na tym poziomie przez cały okres inwestycji. (od 0 do 25 pkt)
8. Zinterpretuj uzyskane wyniki pod kątem porównania wyników uzyskanych na portfelu XYZ w punkcie 5 oraz uzyskanych na portfelu XYZ w punkcie 7. (od 0 do 10 pkt)

## B. Rozwiązanie


> Konwencja: kapitalizacja roczna, kupony roczne, nominał $N=100$. Ponieważ stopa kuponowa = YTM, każda obligacja z tabeli kosztuje dziś 100 (krzywa YTM jest krzywą rentowności „par”).

### 1. Pięcioletnia stopa spot (5 pkt)

Obligacja 5-letnia: kupon $C=7$, cena $P=100$. Kupony z lat 1–4 dyskontujemy znanymi stopami spot, a $s_5$ jest jedyną niewiadomą:

$$100=\frac{7}{1{,}05}+\frac{7}{1{,}0551^{2}}+\frac{7}{1{,}0604^{3}}+\frac{7}{1{,}0659^{4}}+\frac{107}{(1+s_5)^{5}}$$

Wartość bieżąca kuponów z lat 1–4:

$$\sum_{t=1}^{4}\frac{7}{(1+s_t)^t}=6{,}6667+6{,}2880+5{,}8707+5{,}4229=24{,}2482$$

Stąd:

$$(1+s_5)^5=\frac{107}{100-24{,}2482}=\frac{107}{75{,}7518}=1{,}41251$$

$$\boxed{s_5=1{,}41251^{1/5}-1=7{,}15\%}$$

(Bootstrapping bez zaokrągleń daje $7{,}1516\%$ – ten sam wynik.)

### 2. Stopy forward zaczynające się za 4 lata (8 pkt)

Roczna forward od roku 4 do 5 (wartość brakująca w wierszu „stopa forward jednoroczna”, kolumna 5):

$$f_{4,5}=\frac{(1+s_5)^5}{(1+s_4)^4}-1=\frac{1{,}41251}{1{,}0659^{4}}-1=\frac{1{,}41251}{1{,}29082}-1\ \Rightarrow\ \boxed{f_{4,5}=9{,}43\%}$$

Dwuletnia forward od roku 4 do 6 (w skali roku):

$$f_{4,6}=\left[\frac{(1+s_6)^6}{(1+s_4)^4}\right]^{1/2}-1=\left(\frac{1{,}0775^{6}}{1{,}0659^{4}}\right)^{1/2}-1=\left(\frac{1{,}56496}{1{,}29082}\right)^{1/2}-1\ \Rightarrow\ \boxed{f_{4,6}=10{,}11\%}$$

Kontrola:

$$f_{5,6}=\frac{1{,}56496}{1{,}41251}-1=10{,}79\%,\qquad \sqrt{1{,}0943\cdot1{,}1079}-1=10{,}11\%\ \checkmark$$

(W tabeli $f_{5,6}=10{,}76\%$ – różnica wynika z zaokrągleń $s_5$.)

### 3. Zmodyfikowany czas trwania obligacji 7-letniej (5 pkt)

Kupon $C=8$, $y=8\%$, $P=100$. Duration Macaulaya:

$$D=\frac{1}{P}\sum_{t=1}^{7}t\cdot\frac{CF_t}{(1+y)^t}$$

| $t$ | $CF_t$ | $PV_t=CF_t/1{,}08^t$ | $t\cdot PV_t$ |
|---|---|---|---|
| 1 | 8 | 7,4074 | 7,4074 |
| 2 | 8 | 6,8587 | 13,7174 |
| 3 | 8 | 6,3507 | 19,0520 |
| 4 | 8 | 5,8802 | 23,5210 |
| 5 | 8 | 5,4447 | 27,2233 |
| 6 | 8 | 5,0414 | 30,2481 |
| 7 | 108 | 63,0170 | 441,1187 |
| $\Sigma$ | | 100,0000 | 562,2880 |

$$D=\frac{562{,}2880}{100}=5{,}62\ \text{roku},\qquad \boxed{MD=\frac{D}{1+y}=\frac{5{,}6229}{1{,}08}=5{,}21}$$

### 4. Wypukłość obligacji 7-letniej (7 pkt)

$$CX=\frac{1}{P\,(1+y)^2}\sum_{t=1}^{7}t(t+1)\frac{CF_t}{(1+y)^t}=\frac{4153{,}8}{100\cdot1{,}08^{2}}=\frac{4153{,}8}{116{,}64}\ \Rightarrow\ \boxed{CX=35{,}61}$$

(Jeśli stosuje się konwencję z $\tfrac12$ we wzorze $\frac{\Delta P}{P}\approx-MD\,\Delta y+\tfrac12 CX(\Delta y)^2$, podaje się też $CX/2=17{,}81$.)

### 5. Stopa zwrotu ABC vs XYZ przy równoległym przesunięciu +100 p.b. tuż po zakupie (20 pkt)

**Założenia:** portfele kupione po 100 (przed szokiem); horyzont 2 lata; krzywa YTM rośnie o 1 p.p. dla wszystkich terminów i tak zostaje; kupon z roku 1 reinwestowany na rok po 1-rocznej stopie z nowej krzywej ($5\%+1\%=6\%$); po 2 latach obligację wyceniamy YTM z nowej krzywej dla **pozostałego** terminu do wykupu.

Czas trwania portfeli:

$$D_{ABC}=0{,}463\cdot5{,}62+0{,}537\cdot1{,}95=3{,}65=D_{XYZ}$$

Portfele mają to samo duration (barbell vs bullet). Wartość obligacji po 2 latach:

$$W_2=C\,(1+r_1)+C+P_2$$

- Obligacja 7-letnia: po 2 latach zostaje jej 5 lat, $y=7\%+1\%=8\%=$ kupon, więc $P_2=100$:
$$W_2^{(7)}=8\cdot1{,}06+8+100=116{,}48$$

- Obligacja 2-letnia (wygasa po 2 latach):
$$W_2^{(2)}=5{,}5\cdot1{,}06+105{,}5=111{,}33$$

- Obligacja 4-letnia: zostają 2 lata, $y=5{,}5\%+1\%=6{,}5\%=$ kupon, więc $P_2=100$:
$$W_2^{(4)}=6{,}5\cdot1{,}06+6{,}5+100=113{,}39$$

Roczne stopy zwrotu:

$$W_{ABC}=0{,}463\cdot116{,}48+0{,}537\cdot111{,}33=113{,}714\ \Rightarrow\ r_{ABC}=\left(\frac{113{,}714}{100}\right)^{1/2}-1=\boxed{6{,}64\%}$$

$$r_{XYZ}=\left(\frac{113{,}39}{100}\right)^{1/2}-1=\boxed{6{,}48\%}$$

ABC wygrywa o ok. 0,15 p.p. rocznie.

*Wariant alternatywny (analiza wrażliwości):* bez roll-down, przy stałej YTM każdej obligacji + 1 p.p., uzyskuje się $r_{ABC}=5{,}79\%$ i $r_{XYZ}=5{,}64\%$. Nie jest to rozwiązanie scenariusza głównego.

### 6. Czynniki różnicujące i upodabniające ABC i XYZ (20 pkt)

**Upodabniające:**

- to samo duration ($\approx3{,}65$), czyli taka sama wrażliwość na małe, równoległe zmiany stóp;
- ta sama klasa instrumentów (obligacje skarbowe, brak ryzyka kredytowego), ten sam horyzont i ta sama wartość początkowa.

**Różnicujące:**

- **wypukłość:** barbell (ABC) ma większą wypukłość niż bullet (XYZ) przy tym samym duration, więc przy dużych równoległych zmianach stóp (w obie strony) ABC zyskuje relatywnie więcej albo traci mniej. Liczbowo (wzór na wypukłość jak w pkt 4, wypukłość portfela = średnia ważona udziałami): $CX_2=5{,}20$ (obligacja 2-letnia, $y=5{,}5\%$), $CX_4=15{,}58$ (obligacja 4-letnia, $y=6{,}5\%$), więc $CX_{ABC}=0{,}463\cdot35{,}61+0{,}537\cdot5{,}20=19{,}28>CX_{XYZ}=15{,}58$;
- **rozkład przepływów i ryzyko reinwestycji:** ABC ma przepływy na krańcach (obligacja 2-letnia zapada po 2 latach, obligację 7-letnią trzeba sprzedać przed terminem), XYZ w środku; ABC jest bardziej narażony na ryzyko ceny sprzedaży obligacji 7-letniej;
- **ryzyko zmiany kształtu krzywej:** ABC zależy od krótkiego i długiego końca krzywej, XYZ od jej środka, więc wzrost nachylenia i spłaszczenie działają na nie inaczej;
- **dochód z kuponów i roll-down:** różne kupony (8% i 5,5% vs 6,5%) i różny efekt zjazdu po krzywej.

**Wpływ na stopę zwrotu:** w pkt 5 ceny sprzedaży obu portfeli po 2 latach wynoszą 100, więc o wyniku decydują wyłącznie kupony i ich reinwestycja. Przewagę ABC daje **wyższy średni kupon**: $0{,}463\cdot8\%+0{,}537\cdot5{,}5\%=6{,}66\%$ wobec $6{,}50\%$ dla XYZ, a nie większa wypukłość (przewaga ABC, 0,15 p.p., jest nawet nieco mniejsza niż bez zmiany krzywej, 0,17 p.p.). Wypukłość ma znaczenie, gdy cena w horyzoncie odbiega od nominału. Przy zmianie kształtu krzywej (pkt 7) decyduje położenie przepływów na krzywej i roll-down.

### 7. Wzrost nachylenia krzywej tuż przed zbudowaniem portfeli: $y=x+2$ (25 pkt)

Nowa krzywa: $y(x)=(x+2)\%$, czyli $y_1=3\%,\ y_2=4\%,\ y_4=6\%,\ y_5=7\%,\ y_7=9\%$. Portfele kupujemy **po nowych cenach**, horyzont 2 lata, kupon reinwestujemy po $3\%$.

Ceny zakupu:

$$P_0^{(7)}=\sum_{t=1}^{7}\frac{8}{1{,}09^t}+\frac{100}{1{,}09^7}=94{,}967$$

$$P_0^{(2)}=\frac{5{,}5}{1{,}04}+\frac{105{,}5}{1{,}04^2}=102{,}829$$

$$P_0^{(4)}=\sum_{t=1}^{4}\frac{6{,}5}{1{,}06^t}+\frac{100}{1{,}06^4}=101{,}733$$

Wartości po 2 latach (wycena na tej samej krzywej):

$$W_2^{(7)}=8\cdot1{,}03+8+\underbrace{P(5\text{ l.},\,7\%)}_{104{,}100}=120{,}340\ \Rightarrow\ r^{(7)}=\left(\frac{120{,}340}{94{,}967}\right)^{1/2}-1=12{,}57\%$$

$$W_2^{(2)}=5{,}5\cdot1{,}03+105{,}5=111{,}165\ \Rightarrow\ r^{(2)}=\left(\frac{111{,}165}{102{,}829}\right)^{1/2}-1=3{,}97\%$$

$$W_2^{(4)}=6{,}5\cdot1{,}03+6{,}5+\underbrace{P(2\text{ l.},\,4\%)}_{104{,}715}=117{,}910\ \Rightarrow\ r^{(4)}=\left(\frac{117{,}910}{101{,}733}\right)^{1/2}-1=7{,}66\%$$

Portfele (wagi wartościowe 46,3% / 53,7%):

$$1+R_{ABC}=0{,}463\cdot\frac{120{,}340}{94{,}967}+0{,}537\cdot\frac{111{,}165}{102{,}829}=0{,}463\cdot1{,}26718+0{,}537\cdot1{,}08107=1{,}16723$$

$$r_{ABC}=1{,}16723^{1/2}-1=\boxed{8{,}04\%},\qquad r_{XYZ}=\boxed{7{,}66\%}$$

Duration przy nowej krzywej: $D_{ABC}\approx0{,}463\cdot5{,}58+0{,}537\cdot1{,}95=3{,}63$, $D_{XYZ}\approx3{,}65$ – nadal praktycznie równe.

### 8. Interpretacja: XYZ w pkt 5 vs pkt 7 (10 pkt)

- XYZ w pkt 5: $6{,}48\%$, w pkt 7: $7{,}66\%$.
- W pkt 5 wzrost rentowności następuje **po** zakupie i obniża bieżącą wycenę. Jednak po dwóch latach YTM dla pozostałych terminów odpowiada kuponom, więc ceny sprzedaży wynoszą 100. O wyniku decydują kupony, reinwestycja i przyjęta ścieżka krzywej.
- W pkt 7 krzywa zmienia się **przed** zakupem. Inwestor kupuje obligację 4-letnią już przy YTM 6% (cena 101,73), a przez 2 lata obligacja „zjeżdża” po stromej krzywej z 6% do 4% (jako obligacja 2-letnia), co daje duży zysk kapitałowy (roll-down). Niska stopa reinwestycji (3%) ma tu niewielkie znaczenie.
- Wniosek: o stopie zwrotu decyduje nie tylko poziom stóp, ale też moment zmiany względem zakupu i **kształt** krzywej. Stroma krzywa, która nie zmienia się w okresie inwestycji, daje premię z roll-down. Portfel z wyższym średnim kuponem i ekspozycją na długi koniec krzywej (ABC) wypadł lepiej od XYZ w obu scenariuszach.

## C. Instrukcja rozwiązania krok po kroku (wzory)



### Oznaczenia

| Symbol | Znaczenie |
|---|---|
| $C$ | kupon roczny (w zł na 100 nominału) |
| $N$ | nominał (100) |
| $P$ | cena obligacji |
| $y$ | rentowność do wykupu (YTM) |
| $s_t$ | stopa spot (zerokuponowa) dla terminu $t$ lat |
| $f_{a,b}$ | stopa forward od roku $a$ do roku $b$ (w skali roku) |
| $CF_t$ | przepływ pieniężny w roku $t$ |
| $D$, $MD$, $CX$ | duration Macaulaya, zmodyfikowane duration, wypukłość |

### Wzory podstawowe

Cena obligacji jako suma zdyskontowanych przepływów – dyskontowanie jedną stopą (YTM):

$$P=\sum_{t=1}^{n}\frac{CF_t}{(1+y)^t},\qquad CF_t=C\ \ (t<n),\quad CF_n=C+N \tag{1}$$

To samo, ale każdy przepływ dyskontujemy „swoją” stopą spot:

$$P=\sum_{t=1}^{n}\frac{CF_t}{(1+s_t)^t} \tag{2}$$

---

### Pytanie 1 – stopa spot 5-letnia (bootstrapping)

**Idea:** znamy cenę obligacji 5-letniej (100, bo kupon = YTM) i stopy spot dla lat 1–4. Jedyną niewiadomą we wzorze (2) jest $s_5$.

**Krok 1.** Zapisz wzór (2) dla obligacji 5-letniej ($C=7$):

$$100=\frac{7}{1{,}05}+\frac{7}{1{,}0551^2}+\frac{7}{1{,}0604^3}+\frac{7}{1{,}0659^4}+\frac{107}{(1+s_5)^5} \tag{3}$$

**Krok 2.** Policz sumę pierwszych czterech składników: $6{,}6667+6{,}2880+5{,}8707+5{,}4229=24{,}2482$.

**Krok 3.** Przekształć wzór (3), aby wyznaczyć $s_5$:

$$s_5=\left(\frac{C+N}{P-\sum_{t=1}^{4}\frac{C}{(1+s_t)^t}}\right)^{1/5}-1=\left(\frac{107}{75{,}7518}\right)^{1/5}-1=7{,}15\% \tag{4}$$

### Pytanie 2 – stopy forward

**Idea (brak arbitrażu):** inwestycja na 5 lat po stopie spot musi dać to samo, co inwestycja na 4 lata, a potem na rok po stopie forward.

$$(1+s_4)^4\,(1+f_{4,5})=(1+s_5)^5\ \Rightarrow\ f_{4,5}=\frac{(1+s_5)^5}{(1+s_4)^4}-1 \tag{5}$$

Podstawienie: $f_{4,5}=1{,}41251/1{,}29082-1=9{,}43\%$.

Dla forward dwuletniej (od roku 4 do 6) – wynik podajemy w skali roku, stąd pierwiastek drugiego stopnia:

$$f_{4,6}=\left[\frac{(1+s_6)^6}{(1+s_4)^4}\right]^{1/2}-1 \tag{6}$$

Podstawienie: $f_{4,6}=(1{,}56496/1{,}29082)^{1/2}-1=10{,}11\%$.

**Sprawdzenie:** $(1+f_{4,6})^2=(1+f_{4,5})(1+f_{5,6})$.

### Pytanie 3 – zmodyfikowany czas trwania (7 lat)

**Krok 1.** Duration Macaulaya = średni czas otrzymania przepływów, ważony udziałem ich wartości bieżącej w cenie:

$$D=\frac{1}{P}\sum_{t=1}^{n}t\cdot\frac{CF_t}{(1+y)^t} \tag{7}$$

**Krok 2.** Policz tabelkę: $t$, $CF_t$, $PV_t=CF_t/1{,}08^t$, $t\cdot PV_t$ (patrz część B). $\sum t\cdot PV_t=562{,}29$, $P=100$ → $D=5{,}62$.

**Krok 3.** Zmodyfikowane duration (procentowa zmiana ceny przy zmianie YTM o 1 p.p.):

$$MD=\frac{D}{1+y}=\frac{5{,}6229}{1{,}08}=5{,}21 \tag{8}$$

Interpretacja: wzrost YTM o 1 p.p. obniża cenę o ok. 5,21%:

$$\frac{\Delta P}{P}\approx-MD\cdot\Delta y \tag{9}$$

### Pytanie 4 – wypukłość (7 lat)

$$CX=\frac{1}{P\,(1+y)^2}\sum_{t=1}^{n}t(t+1)\frac{CF_t}{(1+y)^t} \tag{10}$$

Podstawienie: $\sum t(t+1)PV_t=4153{,}8$, $P(1+y)^2=116{,}64$ → $CX=35{,}61$.

Wypukłość poprawia przybliżenie (9):

$$\frac{\Delta P}{P}\approx-MD\cdot\Delta y+\tfrac12\,CX\,(\Delta y)^2 \tag{11}$$

### Pytanie 5 – stopa zwrotu portfeli przy równoległym przesunięciu +100 p.b.

**Krok 1. Ustal scenariusz:** kupujesz po 100; zaraz potem cała krzywa YTM rośnie o 1 p.p. i tak zostaje; trzymasz 2 lata.

**Krok 2. Wartość pojedynczej obligacji po 2 latach** = kupon z roku 1 reinwestowany przez rok + kupon z roku 2 + cena sprzedaży:

$$W_2=C(1+r_1)+C+P_2 \tag{12}$$

gdzie $r_1$ = 1-roczna stopa z nowej krzywej (6%), a $P_2$ = cena wg wzoru (1) dla **pozostałego** terminu, przy YTM z nowej krzywej dla tego terminu (np. obligacja 7-letnia po 2 latach to obligacja 5-letnia → YTM $7\%+1\%=8\%$). Gdy obligacja wygasa po 2 latach: $P_2=N$ (i nie ma reinwestycji drugiego kuponu).

**Krok 3. Wartość portfela** – wagi wartościowe $w_i$ (46,3% i 53,7%):

$$W_{\text{portf}}=\sum_i w_i\cdot\frac{W_{2,i}}{P_{0,i}}\cdot 100 \tag{13}$$

**Krok 4. Roczna stopa zwrotu** (średnia geometryczna z 2 lat):

$$r=\left(\frac{W_{\text{portf}}}{W_0}\right)^{1/2}-1 \tag{14}$$

Wyniki: ABC 6,64%, XYZ 6,48%.

**Krok 5. Sprawdź duration portfela** (dlaczego portfele są porównywalne):

$$D_{\text{portf}}=\sum_i w_i D_i=0{,}463\cdot5{,}62+0{,}537\cdot1{,}95=3{,}65=D_{4\text{ l.}} \tag{15}$$

### Pytanie 6 – co różni i co łączy portfele

Pytanie opisowe. Schemat odpowiedzi: (a) wspólne – to samo duration (15), ta sama wartość i horyzont; (b) różne – wypukłość (wzór 10: barbell ma większą), rozkład przepływów w czasie, ryzyko reinwestycji, wrażliwość na zmianę **kształtu** krzywej; (c) wpływ na stopę zwrotu – w pkt 5 ceny sprzedaży po 2 latach wynoszą 100, więc przewagę ABC daje wyższy średni kupon (6,66% wobec 6,50%), a nie wypukłość; wypukłość (wzór 11) ma znaczenie, gdy cena w horyzoncie odbiega od nominału.

### Pytanie 7 – wzrost nachylenia krzywej przed zakupem ($y=x+2$)

**Krok 1.** Nowa krzywa: $y(x)=(x+2)\%$, czyli 1 r. 3%, 2 l. 4%, 4 l. 6%, 5 l. 7%, 7 l. 9%.

**Krok 2.** Ceny zakupu liczysz wzorem (1) z nowymi YTM (już nie 100!): obligacja 7-letnia 94,97; obligacja 2-letnia 102,83; obligacja 4-letnia 101,73.

**Krok 3.** Wartości po 2 latach – wzór (12) z $r_1=3\%$ i YTM z nowej krzywej dla pozostałego terminu.

**Krok 4.** Stopy zwrotu – wzory (13)–(14). Wyniki: ABC 8,04%, XYZ 7,66%.

### Pytanie 8 – interpretacja

Porównaj XYZ: 6,48% (pkt 5) i 7,66% (pkt 7). W pkt 5 rentowności rosną **po** zakupie, lecz po dwóch latach cena sprzedaży wynosi 100; nie występuje końcowa strata na cenie. W pkt 7 krzywa zmienia się **przed** zakupem, a utrzymanie jej nachylenia daje efekt „zjazdu po krzywej” (ang. roll-down).


# 2. Egzamin II etap, 12 grudnia 2010 – Zadanie 4

## A. Treść zadania

Zadanie 4
*(Za całe zadanie można otrzymać: od 0 do 100 pkt; minimalna liczba punktów zaliczająca zadanie: 51 pkt)*

1/ Rozważasz zakup 10-letniej obligacji o wartości nominalnej 1000 PLN z kuponem oprocentowanym 10% w skali rocznej, wypłacanym co pół roku.
***(Punktacja dot. pkt 1, razem: od 0 do 100 pkt)***

1.1/ Jaką cenę powinieneś zapłacić z tę obligację, jeżeli chcesz uzyskać rentowność (yield to maturity) w wysokości 8% w skali roku. ***(od 0 do 15 pkt)***

1.2/ Spodziewasz się, że za rok od dzisiaj, rentowność (yield to maturity) tej obligacji będzie wynosić 6%. Oblicz stopę zwrotu z tej inwestycji w horyzoncie jednego roku, zakładając stopę reinwestycji na poziomie 5% w skali roku. ***(od 0 do 25 pkt)***

1.3/ Zakładając, że zakupiłeś tę obligację z rentownością (yield to maturity) 8% w skali roku, a począwszy od następnego roku jej rentowność obligacji będzie wynosić 6% w skali roku aż do wykupu. Jaką stopę zwrotu zrealizujesz dla inwestycji w horyzoncie równym czasowi trwania tej obligacji? ***(od 0 do 30 pkt)***

1.4/ Przyjmując założenia z punktu 1.3 znajdź optymalny horyzont inwestycyjny dla tej obligacji. ***(od 0 do 30 pkt)***

Przedstaw niezbędne obliczenia

## B. Rozwiązanie


> Konwencja: kupon 10% p.a. płatny co pół roku, czyli $c=50$ PLN co 6 miesięcy; rentowności „w skali roku” traktujemy jako nominalne roczne z kapitalizacją półroczną ($8\%\to i=4\%$ na półrocze, $6\%\to3\%$, $5\%\to2{,}5\%$).

### 1.1 Cena przy YTM 8% (15 pkt)

20 okresów półrocznych, $i=4\%$:

$$P_0=c\cdot\frac{1-(1+i)^{-n}}{i}+\frac{N}{(1+i)^{n}}=50\cdot\frac{1-1{,}04^{-20}}{0{,}04}+\frac{1000}{1{,}04^{20}}$$

$$P_0=50\cdot13{,}5903+456{,}39=679{,}52+456{,}39\ \Rightarrow\ \boxed{P_0=1135{,}90\ \text{PLN}}$$

Cena jest powyżej nominału, bo kupon (10%) jest wyższy od wymaganej rentowności (8%).

### 1.2 Stopa zwrotu w horyzoncie 1 roku (25 pkt)

Za rok zostaje 18 okresów, YTM 6% ($i=3\%$):

$$P_1=50\cdot\frac{1-1{,}03^{-18}}{0{,}03}+\frac{1000}{1{,}03^{18}}=687{,}68+587{,}39=1275{,}07\ \text{PLN}$$

Kupony: pierwszy (po pół roku) reinwestujemy przez pół roku po 5% p.a., czyli 2,5% na półrocze; drugi dostajemy na koniec roku:

$$FV_{kup}=50\cdot1{,}025+50=101{,}25\ \text{PLN}$$

Stopa zwrotu w horyzoncie 1 roku:

$$R_{1}=\frac{P_1+FV_{kup}}{P_0}-1=\frac{1275{,}07+101{,}25}{1135{,}90}-1=\frac{1376{,}32}{1135{,}90}-1\ \Rightarrow\ \boxed{R_1=21{,}17\%}$$

Wynik to głównie zysk kapitałowy ze spadku rentowności z 8% do 6%.

### 1.3 Zrealizowana stopa zwrotu w horyzoncie równym czasowi trwania (30 pkt)

**Czas trwania (Macaulay)** przy YTM 8%, liczony w półroczach i podzielony przez 2:

$$D=\frac{1}{2}\cdot\frac{1}{P_0}\sum_{k=1}^{20}k\cdot\frac{CF_k}{1{,}04^{k}}=6{,}77\ \text{roku},\qquad MD=\frac{6{,}77}{1{,}04}=6{,}51$$

**Założenie:** treść pkt 1.3 nie podaje stopy reinwestycji, więc kupony reinwestujemy po bieżącej YTM: przez pierwszy rok 4% na półrocze, od końca 1. roku do wykupu 3% na półrocze; cena w chwili $H$ liczona przy YTM 6%.

Wartość inwestycji na koniec roku 1 (już po spadku stóp):

$$W_1^{*}=P_1+50\cdot1{,}04+50=1275{,}07+52+50=1377{,}07\ \text{PLN}$$

Od tego momentu cała wartość rośnie w tempie 3% na półrocze, więc w horyzoncie $H=6{,}77$ roku:

$$W(H)=W_1^{*}\cdot1{,}03^{2(H-1)}=1377{,}07\cdot1{,}03^{11{,}54}=1937{,}13\ \text{PLN}$$

(To samo co przyszła wartość kuponów reinwestowanych do $H$ plus cena obligacji w chwili $H$ przy YTM 6%.)

Zrealizowana stopa zwrotu:

$$r_H=2\left[\left(\frac{W(H)}{P_0}\right)^{\frac{1}{2H}}-1\right]=2\left[\left(\frac{1937{,}13}{1135{,}90}\right)^{\frac{1}{13{,}54}}-1\right]\ \Rightarrow\ \boxed{r_H=8{,}04\%}$$

Efektywnie w skali roku: $\left(\frac{1937{,}13}{1135{,}90}\right)^{1/6{,}77}-1=8{,}20\%$.

Wniosek: przy $H=D=6{,}77$ roku stopa zwrotu wynosi około 8,04% nominalnie. Jest to wynik bliski 8%, lecz nie dokładna immunizacja. Dla tego scenariusza horyzont dający dokładnie 8% wynosi około 6,90 roku.

### 1.4 Optymalny horyzont inwestycyjny (30 pkt)

W tym zadaniu „optymalny” oznacza **horyzont immunizujący**: efekt cenowy i efekt reinwestycji się znoszą, a zrealizowana stopa zwrotu jest równa początkowej YTM 8%. Nie oznacza to horyzontu maksymalizującego annualizowaną stopę zwrotu.

Wartość po roku, gdyby stopy zostały na poziomie 8%:

$$W_1=P(8\%,18)+52+50=1228{,}59=P_0\cdot1{,}04^{2}$$

Warunek równości obu ścieżek:

$$W_1\cdot1{,}04^{2(H-1)}=W_1^{*}\cdot1{,}03^{2(H-1)}$$

$$H^{*}=1+\frac{\ln\left(W_1^{*}/W_1\right)}{2\ln\left(1{,}04/1{,}03\right)}=1+\frac{\ln(1{,}12085)}{2\cdot0{,}009662}\ \Rightarrow\ \boxed{H^{*}=6{,}90\ \text{roku}}$$

Zrealizowana stopa zwrotu (nominalna, kapitalizacja półroczna) dla różnych horyzontów:

| $H$ (lata) | 1 | 2 | 3 | 4 | 5 | 6 | 6,90 | 7 | 8 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| $r_H$ | 20,21% | 12,99% | 10,63% | 9,46% | 8,77% | 8,30% | **8,00%** | 7,97% | 7,72% | 7,38% |

**Odpowiedź:** horyzont immunizujący wynosi **6,90 roku** (przy zmianie YTM po roku). Początkowe duration to 6,77 roku – są to różne wielkości, bo reguła „horyzont = duration” jest dokładna tylko dla małych zmian stóp tuż po zakupie, a tu zmiana jest duża (200 p.b.) i następuje po roku. Przy krótszym horyzoncie inwestor zarabia więcej niż 8% (zysk kapitałowy), przy dłuższym mniej (niższa reinwestycja). Przy znanym spadku rentowności najwyższa annualizowana stopa zwrotu w tabeli przypada na $H=1$ rok (20,21%).

## C. Instrukcja rozwiązania krok po kroku (wzory)



### Oznaczenia

| Symbol | Znaczenie | Wartość |
|---|---|---|
| $N$ | nominał | 1000 PLN |
| $m$ | liczba płatności w roku | 2 |
| $c$ | kupon za półrocze | $1000\cdot10\%/2=50$ |
| $n$ | liczba okresów półrocznych | 20 (dziś), 18 (za rok) |
| $y$ | YTM w skali roku (nominalna) | 8% lub 6% |
| $i=y/m$ | stopa na półrocze | 4% lub 3% |
| $H$ | horyzont inwestycyjny (lata) | |

### 1.1 Cena obligacji

**Krok 1.** Zamień dane roczne na półroczne: $i=8\%/2=4\%$, $n=10\cdot2=20$.

**Krok 2.** Cena = PV kuponów (renta) + PV nominału:

$$P=c\cdot\frac{1-(1+i)^{-n}}{i}+\frac{N}{(1+i)^n} \tag{1}$$

**Krok 3.** Podstawienie:

$$P_0=50\cdot\frac{1-1{,}04^{-20}}{0{,}04}+\frac{1000}{1{,}04^{20}}=679{,}52+456{,}39=1135{,}90 \tag{2}$$

### 1.2 Stopa zwrotu w horyzoncie 1 roku

**Krok 1. Cena za rok** – wzór (1) z $i=3\%$, $n=18$: $P_1=1275{,}07$.

**Krok 2. Przyszła wartość kuponów** – pierwszy kupon (po 0,5 roku) reinwestujesz przez pół roku po $r_{re}/2=2{,}5\%$, drugi dostajesz na koniec roku:

$$FV_{kup}=c\,(1+r_{re}/2)+c=50\cdot1{,}025+50=101{,}25 \tag{3}$$

**Krok 3. Stopa zwrotu w horyzoncie** (ang. horizon return) = (wartość końcowa / cena zakupu) − 1:

$$R_H=\frac{P_1+FV_{kup}}{P_0}-1=\frac{1275{,}07+101{,}25}{1135{,}90}-1=21{,}17\% \tag{4}$$

### 1.3 Stopa zwrotu w horyzoncie równym duration

**Krok 1. Duration Macaulaya** – liczysz w półroczach ($k=1,\dots,20$), potem dzielisz przez 2, aby mieć lata:

$$D=\frac{1}{m}\cdot\frac{1}{P_0}\sum_{k=1}^{n}k\cdot\frac{CF_k}{(1+i)^k} \tag{5}$$

Wynik: $D=6{,}77$ roku.

**Krok 2. Wartość inwestycji po roku** (już po spadku stóp do 6%): cena $P_1$ + kupon z półrocza reinwestowany po 4% + kupon z końca roku (w pkt 1.3 treść nie podaje stopy reinwestycji, więc przyjmujemy bieżącą YTM: 4% na półrocze w 1. roku, potem 3%):

$$W_1^{*}=P_1+c(1+0{,}04)+c=1275{,}07+52+50=1377{,}07 \tag{6}$$

**Krok 3. Dalej cała wartość „rośnie” w tempie 3% na półrocze** (cena obligacji przy stałej YTM rośnie w tempie YTM, kupony reinwestujemy po 3%):

$$W(H)=W_1^{*}\cdot(1+0{,}03)^{2(H-1)} \tag{7}$$

Dla $H=6{,}77$: $W=1377{,}07\cdot1{,}03^{11{,}54}=1937{,}13$.

**Krok 4. Zrealizowana roczna stopa zwrotu** (nominalna, kapitalizacja półroczna):

$$r_H=m\left[\left(\frac{W(H)}{P_0}\right)^{\frac{1}{mH}}-1\right]=2\left[\left(\frac{1937{,}13}{1135{,}90}\right)^{\frac{1}{13{,}54}}-1\right]=8{,}04\% \tag{8}$$

(Efektywnie: $(W/P_0)^{1/H}-1=8{,}20\%$.) Wniosek: ≈ obiecane 8% → efekt immunizacji.

### 1.4 Optymalny horyzont

**Idea:** spadek stóp daje zysk na cenie, ale stratę na reinwestycji. Optymalny horyzont $H^{*}$ to taki, przy którym oba efekty dokładnie się znoszą, czyli zrealizowana stopa = 8%.

**Krok 1.** Wartość po roku, gdyby stopy zostały na 8%: $W_1=P(8\%,18)+52+50=1228{,}59$ (to dokładnie $P_0\cdot1{,}04^2$).

**Krok 2.** Warunek równości ścieżek „bez zmiany” i „ze zmianą” stóp:

$$W_1\,(1{,}04)^{2(H-1)}=W_1^{*}\,(1{,}03)^{2(H-1)} \tag{9}$$

**Krok 3.** Logarytmujesz i wyznaczasz $H$:

$$H^{*}=1+\frac{\ln\left(W_1^{*}/W_1\right)}{2\ln\left(1{,}04/1{,}03\right)}=1+\frac{\ln(1{,}12085)}{2\cdot0{,}009662}=6{,}90\ \text{roku} \tag{10}$$

**Krok 4. Porównanie z teorią:** dla małych zmian stóp $H^{*}\approx D$ (6,77). Różnica wynika z dużej zmiany (200 p.b.) i momentu zmiany (po roku). Dla $H<H^{*}$ stopa zwrotu > 8%, dla $H>H^{*}$ < 8% (tabela w rozwiązaniu).


# 3. Egzamin II etap, maj 2011 – Zadanie 4

## A. Treść zadania

Zadanie 4
*(Za całe zadanie można otrzymać: od 0 do 100 pkt; minimalna liczba punktów zaliczająca zadanie: 51 pkt)*

1/ Spółka VESTA ma w kolejnych 3 latach następujące zobowiązania finansowe, wymagalne pod koniec każdego roku:

| Rok | 1 | 2 | 3 |
|---|---|---|---|
| Kwota zobowiązań | 210 000 PLN | 200 000 PLN | 150 000 PLN |

Spółka chce zabezpieczyć spłatę tych zobowiązań tworząc portfel papierów dłużnych. Na rynku dostępne są następujące instrumenty:

1. roczny bon skarbowy
2. 2-letnia obligacja skarbowa o rocznym kuponie wynoszącym: 5,0%
3. 5-letnia obligacja skarbowa o rocznym kuponie wynoszącym: 5,0%

Wartości nominalne wszystkich papierów wynoszą 100 PLN.

Struktura terminowa wolnych od ryzyka stóp procentowych (zerokuponowa krzywa dochodowości) przedstawiona jest w poniższej tabeli:

| Rok | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Stopa procentowa | 4,5% | 4,8% | 5,0% | 5,2% | 5,3% |

Przedstawione wartości oznaczają annualizowane wartości YTM, z kapitalizacją ciągłą dla obligacji zerokuponowej, zapadającej pod koniec danego roku
***(Punktacja dot. pkt 1, razem: od 0 do 100 pkt)***

1.1/ Skonstruuj portfel aktywów, który zapewni spłatę zobowiązań i zabezpieczy ją przed ryzykiem równoległych przesunięć krzywej dochodowości. ***(od 0 do 60 pkt)***

1.2/ Przedyskutuj możliwe kompozycje takiego portfela z uwagi na wypukłość obligacji oraz zobowiązań. ***(od 0 do 40 pkt)***

## B. Rozwiązanie


> Konwencja: stopy zerokuponowe z kapitalizacją ciągłą, więc czynnik dyskontowy to $DF_t=e^{-z_t t}$. Duration liczymy jako średni czas przepływów ważony ich wartością bieżącą (duration Fishera-Weila), wypukłość jako $\sum t^2 w_t$.

### Czynniki dyskontowe

$$DF_t=e^{-z_t\cdot t}$$

| $t$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $z_t$ | 4,5% | 4,8% | 5,0% | 5,2% | 5,3% |
| $DF_t$ | 0,95600 | 0,90846 | 0,86071 | 0,81221 | 0,76721 |

### 1.1 Portfel immunizujący (60 pkt)

#### Krok 1 – zobowiązania

$$PV_L=\sum_{t=1}^{3}L_t\,DF_t=210\,000\cdot0{,}95600+200\,000\cdot0{,}90846+150\,000\cdot0{,}86071$$

$$PV_L=200\,759{,}47+181\,692{,}80+129\,106{,}20=\boxed{511\,558{,}47}$$

$$D_L=\frac{1}{PV_L}\sum_{t}t\,L_t\,DF_t=\frac{1\cdot200\,759{,}47+2\cdot181\,692{,}80+3\cdot129\,106{,}20}{511\,558{,}47}=1{,}860\ \text{roku}$$

$$C_L=\frac{1}{PV_L}\sum_{t}t^2\,L_t\,DF_t=4{,}085$$

#### Krok 2 – instrumenty (nominał 100)

$$P_{bon}=100\,e^{-0{,}045}=95{,}600$$

$$P_{2}=5\,e^{-0{,}045}+105\,e^{-0{,}096}=100{,}169$$

$$P_{5}=5\left(e^{-0{,}045}+e^{-0{,}096}+e^{-0{,}15}+e^{-0{,}208}\right)+105\,e^{-0{,}265}=98{,}244$$

| Instrument | Cena | Duration | Wypukłość $\sum t^2w_t$ |
|---|---|---|---|
| bon 1-roczny | 95,600 | 1,000 | 1,000 |
| obligacja 2-letnia, kupon 5% | 100,169 | 1,952 | 3,857 |
| obligacja 5-letnia, kupon 5% | 98,244 | 4,538 | 21,788 |

#### Krok 3 – warunki immunizacji (Redington)

$$PV_A=PV_L,\qquad D_A=D_L,\qquad C_A\ge C_L$$

Dla dwóch instrumentów $a$, $b$ z udziałami wartościowymi $w$ i $1-w$:

$$w\,D_a+(1-w)\,D_b=D_L\ \Rightarrow\ w=\frac{D_L-D_b}{D_a-D_b}$$

Dla pary bon + obligacja 5-letnia:

$$w_{bon}=\frac{1{,}860-4{,}538}{1-4{,}538}=0{,}7569,\qquad w_5=0{,}2431$$

$$V_{bon}=0{,}7569\cdot511\,558{,}47=387\,211{,}73,\qquad n_{bon}=\frac{387\,211{,}73}{95{,}600}=4050{,}3$$

$$V_{5}=0{,}2431\cdot511\,558{,}47=124\,346{,}74,\qquad n_{5}=\frac{124\,346{,}74}{98{,}244}=1265{,}7$$

$$C_A=0{,}7569\cdot1+0{,}2431\cdot21{,}788=6{,}05>C_L=4{,}085\ \checkmark$$

Porównanie wszystkich par:

| Kombinacja | Udziały (wartościowo) | Liczba sztuk | $C_A$ | Redington |
|---|---|---|---|---|
| **bon + obligacja 5-letnia** | 75,69% / 24,31% | **4050,3 + 1265,7** | 6,053 > 4,085 | ✔ |
| bon + obligacja 2-letnia | 9,70% / 90,30% | 518,9 + 4611,7 | 3,580 < 4,085 | ✘ |
| obligacja 2-letnia + obligacja 5-letnia | 103,57% / −3,57% | 5289,4 + (−186,0), krótka sprzedaż obligacji 5-letniej | 3,216 < 4,085 | ✘ |

**Odpowiedź 1.1:** portfel z ok. **4050 bonów rocznych** (387,2 tys. PLN) i ok. **1266 obligacji 5-letnich** (124,3 tys. PLN) spełnia lokalne warunki Redingtona: PV aktywów = PV zobowiązań, duration są równe, a wypukłość aktywów jest większa. Nie gwarantuje to pokrycia każdej płatności w terminie ani ochrony przy dowolnych zmianach krzywej.

Sprawdzenie: po przesunięciu całej krzywej o $\Delta$ nadwyżka aktywów nad zobowiązaniami

$$S(\Delta)=\sum_a n_a\sum_t CF_{a,t}\,e^{-(z_t+\Delta)t}-\sum_t L_t\,e^{-(z_t+\Delta)t}$$

wynosi +51,8 PLN ($\Delta=-1$ p.p.), +49,0 PLN ($+1$ p.p.), +213,1 PLN ($-2$ p.p.), +190,4 PLN ($+2$ p.p.), czyli zawsze $\ge0$. Dla pary obligacja 2-letnia + obligacja 5-letnia nadwyżka jest ujemna (od −22 do −93 PLN).

### 1.2 Kompozycje portfela a wypukłość (40 pkt)

Warunki na PV i duration to 2 równania, a instrumenty są 3, więc istnieje **rodzina portfeli** z jednym stopniem swobody. Przy udziale bonu $w_1$:

$$w_5=\frac{D_L-w_1\cdot1-(1-w_1)D_2}{D_5-D_2},\qquad w_2=1-w_1-w_5,\qquad C_A=w_1C_1+w_2C_2+w_5C_5$$

| udział bonu $w_1$ | udział obligacji 2-letniej | udział obligacji 5-letniej | $C_A$ |
|---|---|---|---|
| 0% | 103,6% | −3,6% | 3,22 |
| 10% | 89,9% | 0,1% | 3,59 |
| 20% | 76,2% | 3,8% | 3,97 |
| **23,2%** | 71,9% | 5,0% | **4,085 = $C_L$** |
| 30% | 62,5% | 7,5% | 4,34 |
| 75,7% | 0% | 24,3% | 6,05 |

- **Wypukłość aktywów rośnie, gdy przepływy są bardziej rozproszone wokół duration** (strategia barbell: bon + długa obligacja). Portfel skupiony (bullet, głównie obligacja 2-letnia) ma wypukłość mniejszą niż zobowiązania, więc przy dużych zmianach stóp powstanie niedobór.
- Warunek Redingtona $C_A\ge C_L$ jest spełniony, gdy udział bonu wynosi co najmniej ok. 23%. Im większa wypukłość, tym większa nadwyżka przy równoległych szokach.
- **Ale:** bardzo duża wypukłość (barbell) oznacza większe narażenie na **nierównoległe** zmiany krzywej (np. wzrost stóp krótkich przy spadku długich) oraz większe ryzyko reinwestycji i sprzedaży długiej obligacji przed terminem. Immunizację trzeba okresowo rebalansować, bo duration aktywów i zobowiązań zmienia się w czasie w różnym tempie.
- Alternatywa: ścisłe **dopasowanie przepływów (cash-flow matching)** nie jest tu dostępne bez dodatkowych operacji. Wcześniejsze wpływy można jednak gromadzić lub reinwestować, aby finansować zobowiązania.

## C. Instrukcja rozwiązania krok po kroku (wzory)



### Oznaczenia

| Symbol | Znaczenie |
|---|---|
| $L_t$ | zobowiązanie płatne na koniec roku $t$ |
| $z_t$ | stopa zerokuponowa (kapitalizacja ciągła) dla terminu $t$ |
| $DF_t$ | czynnik dyskontowy |
| $PV$, $D$, $C$ | wartość bieżąca, duration, wypukłość |
| $w$ | udział wartościowy instrumentu w portfelu |
| $n_a$ | liczba sztuk instrumentu $a$ |

### Krok 0 – czynniki dyskontowe (kapitalizacja ciągła!)

$$DF_t=e^{-z_t\cdot t} \tag{1}$$

Np. $DF_3=e^{-0{,}05\cdot3}=0{,}86071$. (Błąd typowy: użycie $1/(1+z)^t$ – treść mówi o kapitalizacji ciągłej.)

### 1.1 Portfel immunizujący

**Krok 1. Wartość bieżąca zobowiązań:**

$$PV_L=\sum_{t=1}^{3}L_t\,DF_t=210\,000\cdot0{,}95600+200\,000\cdot0{,}90846+150\,000\cdot0{,}86071=511\,558{,}47 \tag{2}$$

**Krok 2. Duration zobowiązań** (średni czas płatności ważony wartością bieżącą):

$$D_L=\frac{1}{PV_L}\sum_{t}t\cdot L_t\,DF_t=1{,}860 \tag{3}$$

**Krok 3. Wypukłość zobowiązań** (przy kapitalizacji ciągłej):

$$C_L=\frac{1}{PV_L}\sum_{t}t^2\cdot L_t\,DF_t=4{,}085 \tag{4}$$

**Krok 4. To samo dla każdego instrumentu** (nominał 100): cena wg wzoru (2) dla jego przepływów, duration wg (3), wypukłość wg (4).
Wyniki: bon $P=95{,}600,\ D=1$; obligacja 2-letnia $P=100{,}169,\ D=1{,}952$; obligacja 5-letnia $P=98{,}244,\ D=4{,}538$.

**Krok 5. Warunki immunizacji (Redingtona):**

$$PV_A=PV_L \tag{5}$$
$$D_A=D_L \tag{6}$$
$$C_A\ \ge\ C_L \tag{7}$$

**Krok 6. Portfel z dwóch instrumentów $a$ i $b$.** Duration portfela to średnia ważona duration składników:

$$D_A=w\,D_a+(1-w)\,D_b \tag{8}$$

Z (6) i (8):

$$w=\frac{D_L-D_b}{D_a-D_b} \tag{9}$$

Dla pary bon + obligacja 5-letnia: $w_{bon}=\dfrac{1{,}860-4{,}538}{1-4{,}538}=0{,}7569$.

**Krok 7. Kwoty i liczba sztuk** (z warunku 5):

$$V_a=w\cdot PV_L,\qquad n_a=\frac{V_a}{P_a} \tag{10}$$

Bon: $V=387\,211{,}73$, $n=4050{,}3$; obligacja 5-letnia: $V=124\,346{,}74$, $n=1265{,}7$.

**Krok 8. Sprawdzenie warunku (7):**

$$C_A=w\,C_a+(1-w)\,C_b=0{,}7569\cdot1+0{,}2431\cdot21{,}788=6{,}05>4{,}085\ \checkmark \tag{11}$$

**Krok 9. Sprawdź inne pary** tym samym wzorem (9): bon + obligacja 2-letnia i obligacja 2-letnia + obligacja 5-letnia nie spełniają (7) (a druga wymaga krótkiej sprzedaży) → odrzucamy.

**Krok 10. Test numeryczny:** przesuń wszystkie $z_t$ o $\Delta$ (np. ±1 p.p.) i policz nadwyżkę:

$$S(\Delta)=\sum_{a}n_a\sum_t CF_{a,t}\,e^{-(z_t+\Delta)t}-\sum_t L_t\,e^{-(z_t+\Delta)t}\ \ge 0 \tag{12}$$

### 1.2 Dyskusja kompozycji a wypukłość

**Krok 1.** Przy trzech instrumentach mamy 2 równania (5)–(6) i 3 niewiadome → rodzina rozwiązań. Ustal udział bonu $w_1$, wtedy:

$$w_5=\frac{D_L-w_1D_1-(1-w_1)D_2}{D_5-D_2},\qquad w_2=1-w_1-w_5 \tag{13}$$

**Krok 2.** Wypukłość portfela:

$$C_A=w_1C_1+w_2C_2+w_5C_5 \tag{14}$$

**Krok 3.** Znajdź, kiedy $C_A\ge C_L$: wychodzi $w_1\ge$ ok. 23%.

**Krok 4. Wnioski (opisowe):** im bardziej rozproszone przepływy (barbell: bon + obligacja 5-letnia), tym większa wypukłość i nadwyżka przy równoległych zmianach stóp; ale większe ryzyko nierównoległych zmian krzywej i konieczność rebalansowania. Portfel skupiony wokół 2 lat (bullet) ma $C_A<C_L$ → niedobór przy dużych zmianach stóp.


# 4. Egzamin II etap, 18 grudnia 2011 – Zadanie 4

## A. Treść zadania

Zadanie 4
*(Za całe zadanie można otrzymać: od 0 do 100 pkt; minimalna liczba punktów zaliczająca zadanie: 51 pkt)*

1/ Przyjmij, że mieszkasz i pracujesz w kraju należącym do strefy Euro. Do Twoich obowiązków należy zarządzanie portfelem obligacji.

Na rynku dostępne są następujące obligacje, nominowane w EUR.

| Obligacja | Kupon | Okres do zapadalności | Nominał | Cena | Duration |
|---|---|---|---|---|---|
| X | 3,50% | 1 rok | 100 | 100,49 | 1 |
| Y | 5,00% | 2 lata | 100 | 100,94 | 1,95 |
| Z | 8,50% | 3 lata | 100 | 106,81 | 2,77 |

***(Punktacja dot. pkt 1, razem: od 0 do 100 pkt)***

1.1/ Oblicz rentowności obligacji zerokuponowych dla okresów do zapadalności wynoszących 1 rok, 2 lata i 3 lata.

Wskaż obligację z największą wypukłością, uzasadnij odpowiedź.

Załóż, że chcesz trzymać obligację Y przez okres jednego roku. Wyznacz taką wartość YTM w momencie sprzedaży, aby stopa zwrotu z inwestycji była równa zero. ***(od 0 do 25 pkt)***

1.2/ W tej części zadania przyjmij, że wszystkie obligacje są wolne od ryzyka kredytowego. Załóż, że na rynku dostępna jest 2-letnia obligacja U, nominowana w USD, której cena jest równa jej wartości nominalnej, z rocznym kuponem, wynoszącym 6%. Obecna wartość kursu EUR/USD na wynosi 1,34.
Wyznacz wartość kursu walutowego za rok, dla której stopa zwrotu z rocznej inwestycji w obligację U jest równa stopie zwrotu z rocznej inwestycji w obligację Y. Przyjmij, że za 1 rok, roczne stopy wolne od ryzyka będą wynosić 3% dla EUR i 4% dla USD. Pamiętaj, że mieszkasz i pracujesz w kraju należącym do strefy Euro. ***(od 0 do 40 pkt)***

1.3/ W tej części zadania przyjmij, że obligacja Y jest obarczona ryzykiem kredytowym oraz, że ma wbudowaną europejską opcję put, z terminem wygaśnięcia za 1 rok i ceną realizacji (strike) wynoszącą 100.
Pojęcie „option adjusted spread” oznacza różnicę rentowności (spread) w odniesieniu do określonej stopy rentowności, przy założeniu, że pomija się opcję wbudowaną w instrument finansowy.
Dla obligacji Y „option adjusted spread” wynosi 145 punktów bazowych (1,45 punktu procentowego) Spread (zwykły) obligacji Y ponad rentowność (YTM) bonów skarbowych wynosi 95 punktów bazowych (0,95 punktu procentowego). Załóż, że rentowność (YTM) bonów skarbowych wynosi 3%.

Wyznacz wartość wbudowanej opcji put i wyraź ją w punktach bazowych p.a. Jak zmieni się wartość obligacji w przypadku wzrostu zmienności stóp procentowych. (przy założeniu, że pozostałe parametry rynku nie zmienią się). ***(od 0 do 35 pkt)***

## B. Rozwiązanie



### 1.1 Stopy zerokuponowe, wypukłość, YTM sprzedaży (25 pkt)

**Bootstrapping.** Obligacja X (1 rok) ma jeden przepływ:

$$100{,}49=\frac{103{,}5}{1+s_1}\ \Rightarrow\ s_1=\frac{103{,}5}{100{,}49}-1=\boxed{2{,}995\%}\approx3\%$$

Obligacja Y (2 lata), znane $s_1$:

$$100{,}94=\frac{5}{1{,}02995}+\frac{105}{(1+s_2)^2}\ \Rightarrow\ (1+s_2)^2=\frac{105}{100{,}94-4{,}8546}=\frac{105}{96{,}0854}\ \Rightarrow\ \boxed{s_2=4{,}536\%}$$

Obligacja Z (3 lata), znane $s_1$, $s_2$:

$$106{,}81=\frac{8{,}5}{1{,}02995}+\frac{8{,}5}{1{,}04536^2}+\frac{108{,}5}{(1+s_3)^3}$$

$$(1+s_3)^3=\frac{108{,}5}{106{,}81-8{,}2528-7{,}7783}=\frac{108{,}5}{90{,}7789}\ \Rightarrow\ \boxed{s_3=6{,}124\%}$$

**Wypukłość:**

$$CX=\frac{1}{P(1+y)^2}\sum_{t=1}^{n}t(t+1)\frac{CF_t}{(1+y)^t}$$

| | YTM | Duration | Wypukłość |
|---|---|---|---|
| X | 2,995% | 1,00 | 1,89 |
| Y | 4,498% | 1,95 | 5,32 |
| Z | 5,954% | 2,78 | **9,64** |

**Największą wypukłość ma Z.** Ma najdłuższy termin i najdłuższe duration, a wypukłość rośnie mniej więcej z kwadratem czasu przepływów. Wyższy kupon Z nieco ją obniża, ale nie zmienia kolejności.

**YTM sprzedaży Y po roku, przy której stopa zwrotu wynosi 0.** Stopa zwrotu w horyzoncie roku:

$$R=\frac{C+P_1}{P_0}-1=0\ \Rightarrow\ P_1=P_0-C=100{,}94-5=95{,}94$$

Po roku Y jest obligacją 1-roczną:

$$95{,}94=\frac{105}{1+y}\ \Rightarrow\ y=\frac{105}{95{,}94}-1=\boxed{9{,}44\%}$$

### 1.2 Kurs EUR/USD za rok zrównujący stopy zwrotu (40 pkt)

Inwestor ze strefy euro liczy stopy zwrotu w EUR. Kurs EUR/USD $S_0=1{,}34$ USD za 1 EUR.

**Y (w EUR)** – cena za rok przy stopie EUR 3%:

$$R_Y=\frac{5+\frac{105}{1{,}03}}{100{,}94}-1=\frac{5+101{,}942}{100{,}94}-1=\boxed{5{,}946\%}$$

**U (w USD)** – kupno po 100, cena za rok przy stopie USD 4%:

$$R_U^{USD}=\frac{6+\frac{106}{1{,}04}}{100}-1=\frac{6+101{,}923}{100}-1=\boxed{7{,}923\%}$$

**U w EUR.** 1 EUR wymieniamy na $S_0$ USD, inwestujemy w U, a po roku wymieniamy USD na EUR po kursie $S_1$:

$$1+R_U^{EUR}=\left(1+R_U^{USD}\right)\frac{S_0}{S_1}$$

Warunek $R_U^{EUR}=R_Y$:

$$S_1=S_0\cdot\frac{1+R_U^{USD}}{1+R_Y}=1{,}34\cdot\frac{1{,}07923}{1{,}05946}\ \Rightarrow\ \boxed{S_1=1{,}3650\ \text{USD/EUR}}$$

Interpretacja: przewaga dochodowa obligacji USD (ok. 1,98 p.p.) zniknie, jeśli euro umocni się o ok. 1,87%, do 1,365 USD za EUR. Przy wyższym kursie lepsza jest Y, przy niższym U.

### 1.3 Wartość wbudowanej opcji put i wpływ zmienności (35 pkt)

- Spread zwykły Y nad bonami: **95 p.b.** Obejmuje ryzyko kredytowe **i** wartość opcji.
- OAS: **145 p.b.** To sama premia za ryzyko kredytowe, po „usunięciu” opcji.

$$\text{spread}=OAS+\text{koszt opcji}\ \Rightarrow\ \text{koszt opcji}=95-145=-50\ \text{pb}$$

Ujemny koszt opcji oznacza **korzyść dla posiadacza** obligacji putable (inwestor może odsprzedać obligację emitentowi po 100). W jednostkach spreadu: 145 p.b. OAS − 95 p.b. spreadu zwykłego = **50 p.b. p.a.** Nie jest to bezpośrednia cena pieniężna opcji. Uproszczenie zadania wykorzystuje spread zwykły; w wycenie modelowej porównuje się zwykle Z-spread i OAS.

Orientacyjnie w cenie:

$$\frac{\Delta P}{P}\approx MD\cdot0{,}50\%=\frac{1{,}95}{1{,}045}\cdot0{,}5\%\approx1{,}87\cdot0{,}5\%\approx0{,}93\%\ \text{ceny obligacji}$$

**Wzrost zmienności stóp procentowych** – przy pozostałych parametrach niezmienionych – co do zasady zwiększa wartość opcji put przysługującej inwestorowi, a tym samym wartość obligacji putable:

$$P_Y=P_{\text{bez opcji}}+P_{put},\qquad \frac{\partial P_{put}}{\partial\sigma}>0\ \Rightarrow\ \sigma\uparrow\ \Rightarrow\ P_Y\uparrow$$

Przy niezmienionym OAS modelowa cena obligacji putable wzrasta.

## C. Instrukcja rozwiązania krok po kroku (wzory)



### Oznaczenia
| Symbol | Znaczenie |
|---|---|
| $P$, $C$, $N$ | cena, kupon roczny, nominał (100) |
| $s_t$ | stopa zerokuponowa (spot) dla $t$ lat |
| $y$ | YTM |
| $R$ | roczna stopa zwrotu |
| $S_0,\ S_1$ | kurs EUR/USD (USD za 1 EUR) dziś i za rok |

### 1.1 a) Stopy zerokuponowe – bootstrapping

**Krok 1.** Obligacja 1-roczna X ma jeden przepływ:

$$P_X=\frac{C_X+N}{1+s_1}\Rightarrow s_1=\frac{103{,}5}{100{,}49}-1=2{,}995\% \tag{1}$$

**Krok 2.** Y: znany $s_1$, niewiadoma $s_2$:

$$P_Y=\frac{C_Y}{1+s_1}+\frac{C_Y+N}{(1+s_2)^2}\Rightarrow s_2=\left(\frac{105}{100{,}94-\frac{5}{1{,}02995}}\right)^{1/2}-1=4{,}536\% \tag{2}$$

**Krok 3.** Z: analogicznie:

$$s_3=\left(\frac{108{,}5}{106{,}81-\frac{8{,}5}{1{,}02995}-\frac{8{,}5}{1{,}04536^2}}\right)^{1/3}-1=6{,}124\% \tag{3}$$

### 1.1 b) Która obligacja ma największą wypukłość

$$CX=\frac{1}{P(1+y)^2}\sum_{t=1}^{n}t(t+1)\frac{CF_t}{(1+y)^t} \tag{4}$$

Policz $y$ (YTM) każdej obligacji z ceny, a potem (4): X 1,89; Y 5,32; **Z 9,64**. Uzasadnienie słowne: wypukłość rośnie z kwadratem czasu przepływów – najdłuższa obligacja ma największą.

### 1.1 c) YTM sprzedaży Y, przy której stopa zwrotu = 0

**Krok 1.** Stopa zwrotu w horyzoncie 1 roku:

$$R=\frac{C+P_1}{P_0}-1 \tag{5}$$

**Krok 2.** $R=0\Rightarrow P_1=P_0-C=95{,}94$.

**Krok 3.** Po roku Y jest obligacją 1-roczną:

$$P_1=\frac{C+N}{1+y}\Rightarrow y=\frac{105}{95{,}94}-1=9{,}44\% \tag{6}$$

### 1.2 Kurs za rok zrównujący stopy zwrotu

**Krok 1. Stopa zwrotu z Y (w EUR)** – cena za rok przy stopie EUR 3%:

$$R_Y=\frac{C_Y+\frac{C_Y+N}{1+r_{EUR}}}{P_Y}-1=\frac{5+\frac{105}{1{,}03}}{100{,}94}-1=5{,}946\% \tag{7}$$

**Krok 2. Stopa zwrotu z U (w USD)** – cena za rok przy stopie USD 4%:

$$R_U^{USD}=\frac{6+\frac{106}{1{,}04}}{100}-1=7{,}923\% \tag{8}$$

**Krok 3. Stopa zwrotu z U w EUR** (EUR → USD po $S_0$, na koniec USD → EUR po $S_1$):

$$1+R_U^{EUR}=\left(1+R_U^{USD}\right)\frac{S_0}{S_1} \tag{9}$$

**Krok 4. Warunek** $R_U^{EUR}=R_Y$:

$$S_1=S_0\cdot\frac{1+R_U^{USD}}{1+R_Y}=1{,}34\cdot\frac{1{,}07923}{1{,}05946}=1{,}3650 \tag{10}$$

### 1.3 Wartość opcji put wbudowanej w Y

**Krok 1. Rozkład spreadu:** spread zwykły zawiera premię kredytową (OAS) i „koszt opcji”:

$$\text{spread}=OAS+\text{koszt opcji}\Rightarrow\text{koszt opcji}=95-145=-50\ \text{pb} \tag{11}$$

**Krok 2. Interpretacja:** koszt opcji w konwencji spread − OAS wynosi −50 p.b., czyli korzyść inwestora wynosi **+50 p.b. p.a.** w jednostkach spreadu, a nie w cenie.

**Krok 3. Przeliczenie orientacyjne na cenę** (wzór z duration):

$$\Delta P/P\approx MD\cdot0{,}50\%=\frac{1{,}95}{1{,}045}\cdot0{,}5\%\approx1{,}87\cdot0{,}5\%\approx0{,}93\% \tag{12}$$

**Krok 4. Wpływ zmienności:**

$$P_{Y}=P_{\text{bez opcji}}+P_{put},\qquad \frac{\partial P_{put}}{\partial\sigma}>0\Rightarrow\sigma\uparrow\ \Rightarrow\ P_Y\uparrow \tag{13}$$

*Źródła metodyczne: FinsRise, Redington’s Immunisation Conditions (2026); FinsRise, Option-Adjusted Spread for CFA Level II (2026). Wartość opcji 50 p.b. jest miarą spreadową w uproszczeniu zadania.*

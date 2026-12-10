import { Flashcard } from '../types';

export const FLASHCARDS: readonly Flashcard[] = [
  {
    id: 'fc-spot',
    category: 'pojecie',
    topic: 'Stopy spot i krzywa dochodowości',
    front: 'Stopa spot',
    frontTex: 's_n',
    backText:
      'Rentowność do wykupu (YTM) obligacji zerokuponowej wolnej od ryzyka o terminie wykupu n lat przy kapitalizacji rocznej.',
  },
  {
    id: 'fc-yield-curve',
    category: 'pojecie',
    topic: 'Stopy spot i krzywa dochodowości',
    front: 'Krzywa dochodowości (struktura terminowa stóp)',
    backText:
      'Zależność stopy procentowej od terminu do wykupu. Może być rosnąca (normalna), płaska lub odwrócona. W zadaniu (wariant 2) jest rosnąca: 6%, 7%, 8%.',
  },
  {
    id: 'fc-forward-def',
    category: 'pojecie',
    topic: 'Stopy terminowe',
    front: 'Stopa terminowa (forward)',
    frontTex: 'f(t, T)',
    backText:
      'Stopa procentowa ustalona dziś na okres zaczynający się w przyszłości (od roku t do roku T), wyprowadzana z krzywej spot z warunku braku arbitrażu.',
    subpartRef: 'Podpunkt 4.1',
  },
  {
    id: 'fc-forward-formula',
    category: 'wzor',
    topic: 'Stopy terminowe',
    front: 'Wzór na annualizowaną stopę terminową f(t, T)',
    backText: 'Wynika z równości braku arbitrażu (1 + s_T)^T = (1 + s_t)^t · (1 + f(t,T))^(T−t).',
    backTex: 'f(t,T) = \\left[ \\frac{(1 + s_T)^T}{(1 + s_t)^t} \\right]^{\\frac{1}{T-t}} - 1',
    subpartRef: 'Podpunkt 4.1',
  },
  {
    id: 'fc-forward-1yr',
    category: 'wzor',
    topic: 'Stopy terminowe',
    front: 'Roczna stopa terminowa f(t, t+1)',
    backText: 'Szczególny przypadek dla okresu jednorocznego (T − t = 1).',
    backTex: 'f(t, t+1) = \\frac{(1 + s_{t+1})^{t+1}}{(1 + s_t)^t} - 1',
    subpartRef: 'Podpunkt 4.1',
  },
  {
    id: 'fc-forward-link',
    category: 'wzor',
    topic: 'Stopy terminowe',
    front: 'Łączenie stóp terminowych',
    backText:
      'Dwuletnia stopa terminowa f(1,3) jest średnią geometryczną rocznych stóp f(1,2) i f(2,3). Pozwala zweryfikować obliczenia.',
    backTex: '(1 + f(1,3))^2 = (1 + f(1,2)) \\cdot (1 + f(2,3))',
    subpartRef: 'Podpunkt 4.1',
  },
  {
    id: 'fc-forward-rising',
    category: 'pojecie',
    topic: 'Stopy terminowe',
    front: 'Relacja stóp terminowych i spot przy krzywej rosnącej',
    backText:
      'Przy rosnącej krzywej dochodowości (s₁ < s₂ < s₃) stopy terminowe są wyższe od odpowiadających im stóp spot (np. f(1,2) > s₂).',
  },
  {
    id: 'fc-expectations',
    category: 'pojecie',
    topic: 'Teorie struktury terminowej',
    front: 'Teoria czystych oczekiwań',
    backText:
      'Stopy terminowe są nieobciążonymi prognozami przyszłych stóp spot: E(ₜsₙ) = f(t, t+n). Oczekiwana stopa zwrotu z obligacji o różnych terminach w tym samym horyzoncie jest taka sama.',
    backTex: 'E({}_t s_n) = f(t, t+n)',
    subpartRef: 'Podpunkt 4.2',
  },
  {
    id: 'fc-liquidity',
    category: 'pojecie',
    topic: 'Teorie struktury terminowej',
    front: 'Teoria preferencji płynności',
    backText:
      'Inwestorzy wymagają dodatkowej premii za termin (ryzyko dłuższego zaangażowania), dlatego stopy terminowe są wyższe od oczekiwanych przyszłych stóp spot o premię za termin.',
  },
  {
    id: 'fc-segmentation',
    category: 'pojecie',
    topic: 'Teorie struktury terminowej',
    front: 'Teoria segmentacji rynku i preferowanego habitatu',
    backText:
      'Segmentacja: rynki różnych terminów są od siebie niezależne (popyt i podaż osobno w każdym segmencie). Preferowany habitat: inwestorzy preferują określony termin, ale zmienią go za odpowiednią premię.',
  },
  {
    id: 'fc-zero-price',
    category: 'wzor',
    topic: 'Wycena obligacji',
    front: 'Cena obligacji zerokuponowej dziś i za t lat',
    backText:
      'Dziś dyskontujemy bieżącą stopą spot s_T, a w chwili t — oczekiwaną stopą na pozostałe T − t lat, czyli f(t,T).',
    backTex: '\\begin{aligned} P_0 &= \\dfrac{N}{(1+s_T)^T} \\\\ P_t &= \\dfrac{N}{(1+f(t,T))^{T-t}} \\end{aligned}',
    subpartRef: 'Podpunkt 4.3',
  },
  {
    id: 'fc-coupon-price',
    category: 'wzor',
    topic: 'Wycena obligacji',
    front: 'Cena obligacji kuponowej ze stóp spot',
    backText:
      'Obligacja kuponowa to portfel obligacji zerokuponowych — zasada braku arbitrażu wymaga dyskontowania każdego przepływu właściwą stopą spot.',
    backTex: 'P_0 = \\sum_{k=1}^{T} \\frac{CF_k}{(1+s_k)^k}',
    subpartRef: 'Podpunkt 4.4',
  },
  {
    id: 'fc-coupon-future',
    category: 'wzor',
    topic: 'Wycena obligacji',
    front: 'Oczekiwana cena obligacji kuponowej w chwili t',
    backText:
      'Pozostałe po chwili t przepływy (po wypłacie kuponu w chwili t) dyskontujemy oczekiwanymi stopami terminowymi f(t, k).',
    backTex: 'P_t = \\sum_{k > t} \\frac{CF_k}{(1 + f(t,k))^{k-t}}',
    subpartRef: 'Podpunkt 4.4',
  },
  {
    id: 'fc-pull-to-par',
    category: 'pojecie',
    topic: 'Wycena obligacji',
    front: 'Premia, dyskonto oraz efekt „pull to par”',
    backText:
      'Kupon wyższy od stóp rynkowych daje cenę powyżej nominału (premia); niższy — poniżej nominału (dyskonto). Wraz ze zbliżaniem się wykupu cena zmierza do nominału („pull to par”).',
  },
  {
    id: 'fc-cy',
    category: 'wzor',
    topic: 'Miary rentowności',
    front: 'Rentowność bieżąca (Current Yield, CY)',
    backText:
      'Stosunek rocznego kuponu do bieżącej ceny rynkowej. Ignoruje zmianę ceny (zysk/stratę kapitałową) oraz reinwestycję kuponów.',
    backTex: 'CY = \\frac{C}{P_0}',
    subpartRef: 'Podpunkt 4.4',
  },
  {
    id: 'fc-ytm',
    category: 'pojecie',
    topic: 'Miary rentowności',
    front: 'Rentowność do wykupu (YTM)',
    backText:
      'Wewnętrzna stopa zwrotu obligacji przy założeniu trzymania do wykupu i reinwestycji wszystkich kuponów po stopie równej YTM. Dla obligacji kuponowej stanowi „średnią” stóp spot.',
    backTex: 'P_0 = \\sum_{k=1}^{T} \\frac{CF_k}{(1+y)^k}',
    subpartRef: 'Podpunkt 4.4',
  },
  {
    id: 'fc-tr1',
    category: 'wzor',
    topic: 'Całkowita stopa zwrotu',
    front: 'Całkowita stopa zwrotu w horyzoncie 1 roku',
    backText:
      'Uwzględnia zarówno otrzymany kupon C, jak i zmianę ceny obligacji (dla obligacji zerokuponowej C = 0).',
    backTex: 'TR_1 = \\frac{C + P_1}{P_0} - 1',
    subpartRef: 'Podpunkty 4.3, 4.4a',
  },
  {
    id: 'fc-wh',
    category: 'wzor',
    topic: 'Całkowita stopa zwrotu',
    front: 'Wartość końcowa inwestycji W_h (z reinwestycją kuponów)',
    backText:
      'Suma kuponów reinwestowanych po oczekiwanych stopach terminowych aż do końca horyzontu h oraz oczekiwanej ceny sprzedaży P_h.',
    backTex: 'W_2 = C \\cdot (1 + f(1,2)) + C + P_2',
    subpartRef: 'Podpunkt 4.4b',
  },
  {
    id: 'fc-annualization',
    category: 'wzor',
    topic: 'Całkowita stopa zwrotu',
    front: 'Annualizacja stopy zwrotu dla horyzontu h lat',
    backText:
      'Przy kapitalizacji rocznej stosujemy średnią geometryczną (pierwiastek stopnia h), a nie dzielenie arytmetyczne przez h.',
    backTex: 'TR_h = \\left( \\frac{W_h}{P_0} \\right)^{\\frac{1}{h}} - 1',
    subpartRef: 'Podpunkt 4.4b',
  },
  {
    id: 'fc-check',
    category: 'wzor',
    topic: 'Sprawdzian z teorii oczekiwań',
    front: 'Sprawdzian poprawności obliczeń z teorii oczekiwań',
    backText:
      'Oczekiwana annualizowana całkowita stopa zwrotu z dowolnej obligacji wolnej od ryzyka w horyzoncie h lat równa się dokładnie stopie spot s_h.',
    backTex: 'TR_h = s_h',
    subpartRef: 'Weryfikacja',
  },
  {
    id: 'fc-price-risk',
    category: 'pojecie',
    topic: 'Ryzyko stopy procentowej',
    front: 'Ryzyko cenowe vs ryzyko reinwestycji',
    backText:
      'Ryzyko cenowe: wzrost stóp obniża cenę obligacji przed wykupem. Ryzyko reinwestycji: niepewność stopy, po jakiej zostaną zainwestowane otrzymane kupony.',
  },
  {
    id: 'fc-duration',
    category: 'pojecie',
    topic: 'Ryzyko stopy procentowej',
    front: 'Duration (czas trwania)',
    backText:
      'Miara wrażliwości ceny obligacji na zmianę stóp procentowych oraz horyzont immunizacji, w którym ryzyko cenowe i ryzyko reinwestycji wzajemnie się równoważą.',
  },
  // ── Wycena obligacji (zakładka Wycena) ──
  {
    id: 'fc-wy-price',
    category: 'wzor',
    topic: 'Wycena',
    front: 'Cena obligacji kuponowej (jedna stopa y)',
    backText: 'Suma zdyskontowanych kuponów i nominału. Druga postać używa wzoru na rentę – przydaje się do szybkiej kontroli.',
    backTex: 'P = \\sum_{t=1}^{T} \\dfrac{C}{(1+y)^t} + \\dfrac{N}{(1+y)^T} = C \\cdot \\dfrac{1 - (1+y)^{-T}}{y} + \\dfrac{N}{(1+y)^T}',
  },
  {
    id: 'fc-wy-relations',
    category: 'pojecie',
    topic: 'Wycena',
    front: 'Premia, par, dyskonto i relacja c – CY – YTM',
    backText: 'c > YTM → cena powyżej nominału (premia) i c > CY > YTM. c = YTM → cena = nominał. c < YTM → cena poniżej nominału (dyskonto) i c < CY < YTM.',
  },
  {
    id: 'fc-wy-semi',
    category: 'wzor',
    topic: 'Wycena',
    front: 'Kupony płacone m razy w roku',
    backText: 'Kupon okresowy C/m, stopa na okres y/m, liczba okresów n = T · m. YTM kwotowana na rynku jest wtedy stopą nominalną.',
    backTex: 'P = \\sum_{k=1}^{n} \\dfrac{C/m}{(1+y/m)^k} + \\dfrac{N}{(1+y/m)^{n}}',
  },
  {
    id: 'fc-wy-ear',
    category: 'wzor',
    topic: 'Wycena',
    front: 'Efektywna roczna stopa (EAR)',
    backText: 'Przelicza stopę nominalną kapitalizowaną m razy w roku na stopę roczną. Np. 8% przy kuponach półrocznych daje 8,16%.',
    backTex: 'EAR = \\left(1 + \\dfrac{y}{m}\\right)^m - 1',
  },
  {
    id: 'fc-wy-ytm-interp',
    category: 'wzor',
    topic: 'Wycena',
    front: 'YTM metodą interpolacji liniowej',
    backText: 'Wybierz dwie stopy y₁ < y₂, dla których cena rynkowa P leży między P(y₁) a P(y₂). Gdy P leży poza przedziałem, to ekstrapolacja i wynik jest mniej dokładny.',
    backTex: 'y \\approx y_1 + \\dfrac{P(y_1) - P}{P(y_1) - P(y_2)} \\cdot (y_2 - y_1)',
  },
  {
    id: 'fc-wy-ytm-approx',
    category: 'wzor',
    topic: 'Wycena',
    front: 'Przybliżony wzór kontrolny na YTM',
    backText: 'Roczny kupon plus rozłożony liniowo zysk lub strata do wykupu, podzielone przez średnią z nominału i ceny. Służy tylko do sprawdzenia rzędu wielkości.',
    backTex: 'YTM \\approx \\dfrac{C + (N - P)/T}{(N + P)/2}',
  },
  {
    id: 'fc-wy-dirty',
    category: 'pojecie',
    topic: 'Wycena',
    front: 'Cena czysta a cena brudna',
    backText: 'Kwotowana jest cena czysta, a kupujący płaci cenę brudną = czysta + odsetki narosłe (AI). W dniu wypłaty kuponu cena brudna spada o kupon, a czysta nie zmienia się skokowo.',
    backTex: 'P_{\\text{brudna}} = P_{\\text{czysta}} + AI',
  },
  {
    id: 'fc-wy-ai',
    category: 'wzor',
    topic: 'Wycena',
    front: 'Odsetki narosłe (AI)',
    backText: 'Część bieżącego kuponu należna sprzedającemu za czas od ostatniego kuponu. Liczbę dni określa konwencja: ACT/ACT (obligacje skarbowe), ACT/365, 30/360.',
    backTex: 'AI = \\dfrac{C}{m} \\cdot \\dfrac{\\text{dni od ostatniego kuponu}}{\\text{dni w okresie kuponowym}}',
  },
  {
    id: 'fc-wy-dirty-formula',
    category: 'wzor',
    topic: 'Wycena',
    front: 'Cena brudna między kuponami',
    backText: 'w = dni do najbliższego kuponu / dni w okresie. Pierwszy przepływ dyskontujemy na w okresu, kolejne na 1 + w, 2 + w, …',
    backTex: 'P_{\\text{brudna}} = \\sum_{k=1}^{K} \\dfrac{CF_k}{(1+y/m)^{k-1+w}}',
  },
  // ── Duration i wypukłość (zakładka Duration) ──
  {
    id: 'fc-du-mac',
    category: 'wzor',
    topic: 'Duration i wypukłość',
    front: 'Duration Macaulaya',
    backText: 'Średni ważony czas otrzymania przepływów; wagi to udziały wartości bieżącej przepływów w cenie. Obligacja zerokuponowa: D_Mac = T, obligacja kuponowa: D_Mac < T.',
    backTex: 'D_{Mac} = \\dfrac{1}{P_0} \\sum_{t=1}^{T} \\dfrac{t \\cdot CF_t}{(1+y)^t}',
  },
  {
    id: 'fc-du-mod',
    category: 'wzor',
    topic: 'Duration i wypukłość',
    front: 'Duration zmodyfikowane i zmiana ceny',
    backText: 'O ile procent w przybliżeniu zmieni się cena przy zmianie rentowności o 1 p.p. Znak minus: wzrost rentowności obniża cenę.',
    backTex: 'D_{Mod} = \\dfrac{D_{Mac}}{1 + y/m}, \\qquad \\dfrac{\\Delta P}{P_0} \\approx -D_{Mod} \\cdot \\Delta y',
  },
  {
    id: 'fc-du-props',
    category: 'pojecie',
    topic: 'Duration i wypukłość',
    front: 'Od czego zależy duration',
    backText: 'Rośnie z terminem do wykupu (dla typowych obligacji), maleje przy wyższym kuponie i przy wyższej rentowności. Obligacja wieczysta: D_Mac = (1 + y)/y.',
  },
  {
    id: 'fc-du-dv01',
    category: 'wzor',
    topic: 'Duration i wypukłość',
    front: 'DV01 (BPV, PVBP)',
    backText: 'Zmiana wartości w złotych przy zmianie rentowności o 1 punkt bazowy (0,01 p.p.). Liczona od ceny, nie od nominału.',
    backTex: 'DV01 = D_{Mod} \\cdot P_0 \\cdot 0{,}0001',
  },
  {
    id: 'fc-du-hedge',
    category: 'wzor',
    topic: 'Duration i wypukłość',
    front: 'Zabezpieczenie pozycji przez DV01',
    backText: 'Liczba jednostek instrumentu zabezpieczającego, które trzeba sprzedać (lub kupić), aby wyzerować wrażliwość na równoległe przesunięcie stóp.',
    backTex: 'n_H = \\dfrac{DV01_{\\text{pozycji}}}{DV01_{\\text{instrumentu}}}',
  },
  {
    id: 'fc-du-eff',
    category: 'wzor',
    topic: 'Duration i wypukłość',
    front: 'Duration efektywne',
    backText: 'Liczone z cen po przesunięciu rentowności w dół (P₋) i w górę (P₊). Stosowane dla obligacji z opcjami (callable, putable) i MBS.',
    backTex: 'D_{Eff} = \\dfrac{P_{-} - P_{+}}{2 \\cdot P_0 \\cdot \\Delta y}',
  },
  {
    id: 'fc-du-conv',
    category: 'wzor',
    topic: 'Duration i wypukłość',
    front: 'Wypukłość (Conv)',
    backText: 'Mierzy zakrzywienie zależności cena–rentowność. Obligacja zerokuponowa: Conv = T(T + 1)/(1 + y)². Obligacje bez opcji mają wypukłość dodatnią.',
    backTex: 'Conv = \\dfrac{1}{P_0 (1+y)^2} \\sum_{t=1}^{T} \\dfrac{t(t+1) \\cdot CF_t}{(1+y)^t}',
  },
  {
    id: 'fc-du-taylor',
    category: 'wzor',
    topic: 'Duration i wypukłość',
    front: 'Zmiana ceny: duration + wypukłość',
    backText: 'Składnik z wypukłością jest dodatni niezależnie od kierunku zmiany stóp. W tej konwencji Conv jest bez ½ w definicji; niektóre podręczniki wliczają ½ do miary wypukłości.',
    backTex: '\\dfrac{\\Delta P}{P_0} \\approx -D_{Mod} \\cdot \\Delta y + \\tfrac{1}{2} \\cdot Conv \\cdot (\\Delta y)^2',
  },
  {
    id: 'fc-du-conv-eff',
    category: 'wzor',
    topic: 'Duration i wypukłość',
    front: 'Wypukłość efektywna',
    backText: 'Z tych samych trzech cen co duration efektywne. Obligacja callable przy niskich stopach może mieć wypukłość ujemną.',
    backTex: 'Conv_{Eff} = \\dfrac{P_{-} + P_{+} - 2P_0}{P_0 \\cdot (\\Delta y)^2}',
  },
  {
    id: 'fc-du-portfolio',
    category: 'wzor',
    topic: 'Duration i wypukłość',
    front: 'Duration portfela',
    backText: 'Średnia ważona duration składników, z wagami równymi udziałom w wartości rynkowej portfela (nie w nominale).',
    backTex: 'D_p = \\sum_i v_i D_i, \\qquad v_i = \\dfrac{V_i}{\\sum_j V_j}',
  },
  {
    id: 'fc-du-immun',
    category: 'pojecie',
    topic: 'Duration i wypukłość',
    front: 'Immunizacja – warunki Redingtona',
    backText: 'PV aktywów = PV zobowiązania, duration Macaulaya aktywów = horyzont, wypukłość aktywów ≥ wypukłość zobowiązania. Chroni przed jednorazową, równoległą zmianą stóp; wymaga rebalansowania.',
    backTex: 'PV_A = PV_L, \\quad D_A = D_L = H, \\quad Conv_A \\ge Conv_L',
  },
  {
    id: 'fc-du-barbell',
    category: 'pojecie',
    topic: 'Duration i wypukłość',
    front: 'Barbell a bullet',
    backText: 'Przy tym samym duration barbell (krótki + długi instrument) ma większą wypukłość niż bullet (przepływy w horyzoncie). Wygrywa przy równoległych przesunięciach. Przy zmianie nachylenia wynik zależy od kierunku: traci przy wzroście nachylenia krzywej (krótkie stopy w dół, długie w górę), zyskuje przy spłaszczeniu.',
  },
  {
    id: 'fc-du-weights',
    category: 'wzor',
    topic: 'Duration i wypukłość',
    front: 'Wagi portfela immunizującego z dwóch instrumentów',
    backText: 'Udział instrumentu o dłuższym duration D₂, gdy D₁ < H < D₂. Np. obligacje zerokuponowe 2- i 20-letnie przy H = 10: w₂ = 8/18 = 44,44%.',
    backTex: 'w_2 = \\dfrac{H - D_1}{D_2 - D_1}, \\qquad w_1 = 1 - w_2',
  },
  {
    id: 'fc-du-m2',
    category: 'wzor',
    topic: 'Duration i wypukłość',
    front: 'Miara M² (ryzyko immunizacji)',
    backText: 'Rozproszenie przepływów wokół horyzontu. Spośród portfeli spełniających warunki PV i duration najbezpieczniejszy jest ten o najmniejszym M²; bullet ma M² ≈ 0.',
    backTex: 'M^2 = \\sum_t w_t \\, (t - H)^2',
  },
  // ── Floatery i obligacje zamienne (zakładka Floatery) ──
  {
    id: 'fc-fl-def',
    category: 'pojecie',
    topic: 'Floatery',
    front: 'Floater (obligacja o zmiennym oprocentowaniu)',
    backText:
      'Obligacja, której kupon jest ustalany na początku każdego okresu według bieżącej stopy referencyjnej (np. WIBOR 6M) plus stała marża i wypłacany na końcu okresu. Przykład z polskiego rynku: obligacje skarbowe WZ.',
  },
  {
    id: 'fc-fl-coupon',
    category: 'wzor',
    topic: 'Floatery',
    front: 'Kupon floatera za okres k',
    backText:
      'Stopa referencyjna z dnia resetu na początku okresu plus marża q, podzielona przez liczbę płatności w roku m.',
    backTex: 'C_k = N \\cdot \\dfrac{r_{k-1} + q}{m}',
  },
  {
    id: 'fc-fl-reset',
    category: 'pojecie',
    topic: 'Floatery',
    front: 'Reset kuponu i cena w dniu resetu',
    backText:
      'Reset to ustalenie kuponu na kolejny okres. W dniu resetu, zaraz po wypłacie kuponu, cena floatera bez ryzyka kredytowego (marża wymagana = kwotowana) równa się nominałowi.',
    backTex: 'P(\\text{reset}) = N',
  },
  {
    id: 'fc-fl-between',
    category: 'wzor',
    topic: 'Floatery',
    front: 'Cena floatera między resetami',
    backText:
      'Dyskontujemy nominał i znany już kupon o czas τ do najbliższego resetu (cena brudna).',
    backTex: 'P = \\dfrac{N + C_{ustalony}}{(1 + r/m)^{m\\tau}} \\;\\overset{m=1}{=}\\; \\dfrac{N + C_{ustalony}}{(1 + r)^{\\tau}}',
  },
  {
    id: 'fc-fl-duration',
    category: 'wzor',
    topic: 'Floatery',
    front: 'Duration floatera',
    backText:
      'Duration Macaulaya floatera bez ryzyka kredytowego równa się czasowi do najbliższego resetu, nie terminowi do wykupu. D_Mod = τ/(1 + r/m) odpowiada dyskontowaniu (1 + r/m)^{mτ}; przy kapitalizacji rocznej D_Mod = τ/(1 + r).',
    backTex: 'D_{Mac} = \\tau, \\qquad D_{Mod} = \\dfrac{\\tau}{1 + r/m}',
  },
  {
    id: 'fc-fl-risk',
    category: 'pojecie',
    topic: 'Floatery',
    front: 'Ryzyka floatera',
    backText:
      'Małe ryzyko cenowe (krótkie duration), ale ryzyko dochodu (kupony spadną razem ze stopami) i ryzyko spreadu kredytowego: wzrost marży wymaganej obniża cenę także w dniu resetu.',
  },
  {
    id: 'fc-fl-margin',
    category: 'pojecie',
    topic: 'Floatery',
    front: 'Marża kwotowana vs marża wymagana (discount margin)',
    backText:
      'Marża kwotowana q jest zapisana w warunkach emisji. Marża wymagana d to marża, jakiej rynek oczekuje dziś od emitenta. Gdy d > q, floater jest poniżej nominału; gdy d < q, powyżej.',
  },
  {
    id: 'fc-fl-margin-price',
    category: 'wzor',
    topic: 'Floatery',
    front: 'Cena floatera w dniu resetu przy marży wymaganej d',
    backText:
      'Nominał minus wartość bieżąca brakujących płatności N·(d − q)/m przez n okresów, dyskontowanych stopą i = (r + d)/m.',
    backTex: 'P = N - N \\cdot \\dfrac{d - q}{m} \\cdot \\dfrac{1 - (1+i)^{-n}}{i}',
  },
  {
    id: 'fc-fl-cap',
    category: 'pojecie',
    topic: 'Floatery',
    front: 'Cap, floor i inverse floater',
    backText:
      'Cap ogranicza kupon od góry (P = floater − Cap), floor od dołu (P = floater + Floor). Inverse floater płaci X − r, więc jego cena reaguje na stopy mocniej niż obligacja stałokuponowa.',
  },
  {
    id: 'fc-fl-arrears',
    category: 'pojecie',
    topic: 'Floatery',
    front: 'Kupon ustalany z góry, płacony z dołu (in arrears)',
    backText:
      'Stopę kuponu floatera ustala się w dniu resetu na początku okresu, a kupon wypłaca na jego końcu. Dlatego między resetami kolejny kupon jest już znany i floater przypomina krótką obligację zapadającą w dniu najbliższego resetu.',
  },
  {
    id: 'fc-fl-caplet',
    category: 'wzor',
    topic: 'Floatery',
    front: 'Caplet i floorlet – wypłata za okres k',
    backText:
      'Cap to seria opcji kupna na stopę (capletów), floor to seria opcji sprzedaży na stopę (floorletów). Wypłata jest ustalana w dniu resetu i płacona na końcu okresu.',
    backTex:
      '\\text{caplet}_k = N\\dfrac{\\max(r_{k-1} + q - c_{max};\\, 0)}{m}, \\quad \\text{floorlet}_k = N\\dfrac{\\max(c_{min} - r_{k-1} - q;\\, 0)}{m}',
  },
  {
    id: 'fc-fl-collar',
    category: 'pojecie',
    topic: 'Floatery',
    front: 'Floater z capem i floorem (collar)',
    backText:
      'Zwykły floater + kupiony floor − sprzedany cap. Gdy zwykły floater kosztuje nominał (dzień resetu, bez dodatkowego ryzyka kredytowego), collar kosztuje mniej niż nominał tylko wtedy, gdy cap jest wart więcej niż floor.',
    backTex: 'P^{collar} = P^{fl} + \\text{Floor} - \\text{Cap}',
  },
  {
    id: 'fc-fl-inverse',
    category: 'wzor',
    topic: 'Floatery',
    front: 'Inverse floater – rozkład i cena',
    backText:
      'Obligację stałokuponową o kuponie c dzielimy po połowie na floater (kupon r) i inverse floater (kupon 2c − r). Cena inverse floatera to cena obligacji stałokuponowej minus cena floatera. Jeśli kupon inverse floatera ma floor 0, floater musi mieć cap 2c.',
    backTex: 'C^{inv} = N\\max(X - r;\\, 0), \\qquad P^{inv} = P^{st} - P^{fl}',
  },
  {
    id: 'fc-fl-inverse-duration',
    category: 'wzor',
    topic: 'Floatery',
    front: 'Duration inverse floatera',
    backText:
      'Duration ważone wartością części. Tuż przed ustaleniem kuponu D^fl = 0, a tuż po ustaleniu D^fl = długość okresu (np. 1 rok). Inverse floater przejmuje prawie całe ryzyko stopy obligacji stałokuponowej, więc jego duration może przekroczyć termin do wykupu (obligacja 3-letnia 6% podzielona po połowie: 5,67 przed i 4,67 po ustaleniu rocznego kuponu). To nie średni termin przepływów (2,83), tylko miara wrażliwości: D_Mod przed ustaleniem = 5,67/1,06 = 5,35.',
    backTex: 'D^{inv} = \\dfrac{P^{st} D^{st} - P^{fl} D^{fl}}{P^{inv}}',
  },
  {
    id: 'fc-fl-convertible',
    category: 'wzor',
    topic: 'Floatery',
    front: 'Obligacja zamienna – rozkład',
    backText:
      'Obligacja zwykła plus k europejskich opcji kupna na akcje z ceną wykonania K = N/k (uproszczenie egzaminacyjne: zamiana tylko w dniu wykupu, bez dywidend i rozwodnienia). Działa także dla floatera zamiennego, bo wartość opcji nie zależy od kuponu.',
    backTex: '\\max(N;\\, kS_T) = N + k\\max(S_T - K;\\, 0), \\quad V = B + k \\cdot C_{BS}',
  },
  {
    id: 'fc-fl-conversion',
    category: 'wzor',
    topic: 'Floatery',
    front: 'Wartość konwersyjna i premia konwersyjna',
    backText:
      'Wartość konwersyjna to dzisiejsza wartość akcji, na które można zamienić obligację. Premia mówi, o ile cena obligacji ją przewyższa.',
    backTex: 'WK = k \\cdot S_0, \\qquad \\text{premia} = \\dfrac{V - WK}{WK}',
  },
  {
    id: 'fc-fl-convertible-margin',
    category: 'pojecie',
    topic: 'Floatery',
    front: 'Marża floatera zamiennego',
    backText:
      'Niższa niż marża zwykłego floatera tego emitenta: inwestor płaci za opcję zamiany rezygnacją z części marży. PV utraconej marży = wartość opcji. W zadaniu KNF z 2009 r.: 78 p.b. zamiast 300 p.b.',
  },
  // ── Spready, opcje wbudowane, bootstrapping, waluty (powtórka KNF) ──
  {
    id: 'fc-sp-bootstrap-idea',
    category: 'pojecie',
    topic: 'Stopy spot i krzywa dochodowości',
    front: 'Bootstrapping – na czym polega?',
    backText:
      'Stopy spot wyznacza się po kolei z cen obligacji kuponowych: s₁ z obligacji 1-rocznej, potem z ceny obligacji 2-letniej odejmuje się PV pierwszego kuponu (dyskontowanego znanym s₁) i z reszty wylicza s₂, i tak dalej. Przykład: s₁ = 5%, obligacja 2-letnia z kuponem 5,5% po 100 daje s₂ ≈ 5,51%.',
  },
  {
    id: 'fc-sp-bootstrap-formula',
    category: 'wzor',
    topic: 'Stopy spot i krzywa dochodowości',
    front: 'Bootstrapping – wzór na stopę spot sₙ',
    backText:
      'Od ceny odejmujemy PV wszystkich wcześniejszych kuponów, dyskontowanych już znanymi stopami spot. Ostatni przepływ (kupon + nominał) dyskontuje się szukaną stopą sₙ.',
    backTex: '(1+s_n)^n = \\dfrac{C + N}{P_n - \\sum_{t=1}^{n-1} \\dfrac{C}{(1+s_t)^t}}',
  },
  {
    id: 'fc-sp-ytm-vs-spot',
    category: 'pojecie',
    topic: 'Stopy spot i krzywa dochodowości',
    front: 'YTM a stopy spot – czym się różni dyskontowanie?',
    backText:
      'YTM dyskontuje wszystkie przepływy jedną stopą; stopy spot dyskontują każdy przepływ stopą właściwą dla jego terminu. Obie metody dają tę samą cenę, ale YTM jest tylko „uśrednieniem” stóp spot ważonym przepływami. Dlatego dwie obligacje o tym samym terminie i różnych kuponach mogą mieć różne YTM (efekt kuponu), choć wycena stopami spot jest spójna.',
  },
  {
    id: 'fc-sp-g-i-spread',
    category: 'pojecie',
    topic: 'Spready i opcje wbudowane',
    front: 'G-spread i I-spread',
    backText:
      'G-spread = YTM obligacji minus YTM obligacji skarbowej o tym samym terminie (zwykle interpolowana). I-spread = YTM obligacji minus stopa swap o tym samym terminie. Oba porównują pojedyncze rentowności, więc ignorują kształt krzywej.',
  },
  {
    id: 'fc-sp-z-spread',
    category: 'wzor',
    topic: 'Spready i opcje wbudowane',
    front: 'Z-spread – definicja',
    backText:
      'Stały spread Z dodany do każdej stopy spot krzywej bazowej tak, by PV przepływów równała się cenie rynkowej. Nazywany zero-volatility spread, bo zakłada stałe przepływy, czyli brak zmienności stóp wpływającej na wykonanie opcji.',
    backTex: 'P = \\sum_{t=1}^{n} \\dfrac{CF_t}{(1 + s_t + Z)^t}',
  },
  {
    id: 'fc-sp-z-vs-options',
    category: 'pojecie',
    topic: 'Spready i opcje wbudowane',
    front: 'Dlaczego Z-spread nie wystarcza dla obligacji z opcjami?',
    backText:
      'Z-spread przyjmuje przepływy jak dla obligacji bez opcji. Przy obligacji callable część spreadu jest zapłatą za opcję sprzedaną emitentowi, a nie za ryzyko kredytowe i płynności. Z-spread miesza więc te dwa składniki; rozdziela je dopiero OAS.',
  },
  {
    id: 'fc-sp-oas',
    category: 'pojecie',
    topic: 'Spready i opcje wbudowane',
    front: 'OAS (option-adjusted spread)',
    backText:
      'Stały spread dodawany do stóp w modelu stóp procentowych (drzewo lub ścieżki Monte Carlo), przy którym modelowa wartość obligacji, z uwzględnieniem wykonania opcji w każdym węźle lub na każdej ścieżce, równa się cenie rynkowej. To spread „po wyłączeniu opcji”: zostaje w nim ryzyko kredytowe i płynności.',
  },
  {
    id: 'fc-sp-option-cost',
    category: 'wzor',
    topic: 'Spready i opcje wbudowane',
    front: 'Koszt opcji w punktach bazowych',
    backText:
      'Callable: inwestor sprzedał opcję emitentowi, więc Z > OAS i koszt opcji jest dodatni. Putable: inwestor kupił opcję, więc Z < OAS i koszt opcji jest ujemny (inwestor oddaje część spreadu).',
    backTex: '\\text{koszt opcji} = Z\\text{-spread} - \\text{OAS}',
  },
  {
    id: 'fc-sp-oas-tree',
    category: 'pojecie',
    topic: 'Spready i opcje wbudowane',
    front: 'Wyznaczanie OAS na drzewie dwumianowym – kroki',
    backText:
      '1) Kalibracja drzewa do krzywej bazowej, tak by wyceniało obligacje bez opcji po cenach rynkowych. 2) Dodanie próbnego OAS do stopy w każdym węźle. 3) Indukcja wstecz: w węźle wartość = min(wartość kontynuacji, cena call) dla callable albo max(…, cena put) dla putable. 4) Zmiana OAS i powtórka, aż wartość modelowa = cena rynkowa.',
  },
  {
    id: 'fc-sp-monte-carlo',
    category: 'pojecie',
    topic: 'Spready i opcje wbudowane',
    front: 'Kiedy Monte Carlo zamiast drzewa?',
    backText:
      'Gdy przepływy zależą od całej ścieżki stóp, a nie tylko od bieżącego poziomu, np. przedpłaty w MBS zależą od wcześniejszych refinansowań. Symuluje się wiele ścieżek, dyskontuje przepływy stopami ścieżki + OAS i uśrednia wynik.',
  },
  {
    id: 'fc-sp-oas-vol',
    category: 'pojecie',
    topic: 'Spready i opcje wbudowane',
    front: 'Wpływ zakładanej zmienności stóp na OAS',
    backText:
      'Wyższa zmienność podnosi wartość opcji. Callable: modelowa wartość obligacji spada, więc OAS zgodny z ceną rynkową maleje. Putable: wartość obligacji rośnie, więc OAS rośnie. Dlatego OAS jest wielkością modelową i porównuje się go tylko przy tych samych założeniach.',
  },
  {
    id: 'fc-sp-oas-rv',
    category: 'pojecie',
    topic: 'Spready i opcje wbudowane',
    front: 'Wysoki OAS na tle podobnych obligacji – interpretacja',
    backText:
      'Przy podobnym ryzyku kredytowym i płynności obligacja z wyższym OAS jest relatywnie tania (inwestor dostaje więcej za te same ryzyka). Wniosek jest poprawny tylko wtedy, gdy porównywane OAS policzono tym samym modelem i tą samą zmiennością.',
  },
  {
    id: 'fc-sp-ytw',
    category: 'pojecie',
    topic: 'Spready i opcje wbudowane',
    front: 'YTW (yield to worst)',
    backText:
      'Najniższa z rentowności: do wykupu oraz do każdej daty, w której emitent może wykupić obligację (yield to call). Ostrożna miara dla obligacji callable notowanej powyżej ceny wykupu.',
  },
  {
    id: 'fc-sp-negative-convexity',
    category: 'pojecie',
    topic: 'Spready i opcje wbudowane',
    front: 'Price compression obligacji callable',
    backText:
      'Gdy stopy spadają, cena obligacji callable rośnie coraz wolniej i zbliża się do ceny wykupu, bo rośnie szansa, że emitent wykupi obligację. Krzywa cena–rentowność zagina się w dół: to wypukłość ujemna. Putable ma odwrotnie: cena nie spada poniżej ok. ceny put.',
  },
  {
    id: 'fc-sp-dts',
    category: 'wzor',
    topic: 'Spready i opcje wbudowane',
    front: 'Spread duration i DTS',
    backText:
      'Spread duration mierzy procentową zmianę ceny na zmianę spreadu o 1 pkt proc. DTS (duration times spread) mnoży ją przez poziom spreadu, bo spready szerokie zmieniają się zwykle proporcjonalnie bardziej.',
    backTex: '\\dfrac{\\Delta P}{P} \\approx -D_{spread}\\,\\Delta s, \\qquad DTS = D_{spread} \\cdot s',
  },
  {
    id: 'fc-sp-fx',
    category: 'wzor',
    topic: 'Całkowita stopa zwrotu',
    front: 'Stopa zwrotu z obligacji w walucie obcej',
    backText:
      'Zwrot w walucie obligacji i zmiana kursu składają się multiplikatywnie. e to procentowa zmiana kursu waluty obligacji wobec złotego. Przybliżenie addytywne r ≈ r_lok + e pomija iloczyn r_lok · e.',
    backTex: '1 + r_{PLN} = (1 + r_{lok})(1 + e)',
  },
  {
    id: 'fc-sp-rolldown',
    category: 'pojecie',
    topic: 'Całkowita stopa zwrotu',
    front: 'Roll-down',
    backText:
      'Przy rosnącej i niezmienionej krzywej obligacja z czasem „zjeżdża” na krótszy termin z niższą rentownością, więc jej cena rośnie ponad to, co wynika z samego upływu czasu. Zwrot w horyzoncie przekracza wtedy dzisiejszą YTM.',
  },
  {
    id: 'fc-knf-ciagla',
    category: 'wzor',
    topic: 'Zadania KNF',
    front: 'Kapitalizacja ciągła: czynnik dyskontowy i przeliczanie stóp',
    backText:
      'Np. z = 4,5% daje d₁ = e^(−0,045) = 0,95600 i roczną stopę efektywną 4,603%. Konwencja zadania KNF z maja 2011.',
    backTex: 'd_t = e^{-z_t t}, \\qquad z = \\ln(1+r), \\qquad r = e^{z} - 1',
  },
  {
    id: 'fc-knf-forward-ciagla',
    category: 'wzor',
    topic: 'Zadania KNF',
    front: 'Stopa forward przy kapitalizacji ciągłej',
    backText: 'Wzór jest liniowy w stopach spot. Np. z₄ = 5,2%, z₅ = 5,3%: f(4,5) = 26,5% − 20,8% = 5,70%.',
    backTex: 'f_{a,b} = \\dfrac{z_b\\,b - z_a\\,a}{b - a}',
  },
  {
    id: 'fc-knf-ytm2',
    category: 'wzor',
    topic: 'Zadania KNF',
    front: 'YTM obligacji z dwoma przepływami (bez iteracji)',
    backText: 'Podstawiamy v = 1/(1+y). Np. kupon 5, cena 100,94: v = 0,95696, y = 4,498% (obligacja Y, 18.12.2011).',
    backTex: '(C+N)\\,v^2 + C\\,v - P = 0 \;\\Rightarrow\; v = \\dfrac{-C + \\sqrt{C^2 + 4P(C+N)}}{2(C+N)}',
  },
  {
    id: 'fc-knf-ytm-zero',
    category: 'wzor',
    topic: 'Zadania KNF',
    front: 'YTM sprzedaży, przy której roczna stopa zwrotu jest zerowa',
    backText: 'Kupon i cena sprzedaży muszą odtworzyć cenę zakupu: P₁ = P₀ − C. Np. 105/95,94 − 1 = 9,44%.',
    backTex: 'y_1 = \\dfrac{C+N}{P_0 - C} - 1',
  },
  {
    id: 'fc-knf-hd',
    category: 'pojecie',
    topic: 'Zadania KNF',
    front: 'Horyzont równy duration',
    backText:
      'Przy małej, natychmiastowej, równoległej zmianie stóp efekt cenowy i efekt reinwestycji znoszą się, więc zrealizowana stopa zwrotu ≈ YTM z dnia zakupu. Przy dużej lub odłożonej zmianie dokładny horyzont trzeba policzyć.',
  },
  {
    id: 'fc-knf-hstar',
    category: 'wzor',
    topic: 'Zadania KNF',
    front: 'Horyzont, w którym stopa zwrotu = YTM z dnia zakupu (zmiana stóp w chwili T₁)',
    backText:
      'W* – wartość po zmianie stóp, W – wartość bez zmiany, i₀ → i₁ stopy okresowe, m – okresy w roku. Egzamin 12.12.2010: H* = 6,90 roku przy duration 6,77.',
    backTex: 'H^{*} = T_1 + \\dfrac{\\ln(W_{T_1}^{*}/W_{T_1})}{m\\,\\ln\\left(\\frac{1+i_0}{1+i_1}\\right)}',
  },
  {
    id: 'fc-knf-imm-udzialy',
    category: 'wzor',
    topic: 'Zadania KNF',
    front: 'Portfel immunizujący z dwóch instrumentów: udziały i liczba sztuk',
    backText: 'Maj 2011: bon (D = 1) + obligacja 5-letnia (D = 4,538), D_L = 1,860 → 75,69% / 24,31%, czyli 4050,3 i 1265,7 sztuk.',
    backTex: 'u_a = \\dfrac{D_L - D_b}{D_a - D_b}, \\qquad n_a = \\dfrac{u_a\\,PV_L}{P_a}',
  },
  {
    id: 'fc-knf-imm-3',
    category: 'pojecie',
    topic: 'Zadania KNF',
    front: 'Immunizacja trzema instrumentami',
    backText:
      'Warunki PV i duration to dwa równania z trzema niewiadomymi – rodzina portfeli z jednym stopniem swobody. Wybór ogranicza warunek C_A ≥ C_L: w maju 2011 udział bonu co najmniej 23,2%.',
  },
  {
    id: 'fc-knf-fx',
    category: 'wzor',
    topic: 'Zadania KNF',
    front: 'Kurs zrównujący stopy zwrotu (S – waluta obca za 1 jednostkę krajowej)',
    backText: '18.12.2011: 1,34 · 1,07923/1,05946 = 1,3650 USD za 1 EUR. Przy wyższym kursie lepsza obligacja w EUR.',
    backTex: 'S_1^{*} = S_0 \\cdot \\dfrac{1 + R_{obca}}{1 + R_{kraj}}',
  },
  {
    id: 'fc-knf-put',
    category: 'pojecie',
    topic: 'Zadania KNF',
    front: 'Wartość opcji put z OAS (18.12.2011)',
    backText:
      'Koszt opcji = spread − OAS = 95 − 145 = −50 p.b.: opcja należy do inwestora i jest warta 50 p.b. rocznie. Wzrost zmienności stóp podnosi wartość opcji put, a więc i cenę obligacji.',
  },
];

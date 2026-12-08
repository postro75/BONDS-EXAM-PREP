import type { TabId } from '../types';

/**
 * Mapa myśli „Instrumenty i analiza rynku dochodu stałego”.
 * Struktura gałęzi odpowiada mapie przygotowanej przez autora strony;
 * wyjaśnienia napisano od nowa i sprawdzono z teorią na stronie (Fabozzi, Jajuga).
 * W tekstach fragmenty $…$ są renderowane KaTeX-em.
 */

export interface MindNode {
  id: string;
  label: string;
  explanation: string;
  /** Wzór pokazywany pod wyjaśnieniem (display) */
  tex?: string;
  /** Zakładka strony, w której temat jest omówiony szerzej */
  seeAlso?: TabId;
  children?: MindNode[];
}

export const MIND_MAP: MindNode = {
  id: 'root',
  label: 'Instrumenty i analiza rynku dochodu stałego',
  explanation:
    'Mapa porządkuje materiał do egzaminu z obligacji: od wyceny i oznaczeń, przez wrażliwość ceny na stopy i immunizację, po spready, opcje wbudowane i zarządzanie portfelem indeksowym. Kliknij węzeł, żeby zobaczyć wyjaśnienie; strzałka rozwija gałąź.',
  children: [
    {
      id: 'wycena',
      label: 'Wycena obligacji i przepływy',
      explanation:
        'Cena obligacji to wartość bieżąca przyszłych przepływów: kuponów i nominału. Wszystkie dalsze miary (rentowność, duration, spready) wynikają z tej jednej zależności.',
      seeAlso: 'wycena',
      children: [
        {
          id: 'oznaczenia',
          label: 'Oznaczenia: N, C, P, YTM',
          explanation:
            '$N$ – wartość nominalna (wypłacana przy wykupie), $C$ – kupon (stopa kuponowa razy $N$), $P$ – cena, $YTM$ – stopa dochodu w terminie do wykupu, czyli jedna stopa dyskontowa, przy której PV przepływów równa się cenie.',
        },
        {
          id: 'spot',
          label: 'Stopy zerokuponowe i bootstrapping',
          explanation:
            'Stopa spot $s_t$ to rentowność obligacji zerokuponowej o terminie $t$. Gdy rynek nie ma takich obligacji, stopy spot wyznacza się kolejno z cen obligacji kuponowych (bootstrapping): $s_1$ z obligacji 1-rocznej, $s_2$ z 2-letniej po odjęciu PV pierwszego kuponu itd.',
          tex: '(1+s_n)^n = \\dfrac{C + N}{P_n - \\sum_{t=1}^{n-1} C/(1+s_t)^t}',
          seeAlso: 'teoria',
          children: [
            {
              id: 's1s2',
              label: 'Stopy s₁, s₂',
              explanation:
                'Przykład: $s_1 = 5\\%$, obligacja 2-letnia z kuponem $5{,}5\\%$ kosztuje 100. Wtedy $100 - 5{,}5/1{,}05 = 94{,}76$ to PV ostatniego przepływu $105{,}5$, więc $(1+s_2)^2 = 105{,}5/94{,}76$ i $s_2 \\approx 5{,}51\\%$.',
            },
            {
              id: 'forward',
              label: 'Stopy terminowe f(a,b)',
              explanation:
                'Stopa terminowa $f_{a,b}$ to stopa na okres od $a$ do $b$, ustalona dziś i wynikająca z braku arbitrażu między stopami spot.',
              tex: '(1+f_{a,b})^{b-a} = \\dfrac{(1+s_b)^b}{(1+s_a)^a}',
              seeAlso: 'wzory',
            },
          ],
        },
        {
          id: 'cena-pv',
          label: 'Cena jako suma PV',
          explanation:
            'Wycena „po krzywej”: każdy przepływ dyskontuje się stopą spot właściwą dla jego terminu. To podejście bez arbitrażu – obligacja jest koszykiem obligacji zerokuponowych.',
          tex: 'P = \\sum_{t=1}^{n} \\dfrac{CF_t}{(1+s_t)^t}',
        },
        {
          id: 'ytm-disc',
          label: 'Dyskontowanie YTM',
          explanation:
            'YTM to jedna stopa dla wszystkich przepływów. Daje tę samą cenę co stopy spot, ale jest ich uśrednieniem ważonym przepływami, więc obligacje o tym samym terminie i różnych kuponach mają różne YTM. YTM jest zrealizowaną stopą zwrotu tylko przy trzymaniu do wykupu i reinwestowaniu kuponów po YTM.',
          tex: 'P = \\sum_{t=1}^{n} \\dfrac{C}{(1+YTM)^t} + \\dfrac{N}{(1+YTM)^n}',
        },
      ],
    },
    {
      id: 'wrazliwosc',
      label: 'Wrażliwość cenowa i duration',
      explanation:
        'Cena obligacji spada, gdy rentowność rośnie. Duration mierzy siłę tej reakcji w pierwszym przybliżeniu, convexity – krzywiznę zależności.',
      seeAlso: 'duration',
      children: [
        {
          id: 'macaulay',
          label: 'Duration Macaulaya',
          explanation:
            'Średni ważony czas otrzymania przepływów; wagami są udziały PV przepływów w cenie. Dla obligacji zerokuponowej równa się terminowi do wykupu, dla kuponowej jest krótsze.',
          tex: 'D = \\dfrac{1}{P}\\sum_{t=1}^{n} \\dfrac{t \\cdot CF_t}{(1+y)^t}',
        },
        {
          id: 'md',
          label: 'Duration zmodyfikowane',
          explanation:
            'Przybliżona procentowa zmiana ceny przy zmianie rentowności o 1 pkt proc. Przy kapitalizacji rocznej $D_{mod} = D/(1+y)$.',
          tex: '\\dfrac{\\Delta P}{P} \\approx -D_{mod}\\,\\Delta y',
        },
        {
          id: 'cx',
          label: 'Wypukłość (convexity)',
          explanation:
            'Poprawka drugiego rzędu. Dla obligacji bez opcji jest dodatnia, więc samo duration zawyża spadek ceny przy wzroście stóp i zaniża wzrost przy spadku. Obligacja callable przy niskich stopach może mieć wypukłość ujemną.',
          tex: '\\dfrac{\\Delta P}{P} \\approx -D_{mod}\\,\\Delta y + \\tfrac{1}{2}\\,CX\\,(\\Delta y)^2',
        },
      ],
    },
    {
      id: 'typy',
      label: 'Typy i klasyfikacja obligacji',
      explanation: 'Obligacje różnią się konstrukcją kuponu, opcjami wbudowanymi i emitentem.',
      seeAlso: 'podstawy',
      children: [
        {
          id: 'kupony',
          label: 'Rodzaje kuponów',
          explanation: 'Konstrukcja kuponu decyduje o tym, jak cena reaguje na zmiany stóp.',
          children: [
            {
              id: 'staly',
              label: 'Stały',
              explanation:
                'Kupon znany z góry. Cena silnie zależy od stóp rynkowych; duration rośnie z terminem do wykupu.',
            },
            {
              id: 'zmienny',
              label: 'Zmienny (floater)',
              explanation:
                'Kupon = stopa referencyjna + marża, ustalany na kolejne okresy. W dniu ustalenia kuponu (przy marży równej wymaganej) cena wraca do nominału, więc duration jest bliskie czasowi do najbliższego resetu.',
              seeAlso: 'floatery',
            },
            {
              id: 'zero',
              label: 'Zerowy (obligacja zerokuponowa)',
              explanation:
                'Brak kuponów, sprzedaż z dyskontem. Duration Macaulaya równa się terminowi do wykupu, brak ryzyka reinwestycji.',
            },
            {
              id: 'pik',
              label: 'PIK (payment-in-kind)',
              explanation:
                'Emitent może płacić odsetki dodatkowymi obligacjami zamiast gotówką. Spotykane w finansowaniu lewarowanym; zwiększa zadłużenie emitenta i ryzyko kredytowe.',
            },
          ],
        },
        {
          id: 'opcje',
          label: 'Opcje wbudowane',
          explanation:
            'Opcja zmienia przepływy w zależności od stóp lub kursu akcji, więc zmienia cenę i wrażliwość obligacji.',
          children: [
            {
              id: 'callable',
              label: 'Callable',
              explanation:
                'Emitent ma prawo wcześniejszego wykupu. Inwestor sprzedał opcję, więc obligacja jest tańsza od zwykłej: $P_{callable} = P_{zwykła} - V_{call}$. Przy spadku stóp cena „przykleja się” do ceny wykupu.',
            },
            {
              id: 'putable',
              label: 'Putable',
              explanation:
                'Inwestor ma prawo odsprzedać obligację emitentowi. Opcja należy do inwestora: $P_{putable} = P_{zwykła} + V_{put}$. Cena nie spada wyraźnie poniżej ceny put.',
            },
            {
              id: 'convertible',
              label: 'Convertible',
              explanation:
                'Inwestor może zamienić obligację na akcje. Wartość ≈ obligacja zwykła + opcje kupna na akcje; dlatego kupon lub marża są niższe niż w zwykłej obligacji emitenta.',
              seeAlso: 'floatery',
            },
          ],
        },
        {
          id: 'emitenci',
          label: 'Emitenci',
          explanation: 'Emitent wyznacza ryzyko kredytowe i benchmark, wobec którego mierzy się spread.',
          children: [
            {
              id: 'skarbowe',
              label: 'Skarbowe',
              explanation:
                'Emitowane przez państwo we własnej walucie; zwykle traktowane jako wolne od ryzyka kredytowego i używane jako krzywa bazowa.',
            },
            {
              id: 'korporacyjne',
              label: 'Korporacyjne',
              explanation:
                'Wyższa rentowność niż skarbowe o tym samym terminie: spread wynagradza ryzyko kredytowe, płynności i ewentualne opcje.',
            },
            {
              id: 'ratingi',
              label: 'Ratingi',
              explanation:
                'Ocena agencji (S&P, Moody’s, Fitch). Granica investment grade to BBB− / Baa3; niżej są obligacje high yield. Obniżenie ratingu zwykle poszerza spread i obniża cenę.',
            },
          ],
        },
      ],
    },
    {
      id: 'immunizacja',
      label: 'Immunizacja portfela',
      explanation:
        'Budowa portfela, który pozwala pokryć zobowiązanie mimo zmiany stóp procentowych.',
      seeAlso: 'duration',
      children: [
        {
          id: 'zasada',
          label: 'Zasada działania',
          explanation:
            'Po zmianie stóp działają dwa przeciwne efekty: ryzyko ceny (wzrost stóp obniża wartość obligacji) i ryzyko reinwestycji (wzrost stóp podnosi dochód z reinwestowanych kuponów). Przy duration portfela równym horyzontowi te efekty się znoszą (dla małej, równoległej zmiany).',
          children: [
            {
              id: 'ochrona',
              label: 'Ochrona wartości',
              explanation:
                'Celem jest zapewnienie, że wartość portfela na koniec horyzontu nie spadnie poniżej wartości zobowiązania.',
            },
            {
              id: 'rownowaga',
              label: 'Ryzyko ceny vs reinwestycji',
              explanation:
                'Krótkie duration: przewaga ryzyka reinwestycji. Długie duration: przewaga ryzyka ceny. Duration = horyzont równoważy oba.',
            },
          ],
        },
        {
          id: 'warianty',
          label: 'Warianty immunizacji',
          explanation: 'Różne sytuacje wymagają różnych technik.',
          children: [
            {
              id: 'horyzont',
              label: 'Horyzont (jedno zobowiązanie)',
              explanation:
                'Jedno zobowiązanie w terminie $H$: PV aktywów = PV zobowiązania i $D_A = H$. Po zmianie stóp i z upływem czasu portfel trzeba rebalansować.',
            },
            {
              id: 'redington',
              label: 'Redington',
              explanation:
                'Wiele zobowiązań: PV aktywów = PV zobowiązań, duration aktywów = duration zobowiązań, a rozproszenie (convexity) aktywów większe niż zobowiązań.',
              tex: 'PV_A = PV_L,\\quad D_A = D_L,\\quad CX_A > CX_L',
            },
            {
              id: 'cfm',
              label: 'Cash flow matching',
              explanation:
                'Dobór obligacji tak, by ich przepływy pokrywały terminy i kwoty zobowiązań. Eliminuje ryzyko reinwestycji, ale zwykle jest droższy od immunizacji opartej na duration.',
            },
          ],
        },
        {
          id: 'struktura',
          label: 'Struktura portfela',
          explanation: 'To samo duration można uzyskać różnym rozkładem terminów.',
          children: [
            {
              id: 'barbell',
              label: 'Barbell',
              explanation:
                'Obligacje krótkie i długie, bez środka. Przy tym samym duration ma większą convexity niż bullet, więc lepiej znosi duże równoległe przesunięcia, ale jest narażony na zmianę kształtu krzywej: zwykle wypada lepiej od bulleta przy spłaszczeniu krzywej, a gorzej przy wzroście jej nachylenia.',
            },
            {
              id: 'bullet',
              label: 'Bullet',
              explanation:
                'Obligacje skupione wokół jednego terminu, zwykle bliskiego horyzontowi. Mniejsza convexity, ale mniejsze ryzyko zmiany kształtu krzywej przy immunizacji jednego zobowiązania.',
            },
          ],
        },
      ],
    },
    {
      id: 'spready',
      label: 'Analiza spreadów i opcji',
      explanation:
        'Spread mierzy dodatkową rentowność obligacji względem benchmarku. Różne miary spreadu różnie traktują krzywą i opcje.',
      seeAlso: 'floatery',
      children: [
        {
          id: 'yield-spread',
          label: 'Yield spread (G, I)',
          explanation:
            'Różnica rentowności: G-spread względem obligacji skarbowej o tym samym terminie, I-spread względem stopy swap. Proste, ale pomijają kształt krzywej.',
        },
        {
          id: 'z-spread',
          label: 'Z-spread',
          explanation:
            'Stały spread dodany do każdej stopy spot, przy którym PV przepływów równa się cenie. „Zero-volatility”: przepływy traktowane jako pewne, więc przy obligacji z opcją zawiera także koszt opcji.',
          tex: 'P = \\sum_{t} \\dfrac{CF_t}{(1+s_t+Z)^t}',
        },
        {
          id: 'oas',
          label: 'OAS',
          explanation:
            'Spread po usunięciu wpływu opcji, liczony w modelu stóp procentowych. Koszt opcji = Z-spread − OAS: dodatni dla callable, ujemny dla putable.',
          tex: '\\text{koszt opcji} = Z - OAS',
          children: [
            {
              id: 'oas-opcje',
              label: 'Obligacje z opcjami',
              explanation:
                'Dla callable $Z > OAS$, bo część spreadu to zapłata za opcję sprzedaną emitentowi. Wyższa zakładana zmienność stóp → droższa opcja → niższy OAS callable (dla putable – wyższy).',
            },
            {
              id: 'oas-wylaczenie',
              label: 'Wyłączenie opcji',
              explanation:
                'OAS zostawia w spreadzie tylko wynagrodzenie za ryzyko kredytowe i płynności, więc pozwala porównać obligacje o różnych opcjach. Wyższy OAS przy podobnym ryzyku oznacza obligację relatywnie tanią.',
            },
            {
              id: 'oas-metody',
              label: 'Monte Carlo i drzewa',
              explanation:
                'Drzewo dwumianowe (indukcja wstecz, w węźle min(wartość, cena call)) dla opcji zależnych od bieżącego poziomu stóp. Monte Carlo dla przepływów zależnych od ścieżki, np. MBS z przedpłatami. W obu metodach OAS dobiera się iteracyjnie do ceny rynkowej.',
            },
          ],
        },
      ],
    },
    {
      id: 'indeksy',
      label: 'Indeksy i zarządzanie funduszami',
      explanation:
        'Zarządzanie pasywne: portfel ma odwzorować indeks obligacji przy możliwie niskich kosztach.',
      children: [
        {
          id: 'replikacja',
          label: 'Strategie replikacji',
          explanation: 'Sposób odwzorowania indeksu zależy od liczby obligacji w indeksie i ich płynności.',
          children: [
            {
              id: 'pelna',
              label: 'Pełna replikacja',
              explanation:
                'Zakup wszystkich obligacji indeksu w jego wagach. Najmniejszy tracking error, ale dla szerokich indeksów obligacji zwykle niepraktyczna: tysiące emisji, część mało płynna.',
            },
            {
              id: 'sampling',
              label: 'Sampling (stratified)',
              explanation:
                'Podział indeksu na komórki (np. termin, sektor, rating, kupon) i dobór kilku obligacji z każdej, tak by zgadzały się wagi, duration i inne cechy komórek. Mniej transakcji kosztem nieco większego tracking error.',
            },
          ],
        },
        {
          id: 'ryzyka',
          label: 'Ryzyka i koszty',
          explanation: 'Co sprawia, że wynik funduszu odbiega od indeksu.',
          children: [
            {
              id: 'te',
              label: 'Tracking error',
              explanation:
                'Odchylenie standardowe różnicy stóp zwrotu portfela i indeksu. Rośnie, gdy struktura portfela (duration, sektory, ratingi) odbiega od indeksu.',
              tex: 'TE = \\sigma(r_P - r_I)',
            },
            {
              id: 'koszty',
              label: 'Koszty transakcyjne i OTC',
              explanation:
                'Obligacjami handluje się głównie poza giełdą (OTC), z szerszymi spreadami bid-ask niż akcje. Indeks nie ponosi kosztów, fundusz tak, co obniża jego wynik względem indeksu; mała płynność utrudnia też szybkie odwzorowanie zmian składu.',
            },
          ],
        },
      ],
    },
  ],
};

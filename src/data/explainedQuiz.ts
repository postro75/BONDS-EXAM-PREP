/**
 * Quiz z wyjaśnieniem każdej odpowiedzi (format jak w quizach NotebookLM):
 * po zatwierdzeniu przy każdej opcji pojawia się krótkie uzasadnienie.
 * Tematy odpowiadają quizowi „Rynek Obligacji Quiz” przygotowanemu przez autora strony.
 * Wszystkie liczby przeliczono numerycznie (dane z egzaminów KNF II etapu 2004 i 2011).
 * W tekstach fragmenty $…$ są renderowane KaTeX-em.
 */

export interface ExplainedOption {
  text: string;
  correct: boolean;
  explanation: string;
}

export interface ExplainedQuestion {
  id: string;
  topic: string;
  question: string;
  /** true: „Zaznacz wszystkie pasujące odpowiedzi” */
  multi: boolean;
  hint: string;
  options: ExplainedOption[];
}

export const EXPLAINED_QUIZ: readonly ExplainedQuestion[] = [
  {
    id: 'eq-bootstrap',
    topic: 'Bootstrapping',
    question:
      'Jednoroczna stopa spot wynosi $s_1 = 5{,}00\\%$. Dwuletnia obligacja z rocznym kuponem $5{,}50\\%$ kosztuje $100$ (par). Ile wynosi dwuletnia stopa spot $s_2$?',
    multi: false,
    hint: 'Zdyskontuj pierwszy kupon znaną stopą $s_1$, a resztę ceny przypisz ostatniemu przepływowi $105{,}50$.',
    options: [
      {
        text: '$5{,}00\\%$',
        correct: false,
        explanation:
          'To stopa spot dla jednego roku. Przy rosnącej krzywej par stopa spot dla dłuższego terminu jest wyższa.',
      },
      {
        text: '$5{,}51\\%$',
        correct: true,
        explanation:
          '$5{,}50/1{,}05 = 5{,}2381$, więc na ostatni przepływ przypada $100 - 5{,}2381 = 94{,}7619$. Z równania $94{,}7619 = 105{,}50/(1+s_2)^2$ wychodzi $s_2 = 5{,}514\\%$.',
      },
      {
        text: '$5{,}50\\%$',
        correct: false,
        explanation:
          'To YTM (i kupon) obligacji par. YTM dyskontuje wszystkie przepływy jedną stopą, a stopa spot dotyczy tylko przepływu z roku 2.',
      },
      {
        text: '$6{,}03\\%$',
        correct: false,
        explanation:
          'To roczna stopa forward od roku 1 do 2: $1{,}05514^2/1{,}05 - 1 = 6{,}03\\%$, a nie stopa spot na 2 lata.',
      },
    ],
  },
  {
    id: 'eq-redington',
    topic: 'Immunizacja',
    question:
      'Portfel obligacji skarbowych ma chronić spłatę zobowiązań przed małymi, równoległymi przesunięciami krzywej dochodowości. Które warunki Redingtona muszą być spełnione?',
    multi: true,
    hint: 'Szukasz trzech warunków: na wartość, na wrażliwość i na krzywiznę.',
    options: [
      {
        text: 'Wartość bieżąca aktywów równa wartości bieżącej zobowiązań: $PV_A = PV_L$.',
        correct: true,
        explanation: 'Dziś aktywa muszą wystarczać na pokrycie zobowiązań.',
      },
      {
        text: 'Terminy wykupu obligacji muszą dokładnie odpowiadać datom płatności zobowiązań.',
        correct: false,
        explanation:
          'To dopasowanie przepływów (cash flow matching), osobna strategia. Immunizacja dopuszcza inne terminy, byle zgadzały się PV i duration, a wypukłość była nie mniejsza.',
      },
      {
        text: 'Wypukłość aktywów co najmniej równa wypukłości zobowiązań: $CX_A \\ge CX_L$.',
        correct: true,
        explanation:
          'Dzięki temu przy małej zmianie stóp w górę lub w dół nadwyżka aktywów nad zobowiązaniami nie spada poniżej zera.',
      },
      {
        text: 'Duration aktywów równe duration zobowiązań: $D_A = D_L$.',
        correct: true,
        explanation:
          'Wtedy przy równoległym przesunięciu zmiany pierwszego rzędu wartości aktywów i zobowiązań się znoszą.',
      },
    ],
  },
  {
    id: 'eq-zspread',
    topic: 'Spready',
    question:
      'Dlaczego Z-spread (zero-volatility spread) lepiej mierzy premię za ryzyko niż G-spread, gdy krzywa dochodowości nie jest płaska?',
    multi: false,
    hint: 'Porównaj, czym dyskontuje się przepływy w obu miarach.',
    options: [
      {
        text: 'Z-spread liczy się tylko przy kapitalizacji ciągłej, a G-spread przy rocznej.',
        correct: false,
        explanation: 'Obie miary można liczyć w dowolnej konwencji. Różnica dotyczy kształtu krzywej, nie kapitalizacji.',
      },
      {
        text: 'Z-spread dodaje stały spread do stopy spot dla każdego terminu, a G-spread porównuje tylko dwie rentowności do wykupu.',
        correct: true,
        explanation:
          'Z-spread to stała $\\delta$, przy której $P_0 = \\sum_t CF_t/(1+s_t+\\delta)^t$. Uwzględnia więc całą strukturę terminową, a G-spread to różnica YTM obligacji i YTM obligacji skarbowej o podobnym terminie.',
      },
      {
        text: 'G-spread stosuje się tylko do obligacji zerokuponowych, a Z-spread tylko do obligacji kuponowych.',
        correct: false,
        explanation: 'Obie miary stosuje się do obligacji kuponowych. Dla obligacji zerokuponowej obie dają prawie ten sam wynik.',
      },
      {
        text: 'Z-spread koryguje przepływy o wypłaty z opcji wbudowanych.',
        correct: false,
        explanation:
          'Z-spread zakłada przepływy obligacji bez opcji (stąd „zero volatility”). Opcje uwzględnia dopiero OAS.',
      },
    ],
  },
  {
    id: 'eq-callable-oas',
    topic: 'OAS i opcje',
    question:
      'Która relacja między Z-spreadem a OAS jest prawdziwa dla obligacji z opcją wcześniejszego wykupu przez emitenta (callable)?',
    multi: false,
    hint: 'Kto ma opcję i czy inwestor chce za nią dodatkowej rentowności?',
    options: [
      {
        text: 'OAS jest większy od Z-spreadu, bo opcja podnosi dochodowość papieru.',
        correct: false,
        explanation: 'Tak jest dla obligacji putable, gdzie opcję ma inwestor. Przy callable jest odwrotnie.',
      },
      {
        text: 'Z-spread jest większy od OAS, a różnica to koszt opcji call wyrażony w punktach bazowych.',
        correct: true,
        explanation:
          'Inwestor wystawił emitentowi opcję call i żąda za to wyższego spreadu. Po usunięciu wpływu opcji zostaje mniejszy OAS: koszt opcji $=$ Z-spread $-$ OAS $> 0$.',
      },
      {
        text: 'Z-spread zawsze równa się OAS.',
        correct: false,
        explanation: 'Obie miary są równe (przy tej samej krzywej) tylko dla obligacji bez opcji wbudowanych.',
      },
      {
        text: 'OAS jest ujemny, bo opcja należy do emitenta.',
        correct: false,
        explanation:
          'OAS to premia za ryzyko kredytowe i płynności. Ujemny bywa koszt opcji (przy putable), a nie sam OAS.',
      },
    ],
  },
  {
    id: 'eq-put-vol',
    topic: 'OAS i opcje',
    question:
      'Jak wzrost zmienności stóp procentowych wpływa na wartość opcji put wbudowanej w obligację i na cenę tej obligacji (putable), przy pozostałych parametrach bez zmian?',
    multi: false,
    hint: 'Kto ma opcję put i jak wartość posiadanej opcji zależy od zmienności?',
    options: [
      {
        text: 'Wartość opcji put rośnie, więc cena obligacji putable rośnie.',
        correct: true,
        explanation:
          '$P_{\\text{z put}} = P_{\\text{bez opcji}} + P_{put}$. Wartość opcji rośnie ze zmiennością, a opcję ma inwestor, więc obligacja drożeje.',
      },
      {
        text: 'Wartość opcji put rośnie, więc cena obligacji putable spada.',
        correct: false,
        explanation: 'Tak działa opcja call w obligacji callable: $P_{\\text{z call}} = P_{\\text{bez opcji}} - P_{call}$.',
      },
      {
        text: 'Wartość opcji put spada, bo wyższa zmienność oznacza większe ryzyko.',
        correct: false,
        explanation:
          'Posiadacz opcji zyskuje na dużych ruchach, a jego strata jest ograniczona do ceny opcji. Dlatego wartość opcji rośnie ze zmiennością.',
      },
      {
        text: 'Zmienność nie ma wpływu, bo opcja put chroni przed spadkiem ceny.',
        correct: false,
        explanation: 'Zmienność to jeden z głównych czynników wartości każdej opcji.',
      },
    ],
  },
  {
    id: 'eq-barbell',
    topic: 'Barbell i bullet',
    question:
      'Portfel ABC to $46{,}3\\%$ obligacji 7-letniej i $53{,}7\\%$ 2-letniej (barbell), portfel XYZ to obligacje 4-letnie (bullet). Oba mają duration $3{,}65$ roku. Co można powiedzieć o ich wypukłości?',
    multi: false,
    hint: 'Wypukłość rośnie z rozproszeniem przepływów wokół duration.',
    options: [
      {
        text: 'ABC ma większą wypukłość (ok. $19{,}3$ wobec $15{,}6$), więc przy dużych równoległych zmianach stóp wypada lepiej.',
        correct: true,
        explanation:
          'Wypukłości: obligacja 7-letnia $35{,}61$, 2-letnia $5{,}20$, więc $CX_{ABC} = 0{,}463 \\cdot 35{,}61 + 0{,}537 \\cdot 5{,}20 = 19{,}28$, a $CX_{XYZ} = 15{,}58$. Uwaga: w zadaniu KNF 2004 (wzrost stóp o 100 p.b. po zakupie) ABC zarobił $6{,}64\\%$, XYZ $6{,}48\\%$ rocznie, ale tę przewagę daje wyższy średni kupon ABC ($6{,}66\\%$ wobec $6{,}50\\%$), a nie wypukłość: po 2 latach ceny sprzedaży obu portfeli wynoszą 100.',
      },
      {
        text: 'Wypukłości są równe, bo duration jest równe.',
        correct: false,
        explanation: 'Równe duration nie oznacza równej wypukłości. Zależy ona od rozproszenia przepływów w czasie.',
      },
      {
        text: 'XYZ ma większą wypukłość, bo jego przepływy są skupione wokół duration.',
        correct: false,
        explanation: 'Jest odwrotnie: skupienie przepływów oznacza mniejszą wypukłość.',
      },
      {
        text: 'ABC ma większą wypukłość, więc wygrywa przy każdej zmianie krzywej.',
        correct: false,
        explanation:
          'Przewaga barbella dotyczy przesunięć równoległych. Przy zmianie kształtu krzywej (np. wzroście jej nachylenia) wynik może być odwrotny.',
      },
    ],
  },
  {
    id: 'eq-rolldown',
    topic: 'Roll-down',
    question:
      'Krzywa YTM jest stroma: $y(x) = (x+2)\\%$, gdzie $x$ to lata do wykupu, i nie zmienia się w czasie. Inwestor kupuje obligację 4-letnią (kupon $6{,}5\\%$, YTM $6\\%$) i trzyma ją 2 lata, reinwestując kupon po $3\\%$. Dlaczego jego roczna stopa zwrotu jest wyższa niż $6\\%$?',
    multi: false,
    hint: 'Jaka będzie YTM tej obligacji za 2 lata, gdy zostaną jej 2 lata do wykupu?',
    options: [
      {
        text: 'Działa roll-down: po 2 latach obligacja jest 2-letnia i wyceniana przy YTM $4\\%$, więc jej cena rośnie.',
        correct: true,
        explanation:
          'Cena zakupu $101{,}73$, cena po 2 latach $104{,}72$. Wartość końcowa $6{,}5 \\cdot 1{,}03 + 6{,}5 + 104{,}72 = 117{,}91$, czyli $(117{,}91/101{,}73)^{1/2} - 1 = 7{,}66\\%$ rocznie.',
      },
      {
        text: 'Bo kupon reinwestowany jest po stopie wyższej niż YTM.',
        correct: false,
        explanation: 'Reinwestycja jest po $3\\%$, czyli niżej niż YTM. Ten efekt obniża stopę zwrotu.',
      },
      {
        text: 'Bo YTM zawsze równa się zrealizowanej stopie zwrotu.',
        correct: false,
        explanation:
          'Tylko przy trzymaniu do wykupu i reinwestycji po stopie równej YTM. Tu horyzont jest krótszy, a reinwestycja niższa.',
      },
      {
        text: 'Bo krzywa przesunęła się równolegle w dół.',
        correct: false,
        explanation: 'W zadaniu krzywa się nie zmienia. Zysk wynika z upływu czasu na stromej krzywej.',
      },
    ],
  },
  {
    id: 'eq-oas-tree',
    topic: 'OAS i opcje',
    question: 'Które kroki należą do wyznaczania OAS obligacji callable w bezarbitrażowym drzewie dwumianowym stóp?',
    multi: true,
    hint: 'Drzewo, spread, indukcja wsteczna, porównanie z ceną rynkową.',
    options: [
      {
        text: 'Kalibracja drzewa do bieżącej krzywej (benchmarku) przy założonej zmienności stóp.',
        correct: true,
        explanation: 'Bez tego drzewo nie wyceniłoby poprawnie obligacji bez opcji i model dawałby arbitraż.',
      },
      {
        text: 'Dodanie stałego spreadu $\\theta$ do wszystkich jednookresowych stóp w drzewie.',
        correct: true,
        explanation: 'OAS to właśnie taki stały spread nad stopami z drzewa.',
      },
      {
        text: 'Indukcja wsteczna, w której w węźle z prawem wykupu wartość to $\\min(\\text{wartość z dyskontowania},\\ \\text{cena wykupu})$.',
        correct: true,
        explanation: 'Emitent wykupi obligację, gdy jej wartość przekroczy cenę wykupu.',
      },
      {
        text: 'Zdyskontowanie wszystkich przepływów jedną stopą YTM.',
        correct: false,
        explanation: 'Jedna stopa YTM pomija strukturę terminową i zmienność stóp, więc nie pozwala wycenić opcji.',
      },
      {
        text: 'Zmiana $\\theta$ aż cena z modelu będzie równa cenie rynkowej.',
        correct: true,
        explanation: 'Wartość $\\theta$, przy której ceny się zgadzają, to OAS.',
      },
    ],
  },
  {
    id: 'eq-convexity-approx',
    topic: 'Duration i wypukłość',
    question:
      'Jak wygląda przybliżenie drugiego rzędu procentowej zmiany ceny obligacji przy zmianie rentowności o $\\Delta y$ (zmodyfikowane duration $MD$, wypukłość $CX$)?',
    multi: false,
    hint: 'Pierwszy wyraz jest ujemny, drugi zawsze dodatni.',
    options: [
      {
        text: '$\\dfrac{\\Delta P}{P} \\approx -MD \\cdot \\Delta y + \\tfrac12\\, CX \\cdot (\\Delta y)^2$',
        correct: true,
        explanation:
          'Dla obligacji 7-letniej (kupon i YTM $8\\%$): $MD = 5{,}21$, $CX = 35{,}61$. Przy $\\Delta y = +1$ p.p.: $-5{,}206\\% + 0{,}178\\% = -5{,}028\\%$, a dokładnie $-5{,}033\\%$.',
      },
      {
        text: '$\\dfrac{\\Delta P}{P} \\approx MD \\cdot \\Delta y + \\tfrac12\\, CX \\cdot (\\Delta y)^2$',
        correct: false,
        explanation: 'Brakuje minusa: cena i rentowność zmieniają się w przeciwnych kierunkach.',
      },
      {
        text: '$\\dfrac{\\Delta P}{P} \\approx -MD \\cdot \\Delta y - \\tfrac12\\, CX \\cdot (\\Delta y)^2$',
        correct: false,
        explanation: 'Poprawka z wypukłości jest dodatnia dla obligacji bez opcji, niezależnie od kierunku zmiany stóp.',
      },
      {
        text: '$\\dfrac{\\Delta P}{P} \\approx -D \\cdot \\Delta y$',
        correct: false,
        explanation:
          'To przybliżenie pierwszego rzędu i z duration Macaulaya zamiast zmodyfikowanego. Brak też poprawki z wypukłości.',
      },
    ],
  },
  {
    id: 'eq-shock-timing',
    topic: 'Stopa zwrotu w horyzoncie',
    question:
      'Portfel z obligacji 4-letnich (duration $3{,}65$) trzymany przez 2 lata zarobił $6{,}48\\%$ rocznie, gdy krzywa wzrosła o 100 p.b. tuż po zakupie, a $7{,}66\\%$, gdy tuż przed zakupem nachylenie krzywej wzrosło do $y = x + 2$. Które stwierdzenie poprawnie to wyjaśnia?',
    multi: false,
    hint: 'Porównaj horyzont z duration i zastanów się, po jakiej cenie kupujesz.',
    options: [
      {
        text: 'Szok po zakupie obniża cenę sprzedaży, a horyzont 2 lata jest krótszy od duration, więc efekt cenowy przeważa nad wyższą reinwestycją.',
        correct: true,
        explanation:
          'Przy zmianie przed zakupem inwestor kupuje już po nowej cenie, a potem zarabia na zjeździe po stromej krzywej (roll-down) z $6\\%$ do $4\\%$.',
      },
      {
        text: 'Moment szoku nie ma znaczenia, liczy się tylko poziom stóp.',
        correct: false,
        explanation: 'Te same zmiany stóp przed i po zakupie dały różne wyniki, bo zmieniają cenę zakupu albo cenę sprzedaży.',
      },
      {
        text: 'Przy horyzoncie krótszym od duration wzrost stóp po zakupie zawsze podnosi stopę zwrotu.',
        correct: false,
        explanation:
          'Jest odwrotnie: przy horyzoncie krótszym od duration przeważa efekt cenowy, więc wzrost stóp obniża stopę zwrotu.',
      },
      {
        text: 'Wyższy wynik w drugim scenariuszu wynika z wyższej stopy reinwestycji kuponu.',
        correct: false,
        explanation: 'W drugim scenariuszu kupon reinwestowano po $3\\%$, czyli po niższej stopie niż w pierwszym ($6\\%$).',
      },
    ],
  },
  {
    id: 'eq-fx',
    topic: 'Obligacje w walucie obcej',
    question:
      'Inwestor ze strefy euro porównuje obligację Y w EUR (roczna stopa zwrotu $5{,}946\\%$) z obligacją U w USD (roczna stopa zwrotu w USD $7{,}923\\%$). Kurs dziś to $1{,}34$ USD za 1 EUR. Przy jakim kursie za rok obie inwestycje dadzą w EUR tyle samo?',
    multi: false,
    hint: 'Stopa zwrotu w EUR to $(1 + R^{USD}) \\cdot S_0/S_1 - 1$.',
    options: [
      {
        text: '$1{,}3650$ USD/EUR',
        correct: true,
        explanation:
          '$S_1 = 1{,}34 \\cdot 1{,}07923/1{,}05946 = 1{,}3650$. Przewaga obligacji w USD znika, jeśli euro umocni się o ok. $1{,}87\\%$.',
      },
      {
        text: '$1{,}3155$ USD/EUR',
        correct: false,
        explanation: 'Odwrócony iloraz. Przy niższym kursie (słabsze euro) obligacja w USD dawałaby więcej, a nie tyle samo.',
      },
      {
        text: '$1{,}3665$ USD/EUR',
        correct: false,
        explanation: 'Wynik przybliżenia addytywnego (różnica stóp dodana do kursu). Stopy zwrotu i zmiana kursu mnożą się.',
      },
      {
        text: '$1{,}3400$ USD/EUR',
        correct: false,
        explanation: 'Przy niezmienionym kursie obligacja w USD daje więcej, bo $7{,}923\\% > 5{,}946\\%$.',
      },
    ],
  },
  {
    id: 'eq-oas-rv',
    topic: 'OAS i opcje',
    question:
      'Analityk porównuje OAS obligacji korporacyjnych o podobnym ratingu i terminie. Jedna z nich ma wyraźnie wyższy OAS. Jaki wniosek jest najbardziej uzasadniony?',
    multi: false,
    hint: 'OAS to premia po usunięciu wpływu opcji.',
    options: [
      {
        text: 'Obligacja jest relatywnie tania, o ile wyższy OAS nie wynika z gorszej płynności, ryzyka kredytowego spoza ratingu albo błędu modelu.',
        correct: true,
        explanation:
          'Przy porównywalnym ryzyku wyższy OAS oznacza wyższą premię za to samo ryzyko. OAS zależy jednak od założonej zmienności i modelu, więc trzeba to sprawdzić.',
      },
      {
        text: 'Obligacja jest relatywnie droga.',
        correct: false,
        explanation: 'Droga byłaby obligacja z niższym OAS niż porównywalne.',
      },
      {
        text: 'Wyższy OAS oznacza, że opcja wbudowana jest więcej warta.',
        correct: false,
        explanation: 'OAS z definicji nie zawiera wartości opcji. Wartość opcji to różnica Z-spread $-$ OAS.',
      },
      {
        text: 'Wyższy OAS zawsze oznacza większe ryzyko niewypłacalności.',
        correct: false,
        explanation: 'Może to wynikać z ryzyka, ale też z płynności lub niedowartościowania. „Zawsze” jest zbyt mocne.',
      },
    ],
  },
];

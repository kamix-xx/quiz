const allQuestions = [
    {
        question: "W jaki sposób platforma Salesforce realizuje modele SaaS oraz PaaS?",
        options: [
            "Działa wyłącznie w modelu SaaS jako gotowy system CRM bez możliwości tworzenia własnego kodu",
            "Pełni obie role jednocześnie: dostarcza gotowe aplikacje biznesowe (np. Sales Cloud) oraz środowisko do budowy własnych rozwiązań (np. Apex, Flow, LWC)",
            "Wymaga od klienta samodzielnej instalacji i utrzymania serwerów bazodanowych dla aplikacji PaaS",
            "Udostępnia model PaaS wyłącznie w bezpłatnych środowiskach Trailhead Playground"
        ],
        correct: 1
    },
    {
        question: "Czym charakteryzuje się środowisko typu Scratch Org w porównaniu do Sandboxa i środowiska Production?",
        options: [
            "Jest krótkotrwałym, konfigurowalnym środowiskiem tworzonym na żądanie dla konkretnego zadania lub testu, które można łatwo odtworzyć i usunąć",
            "Jest głównym środowiskiem firmy zawierającym rzeczywiste dane operacyjne klientów",
            "Służy wyłącznie do wykonywania ćwiczeń na platformie edukacyjnej Trailhead",
            "Zawsze zawiera pełną kopię wszystkich danych produkcyjnych i nie może zostać usunięte"
        ],
        correct: 0
    },
    {
        question: "Co najlepiej odróżnia dobrze zaprojektowany komponent od zwykłego modułu kodu lub klasy?",
        options: [
            "Komponent zawsze składa się z dokładnie jednej klasy i nie może być złożony z mniejszych części",
            "Komponent udostępnia wszystkie swoje pola wewnętrzne, aby ułatwić innym elementom bezpośrednią modyfikację jego stanu",
            "Komponent posiada jasno określoną odpowiedzialność, wyraźne granice i jawny kontrakt, za którym ukrywa szczegóły wewnętrznej implementacji",
            "Komponent musi wykorzystywać wielokrotne dziedziczenie jako główny mechanizm składania systemu"
        ],
        correct: 2
    },
    {
        question: "Jak określamy komponent w architekturze systemu, którego niedostępność ogranicza pewną funkcję, ale system może nadal wykonywać swoje podstawowe zadania?",
        options: [
            "Komponent krytyczny",
            "Komponent polimorficzny",
            "Komponent hermetyczny",
            "Komponent opcjonalny"
        ],
        correct: 3
    },
    {
        question: "Który mechanizm modelu danych Salesforce pozwala pracować z danymi przechowywanymi poza Salesforce bez utrzymywania ich kopii jako zwykłych rekordów w Org-u?",
        options: [
            "Obiekt zewnętrzny (External Object)",
            "Reporting Snapshot",
            "Roll-Up Summary Field",
            "Junction Object"
        ],
        correct: 0
    },
    {
        question: "Jaka jest różnica między systemowym polem Id a polem Record Name w obiekcie Salesforce?",
        options: [
            "Record Name jest niezmiennym kluczem głównym bazy danych, a Id służy wyłącznie do wyświetlania etykiety na stronie",
            "Id jest automatycznie nadawanym, unikalnym i niezmiennym identyfikatorem rekordu, natomiast Record Name to czytelna dla użytkownika nazwa wyświetlana w interfejsie",
            "Oba pola muszą być ręcznie wpisywane przez użytkownika podczas tworzenia każdego nowego rekordu",
            "Pole Id występuje tylko w obiektach standardowych, a w obiektach własnych (__c) zastępuje je pole Record Name"
        ],
        correct: 1
    },
    {
        question: "Które narzędzie w Salesforce służy do graficznego podglądu struktury obiektów oraz łączących je relacji?",
        options: [
            "Lightning App Builder",
            "Flow Builder",
            "Schema Builder",
            "App Launcher"
        ],
        correct: 2
    },
    {
        question: "Która cecha odróżnia relację Master-Detail od relacji Lookup w Salesforce?",
        options: [
            "W relacji Master-Detail rekord podrzędny może istnieć samodzielnie bez powiązania z rekordem nadrzędnym",
            "Relacja Lookup automatycznie powoduje kaskadowe usunięcie rekordów podrzędnych po usunięciu nadrzędnego",
            "Relacja Master-Detail pozwala tworzyć pola Roll-Up Summary na obiekcie nadrzędnym, a usunięcie rekordu Master kaskadowo usuwa rekordy Detail",
            "Jeden obiekt niestandardowy może posiadać nieograniczoną liczbę pól typu Master-Detail"
        ],
        correct: 2
    },
    {
        question: "Co jest prawdą na temat dziedziczenia i modyfikatorów w języku Apex?",
        options: [
            "Klasa może dziedziczyć po wielu klasach bazowych jednocześnie, ale implementować tylko jeden interfejs",
            "Klasa oznaczona jako abstract wymusza uzupełnienie metod abstrakcyjnych w podklasie, natomiast virtual pozwala na rozszerzanie klasy i nadpisywanie metod",
            "Modyfikator without sharing automatycznie wyłącza sprawdzanie uprawnień do obiektów (CRUD) oraz pól (FLS)",
            "W Apex deklaruje się tablice typów prymitywnych pisanych małą literą, np. int[] lub boolean[]"
        ],
        correct: 1
    },
    {
        question: "Jak zachowują się zmienne oznaczone jako static w języku Apex?",
        options: [
            "Przechowują trwały stan globalny w całej organizacji Salesforce pomiędzy wszystkimi użytkownikami i transakcjami",
            "Są dostępne wyłącznie w kodzie asynchronicznym i wywołują błąd kompilacji w triggerach",
            "Przechowują stan wspólny dla instancji klasy wyłącznie w obrębie jednego kontekstu wykonania (transakcji) i są tracone po jego zakończeniu",
            "Automatycznie zapisują swoją wartość w polu niestandardowym po każdym zakończeniu metody"
        ],
        correct: 2
    },
    {
        question: "Jaką korzyść daje użycie metody Database.insert(accounts, false) zamiast standardowej instrukcji insert accounts;?",
        options: [
            "Pozwala na częściowe powodzenie operacji – poprawne rekordy zostaną zapisane, a dla błędnych zwrócone zostaną szczegóły błędów bez przerywania całej operacji wyjątkiem",
            "Omija wszystkie reguły walidacyjne (Validation Rules) oraz triggery zdefiniowane dla obiektu Account",
            "Zwalnia programistę z limitu 150 instrukcji DML i pozwala umieszczać operację wewnątrz pętli for",
            "Automatycznie wycofuje całą transakcję do początku nawet wtedy, gdy wszystkie rekordy zapisały się poprawnie"
        ],
        correct: 0
    },
    {
        question: "Co się stanie w Apex, gdy zapytanie SOQL przypisane bezpośrednio do pojedynczej zmiennej typu Account (np. Account acc = [SELECT Id FROM Account WHERE ...];) zwróci zero rekordów lub więcej niż jeden rekord?",
        options: [
            "Zmienna acc otrzyma wartość null bez zgłoszenia żadnego błędu",
            "Platforma zgłosi wyjątek QueryException",
            "Apex automatycznie wybierze pierwszy rekord z brzegu i zignoruje pozostałe",
            "Kod nie skompiluje się, ponieważ SOQL zawsze wymaga przypisania do kolekcji Set<Account>"
        ],
        correct: 1
    },
    {
        question: "Dlaczego w wyzwalaczu typu before insert nie można korzystać z kolekcji Trigger.newMap?",
        options: [
            "Ponieważ w zdarzeniach before rekordy mają wyłącznie kolekcję Trigger.oldMap",
            "Ponieważ Trigger.newMap jest dostępny wyłącznie w klasach oznaczonych adnotacją @isTest",
            "Ponieważ rekordy nie zostały jeszcze zapisane w bazie danych i nie mają nadanych identyfikatorów Id, które są kluczami tej mapy",
            "Ponieważ before insert obsługuje zawsze tylko jeden rekord naraz i nie tworzy żadnych kolekcji"
        ],
        correct: 2
    },
    {
        question: "W jaki sposób w szablonie HTML komponentu nadrzędnego LWC odwołujemy się do komponentu podrzędnego o nazwie katalogu myUserCard oraz jego publicznej właściwości userId?",
        options: [
            "<MyUserCard userId={id}></MyUserCard>",
            "<lwc-my-user-card user_id={id}></lwc-my-user-card>",
            "<c:myUserCard userId={id}></c:myUserCard>",
            "<c-my-user-card user-id={id}></c-my-user-card>"
        ],
        correct: 3
    },
    {
        question: "Która metoda cyklu życia komponentu LWC jest najodpowiedniejszym miejscem do zwolnienia subskrypcji (np. LMS) lub wyczyszczenia timerów?",
        options: [
            "disconnectedCallback()",
            "renderedCallback()",
            "constructor()",
            "errorCallback(error, stack)"
        ],
        correct: 0
    },
    {
        question: "Jaki mechanizm komunikacji w LWC jest zalecany do przesyłania danych między dwoma niezależnymi komponentami, które nie są ze sobą połączone relacją rodzic–dziecko (lub działają w różnych technologiach UI, np. LWC i Aura)?",
        options: [
            "Bezpośrednie wywołanie metody dziecka przez dekorator @api",
            "Lightning Message Service (LMS) oparty na kanale wiadomości (Message Channel)",
            "Standardowe zdarzenie CustomEvent bez bąbelkowania",
            "Zapisanie danych w polu static klasy kontrolera Apex"
        ],
        correct: 1
    },
    {
        question: "Jaki warunek musi spełniać metoda klasy Apex, aby można było ją powiązać z komponentem LWC za pomocą reaktywnego dekoratora @wire?",
        options: [
            "Musi być metodą instancyjną oznaczoną adnotacją @future",
            "Musi być oznaczona jako @InvocableMethod oraz modyfikatorem global",
            "Musi być publiczną lub globalną metodą static oznaczoną adnotacją @AuraEnabled(cacheable=true)",
            "Musi wykonywać co najmniej jedną operację DML (insert lub update) wewnątrz swojego ciała"
        ],
        correct: 2
    },
    {
        question: "Która czynność w pracy dewelopera Salesforce NIE może zostać wykonana lokalnie na komputerze i wymaga wykonania po stronie środowiska Org?",
        options: [
            "Edycja plików klas Apex oraz szablonów HTML komponentów LWC w Visual Studio Code",
            "Konfiguracja struktury katalogów w pliku sfdx-project.json",
            "Uruchomienie kodu Apex oraz bezpośrednie wykonanie operacji na bazie danych Salesforce",
            "Podgląd lokalnych plików zasobów statycznych przed ich wdrożeniem"
        ],
        correct: 2
    },
    {
        question: "Które stwierdzenie poprawnie opisuje działanie mechanizmów wykrywania duplikatów (Matching Rule i Duplicate Rule) oraz oznaczenia External ID?",
        options: [
            "Oznaczenie pola jako External ID automatycznie wymusza jego bezwzględną unikatowość w bazie Salesforce",
            "Matching Rule określa kryteria dopasowania rekordów, natomiast Duplicate Rule definiuje reakcję systemu (np. blokadę lub ostrzeżenie)",
            "Validation Rule służy do automatycznego sumowania wartości z rekordów podrzędnych w relacji Lookup",
            "Pole typu Formula Field pozwala użytkownikowi ręcznie wpisać własną wartość, jeśli domyślne obliczenie mu nie odpowiada"
        ],
        correct: 1
    },
    {
        question: "Kiedy przy projektowaniu Record-Triggered Flow należy wybrać wariant Before-Save zamiast After-Save?",
        options: [
            "Gdy przepływ ma utworzyć powiązane rekordy zadań (Task) dla nowego klienta",
            "Gdy przepływ ma wysłać wiadomość e-mail z powiadomieniem do kierownika",
            "Gdy przepływ ma szybko ustawić lub zaktualizować pola tego samego rekordu, który właśnie wywołał przepływ",
            "Gdy przepływ ma wyświetlić użytkownikowi interaktywny formularz z wieloma ekranami"
        ],
        correct: 2
    },
    {
        question: "Co należy zrobić we Flow Builderze po zapisaniu (Save) nowego lub zmodyfikowanego przepływu, aby zaczął on automatycznie działać dla użytkowników w środowisku?",
        options: [
            "Uruchomić go jednorazowo przyciskiem Debug, co automatycznie publikuje go na produkcję",
            "Kliknąć przycisk Activate, aby aktywować konkretną wersję przepływu",
            "Podłączyć do elementu Start konektor Fault Connector",
            "Przekonwertować przepływ na klasę @InvocableMethod w Developer Console"
        ],
        correct: 1
    },
    {
        question: "Który układ raportu (Report Format) w Salesforce pozwala jednocześnie grupować dane według wierszy oraz kolumn?",
        options: [
            "Tabular",
            "Summary",
            "Joined",
            "Matrix"
        ],
        correct: 3
    },
    {
        question: "Czym charakteryzuje się Dashboard dynamiczny (Dynamic Dashboard) w Salesforce?",
        options: [
            "Pokazuje każdemu odbiorcy dane zgodnie z jego własnymi uprawnieniami, ale nie można zaplanować jego automatycznego odświeżania ani subskrypcji",
            "Wymusza stosowanie uprawnień jednego wybranego menedżera (Running User) dla wszystkich pracowników firmy",
            "Może być przechowywany wyłącznie w folderze prywatnym (Private Folder) administratora",
            "Nie wymaga żadnych raportów źródłowych i pobiera dane bezpośrednio z obiektów za pomocą zapytań SQL"
        ],
        correct: 0
    },
    {
        question: "Jaka jest rola pojęć Wymiar (Dimension) oraz Miara (Measure) w analizie danych w CRM Analytics?",
        options: [
            "Dimension to wartość liczbowa do sumowania (np. przychód), a Measure to kategoria podziału (np. region)",
            "Dimension określa kategorię, według której grupujemy lub dzielimy dane (np. region, produkt), a Measure to wartość liczbowa podlegająca agregacji (np. przychód, marża)",
            "Oba pojęcia oznaczają narzędzia ETL służące wyłącznie do importowania plików CSV z dysku",
            "Dimension występuje wyłącznie w analityce preskryptywnej, a Measure w analityce opisowej"
        ],
        correct: 1
    },
    {
        question: "Na jakim rodzaju uczenia maszynowego opiera się działanie Einstein Discovery oraz co oznacza pojęcie Outcome Variable?",
        options: [
            "Opiera się na uczeniu ze wzmocnieniem, a Outcome Variable to lista wszystkich odrzuconych rekordów",
            "Opiera się na uczeniu nienadzorowanym, które nie wymaga żadnych danych historycznych ze znanymi wynikami",
            "Opiera się na uczeniu nadzorowanym, w którym Outcome Variable to zmienna celu (wyniku), którą model ma przewidywać na podstawie Predictor Variables",
            "Opiera się na regułach stałych, w których wykryta korelacja jest zawsze dowodem na związek przyczynowo-skutkowy"
        ],
        correct: 2
    },
    {
        question: "Dlaczego przy integracjach z systemami zewnętrznymi (np. arkuszami kalkulacyjnymi) zaleca się używanie 18-znakowego identyfikatora rekordu Salesforce zamiast 15-znakowego?",
        options: [
            "Ponieważ 15-znakowy identyfikator nie zawiera 3-znakowego prefiksu typu obiektu (Key Prefix)",
            "Ponieważ 18-znakowy identyfikator zawiera 3 dodatkowe znaki sumy kontrolnej kodujące wielkość liter, dzięki czemu jest bezpieczny przy porównaniach case-insensitive",
            "Ponieważ 15-znakowy identyfikator zmienia się po każdej edycji pola Name w rekordzie",
            "Ponieważ 18-znakowy identyfikator jest globalnie unikalny pomiędzy różnymi organizacjami (Org-ami) po migracji"
        ],
        correct: 1
    },
    {
        question: "Jaką rolę pełni warstwa Hyperforce w architekturze Salesforce?",
        options: [
            "Zastępuje architekturę wielodostępną (multi-tenant) na rzecz dedykowanych serwerów fizycznych dla każdego klienta (single-tenant)",
            "Jest nowoczesną warstwą infrastrukturalną wykorzystującą chmurę publiczną, umożliwiającą skalowanie zasobów i wdrażanie usług w wybranych regionach geograficznych",
            "Jest językiem zapytań zastępującym SOQL w transakcjach asynchronicznych",
            "Znosi całkowicie wszystkie Governor Limits w transakcjach synchronicznych Apex"
        ],
        correct: 1
    },
    {
        question: "Jakie jest działanie reguł udostępniania (Sharing Rules) oraz trybu WITH USER_MODE w zapytaniach SOQL?",
        options: [
            "Sharing Rules służą do odbierania dostępu do rekordów wybranym grupom użytkowników, gdy OWD jest ustawione na Public Read/Write",
            "Usunięcie pola z układu strony (Page Layout) zapewnia pełne bezpieczeństwo na poziomie pól (FLS) w raportach i kodzie Apex",
            "Sharing Rules rozszerzają dostęp do rekordów, natomiast klauzula WITH USER_MODE w SOQL wymusza respektowanie uprawnień CRUD, FLS oraz reguł udostępniania użytkownika",
            "Użytkownik może posiadać wiele profili (Profiles) jednocześnie, ale tylko jeden zestaw uprawnień (Permission Set)"
        ],
        correct: 2
    },
    {
        question: "Co odróżnia platformę OSGi od frameworków Spring oraz Quarkus w kontekście budowy aplikacji komponentowych w Javie?",
        options: [
            "OSGi koncentruje się na dynamicznym instalowaniu, aktualizowaniu i zatrzymywaniu modułów (bundle) oraz usług w trakcie działania aplikacji (runtime) wewnątrz JVM",
            "Spring i Quarkus nie wykorzystują wstrzykiwania zależności (DI) i wymagają ręcznego tworzenia wszystkich obiektów przez operator new",
            "Bean zarządzany przez kontener CDI w Quarkusie jest tym samym pojęciem co plik JAR manifestu bundle w OSGi",
            "OSGi działa wyłącznie w przeglądarce internetowej jako natywne API dla elementów HTML"
        ],
        correct: 0
    },
    {
        question: "Jaka jest podstawowa różnica między technologią Shadow DOM a mechanizmem Virtual DOM?",
        options: [
            "Virtual DOM jest natywnym standardem przeglądarki służącym do izolowania stylów CSS, a Shadow DOM to biblioteka języka Java",
            "Shadow DOM to natywny mechanizm przeglądarki kapsułkujący poddrzewo DOM i style komponentu, natomiast Virtual DOM to utrzymywana przez biblioteki (np. React) reprezentacja UI w pamięci służąca do optymalizacji aktualizacji widoku",
            "Każdy Web Component musi obowiązkowo posiadać zarówno Shadow DOM, jak i Virtual DOM, aby zarejestrować Custom Element",
            "Oba pojęcia są synonimami i oznaczają to samo API przeglądarki do obsługi szablonów <template>"
        ],
        correct: 1
    },
    {
        question: "Czym jest tzw. lej architektoniczny (architecture sinkhole) w architekturze warstwowej?",
        options: [
            "Sytuacją, w której baza danych zostaje całkowicie usunięta z architektury systemu",
            "Zjawiskiem, w którym większość żądań przechodzi przez warstwy pośrednie bez wykonywania w nich żadnej logiki biznesowej, czyniąc je jedynie przekaźnikami",
            "Techniką optymalizacji polegającą na łączeniu wszystkich filtrów w architekturze potokowej w jeden plik wykonywalny",
            "Zasadą mówiącą, że każda warstwa może wywoływać wyłącznie warstwę znajdującą się bezpośrednio nad nią"
        ],
        correct: 1
    },
    {
        question: "Jaką główną tezę stawia Prawo Conwaya oraz czym różni się choreografia od orkiestracji w systemach rozproszonych?",
        options: [
            "Prawo Conwaya zakazuje dzielenia systemów na mikrousługi, a choreografia wymaga zawsze centralnego koordynatora",
            "W orkiestracji usługi reagują autonomicznie na zdarzenia bez koordynatora, a w choreografii centralny proces steruje każdym krokiem",
            "Prawo Conwaya mówi, że organizacje projektują systemy odzwierciedlające ich strukturę komunikacji; orkiestracja wykorzystuje centralny koordynator, a choreografia opiera się na autonomicznej reakcji usług na zdarzenia",
            "Prawo Conwaya dotyczy wyłącznie wydajności zapytań SOQL w Salesforce, a orkiestracja oznacza ręczne wdrażanie wtyczek w architekturze mikrojądra"
        ],
        correct: 2
    },
]
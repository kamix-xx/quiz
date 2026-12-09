const allQuestions = [
    {
        name: "Pytania z poprzednich testów",
        questions: [
            {
                question: "Klasy oznaczone jako internal:",
                options: [
                    "są widoczne w innych projektach",
                    "nie są widoczne w innych projektach",
                    "są zamknięte na dziedziczenie",
                    "są zamknięte na metody rozszerzające"
                ],
                correct: 1
            },
            {
                question: "Akcje kontrolerów w podejściu ASP.NET Core MVC:",
                options: [
                    "to wszystkie prywatne metody kontrolera",
                    "to wszystkie klasy",
                    "to wszystkie publiczne metody kontrolera",
                    "to wszystkie publiczne metody kontrolera poza oznaczonymi [NonAction]"
                ],
                correct: 3
            },
            {
                question: "Wbudowane mechanizmy scaffolding pozwalają na:",
                options: [
                    "generowanie modeli",
                    "generowanie widoków",
                    "generowanie kontrolerów",
                    "Wszystkie z wymienionych"
                ],
                correct: 3
            },
            {
                question: "Gdzie definiowany jest routing?",
                options: [
                    "W atrybutach",
                    "W metodzie UseRouting()",
                    "W metodzie MapRazorPages()",
                    "Wszystkie z wymienionych"
                ],
                correct: 3
            },
            {
                question: "Testy mutacyjne służą do testowania:",
                options: [
                    "jednostek",
                    "UI",
                    "testów",
                    "bezpieczeństwa"
                ],
                correct: 2
            },
            {
                question: "Aplikacje ASP.NET Core można konteneryzować:",
                options: [
                    "korzystając z PublishPackagera",
                    "korzystając z Packera",
                    "korzystając z Dockera",
                    "korzystając z OSPF"
                ],
                correct: 2
            },
            {
                question: "Inferencja typów w C#:",
                options: [
                    "pozwala na dedukcję typu zmiennych lokalnych",
                    "pozwala na dedukcję typu pól",
                    "pozwala na dedukcję typu właściwości",
                    "pozwala tylko na dedukcję typu parametrów metod"
                ],
                correct: 0
            },
            {
                question: "Mechanizm CORS:",
                options: [
                    "jest aktywowany w UseCors()",
                    "może mieć zdefiniowane różne polityki",
                    "jest ignorowany przez aplikację curl",
                    "Wszystkie z wymienionych"
                ],
                correct: 3
            },
            {
                question: "Kod odpowiedzi HTTP 429 to błąd:",
                options: [
                    "serwera",
                    "klienta",
                    "bazy danych",
                    "nie ma takiego kodu"
                ],
                correct: 1
            },
            {
                question: "Po co stosuje się obiekty pośrednie?",
                options: [
                    "Aby nie przekazywać encji do widoku",
                    "Aby móc modyfikować dane przed przekazaniem do widoku",
                    "Aby móc ukrywać dane przed przekazaniem do widoku",
                    "Wszystkie z wymienionych"
                ],
                correct: 3
            },
            {
                question: "Dependency Injection służy do:",
                options: [
                    "zwiększenia zależności pomiędzy komponentami",
                    "ułatwienia testowania",
                    "zwiększenia ilości pracy dla programisty",
                    "zmniejszenia liczby zależności"
                ],
                correct: 1
            },
            {
                question: "Typ string w C#:",
                options: [
                    "jest mutowalny",
                    "jest niemutowalny",
                    "jest niedostępny",
                    "jest klasą typu sealed"
                ],
                correct: 1
            },
            {
                question: "Podejścia do pracy z bazą danych to:",
                options: [
                    "code first i database first",
                    "code first i schema first",
                    "database first i text first",
                    "code first i database last"
                ],
                correct: 0
            },
            {
                question: "Mechanizm model binding:",
                options: [
                    "mapuje dane z żądania HTTP na obiekty",
                    "mapuje obiekty na JSON",
                    "mapuje JSON na metody",
                    "mapuje ścieżki na modele"
                ],
                correct: 0
            },
            {
                question: "Atrybuty walidacji w modelach:",
                options: [
                    "muszą być stosowane",
                    "mogą być stosowane, ale nie muszą",
                    "nie mogą być stosowane",
                    "Wszystkie z wymienionych"
                ],
                correct: 1
            },
            {
                question: "Specyfikacja OpenAPI w aplikacjach ASP.NET Core:",
                options: [
                    "może być generowana automatycznie",
                    "musi być generowana automatycznie",
                    "musi być tworzona ręcznie",
                    "jest wymagana"
                ],
                correct: 0
            },
            {
                question: "Sekrety aplikacji służą do ochrony:",
                options: [
                    "danych użytkownika",
                    "konfiguracji aplikacji",
                    "danych PII",
                    "danych medycznych"
                ],
                correct: 1
            },
            {
                question: "W składni Razor znak specjalny to:",
                options: [
                    "$",
                    "@",
                    "猫",
                    "€"
                ],
                correct: 1
            },
            {
                question: "Formularze generowane z wykorzystaniem BeginForm():",
                options: [
                    "nie posiadają zabezpieczenia przed CSRF",
                    "posiadają zabezpieczenie przed DDoS",
                    "posiadają zabezpieczenie przed CSRF",
                    "posiadają zabezpieczenie przed SQL Injection"
                ],
                correct: 2
            },
            {
                question: "Jakie jest zadanie pliku Program.cs?",
                options: [
                    "Odpowiada za animacje",
                    "Odpowiada za konfigurację DNS",
                    "Zawiera punkt wejścia aplikacji",
                    "Odpowiada za uruchamianie środowiska Visual Studio"
                ],
                correct: 2
            },
            {
                question: "Do aktywacji mechanizmów uwierzytelnienia służy:",
                options: [
                    "UseAuthorization()",
                    "UseAuthentication()",
                    "UżyjUwierzytelnienie()",
                    "Żadne z powyższych"
                ],
                correct: 1
            },
            {
                question: "Do połączenia z bazą danych niezbędny jest:",
                options: [
                    "URL",
                    "JDBC",
                    "connection string",
                    "OMG"
                ],
                correct: 2
            },
            {
                question: "Serwer aplikacji ASP.NET Core NIE może być uruchomiony na:",
                options: [
                    "Windows",
                    "Linux",
                    "macOS",
                    "iOS"
                ],
                correct: 3
            },
            {
                question: "Zasoby aplikacji są typowo zapisywane w plikach:",
                options: [
                    "JSON",
                    "GIF",
                    "RESX",
                    "HTML"
                ],
                correct: 2
            },
            {
                question: "Który komponent odpowiada za Routing?",
                options: [
                    "Kontrolery",
                    "Modele",
                    "Widoki",
                    "Middleware"
                ],
                correct: 3
            },
            {
                question: "Co oznacza akronim MVC?",
                options: [
                    "Model-View-Controller",
                    "Model-View-Component",
                    "Main Virtual Console",
                    "Microsoft Visual C#"
                ],
                correct: 0
            },
            {
                question: "Łańcuchy lokalizacji tekstu mogą być zapisywane w plikach:",
                options: [
                    "JSON",
                    "GIF",
                    "RESX",
                    "HTML"
                ],
                correct: 2
            },
            {
                question: "Jakie są dwa główne tryby konfiguracji aplikacji?",
                options: [
                    "Alpha i Beta",
                    "Development i Production",
                    "Rapid i Slow",
                    "External i Internal"
                ],
                correct: 1
            },
            {
                question: "LINQ:",
                options: [
                    "pozwala na manipulację bazami danych",
                    "pozwala na manipulację kolekcjami",
                    "pozwala na manipulację XML",
                    "Wszystkie z wymienionych"
                ],
                correct: 3
            },
            {
                question: "Podejście WebAPI służy do:",
                options: [
                    "tworzenia REST API",
                    "tworzenia aplikacji MPA",
                    "tworzenia Async API",
                    "tworzenia kolejek MQ"
                ],
                correct: 0
            },
            {
                question: "Metody asynchroniczne:",
                options: [
                    "muszą zwracać void",
                    "mogą zwracać tylko typ Promise",
                    "mogą zwracać tylko typ Task",
                    "mogą zwracać typ Task lub Task<T>"
                ],
                correct: 3
            },
            {
                question: "Uwierzytelnianie i autoryzacja:",
                options: [
                    "to to samo",
                    "to co innego",
                    "działają identycznie",
                    "nie są dostępne"
                ],
                correct: 1
            },
            {
                question: "Biblioteka xUnit pozwala tworzyć testy:",
                options: [
                    "jednostkowe i integracyjne",
                    "tylko jednostkowe",
                    "tylko integracyjne",
                    "tylko wydajnościowe"
                ],
                correct: 0
            },
            {
                question: "Czym jest middleware?",
                options: [
                    "warstwą do przetwarzania żądań i odpowiedzi HTTP",
                    "warstwą do obsługi baz danych",
                    "warstwą dostępu do usług gRPC",
                    "warstwą tylko do uwierzytelniania"
                ],
                correct: 0
            },
            {
                question: "Top-level statements pozwala na:",
                options: [
                    "uniknięcie konieczności ręcznego tworzenia klasy i metody Main()",
                    "uniknięcie dzielenia programu na warstwy",
                    "uniknięcie tworzenia testów",
                    "zwiększenie tzw. \"boilerplate\""
                ],
                correct: 0
            },
            {
                question: "W Entity Framework Core relacje dostępne pomiędzy tabelami to:",
                options: [
                    "jeden do jednego",
                    "jeden do wielu",
                    "wiele do wielu",
                    "Wszystkie z wymienionych"
                ],
                correct: 3
            },
            {
                question: "Standardowy mechanizm Dependency Injection wstrzykuje zależności przez:",
                options: [
                    "pola",
                    "konstruktor",
                    "właściwości",
                    "prywatne składowe"
                ],
                correct: 1
            },
            {
                question: "Które z wymienionych nie jest przykładem obiektu pośredniego?",
                options: [
                    "ViewModel",
                    "DTO",
                    "Model",
                    "Kontroler"
                ],
                correct: 3
            },
            {
                question: "Typy liczbowe w C#:",
                options: [
                    "są tylko bez znaku",
                    "są tylko ze znakiem",
                    "są tylko niecałkowite",
                    "są całkowite, niecałkowite, ze znakiem i bez znaku"
                ],
                correct: 3
            },
            {
                question: "Tokeny JWT mogą zawierać:",
                options: [
                    "identyfikator tokenu",
                    "identyfikator użytkownika",
                    "czas ważności",
                    "Wszystkie z wymienionych"
                ],
                correct: 3
            }
        ]
    },
    {
        name: "Wykład 1: Wprowadzenie do języka C# oraz platformy .NET",
        questions: [
            {
                question: "Domyślny poziom widoczności dla klas w C# (bez podania modyfikatora) to:",
                options: [
                    "public",
                    "private",
                    "internal",
                    "protected"
                ],
                correct: 2
            },
            {
                question: "Właściwość w klasie C# oznaczona akcesorem init zamiast set:",
                options: [
                    "może być modyfikowana w dowolnym momencie działania programu",
                    "może zostać ustawiona wyłącznie podczas tworzenia obiektu",
                    "jest dostępna tylko wewnątrz metod statycznych",
                    "automatycznie czyni całą klasę abstrakcyjną"
                ],
                correct: 1
            },
            {
                question: "Aby umożliwić nadpisanie metody w klasie dziedziczącej (polimorfizm), metoda w klasie bazowej musi być oznaczona jako:",
                options: [
                    "sealed",
                    "virtual",
                    "static",
                    "readonly"
                ],
                correct: 1
            },
            {
                question: "Modyfikator dostępu 'private protected' pozwala na dostęp do składowej:",
                options: [
                    "w dowolnej klasie pochodnej, niezależnie od assembly",
                    "tylko wewnątrz tej samej klasy",
                    "w klasach pochodnych, ale wyłącznie w ramach tego samego assembly",
                    "we wszystkich klasach w ramach tego samego assembly"
                ],
                correct: 2
            },
            {
                question: "Co robi operator ?? w języku C#?",
                options: [
                    "Wywołuje metodę tylko wtedy, gdy obiekt nie jest nullem",
                    "Zwraca lewy operand, jeśli nie jest nullem, w przeciwnym razie prawy",
                    "Sprawdza równość referencji dwóch obiektów",
                    "Wymusza rzutowanie typu wartościowego na referencyjny"
                ],
                correct: 1
            },
            {
                question: "Które zdanie dotyczące typów w C# jest prawdziwe?",
                options: [
                    "Typy wartościowe (np. int) nie dziedziczą po System.ValueType",
                    "Typ struct jest typem referencyjnym przechowywanym na stercie",
                    "Typy rekordowe (record) są przeznaczone jako niemutowalne pojemniki na dane",
                    "W C# całkowicie zabronione jest używanie wskaźników"
                ],
                correct: 2
            },
            {
                question: "Parzyste wersje platformy .NET (np. .NET 8.0, .NET 10.0) oznaczają wydania:",
                options: [
                    "STS (Short-Term Support)",
                    "LTS (Long-Term Support)",
                    "Tylko dla systemu Windows",
                    "Eksperymentalne (Preview)"
                ],
                correct: 1
            }
        ]
    },
    {
        name: "Wykład 2: Platforma ASP.NET Core",
        questions: [
            {
                question: "Statyczne pliki aplikacji (CSS, JS, obrazy) w projekcie ASP.NET Core MVC przechowuje się domyślnie w folderze:",
                options: [
                    "Properties/",
                    "wwwroot/",
                    "Shared/",
                    "StaticFiles/"
                ],
                correct: 1
            },
            {
                question: "Do czego służy metoda @Html.Raw() w silniku widoków Razor?",
                options: [
                    "Automatycznie koduje znaki specjalne HTML w celu ochrony przed XSS",
                    "Renderuje surowy ciąg znaków jako HTML bez jego kodowania",
                    "Służy do pobierania surowych zapytań SQL z bazy danych",
                    "Wymusza asynchroniczne renderowanie widoku częściowego"
                ],
                correct: 1
            },
            {
                question: "Czym różni się ViewBag od ViewData?",
                options: [
                    "ViewData jest strukturą dynamiczną, a ViewBag słownikiem",
                    "ViewBag używa notacji z kropką i nie wymaga rzutowania typów w widoku",
                    "ViewBag służy do przesyłania danych z widoku do kontrolera",
                    "Nie ma żadnej różnicy, to aliasy tej samej klasy"
                ],
                correct: 1
            },
            {
                question: "Komponenty widoku (View Components) w przeciwieństwie do widoków częściowych (Partial Views):",
                options: [
                    "nie mogą zawierać kodu HTML",
                    "są odpowiednie dla zawartości wymagającej dodatkowego kodu po stronie serwera (np. zapytania do bazy)",
                    "służą do definiowania głównego układu całej strony (zamiast _Layout.cshtml)",
                    "nie mogą być wywoływane asynchronicznie"
                ],
                correct: 1
            },
            {
                question: "Atrybut [FromRoute] przy parametrze akcji kontrolera wskazuje, że dane mają zostać pobrane z:",
                options: [
                    "ciała żądania HTTP (body)",
                    "nagłówków HTTP",
                    "szablonu ścieżki adresu URL",
                    "pól formularza HTML"
                ],
                correct: 2
            },
            {
                question: "W domyślnym pliku układu _Layout.cshtml miejsce, w którym wstrzykiwana jest treść konkretnego widoku, wyznacza wywołanie:",
                options: [
                    "@RenderSection()",
                    "@RenderBody()",
                    "@Html.PartialAsync()",
                    "@ViewStart()"
                ],
                correct: 1
            }
        ]
    },
    {
        name: "Wykład 3: Razor Pages, Dependency Injection oraz ORM",
        questions: [
            {
                question: "W architekturze Razor Pages plik z logiką strony (code-behind) posiada rozszerzenie:",
                options: [
                    ".razor.cs",
                    ".cshtml.cs",
                    ".page.cs",
                    ".mvc.cs"
                ],
                correct: 1
            },
            {
                question: "Aby powiązać właściwość w PageModel z parametrem przesyłanym w żądaniu HTTP GET, należy użyć atrybutu:",
                options: [
                    "[BindProperty]",
                    "[BindProperty(SupportsGet = true)]",
                    "[FromBody]",
                    "[HttpGet]"
                ],
                correct: 1
            },
            {
                question: "Cykl życia obiektu zarejestrowanego w kontenerze DI metodą AddScoped() oznacza, że:",
                options: [
                    "za każdym wstrzyknięciem tworzona jest zupełnie nowa instancja",
                    "tworzona jest jedna instancja na cały czas życia aplikacji",
                    "instancja jest współdzielona w ramach pojedynczego żądania HTTP",
                    "obiekt jest niszczony natychmiast po wyjściu z konstruktora"
                ],
                correct: 2
            },
            {
                question: "Atrybut [NotMapped] nałożony na właściwość klasy encji w Entity Framework Core powoduje, że:",
                options: [
                    "właściwość staje się kluczem głównym tabeli",
                    "właściwość nie będzie miała swojego odpowiednika (kolumny) w bazie danych",
                    "dane w tej kolumnie będą automatycznie szyfrowane",
                    "właściwość będzie ignorowana podczas serializacji do JSON"
                ],
                correct: 1
            },
            {
                question: "W Entity Framework Core do załadowania powiązanych danych z tabel podrzędnych (eager loading) w zapytaniu LINQ służą metody:",
                options: [
                    "Join() oraz GroupJoin()",
                    "Include() oraz ThenInclude()",
                    "Attach() oraz Entry()",
                    "Select() oraz Where()"
                ],
                correct: 1
            },
            {
                question: "Jaka jest główna różnica między metodami Single() a First() w LINQ?",
                options: [
                    "First() zwraca null gdy brak elementów, a Single() rzuca wyjątek",
                    "Single() rzuca wyjątek, jeśli w kolekcji znajduje się więcej niż jeden pasujący element",
                    "Single() działa tylko na kolekcjach w pamięci, a First() tylko w bazach danych",
                    "First() wymaga wcześniejszego posortowania kolekcji"
                ],
                correct: 1
            },
            {
                question: "Czym charakteryzuje się biblioteka Dapper w porównaniu do Entity Framework Core?",
                options: [
                    "Jest to mikro-ORM pozbawiony mechanizmów śledzenia zmian (change tracking)",
                    "Jest to nierelacyjna baza danych typu dokumentowego",
                    "Służy wyłącznie do generowania migracji w podejściu Code First",
                    "Nie pozwala na wykonywanie zapytań SQL"
                ],
                correct: 0
            }
        ]
    },
    {
        name: "Wykład 4: Architektura zorientowana na usługi (SOA, REST, gRPC)",
        questions: [
            {
                question: "Która metoda HTTP w architekturze REST służy do częściowej aktualizacji zasobu?",
                options: [
                    "PUT",
                    "POST",
                    "PATCH",
                    "UPDATE"
                ],
                correct: 2
            },
            {
                question: "Kontrolery w projekcie ASP.NET Core WebAPI standardowo dziedziczą po klasie:",
                options: [
                    "Controller",
                    "ControllerBase",
                    "PageModel",
                    "ApiController"
                ],
                correct: 1
            },
            {
                question: "Technologia gRPC wykorzystuje do serializacji danych oraz przesyłu:",
                options: [
                    "format JSON oraz protokół HTTP/1.1",
                    "format XML oraz protokół SOAP",
                    "binarny format Protocol Buffers (protobuf) oraz protokół HTTP/2",
                    "format YAML oraz gniazda WebSocket"
                ],
                correct: 2
            },
            {
                question: "Jak w podejściu Minimal APIs ogranicza się dostęp do endpointu tylko dla zalogowanych użytkowników?",
                options: [
                    "Stosując atrybut [Authorize] nad metodą MapGet",
                    "Wywołując metodę rozszerzającą .RequireAuthorization()",
                    "Dodając parametr bool isAuthorized do lambdy",
                    "Minimal APIs nie obsługują autoryzacji"
                ],
                correct: 1
            },
            {
                question: "Domyślny limit rozmiaru pojedynczej wiadomości przychodzącej w gRPC wynosi:",
                options: [
                    "64 KB",
                    "1 MB",
                    "4 MB",
                    "Brak limitu"
                ],
                correct: 2
            },
            {
                question: "Klient HTTP przesyłający token JWT do serwera umieszcza go standardowo w nagłówku Authorization w formacie:",
                options: [
                    "Basic <token>",
                    "JWT <token>",
                    "Bearer <token>",
                    "Token <token>"
                ],
                correct: 2
            }
        ]
    },
    {
        name: "Wykład 5: Uwierzytelnianie, autoryzacja, Identity i bezpieczeństwo",
        questions: [
            {
                question: "Jaka jest poprawna kolejność wywołania metod middleware w pliku Program.cs?",
                options: [
                    "Najpierw UseAuthorization(), potem UseAuthentication()",
                    "Najpierw UseAuthentication(), potem UseAuthorization()",
                    "Kolejność nie ma znaczenia",
                    "Wystarczy wywołać tylko UseAuthorization()"
                ],
                correct: 1
            },
            {
                question: "Atrybut [AllowAnonymous] zastosowany na akcji kontrolera:",
                options: [
                    "wymusza logowanie bez podawania hasła",
                    "wyłącza wymóg uwierzytelnienia dla tej konkretnej akcji",
                    "ukrywa akcję przed dokumentacją OpenAPI",
                    "pozwala na dostęp tylko użytkownikom bez przypisanej roli"
                ],
                correct: 1
            },
            {
                question: "Do czego służy atrybut [PersonalData] we właściwościach klasy dziedziczącej po IdentityUser?",
                options: [
                    "Szyfruje dane w bazie algorytmem AES",
                    "Oznacza dane podlegające pobraniu lub usunięciu przy usuwaniu konta (zgodność z GDPR)",
                    "Ukrywa pole przed administratorem systemu",
                    "Wymusza podanie tej danej podczas rejestracji"
                ],
                correct: 1
            },
            {
                question: "Czym są tzw. 'passkeys' w standardzie WebAuthn (FIDO2)?",
                options: [
                    "Jednorazowymi kodami wysyłanymi SMS-em",
                    "Rozwiązaniem typu passwordless (bezhasłowym), np. z użyciem biometrii lub klucza sprzętowego",
                    "Kluczami API generowanymi dla aplikacji zewnętrznych",
                    "Hasłami tymczasowymi generowanymi przy resetowaniu konta"
                ],
                correct: 1
            },
            {
                question: "Mechanizm HSTS (HTTP Strict Transport Security):",
                options: [
                    "wymusza komunikację przez HTTPS na poziomie przeglądarki i zabrania akceptacji błędnych certyfikatów",
                    "chroni formularze przed atakami CSRF",
                    "służy do przechowywania tokenów sesyjnych w LocalStorage",
                    "działa wyłącznie na serwerach Linux"
                ],
                correct: 0
            },
            {
                question: "Atak polegający na wstrzyknięciu złośliwego kodu JavaScript do strony wyświetlanej innym użytkownikom to:",
                options: [
                    "CSRF (Cross-Site Request Forgery)",
                    "XSS (Cross-Site Scripting)",
                    "SQL Injection",
                    "DoS (Denial of Service)"
                ],
                correct: 1
            }
        ]
    },
    {
        name: "Wykład 6: Testowanie aplikacji",
        questions: [
            {
                question: "W bibliotece xUnit atrybut [Theory] w połączeniu z [InlineData] służy do:",
                options: [
                    "oznaczania testów, które mają zostać pominięte",
                    "tworzenia testów sparametryzowanych, uruchamianych dla różnych zestawów danych wejściowych",
                    "mierzenia pokrycia kodu testami",
                    "definiowania testów wydajnościowych"
                ],
                correct: 1
            },
            {
                question: "Aby projekt testowy (osobne assembly) miał dostęp do klas oznaczonych jako internal w projekcie głównym, należy użyć:",
                options: [
                    "atrybutu [PublicForTests]",
                    "wpisu <InternalsVisibleTo> w pliku .csproj",
                    "modyfikatora protected internal na każdej klasie",
                    "biblioteki Moq"
                ],
                correct: 1
            },
            {
                question: "Do czego służy klasa WebApplicationFactory<T> w ASP.NET Core?",
                options: [
                    "Do generowania dokumentacji Swagger",
                    "Do tworzenia testowej instancji całej aplikacji w pamięci na potrzeby testów integracyjnych",
                    "Do tworzenia zaślepek (mocków) pojedynczych interfejsów",
                    "Do automatycznego generowania danych testowych (np. imion i adresów)"
                ],
                correct: 1
            },
            {
                question: "W testach mutacyjnych (np. z użyciem Stryker.NET), sytuacja w której po wprowadzeniu błędu do kodu testy jednostkowe nadal przechodzą, oznacza że:",
                options: [
                    "mutant został zabity (killed)",
                    "mutant przeżył (survived) – testy są niewystarczające",
                    "kod nie zawiera żadnych błędów",
                    "testy zostały skonfigurowane poprawnie"
                ],
                correct: 1
            },
            {
                question: "Interfejs IClassFixture<T> w xUnit pozwala na:",
                options: [
                    "równoległe uruchamianie tego samego testu na wielu wątkach",
                    "współdzielenie jednej instancji kontekstu testowego pomiędzy wszystkimi metodami w danej klasie testowej",
                    "automatyczne cofanie zmian w bazie danych po każdym teście",
                    "generowanie raportów HTML z pokrycia kodu"
                ],
                correct: 1
            },
            {
                question: "Czym różnią się testy obciążeniowe (load tests) od przeciążeniowych (stress tests)?",
                options: [
                    "Testy obciążeniowe sprawdzają działanie w zakładanych, normalnych warunkach ruchu, a przeciążeniowe w warunkach ekstremalnych",
                    "Testy obciążeniowe wykonuje się ręcznie, a przeciążeniowe automatycznie",
                    "Testy przeciążeniowe dotyczą tylko bazy danych, a obciążeniowe tylko warstwy UI",
                    "Nie ma między nimi różnicy"
                ],
                correct: 0
            }
        ]
    },
    {
        name: "Wykład 7: Globalizacja i lokalizacja aplikacji",
        questions: [
            {
                question: "Jaka jest różnica pomiędzy pojęciami 'culture' a 'ui-culture' w ASP.NET Core?",
                options: [
                    "culture odpowiada za formatowanie dat, liczb i walut, a ui-culture za wybór pliku językowego (tłumaczeń)",
                    "ui-culture dotyczy aplikacji webowych, a culture tylko aplikacji konsolowych",
                    "culture jest ustawiane po stronie serwera, a ui-culture tylko w bazie danych",
                    "Oba parametry oznaczają dokładnie to samo"
                ],
                correct: 0
            },
            {
                question: "Jak zachowa się mechanizm fallback, gdy aplikacja obsługuje 'en-US' oraz domyślnie 'pl-PL', a użytkownik zażąda kultury 'en-GB'?",
                options: [
                    "Przełączy się automatycznie na 'en-US'",
                    "Przełączy się na domyślną kulturę aplikacji ('pl-PL'), ponieważ nie ma fallbacku między kulturami szczegółowymi",
                    "Wyrzuci wyjątek CultureNotFoundException",
                    "Wyświetli puste klucze zasobów"
                ],
                correct: 1
            },
            {
                question: "Która z poniższych klas NIE jest domyślnym dostawcą (providerem) wykrywającym żądaną kulturę w ASP.NET Core?",
                options: [
                    "QueryStringRequestCultureProvider",
                    "CookieRequestCultureProvider",
                    "AcceptLanguageHeaderRequestCultureProvider",
                    "GeoIpRequestCultureProvider"
                ],
                correct: 3
            },
            {
                question: "Jaką przewagę mają pliki PO (Portable Object) nad tradycyjnymi plikami RESX?",
                options: [
                    "Są kompilowane bezpośrednio do kodu maszynowego",
                    "Wbudowana obsługa form mnogich (pluralizacji) i brak konieczności kompilacji",
                    "Są jedynym formatem wspieranym przez Visual Studio",
                    "Automatycznie tłumaczą tekst przy użyciu AI"
                ],
                correct: 1
            },
            {
                question: "Co jest dobrą praktyką przy projektowaniu aplikacji pod kątem globalizacji (i18n)?",
                options: [
                    "Zakładanie, że język użytkownika jest zawsze taki sam jak kraj, w którym przebywa",
                    "Umieszczanie tekstu bezpośrednio na grafikach (obrazkach)",
                    "Używanie InvariantCulture podczas parsowania danych technicznych (np. z kropką dziesiętną)",
                    "Stosowanie tych samych kluczy tłumaczeń w różnych kontekstach w celu oszczędności miejsca"
                ],
                correct: 2
            }
        ]
    },
    {
        name: "Wykład 8: Wdrażanie i monitorowanie aplikacji",
        questions: [
            {
                question: "Wdrożenie aplikacji typu 'self-contained deployment' oznacza, że:",
                options: [
                    "aplikacja wymaga wcześniejszej instalacji .NET Runtime na serwerze docelowym",
                    "środowisko uruchomieniowe .NET jest dołączane bezpośrednio do paczki z aplikacją",
                    "aplikacja może być uruchomiona wyłącznie w kontenerze Docker",
                    "kod źródłowy jest kompilowany dopiero na serwerze produkcyjnym"
                ],
                correct: 1
            },
            {
                question: "Czym charakteryzują się obrazy kontenerów .NET typu 'chiseled' (distroless)?",
                options: [
                    "Zawierają pełne środowisko graficzne do debugowania",
                    "Nie posiadają menedżera pakietów ani powłoki (shella), co zwiększa bezpieczeństwo i zmniejsza rozmiar",
                    "Są przeznaczone wyłącznie dla systemu Windows Server",
                    "Uruchamiają aplikację zawsze z uprawnieniami użytkownika root"
                ],
                correct: 1
            },
            {
                question: "Do czego służy mechanizm Health Checks w ASP.NET Core?",
                options: [
                    "Do automatycznego naprawiania błędów w kodzie",
                    "Do raportowania stanu 'zdrowia' aplikacji i jej zależności (np. bazy danych) dla systemów takich jak Docker czy Kubernetes",
                    "Do skanowania kodu pod kątem podatności bezpieczeństwa",
                    "Do czyszczenia pamięci podręcznej serwera"
                ],
                correct: 1
            },
            {
                question: "Jaka jest główna różnica między IMemoryCache a IDistributedCache?",
                options: [
                    "IMemoryCache przechowuje dane w pamięci lokalnej pojedynczego serwera, a IDistributedCache pozwala współdzielić cache (np. przez Redis) między wieloma serwerami",
                    "IDistributedCache nie obsługuje czasu wygaśnięcia kluczy",
                    "IMemoryCache przechowuje dane wyłącznie na dysku twardym",
                    "IDistributedCache działa tylko po stronie przeglądarki klienta"
                ],
                correct: 0
            },
            {
                question: "Flagi funkcji (Feature Flags) pozwalają na:",
                options: [
                    "włączanie i wyłączanie funkcjonalności aplikacji bez konieczności jej ponownego wdrażania",
                    "automatyczne generowanie dokumentacji API",
                    "kompilację kodu C# do języka JavaScript",
                    "ograniczenie liczby zapytań HTTP na sekundę"
                ],
                correct: 0
            },
            {
                question: "Narzędzie MiniProfiler służy do:",
                options: [
                    "zmniejszania rozmiaru plików CSS i JavaScript",
                    "śledzenia wydajności aplikacji, czasu wykonywania metod oraz zapytań SQL w ramach żądania HTTP",
                    "zarządzania uprawnieniami użytkowników w bazie danych",
                    "tworzenia kopii zapasowych kontenerów Docker"
                ],
                correct: 1
            }
        ]
    },
    {
        name: "Wykład 9: Różności (Mikroserwisy, Polly, Zadania w tle, HTMX, SignalR)",
        questions: [
            {
                question: "Która strategia odporności w bibliotece Polly przerywa wysyłanie żądań do wadliwej usługi na określony czas, gdy liczba błędów przekroczy próg?",
                options: [
                    "Retry",
                    "Circuit-Breaker",
                    "Timeout",
                    "Hedging"
                ],
                correct: 1
            },
            {
                question: "Jaka jest główna różnica między Message Bus a Message Queue?",
                options: [
                    "Message Bus realizuje dystrybucję 1:N (pub/sub do wielu subskrybentów), a Message Queue 1:1 (wiadomość odbiera jeden konsument)",
                    "Message Queue działa tylko synchronicznie",
                    "Message Bus nie gwarantuje dostarczenia wiadomości",
                    "Message Queue wymaga protokołu HTTP/3"
                ],
                correct: 0
            },
            {
                question: "Własne zadania działające w tle w ASP.NET Core implementuje się najczęściej poprzez interfejs:",
                options: [
                    "IBackgroundWorker",
                    "IHostedService",
                    "IAsyncTask",
                    "IScheduledJob"
                ],
                correct: 1
            },
            {
                question: "Głównym założeniem biblioteki HTMX jest:",
                options: [
                    "zastąpienie HTML-a kodem C# po stronie przeglądarki",
                    "umożliwienie wykonywania żądań AJAX (GET, POST, PUT, DELETE) i podmiany fragmentów HTML bezpośrednio za pomocą atrybutów HTML",
                    "wymuszenie przesyłania wszystkich danych wyłącznie w formacie JSON",
                    "budowanie aplikacji mobilnych na systemy iOS i Android"
                ],
                correct: 1
            },
            {
                question: "Jaki cykl życia (lifetime) mają klasy Hub w bibliotece SignalR?",
                options: [
                    "Singleton – jedna instancja dla wszystkich klientów",
                    "Scoped – jedna instancja na czas trwania połączenia WebSocket",
                    "Transient – nowa instancja jest tworzona przy każdym wywołaniu metody huba",
                    "Static – metody huba muszą być statyczne"
                ],
                correct: 2
            },
            {
                question: "Aby skalować aplikację wykorzystującą SignalR na wiele instancji serwerów (horyzontalnie), należy zastosować:",
                options: [
                    "tzw. backplane (np. oparty o Redis) do synchronizacji wiadomości między serwerami",
                    "wyłącznie protokół HTTP Long Polling",
                    "wyłączenie mechanizmu WebSockets",
                    "zapisywanie stanu połączenia w plikach lokalnych serwera"
                ],
                correct: 0
            }
        ]
    },
    {
        name: "Wykład 10: Blazor",
        questions: [
            {
                question: "W jaki sposób model Blazor Server aktualizuje interfejs użytkownika w przeglądarce?",
                options: [
                    "Pobierając całą bibliotekę .NET Runtime do przeglądarki klienta",
                    "Przesyłając różnice w drzewie DOM za pomocą stałego połączenia SignalR",
                    "Przeładowując całą stronę przy każdym kliknięciu przycisku",
                    "Kompilując kod C# w locie do plików TypeScript"
                ],
                correct: 1
            },
            {
                question: "Tryb renderowania (render mode) 'Interactive Auto' w Blazorze oznacza, że komponent:",
                options: [
                    "jest renderowany wyłącznie statycznie na serwerze bez interaktywności",
                    "początkowo działa w trybie Interactive Server (przez SignalR), a przy kolejnych wizytach (po pobraniu paczki WASM) po stronie klienta",
                    "sam decyduje, czy użyć HTML czy JSON",
                    "działa tylko w trybie offline"
                ],
                correct: 1
            },
            {
                question: "Co się stanie ze stanem aplikacji (circuit) w Blazor Server, gdy użytkownik zamknie kartę przeglądarki lub odświeży stronę?",
                options: [
                    "Stan zostanie automatycznie odtworzony z pamięci serwera",
                    "Użytkownik podłączy się do nowego circuitu z czystym (zresetowanym) stanem",
                    "Stan jest automatycznie zapisywany w bazie SQLite",
                    "Serwer zwróci błąd 500 Internal Server Error"
                ],
                correct: 1
            },
            {
                question: "Aby umożliwić wywołanie metody C# z poziomu kodu JavaScript w Blazorze (JSInterop), metoda C# musi posiadać atrybut:",
                options: [
                    "[JSExport]",
                    "[JSInvokable]",
                    "[WebMethod]",
                    "[FromJS]"
                ],
                correct: 1
            },
            {
                question: "Do izolacji stylów CSS dla pojedynczego komponentu (np. Counter.razor) w Blazorze służy plik o nazwie:",
                options: [
                    "Counter.css",
                    "Counter.razor.css",
                    "Counter.scoped.css",
                    "_Counter.css"
                ],
                correct: 1
            },
            {
                question: "Który mechanizm lokalizacji jest wspierany w komponentach Blazor?",
                options: [
                    "IStringLocalizer",
                    "IViewLocalizer",
                    "DataAnnotationsLocalization",
                    "Wszystkie z wymienionych"
                ],
                correct: 0
            }
        ]
    }
]
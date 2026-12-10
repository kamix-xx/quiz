// Normalizacja bazy pytań: obsługa zarówno nowej struktury grup (name + questions), jak i starej płaskiej tablicy
const flatQuestions = allQuestions.flatMap(item => {
    if (Array.isArray(item.questions)) {
        return item.questions.map(q => ({
            ...q,
            category: item.name
        }));
    }
    return item;
});

document.getElementById("total-q-count").innerText = flatQuestions.length;
let quiz_name = document.getElementsByName("quiz-name")[0].id;
const wrong_pool_key = `${quiz_name}_wrong`;

let currentSessionQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;
let selectedCategory = "ALL"; // Wybrana kategoria

// Funkcja tasująca
function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

// --- OBSŁUGA BŁĘDNYCH PYTAŃ W LOCALSTORAGE ---

function getWrongPool() {
    const wrong = localStorage.getItem(wrong_pool_key);
    return wrong ? JSON.parse(wrong) : [];
}

function saveWrongPool(wrongIndices) {
    localStorage.setItem(wrong_pool_key, JSON.stringify(wrongIndices));
}

function addWrongQuestion(originalIndex) {
    const wrongPool = getWrongPool();
    if (!wrongPool.includes(originalIndex)) {
        wrongPool.push(originalIndex);
        saveWrongPool(wrongPool);
    }
}

function removeWrongQuestion(originalIndex) {
    const wrongPool = getWrongPool().filter(idx => idx !== originalIndex);
    saveWrongPool(wrongPool);
}

function getFilteredWrongPool() {
    const wrongPool = getWrongPool();
    if (selectedCategory === "ALL") return wrongPool;
    return wrongPool.filter(index => flatQuestions[index] && flatQuestions[index].category === selectedCategory);
}

// --- KATEGORIE I GŁÓWNA PULA ---

function renderCategoryButtons() {
    const container = document.getElementById("category-buttons");
    if (!container) return;

    const categories = ["ALL", ...new Set(flatQuestions.map(q => q.category).filter(Boolean))];
    container.innerHTML = "";

    // Jeśli nie ma żadnych kategorii (stara baza bez kategorii), nie wyświetlamy przycisków
    if (categories.length <= 1) return;

    categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.innerText = cat === "ALL" ? "Wszystkie kategorie" : cat;
        btn.style.padding = "8px 14px";
        btn.style.borderRadius = "8px";
        btn.style.border = "2px solid var(--primary)";
        btn.style.cursor = "pointer";
        btn.style.fontWeight = "600";
        btn.style.backgroundColor = selectedCategory === cat ? "var(--primary)" : "var(--option-bg)";
        btn.style.color = selectedCategory === cat ? "#fff" : "var(--text)";

        btn.addEventListener("click", () => {
            selectedCategory = cat;
            renderCategoryButtons();
            updatePoolInfo();
        });

        container.appendChild(btn);
    });
}

function getQuestionPool() {
    let pool = localStorage.getItem(quiz_name);
    if (!pool) {
        let indices = Array.from({length: flatQuestions.length}, (_, i) => i);
        pool = shuffle(indices);
        localStorage.setItem(quiz_name, JSON.stringify(pool));
    } else {
        pool = JSON.parse(pool);
        // Zabezpieczenie na wypadek zmiany liczby pytań w pliku JS
        pool = pool.filter(index => index < flatQuestions.length);
    }
    return pool;
}

function getFilteredPool() {
    const pool = getQuestionPool();
    if (selectedCategory === "ALL") return pool;
    return pool.filter(index => flatQuestions[index] && flatQuestions[index].category === selectedCategory);
}

function updatePoolInfo() {
    const filteredPool = getFilteredPool();
    const filteredWrong = getFilteredWrongPool();
    const catLabel = selectedCategory === "ALL" ? "w całej puli" : `w kategorii "${selectedCategory}"`;

    let mess = `Pozostało ${filteredPool.length} pytań ${catLabel}, których jeszcze nie widziałeś.`;
    if (filteredWrong.length > 0) {
        mess += ` Masz ${filteredWrong.length} błędnych pytań do powtórzenia.`;
    }

    document.getElementById("pool-info").innerText = mess;
    document.getElementById("pool-info2").innerText = mess;

    // Aktualizacja przycisku na ekranie startowym
    const startBtn = document.getElementById("start-btn");
    if (filteredWrong.length > 0) {
        startBtn.innerText = `Powtórz błędne (${filteredWrong.length})`;
    } else {
        startBtn.innerText = "Rozpocznij Quiz";
    }
}

// Resetowanie ręczne całej puli oraz błędnych odpowiedzi
document.getElementById("reset-pool-btn").addEventListener("click", () => {
    localStorage.removeItem(quiz_name);
    localStorage.removeItem(wrong_pool_key);
    updatePoolInfo();
    alert("Pula oraz historia błędnych odpowiedzi zostały zresetowane!");
});

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("next-btn").addEventListener("click", nextQuestion);
document.getElementById("restart-btn").addEventListener("click", startQuiz);

// Inicjalizacja przy starcie strony
renderCategoryButtons();
updatePoolInfo();

function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;

    const filteredWrong = getFilteredWrongPool();
    let sessionIndices = [];

    if (filteredWrong.length > 0) {
        // Tryb powtórki błędnych pytań (tasujemy je i bierzemy maks. 20)
        sessionIndices = shuffle([...filteredWrong]).slice(0, 20);
    } else {
        // Standardowy tryb nowej puli 20 pytań
        let pool = getQuestionPool();
        let filteredPool = getFilteredPool();

        if (filteredPool.length === 0) {
            const categoryIndices = flatQuestions
                .map((q, i) => ({q, i}))
                .filter(item => selectedCategory === "ALL" || item.q.category === selectedCategory)
                .map(item => item.i);

            pool = shuffle([...pool, ...categoryIndices]);
            localStorage.setItem(quiz_name, JSON.stringify(pool));
            filteredPool = getFilteredPool();
            alert("Przeszedłeś wszystkie pytania z tej kategorii! Pula dla niej została odświeżona.");
        }

        sessionIndices = filteredPool.slice(0, 20);

        // Usuwamy wylosowane pytania z głównej puli w localStorage
        pool = pool.filter(index => !sessionIndices.includes(index));
        localStorage.setItem(quiz_name, JSON.stringify(pool));
    }

    // Zapisujemy pytania wraz z ich oryginalnym indeksem z flatQuestions
    currentSessionQuestions = sessionIndices.map(index => ({
        ...flatQuestions[index],
        originalIndex: index
    }));

    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    hasAnswered = false;
    document.getElementById("next-btn").classList.add("hidden");

    const feedbackEl = document.getElementById("feedback-message");
    feedbackEl.className = "feedback";
    feedbackEl.innerText = "";

    const q = currentSessionQuestions[currentQuestionIndex];

    const progressPercent = (currentQuestionIndex / currentSessionQuestions.length) * 100;
    document.getElementById("progress-bar").style.width = progressPercent + "%";
    document.getElementById("progress-text").innerText = `${currentQuestionIndex + 1} / ${currentSessionQuestions.length}`;

    const qTextEl = document.getElementById("question-text");
    qTextEl.textContent = q.question;

    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";

    let optionsWithIndex = q.options.map((opt, index) => ({
        text: opt,
        originalIndex: index,
    }));
    optionsWithIndex = shuffle(optionsWithIndex);

    optionsWithIndex.forEach((optObj) => {
        const optDiv = document.createElement("div");
        optDiv.className = "option";
        optDiv.textContent = optObj.text;
        optDiv.dataset.isCorrect = optObj.originalIndex === q.correct;

        optDiv.addEventListener("click", function () {
            if (hasAnswered) return;
            hasAnswered = true;

            const isCorrect = this.dataset.isCorrect === "true";

            if (isCorrect) {
                this.classList.add("correct");
                score++;
                feedbackEl.innerText = "Świetnie! Poprawna odpowiedź.";
                feedbackEl.classList.add("correct");

                // Usuwamy z błędnych, jeśli użytkownik odpowiedział poprawnie
                removeWrongQuestion(q.originalIndex);
            } else {
                this.classList.add("incorrect");
                feedbackEl.innerText = "Niestety, zła odpowiedź.";
                feedbackEl.classList.add("incorrect");

                // Zapisujemy indeks błędnego pytania w localStorage
                addWrongQuestion(q.originalIndex);
            }

            document.querySelectorAll(".option").forEach((div) => {
                div.style.pointerEvents = "none";
                if (div.dataset.isCorrect === "true") {
                    div.classList.add("correct");
                }
            });

            document.getElementById("next-btn").classList.remove("hidden");

            if (currentQuestionIndex === currentSessionQuestions.length - 1) {
                document.getElementById("next-btn").innerText = "Zakończ i pokaż wynik";
            } else {
                document.getElementById("next-btn").innerText = "Następne pytanie";
            }
        });
        optionsContainer.appendChild(optDiv);
    });
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentSessionQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");

    const percentage = Math.round((score / currentSessionQuestions.length) * 100);
    document.getElementById("score").innerText = `${score} / ${currentSessionQuestions.length} (${percentage}%)`;

    // Zmiana tekstu przycisku na ekranie końcowym w zależności od liczby błędów
    const restartBtn = document.getElementById("restart-btn");
    const filteredWrong = getFilteredWrongPool();

    if (filteredWrong.length > 0) {
        restartBtn.innerText = `Powtórz błędne (${filteredWrong.length})`;
    } else {
        restartBtn.innerText = "Następna sesja (kolejne 20 pytań z puli)";
    }

    updatePoolInfo();
}

// --- OBSŁUGA CIEMNEGO MOTYWU ---
const themeToggleBtn = document.getElementById("theme-toggle-btn");

// Wczytaj zapisany motyw przy starcie strony
if (localStorage.getItem("quiz_theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggleBtn.innerText = "☀️ Tryb jasny";
}

themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("quiz_theme", isDark ? "dark" : "light");
    themeToggleBtn.innerText = isDark ? "☀️ Tryb jasny" : "🌙 Tryb ciemny";
});
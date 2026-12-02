document.getElementById("total-q-count").innerText = allQuestions.length;
let quiz_name = document.getElementsByName("quiz-name")[0].id;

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

// Generowanie przycisków kategorii
function renderCategoryButtons() {
    const container = document.getElementById("category-buttons");
    if (!container) return;

    const categories = ["ALL", ...new Set(allQuestions.map(q => q.category).filter(Boolean))];
    container.innerHTML = "";

    categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.innerText = cat === "ALL" ? "Wszystkie kategorie" : cat;
        btn.style.padding = "8px 14px";
        btn.style.borderRadius = "8px";
        btn.style.border = "2px solid var(--primary)";
        btn.style.cursor = "pointer";
        btn.style.fontWeight = "600";
        btn.style.backgroundColor = selectedCategory === cat ? "var(--primary)" : "#fff";
        btn.style.color = selectedCategory === cat ? "#fff" : "var(--primary)";

        btn.addEventListener("click", () => {
            selectedCategory = cat;
            renderCategoryButtons();
            updatePoolInfo();
        });

        container.appendChild(btn);
    });
}

// Inicjalizacja lub pobranie puli indeksów z localStorage
function getQuestionPool() {
    let pool = localStorage.getItem(quiz_name);
    if (!pool) {
        let indices = Array.from({length: allQuestions.length}, (_, i) => i);
        pool = shuffle(indices);
        localStorage.setItem(quiz_name, JSON.stringify(pool));
    } else {
        pool = JSON.parse(pool);
    }
    return pool;
}

// Zwraca indeksy z puli pasujące do wybranej kategorii
function getFilteredPool() {
    const pool = getQuestionPool();
    if (selectedCategory === "ALL") return pool;
    return pool.filter(index => allQuestions[index].category === selectedCategory);
}

// Aktualizacja tekstu informacyjnego
function updatePoolInfo() {
    const filteredPool = getFilteredPool();
    const catLabel = selectedCategory === "ALL" ? "w całej puli" : `w kategorii "${selectedCategory}"`;
    const mess = `Pozostało ${filteredPool.length} pytań ${catLabel}, których jeszcze nie widziałeś.`;
    document.getElementById("pool-info").innerText = mess;
    document.getElementById("pool-info2").innerText = mess;
}

// Resetowanie ręczne całej puli
document.getElementById("reset-pool-btn").addEventListener("click", () => {
    localStorage.removeItem(quiz_name);
    updatePoolInfo();
    alert("Pula została zresetowana i przetasowana na nowo!");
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

    let pool = getQuestionPool();
    let filteredPool = getFilteredPool();

    // Jeśli w wybranej kategorii skończyły się pytania, uzupełnij je z powrotem do puli
    if (filteredPool.length === 0) {
        const categoryIndices = allQuestions
            .map((q, i) => ({ q, i }))
            .filter(item => selectedCategory === "ALL" || item.q.category === selectedCategory)
            .map(item => item.i);

        pool = shuffle([...pool, ...categoryIndices]);
        localStorage.setItem(quiz_name, JSON.stringify(pool));
        filteredPool = getFilteredPool();
        alert("Przeszedłeś wszystkie pytania z tej kategorii! Pula dla niej została odświeżona.");
    }

    // Bierzemy maksymalnie 20 pytań z przefiltrowanej puli
    let sessionIndices = filteredPool.slice(0, 20);
    currentSessionQuestions = sessionIndices.map(index => allQuestions[index]);

    // Usuwamy wylosowane pytania z głównej puli w localStorage
    pool = pool.filter(index => !sessionIndices.includes(index));
    localStorage.setItem(quiz_name, JSON.stringify(pool));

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
            } else {
                this.classList.add("incorrect");
                feedbackEl.innerText = "Niestety, zła odpowiedź.";
                feedbackEl.classList.add("incorrect");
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

    updatePoolInfo();
}
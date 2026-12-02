document.getElementById("total-q-count").innerText = allQuestions.length;
let quiz_name = document.getElementsByName("quiz-name")[0].id;

let currentSessionQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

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

// Inicjalizacja lub pobranie puli indeksów z localStorage
function getQuestionPool() {
    let pool = localStorage.getItem(quiz_name);
    if (!pool) {
        // Jeśli nie ma puli, twórz tablicę indeksów [0, 1, 2, ..., N] i tasuj ją całą
        let indices = Array.from({length: allQuestions.length}, (_, i) => i);
        pool = shuffle(indices);
        localStorage.setItem(quiz_name, JSON.stringify(pool));
    } else {
        pool = JSON.parse(pool);
    }
    return pool;
}

// Aktualizacja tekstu informacyjnego w menu głównym
function updatePoolInfo() {
    const pool = getQuestionPool();
    const mess = `W puli pozostało jeszcze ${pool.length} pytań, których nie widziałeś.`;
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

// Wywołanie przy starcie strony
updatePoolInfo();

function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;

    let pool = getQuestionPool();

    // Jeśli pula jest pusta (przeszliśmy przez wszystkie), generujemy nową
    if (pool.length === 0) {
        let indices = Array.from({length: allQuestions.length}, (_, i) => i);
        pool = shuffle(indices);
        alert("Gratulacje! Przeszedłeś przez wszystkie pytania. Pula została przetasowana na nowo!");
    }

    // Bierzemy maksymalnie 20 pytań z puli
    let sessionIndices = pool.slice(0, 20);

    // Mapujemy wybrane indeksy na faktyczne obiekty pytań
    currentSessionQuestions = sessionIndices.map(index => allQuestions[index]);

    // Usuwamy wybrane pytania z głównej puli w localStorage
    pool = pool.slice(sessionIndices.length);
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

    // Zaktualizuj info o pozostałej puli w tle na ekranie startowym
    updatePoolInfo();
}

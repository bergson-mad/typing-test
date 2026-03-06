const articleTextEl = document.getElementById("article-text");
const wordCountEl = document.getElementById("word-count");
const typingArea = document.getElementById("typing-area");
const typingResult = document.getElementById("typing-result");
const startBtn = document.getElementById("start-btn");
const redoBtn = document.getElementById("redo-btn");
const resetBtn = document.getElementById("reset-btn");
const checkBtn = document.getElementById("check-btn");
const timerEl = document.getElementById("timer");
const historyList = document.getElementById("history-list");
const themeToggle = document.getElementById("theme-toggle");

let originalText = "";
let timer = 60;
let interval = null;
let testStartTime = null;

// ---------- THEME TOGGLE ----------

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
});

// ---------- API FETCH ----------

async function loadText() {
    startBtn.disabled = true;
    redoBtn.disabled = true;
    typingArea.disabled = true;
    typingResult.classList.add("hidden");
    typingArea.classList.remove("hidden");
    articleTextEl.textContent = "Loading text...";
    wordCountEl.textContent = "";

    try {
        const res = await fetch("https://api.spaceflightnewsapi.net/v4/articles/?limit=20");
        const data = await res.json();
        const articles = data.results;

        // Shuffle articles
        const shuffled = articles.sort(() => Math.random() - 0.5);

        // Concatenate 2–3 summaries
        const selected = shuffled.slice(0, 3); // pick 3 articles
        const combined = selected.map(a => a.summary).join("\n\n");

        originalText = combined;
    } catch (err) {
        // fallback to local JSON
        const res = await fetch("articles.json");
        const data = await res.json();
        const random = data.articles[Math.floor(Math.random() * data.articles.length)];
        originalText = random.text;
    }

    articleTextEl.textContent = originalText;
    wordCountEl.textContent = "Words: " + originalText.split(/\s+/).length;

    resetTimer();
    clearInput();
    startBtn.disabled = false;
}

// ---------- TIMER ----------

function resetTimer() {
    if (interval) clearInterval(interval);
    timer = 60;
    timerEl.textContent = timer;
    testStartTime = null;
}

function startTimer() {
    resetTimer();
    testStartTime = Date.now();
    interval = setInterval(() => {
        timer--;
        timerEl.textContent = timer;

        if (timer <= 0) {
            clearInterval(interval);
            typingArea.disabled = true;
        }
    }, 1000);
}

// ---------- HELPERS ----------

function clearInput() {
    typingArea.value = "";
}

function showTypingArea() {
    typingResult.classList.add("hidden");
    typingArea.classList.remove("hidden");
}

function showResultArea() {
    typingArea.classList.add("hidden");
    typingResult.classList.remove("hidden");
}

function addToHistory(typedCount, correctCount, wpm, accuracy) {
    const li = document.createElement("li");
    const now = new Date();
    const timeStr = now.toLocaleTimeString();
    li.textContent = `[${timeStr}] Typed: ${typedCount}, Correct: ${correctCount}, WPM: ${wpm.toFixed(1)}, Accuracy: ${accuracy.toFixed(1)}%`;
    historyList.prepend(li);
}

// ---------- BUTTON ACTIONS ----------

startBtn.addEventListener("click", () => {
    clearInput();
    showTypingArea();
    typingArea.disabled = false;
    typingArea.focus();
    startTimer();
    redoBtn.disabled = false;
});

redoBtn.addEventListener("click", () => {
    clearInput();
    showTypingArea();
    typingArea.disabled = false;
    typingArea.focus();
    startTimer();
});

resetBtn.addEventListener("click", () => {
    resetTimer();
    clearInput();
    showTypingArea();
    typingArea.disabled = true;
    loadText();
});

// ---------- CHECK ACCURACY + WPM + ACCURACY% ----------

checkBtn.addEventListener("click", () => {
    const typedText = typingArea.value.trim();
    const typedWords = typedText.length ? typedText.split(/\s+/) : [];
    const originalWords = originalText.trim().split(/\s+/);

    if (!typedWords.length) {
        typingResult.innerHTML = "<em>No words typed.</em>";
        showResultArea();
        return;
    }

    // Color each typed word
    let resultHTML = "";
    let correctCount = 0;

    typedWords.forEach((word, i) => {
        const original = originalWords[i] || "";
        if (word === original) {
            resultHTML += `<span class="correct">${word} </span>`;
            correctCount++;
        } else {
            resultHTML += `<span class="incorrect">${word} </span>`;
        }
    });

    // Compute WPM and accuracy
    let elapsedSeconds = 60 - timer;
    if (!testStartTime) {
        // If user never started timer properly, assume full minute
        elapsedSeconds = 60;
    } else {
        const now = Date.now();
        elapsedSeconds = Math.max(1, (now - testStartTime) / 1000);
    }

    const minutes = elapsedSeconds / 60;
    const wpm = typedWords.length / minutes;
    const accuracy = (correctCount / typedWords.length) * 100;

    resultHTML += `<br><br><strong>Summary:</strong> Typed: ${typedWords.length}, Correct: ${correctCount}, WPM: ${wpm.toFixed(1)}, Accuracy: ${accuracy.toFixed(1)}%`;

    typingResult.innerHTML = resultHTML;
    showResultArea();

    addToHistory(typedWords.length, correctCount, wpm, accuracy);
});

// ---------- INITIAL LOAD ----------

loadText();

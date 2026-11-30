const welcome = document.querySelector(".welcome");
const quiz = document.querySelector(".questions");
const results = document.querySelector(".results");

const startBtn = document.querySelector(".welcome__btn");
const nextBtn = document.querySelector(".btn-next");
const finishBtn = document.querySelector(".btn-finish");
const restartBtn = document.querySelector(".restart");

const titleEl = document.getElementById("question-title");
const answersEl = document.querySelector(".answers");
const cards = document.querySelectorAll(".results__card");

let currentIndex = 0;
let userAnswers = []; // userAnswers[i] = индекс выбранного ответа на вопрос i

function showScreen(screen) {
  [welcome, quiz, results].forEach((s) => s.classList.add("off"));
  screen.classList.remove("off");
}

function renderQuestion() {
  const q = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  titleEl.textContent = q.text;

  answersEl.innerHTML = "";
  q.answers.forEach((a, i) => {
    const label = document.createElement("label");
    label.className = "answer";
    label.innerHTML = `
      <input type="radio" name="answer" value="${i}">
      <span class="answer__text">${a.text}</span>
    `;
    if (userAnswers[currentIndex] === i) {
      label.querySelector("input").checked = true;
    }
    answersEl.appendChild(label);
  });

  nextBtn.classList.toggle("off", isLast);
  finishBtn.classList.toggle("off", !isLast);
}

function getTop3() {
  const scores = {};
  userAnswers.forEach((answerIndex, qIndex) => {
    questions[qIndex].answers[answerIndex].hobbies.forEach((h) => {
      scores[h] = (scores[h] || 0) + 1;
    });
  });

  return Object.keys(hobbyInfo)
    .sort(() => Math.random() - 0.5)
    .sort((a, b) => (scores[b] || 0) - (scores[a] || 0))
    .slice(0, 3);
}

function showResult() {
  getTop3().forEach((key, i) => {
    cards[i].querySelector(".results__desc").textContent = hobbyInfo[key].title;
  });
  showScreen(results);
}

startBtn.addEventListener("click", () => {
  showScreen(quiz);
  renderQuestion();
});

answersEl.addEventListener("change", (e) => {
  userAnswers[currentIndex] = Number(e.target.value);
});

nextBtn.addEventListener("click", () => {
  currentIndex++;
  renderQuestion();
});

finishBtn.addEventListener("click", showResult);

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  userAnswers = [];
  showScreen(welcome);
});

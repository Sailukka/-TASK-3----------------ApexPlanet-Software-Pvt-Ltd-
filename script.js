const questions = [
  {
    q: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "HyperTransfer Markup Language",
      "Home Tool Markup Language"
    ],
    correct: 0
  },
  {
    q: "Which CSS property controls text size?",
    options: ["font-weight", "text-style", "font-size", "text-size"],
    correct: 2
  },
  {
    q: "What keyword is used to declare a JavaScript variable?",
    options: ["var", "int", "string", "float"],
    correct: 0
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  const current = questions[currentQuestion];
  questionEl.textContent = current.q;
  optionsEl.innerHTML = "";

  current.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.addEventListener("click", () => handleAnswer(index));
    optionsEl.appendChild(btn);
  });

  nextBtn.disabled = true;
}

function handleAnswer(index) {
  if (index === questions[currentQuestion].correct) {
    score++;
  }

  const allButtons = optionsEl.querySelectorAll("button");
  allButtons.forEach((btn, i) => {
    btn.disabled = true;
    btn.style.backgroundColor =
      i === questions[currentQuestion].correct ? "#2ecc71" : "#e74c3c";
  });

  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  questionEl.textContent = "Quiz Completed!";
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";
  scoreEl.classList.remove("hidden");
  scoreEl.textContent = `Your Score: ${score} / ${questions.length}`;
}

loadQuestion();

document.getElementById("jokeBtn").addEventListener("click", () => {
  fetch("https://icanhazdadjoke.com/", {
    headers: { Accept: "application/json" }
  })
    .then(res => res.json())
    .then(data => {
      document.getElementById("jokeDisplay").textContent = data.joke;
    })
    .catch(err => {
      document.getElementById("jokeDisplay").textContent =
        "Couldn't fetch a joke at this time.";
    });
});

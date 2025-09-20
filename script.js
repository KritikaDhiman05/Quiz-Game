const questions = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    answer: 2
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    answer: 1
  },
  {
    question: "Who wrote 'Hamlet'?",
    options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "J.K. Rowling"],
    answer: 1
  }
];

let currentQ = 0;
let score = 0;

function startQuiz() {
  document.getElementById("welcome").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const q = questions[currentQ];
  document.getElementById("question").textContent = q.question;
  document.getElementById("progress").textContent = `Question ${currentQ + 1} / ${questions.length}`;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(index, btn);
    optionsDiv.appendChild(btn);
  });

  document.getElementById("nextBtn").style.display = "none";
}

function checkAnswer(selected, btn) {
  const optionBtns = document.getElementById("options").children;
  for (let i = 0; i < optionBtns.length; i++) {
    optionBtns[i].disabled = true;
    if (i === questions[currentQ].answer) {
      optionBtns[i].classList.add("correct");
    } else if (i === selected) {
      optionBtns[i].classList.add("wrong");
    }
  }

  if (selected === questions[currentQ].answer) score++;
  document.getElementById("nextBtn").style.display = "block";
}

function nextQuestion() {
  currentQ++;
  if (currentQ < questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}

function endQuiz() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");
  document.getElementById("score").textContent = `Your Score: ${score} / ${questions.length}`;
}

function restartQuiz() {
  currentQ = 0;
  score = 0;
  document.getElementById("result").classList.add("hidden");
  document.getElementById("welcome").classList.remove("hidden");
}



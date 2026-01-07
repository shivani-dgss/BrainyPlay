let currentQuestion = 0;
let score = 0;
let answered = false;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");

function startQuiz() {
  const name = document.getElementById("username").value;
  if (name === "") {
    alert("Please enter your name");
    return;
  }

  document.getElementById("nameBox").style.display = "none";
  document.getElementById("quizBox").style.display = "block";

  loadQuestion();
}

function loadQuestion() {
  answered = false;
  optionsEl.innerHTML = "";

  const q = questions[currentQuestion];
  questionEl.innerText = q.question;

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.classList.add("option-btn");

    btn.onclick = () => checkAnswer(btn, q.answer);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selectedBtn, correctAnswer) {
  if (answered) return;
  answered = true;

  const allOptions = document.querySelectorAll(".option-btn");

  allOptions.forEach(btn => {
    if (btn.innerText === correctAnswer) {
      btn.classList.add("correct");
    }
    if (btn === selectedBtn && btn.innerText !== correctAnswer) {
      btn.classList.add("wrong");
    }
    btn.disabled = true;
  });

  if (selectedBtn.innerText === correctAnswer) {
    score++;
  }
}

function nextQuestion() {
  if (!answered) {
    alert("Please select an option first!");
    return;
  }

  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    questionEl.innerText = `Quiz Finished 🎉 Score: ${score}/${questions.length}`;
    optionsEl.innerHTML = "";
  }
}

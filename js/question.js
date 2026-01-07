const subject = localStorage.getItem("subject");
let questions = [];
let currentIndex = 0;

if (subject === "math") questions = mathQuestions;
if (subject === "gk") questions = gkQuestions;
if (subject === "logic") questions = logicQuestions;
if (subject === "science") questions = scienceQuestions;

function showQuestion() {
  document.getElementById("question").innerText =
    questions[currentIndex].question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  questions[currentIndex].options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.onclick = () => alert("You selected: " + option);
    optionsDiv.appendChild(btn);
  });
}

showQuestion();

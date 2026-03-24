const quizData = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Management Language"],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "Python"],
    answer: "CSS"
  },
  {
    question: "Which is not a JavaScript framework?",
    options: ["React", "Angular", "Django"],
    answer: "Django"
  }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const feedbackEl = document.getElementById("feedback");
const timeEl = document.getElementById("time");

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.style.display = "none";

  q.options.forEach(option => {
    const li = document.createElement("li");
    li.textContent = option;
    li.addEventListener("click", () => selectAnswer(li, option));
    optionsEl.appendChild(li);
  });

  resetTimer();
}

function selectAnswer(li, option) {
  clearInterval(timer);
  const correct = quizData[currentQuestion].answer;
  if (option === correct) {
    li.classList.add("correct");
    feedbackEl.textContent = "✅ Correct!";
    score++;
  } else {
    li.classList.add("wrong");
    feedbackEl.textContent = "❌ Wrong!";
    // highlight correct answer
    [...optionsEl.children].forEach(child => {
      if (child.textContent === correct) {
        child.classList.add("correct");
      }
    });
  }
  // disable all options
  [...optionsEl.children].forEach(child => child.style.pointerEvents = "none");
  nextBtn.style.display = "block";
}

function resetTimer() {
  clearInterval(timer);
  timeLeft = 15;
  timeEl.textContent = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      feedbackEl.textContent = "⏱ Time's up!";
      nextBtn.style.display = "block";
      // highlight correct answer
      const correct = quizData[currentQuestion].answer;
      [...optionsEl.children].forEach(child => {
        if (child.textContent === correct) {
          child.classList.add("correct");
        }
        child.style.pointerEvents = "none";
      });
    }
  }, 1000);
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  questionEl.textContent = "Quiz Completed!";
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";
  feedbackEl.textContent = "";
  resultEl.textContent = `Your score: ${score}/${quizData.length}`;
}

loadQuestion();
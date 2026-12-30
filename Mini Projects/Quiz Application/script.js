// "answer" is the index of the correct option (starting from 0)
const questions = [
  {
    question: "Which keyword declares a variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 2
  },
  {
    question: "Which operator compares both value and type?",
    options: ["===", "==", "=", "!="],
    answer: 0
  },
  {
    question: "What is the result of \"2\" + 2?",
    options: ["4", "\"22\"", "NaN", "An error"],
    answer: 1
  },
  {
    question: "What does typeof null return?",
    options: ["\"null\"", "\"undefined\"", "\"number\"", "\"object\""],
    answer: 3
  },
  {
    question: "Which method adds an item to the end of an array?",
    options: ["pop()", "push()", "shift()", "unshift()"],
    answer: 1
  },
  {
    question: "Which method returns a new array with only the matching items?",
    options: ["forEach()", "find()", "filter()", "splice()"],
    answer: 2
  },
  {
    question: "Which method selects an element by its id?",
    options: [
      "getElementById()",
      "getElementsByClassName()",
      "getElementsByTagName()",
      "createElement()"
    ],
    answer: 0
  },
  {
    question: "Which method attaches an event handler to an element?",
    options: ["attachClick()", "onEvent()", "listen()", "addEventListener()"],
    answer: 3
  },
  {
    question: "Which function runs code again and again after a fixed delay?",
    options: ["setTimeout()", "setInterval()", "repeat()", "wait()"],
    answer: 1
  },
  {
    question: "Which method converts an object into a JSON string?",
    options: ["JSON.parse()", "JSON.toObject()", "JSON.stringify()", "String.json()"],
    answer: 2
  }
];

// Elements from the page
const progressBar = document.getElementById("progress-bar");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question");
const optionsBox = document.getElementById("options");
const warningText = document.getElementById("warning");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");
const resultTitle = document.getElementById("result-title");
const percentageText = document.getElementById("percentage");
const scoreText = document.getElementById("score");
const messageText = document.getElementById("message");
const summaryList = document.getElementById("summary");

// Quiz state
let currentQuestion = 0;
let score = 0;
let selectedOption = null; // index of the clicked option
let userAnswers = [];      // one answer for each finished question

// Removes and adds the class so the animation plays again
function playFade(element) {
  element.classList.remove("fade");
  void element.offsetWidth; // makes the browser notice the removal
  element.classList.add("fade");
}

function showQuestion() {
  const item = questions[currentQuestion];
  selectedOption = null;

  questionNumber.textContent =
    "Question " + (currentQuestion + 1) + " of " + questions.length;
  questionText.textContent = item.question;
  warningText.textContent = "";

  const isLast = currentQuestion === questions.length - 1;
  nextButton.textContent = isLast ? "Finish Quiz" : "Next";

  // The bar shows how many questions are finished
  progressBar.style.width = (currentQuestion / questions.length) * 100 + "%";

  showOptions(item.options);
  playFade(quizScreen);
}

function showOptions(options) {
  optionsBox.innerHTML = ""; // remove the old options

  options.forEach(function (option, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.textContent = option;
    button.setAttribute("aria-pressed", "false");

    button.addEventListener("click", function () {
      selectOption(index);
    });

    optionsBox.appendChild(button);
  });
}

function selectOption(index) {
  selectedOption = index;
  warningText.textContent = "";

  // Highlight only the clicked option
  const buttons = optionsBox.querySelectorAll(".option");
  buttons.forEach(function (button, i) {
    button.classList.toggle("selected", i === index);
    button.setAttribute("aria-pressed", i === index);
  });
}

function nextQuestion() {
  if (selectedOption === null) {
    warningText.textContent = "Please select an answer first";
    return;
  }

  userAnswers.push(selectedOption);

  if (selectedOption === questions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
    questionText.focus();
  } else {
    showResult();
  }
}

function getMessage(percentage) {
  if (percentage >= 80) {
    return "Excellent work!";
  } else if (percentage >= 50) {
    return "Good job, keep practising.";
  } else {
    return "Keep learning and try again.";
  }
}

function createLine(text, className) {
  const line = document.createElement("p");
  line.textContent = text;
  line.className = className;
  return line;
}

function showSummary() {
  summaryList.innerHTML = "";

  questions.forEach(function (item, index) {
    const userAnswer = userAnswers[index];
    const isCorrect = userAnswer === item.answer;

    const li = document.createElement("li");
    li.textContent = item.question;
    li.className = isCorrect ? "correct" : "wrong";

    li.appendChild(createLine(
      (isCorrect ? "✓ Correct: " : "✗ Your answer: ") + item.options[userAnswer],
      "your-answer"
    ));

    if (!isCorrect) {
      li.appendChild(createLine(
        "Correct answer: " + item.options[item.answer],
        "right-answer"
      ));
    }

    summaryList.appendChild(li);
  });
}

function showResult() {
  const percentage = Math.round((score / questions.length) * 100);

  quizScreen.hidden = true;
  resultScreen.hidden = false;
  progressBar.style.width = "100%";

  percentageText.textContent = percentage + "%";
  scoreText.textContent =
    "You scored " + score + " out of " + questions.length;
  messageText.textContent = getMessage(percentage);

  showSummary();
  playFade(resultScreen);
  resultTitle.focus();
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  userAnswers = [];

  resultScreen.hidden = true;
  quizScreen.hidden = false;
  showQuestion();
}

nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", restartQuiz);

// Start the quiz when the page loads
showQuestion();

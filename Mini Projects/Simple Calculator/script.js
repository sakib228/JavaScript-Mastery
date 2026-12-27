// Elements from the page
const expressionText = document.getElementById("expression");
const resultText = document.getElementById("result");
const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");

// Symbols shown on the screen
const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };
const MAX_DIGITS = 12;

// Calculator state
let currentNumber = "0";      // number shown on the screen (a string)
let previousNumber = null;    // first number of the calculation
let operator = null;          // +, -, * or /
let waitingForNumber = false; // true right after an operator is pressed
let showingResult = false;    // true right after = is pressed
let errorMessage = "";

/* ---------- Math functions ---------- */

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

// Returns the answer, or null if it cannot be calculated
function calculate(a, b, op) {
  let answer;

  if (op === "+") {
    answer = add(a, b);
  } else if (op === "-") {
    answer = subtract(a, b);
  } else if (op === "*") {
    answer = multiply(a, b);
  } else if (op === "/") {
    if (b === 0) {
      showError("Cannot divide by zero");
      return null;
    }
    answer = divide(a, b);
  }

  if (!Number.isFinite(answer)) {
    showError("Number is too large");
    return null;
  }

  // Fixes results like 0.1 + 0.2 = 0.30000000000000004
  return Number(answer.toPrecision(MAX_DIGITS));
}

/* ---------- Input functions ---------- */

function inputNumber(digit) {
  if (errorMessage || showingResult) {
    clearAll();
  }

  if (waitingForNumber) {
    currentNumber = digit;
    waitingForNumber = false;
  } else if (currentNumber === "0") {
    currentNumber = digit;
  } else if (currentNumber.replace(/[-.]/g, "").length < MAX_DIGITS) {
    currentNumber += digit;
  }

  updateDisplay();
}

function inputDecimal() {
  if (errorMessage || showingResult) {
    clearAll();
  }

  if (waitingForNumber) {
    currentNumber = "0.";
    waitingForNumber = false;
  } else if (!currentNumber.includes(".")) {
    currentNumber += ".";
  }

  updateDisplay();
}

function chooseOperator(nextOperator) {
  if (errorMessage) {
    return;
  }

  // Solve the pending part first, so 2 + 3 × gives 5 ×
  if (operator !== null && !waitingForNumber) {
    const answer = calculate(previousNumber, Number(currentNumber), operator);
    if (answer === null) {
      return;
    }
    currentNumber = String(answer);
  }

  previousNumber = Number(currentNumber);
  operator = nextOperator;
  waitingForNumber = true;
  showingResult = false;

  expressionText.textContent = previousNumber + " " + symbols[operator];
  resultText.textContent = currentNumber;
  adjustTextSize();
}

function pressEquals() {
  // Nothing to do until we have two numbers and an operator
  if (errorMessage || operator === null || waitingForNumber) {
    return;
  }

  const secondNumber = Number(currentNumber);
  const answer = calculate(previousNumber, secondNumber, operator);
  if (answer === null) {
    return;
  }

  expressionText.textContent =
    previousNumber + " " + symbols[operator] + " " + secondNumber + " =";

  currentNumber = String(answer);
  previousNumber = null;
  operator = null;
  showingResult = true;

  resultText.textContent = currentNumber;
  adjustTextSize();
}

function clearAll() {
  currentNumber = "0";
  previousNumber = null;
  operator = null;
  waitingForNumber = false;
  showingResult = false;
  errorMessage = "";

  expressionText.textContent = "";
  resultText.classList.remove("error");
  updateDisplay();
}

function deleteLast() {
  if (errorMessage) {
    clearAll();
    return;
  }

  // Answers and already used numbers cannot be edited
  if (showingResult || waitingForNumber) {
    return;
  }

  currentNumber = currentNumber.slice(0, -1);

  if (currentNumber === "" || currentNumber === "-") {
    currentNumber = "0";
  }

  updateDisplay();
}

/* ---------- Display functions ---------- */

function updateDisplay() {
  if (operator === null) {
    expressionText.textContent = "";
  }
  resultText.textContent = currentNumber;
  adjustTextSize();
}

// Use a smaller font for long numbers so they fit
function adjustTextSize() {
  const length = resultText.textContent.length;

  resultText.classList.toggle("long", length > 9 && length <= 14);
  resultText.classList.toggle("very-long", length > 14);
}

function showError(message) {
  errorMessage = message;
  expressionText.textContent = "Press AC to continue";
  resultText.textContent = message;
  resultText.classList.remove("long", "very-long");
  resultText.classList.add("error");
}

/* ---------- Event listeners ---------- */

numberButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    inputNumber(button.dataset.number);
  });
});

operatorButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    chooseOperator(button.dataset.operator);
  });
});

document.getElementById("decimal").addEventListener("click", inputDecimal);
document.getElementById("equals").addEventListener("click", pressEquals);
document.getElementById("clear").addEventListener("click", clearAll);
document.getElementById("delete").addEventListener("click", deleteLast);

document.addEventListener("keydown", function (event) {
  // Leave browser shortcuts like Ctrl + - alone
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }

  const key = event.key;

  if (key >= "0" && key <= "9") {
    inputNumber(key);
  } else if (key === ".") {
    inputDecimal();
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    chooseOperator(key);
  } else if (key === "Enter" || key === "=") {
    pressEquals();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearAll();
  } else {
    return; // other keys (like Tab) work as usual
  }

  // Stops Enter from also clicking the focused button
  event.preventDefault();
});

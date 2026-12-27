// Elements from the page
const countText = document.getElementById("count");
const statusText = document.getElementById("status");
const stepInput = document.getElementById("step");
const stepError = document.getElementById("step-error");

// Counter state
let count = 0;

// Returns the step size, or null if the input is not valid
function getStep() {
  const step = Number(stepInput.value);

  if (!Number.isInteger(step) || step < 1 || step > 1000) {
    stepError.textContent = "Enter a whole number from 1 to 1000";
    return null;
  }

  stepError.textContent = "";
  return step;
}

function increment() {
  const step = getStep();

  if (step !== null) {
    count += step;
    updateDisplay();
  }
}

function decrement() {
  const step = getStep();

  if (step !== null) {
    count -= step;
    updateDisplay();
  }
}

function reset() {
  count = 0;
  updateDisplay();
}

function getStatusMessage() {
  if (count === 0) {
    return "Back to zero";
  } else if (count >= 100) {
    return "Wow, 100 or more!";
  } else if (count > 0) {
    return "Positive number";
  } else {
    return "Below zero";
  }
}

function updateDisplay() {
  countText.textContent = count;
  statusText.textContent = getStatusMessage();

  // Change the colour and size depending on the value
  countText.classList.toggle("positive", count > 0);
  countText.classList.toggle("negative", count < 0);
  countText.classList.toggle("long", String(count).length > 4);

  // Restart the small pop animation
  countText.classList.add("pop");
  setTimeout(function () {
    countText.classList.remove("pop");
  }, 100);
}

// Event listeners
document.getElementById("increment").addEventListener("click", increment);
document.getElementById("decrement").addEventListener("click", decrement);
document.getElementById("reset").addEventListener("click", reset);

// Check the step size while the user is typing
stepInput.addEventListener("input", getStep);

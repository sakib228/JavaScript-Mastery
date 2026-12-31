// Character sets. Each key matches a checkbox id in the HTML.
const CHARACTER_SETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*",
};
const MIN_LENGTH = 6;
const MAX_LENGTH = 32;

const generatorForm = document.querySelector("#generatorForm");
const lengthSlider = document.querySelector("#lengthSlider");
const lengthNumber = document.querySelector("#lengthNumber");
const passwordOutput = document.querySelector("#passwordOutput");
const copyButton = document.querySelector("#copyButton");
const strengthText = document.querySelector("#strengthText");
const strengthFill = document.querySelector("#strengthFill");
const message = document.querySelector("#message");

// ===== Random helpers =====
// crypto.getRandomValues is safer than Math.random for passwords
function getRandomIndex(max) {
  const numbers = new Uint32Array(1);
  // Skip the few top values that would make some characters more likely
  const limit = Math.floor(2 ** 32 / max) * max;
  do {
    crypto.getRandomValues(numbers);
  } while (numbers[0] >= limit);
  return numbers[0] % max;
}

function getRandomCharacter(characters) {
  return characters[getRandomIndex(characters.length)];
}

// Fisher-Yates shuffle
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = getRandomIndex(i + 1);
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// ===== Password =====
function getSelectedSets() {
  return Object.keys(CHARACTER_SETS)
    .filter((name) => document.querySelector(`#${name}`).checked)
    .map((name) => CHARACTER_SETS[name]);
}

function generatePassword(length, sets) {
  // Start with one character from every selected type
  const characters = sets.map((set) => getRandomCharacter(set));

  // Fill the rest from all selected characters
  const allCharacters = sets.join("");
  while (characters.length < length) {
    characters.push(getRandomCharacter(allCharacters));
  }

  // Shuffle so the first characters are not predictable
  return shuffle(characters).join("");
}

// A simple rule of thumb, not a full security test
function getStrength(length, typeCount) {
  if (length < 8 || (typeCount === 1 && length < 12)) return "Weak";
  if ((length >= 12 && typeCount >= 3) || (length >= 20 && typeCount === 2)) return "Strong";
  return "Medium";
}

// ===== Display =====
function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

function showStrength(strength) {
  strengthText.textContent = strength || "-";
  strengthFill.className = strength.toLowerCase();
}

function clearResult() {
  passwordOutput.value = "";
  showStrength("");
}

// ===== Events =====
function handleGenerate(event) {
  event.preventDefault();
  const length = Number(lengthNumber.value);
  const sets = getSelectedSets();

  if (!Number.isInteger(length) || length < MIN_LENGTH || length > MAX_LENGTH) {
    clearResult();
    showMessage(`Length must be a whole number from ${MIN_LENGTH} to ${MAX_LENGTH}.`, true);
    return;
  }

  if (sets.length === 0) {
    clearResult();
    showMessage("Please select at least one character type.", true);
    return;
  }

  passwordOutput.value = generatePassword(length, sets);
  showStrength(getStrength(length, sets.length));
  showMessage("");
}

async function copyPassword() {
  if (passwordOutput.value === "") {
    showMessage("Generate a password first.", true);
    return;
  }

  try {
    await navigator.clipboard.writeText(passwordOutput.value);
    showMessage("Password copied!");
  } catch (error) {
    passwordOutput.select(); // lets the user copy it by hand
    showMessage("Could not copy automatically. Please copy the selected text.", true);
  }
}

// Keep the slider and the number box the same
lengthSlider.addEventListener("input", () => {
  lengthNumber.value = lengthSlider.value;
});

lengthNumber.addEventListener("input", () => {
  lengthSlider.value = lengthNumber.value;
});

generatorForm.addEventListener("submit", handleGenerate);
copyButton.addEventListener("click", copyPassword);

const STORAGE_KEY = "expenseTrackerTransactions";

const transactionForm = document.querySelector("#transactionForm");
const titleInput = document.querySelector("#title");
const amountInput = document.querySelector("#amount");
const typeSelect = document.querySelector("#type");
const transactionList = document.querySelector("#transactionList");
const emptyState = document.querySelector("#emptyState");
const message = document.querySelector("#message");

// Array of objects: { id, title, amount, type, date }
let transactions = loadTransactions();

// ===== LocalStorage =====
function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return []; // storage blocked or data damaged
  }
}

function saveTransactions() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch (error) {
    showMessage("Could not save in this browser.", true);
  }
}

// ===== Helpers =====
function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

// 15000 becomes "৳15,000" and -200 becomes "-৳200"
function formatMoney(value) {
  const sign = value < 0 ? "-" : "";
  const number = Math.abs(value).toLocaleString("en-IN", { maximumFractionDigits: 2 });
  return `${sign}৳${number}`;
}

// Add in paisa (whole numbers) to avoid errors like 0.1 + 0.2
function getTotal(type) {
  const paisa = transactions
    .filter((item) => item.type === type)
    .reduce((total, item) => total + Math.round(item.amount * 100), 0);
  return paisa / 100;
}

// Returns an error message, or "" if the input is fine
function validateInput(title, amountText, type) {
  if (title === "") return "Please enter a title.";
  if (amountText === "") return "Please enter a valid amount.";

  const amount = Number(amountText);
  if (amount < 0.01) return "Amount must be greater than zero.";
  if (amount > 1000000000) return "Amount is too large.";
  if (Math.abs(amount * 100 - Math.round(amount * 100)) > 0.001) {
    return "Use at most 2 decimal places.";
  }

  if (type !== "income" && type !== "expense") return "Please select Income or Expense.";
  return "";
}

// ===== Transactions =====
function addTransaction(title, amount, type) {
  transactions.push({
    id: Date.now(),
    title,
    amount,
    type,
    date: new Date().toISOString(),
  });
  updateApp();
}

function deleteTransaction(id) {
  if (!confirm("Delete this transaction?")) return;

  transactions = transactions.filter((item) => item.id !== id);
  updateApp();
  showMessage("Transaction deleted.");
}

// ===== Display =====
function createTransactionItem(item) {
  const isIncome = item.type === "income";

  const li = document.createElement("li");
  li.className = isIncome ? "transaction" : "transaction expense-item";

  const info = document.createElement("div");
  info.className = "info";

  // textContent keeps typed text from being read as HTML
  const title = document.createElement("strong");
  title.textContent = item.title;

  const details = document.createElement("small");
  const date = new Date(item.date).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric",
  });
  details.textContent = `${isIncome ? "Income" : "Expense"} · ${date}`;

  const amount = document.createElement("span");
  amount.className = isIncome ? "amount income" : "amount expense";
  amount.textContent = (isIncome ? "+" : "-") + formatMoney(item.amount);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "delete-btn";
  button.textContent = "Delete";
  button.setAttribute("aria-label", `Delete ${item.title}`);
  button.addEventListener("click", () => deleteTransaction(item.id));

  info.append(title, details);
  li.append(info, amount, button);
  return li;
}

function displayTransactions() {
  transactionList.innerHTML = "";

  // Newest first. A copy is reversed so the original array stays the same.
  [...transactions].reverse().forEach((item) => {
    transactionList.append(createTransactionItem(item));
  });

  emptyState.hidden = transactions.length > 0;
}

function updateSummary() {
  const income = getTotal("income");
  const expense = getTotal("expense");
  const balance = (Math.round(income * 100) - Math.round(expense * 100)) / 100;

  document.querySelector("#totalIncome").textContent = formatMoney(income);
  document.querySelector("#totalExpense").textContent = formatMoney(expense);

  const balanceText = document.querySelector("#balance");
  balanceText.textContent = formatMoney(balance);
  balanceText.classList.toggle("expense", balance < 0); // red when negative
}

function updateApp() {
  saveTransactions();
  displayTransactions();
  updateSummary();
}

// ===== Events =====
transactionForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const error = validateInput(title, amountInput.value, typeSelect.value);

  if (error) {
    showMessage(error, true);
    return;
  }

  showMessage("Transaction added.");
  addTransaction(title, Number(amountInput.value), typeSelect.value);
  transactionForm.reset();
  titleInput.focus();
});

displayTransactions();
updateSummary();

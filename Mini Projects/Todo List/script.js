// Elements from the page
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const errorText = document.getElementById("error");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const filterButtons = document.querySelectorAll(".filter");

// Each task looks like: { id: 123, text: "Study", completed: false }
let tasks = loadTasks();
let currentFilter = "all";
let editingId = null; // id of the task being edited
let editingText = ""; // what is typed in the edit box

/* ---------- localStorage ---------- */

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return []; // saved data is broken or storage is blocked
  }
}

function saveTasks() {
  try {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } catch (error) {
    errorText.textContent = "Could not save tasks in this browser";
  }
}

/* ---------- Task functions ---------- */

function addTask(text) {
  const task = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks.push(task);
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  const task = tasks.find(function (item) {
    return item.id === id;
  });

  task.completed = !task.completed;
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(function (item) {
    return item.id !== id;
  });

  saveTasks();
  renderTasks();
}

function startEdit(task) {
  editingId = task.id;
  editingText = task.text;
  renderTasks();
  taskList.querySelector(".edit-input").focus();
}

function saveEdit() {
  const newText = editingText.trim();

  if (newText === "") {
    errorText.textContent = "A task cannot be empty";
    return;
  }

  const task = tasks.find(function (item) {
    return item.id === editingId;
  });

  task.text = newText;
  editingId = null;
  errorText.textContent = "";
  saveTasks();
  renderTasks();
}

function cancelEdit() {
  editingId = null;
  errorText.textContent = "";
  renderTasks();
}

/* ---------- Display functions ---------- */

function getFilteredTasks() {
  if (currentFilter === "completed") {
    return tasks.filter(function (task) {
      return task.completed;
    });
  }

  if (currentFilter === "pending") {
    return tasks.filter(function (task) {
      return !task.completed;
    });
  }

  return tasks;
}

function createButton(label, className, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.className = "small-btn " + className;
  button.addEventListener("click", onClick);
  return button;
}

// Creates one <li> for a task
function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = task.completed ? "task completed" : "task";

  if (task.id === editingId) {
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "edit-input";
    editInput.maxLength = 100;
    editInput.value = editingText;
    editInput.setAttribute("aria-label", "Edit task");

    editInput.addEventListener("input", function () {
      editingText = editInput.value;
    });

    editInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        saveEdit();
      } else if (event.key === "Escape") {
        cancelEdit();
      }
    });

    li.append(
      editInput,
      createButton("Save", "", saveEdit),
      createButton("Cancel", "", cancelEdit)
    );
    return li;
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", "Mark as completed: " + task.text);
  checkbox.addEventListener("change", function () {
    toggleTask(task.id);
  });

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text; // textContent keeps typed HTML as plain text

  const editButton = createButton("Edit", "", function () {
    startEdit(task);
  });

  const deleteButton = createButton("Delete", "delete", function () {
    deleteTask(task.id);
  });

  li.append(checkbox, text, editButton, deleteButton);
  return li;
}

function getEmptyMessage() {
  if (tasks.length === 0) {
    return "No tasks yet. Add your first one!";
  } else if (currentFilter === "completed") {
    return "No completed tasks yet.";
  } else {
    return "No pending tasks. Well done!";
  }
}

function updateCounts() {
  const completed = tasks.filter(function (task) {
    return task.completed;
  });

  totalCount.textContent = tasks.length;
  completedCount.textContent = completed.length;
}

function renderTasks() {
  const filteredTasks = getFilteredTasks();

  taskList.innerHTML = ""; // clear the old list

  filteredTasks.forEach(function (task) {
    taskList.appendChild(createTaskElement(task));
  });

  emptyMessage.textContent = filteredTasks.length === 0 ? getEmptyMessage() : "";
  updateCounts();
}

/* ---------- Event listeners ---------- */

// Runs when Add is clicked or Enter is pressed
taskForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const text = taskInput.value.trim();

  if (text === "") {
    errorText.textContent = "Please type a task first";
    return;
  }

  errorText.textContent = "";
  addTask(text);
  taskInput.value = "";
  taskInput.focus();
});

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;
    editingId = null;
    errorText.textContent = "";

    filterButtons.forEach(function (item) {
      item.classList.remove("active");
    });
    button.classList.add("active");

    renderTasks();
  });
});

// Show saved tasks when the page loads
renderTasks();

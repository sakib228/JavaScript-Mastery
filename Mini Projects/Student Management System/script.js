// Form elements
const studentForm = document.getElementById("student-form");
const formTitle = document.getElementById("form-title");
const nameInput = document.getElementById("name");
const idInput = document.getElementById("student-id");
const departmentInput = document.getElementById("department");
const semesterInput = document.getElementById("semester");
const marksInput = document.getElementById("marks");
const submitButton = document.getElementById("submit-btn");
const cancelButton = document.getElementById("cancel-btn");
const errorText = document.getElementById("error");

// Table and search elements
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const clearButton = document.getElementById("clear-btn");
const studentTable = document.getElementById("student-table");
const studentList = document.getElementById("student-list");
const emptyMessage = document.getElementById("empty-message");
const totalCount = document.getElementById("total-count");

// Array of student objects
let students = loadStudents();
let editingId = null; // Student ID of the record being edited

/* ---------- localStorage ---------- */

function loadStudents() {
  try {
    const saved = JSON.parse(localStorage.getItem("students"));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return []; // saved data is broken or storage is blocked
  }
}

function saveStudents() {
  try {
    localStorage.setItem("students", JSON.stringify(students));
  } catch (error) {
    errorText.textContent = "Could not save data in this browser";
  }
}

/* ---------- Helper functions ---------- */

function getGrade(marks) {
  if (marks >= 80) {
    return "A+";
  } else if (marks >= 75) {
    return "A";
  } else if (marks >= 70) {
    return "A-";
  } else if (marks >= 65) {
    return "B+";
  } else if (marks >= 60) {
    return "B";
  } else if (marks >= 55) {
    return "B-";
  } else if (marks >= 50) {
    return "C+";
  } else if (marks >= 45) {
    return "C";
  } else if (marks >= 40) {
    return "D";
  } else {
    return "F";
  }
}

function getFormData() {
  return {
    name: nameInput.value.trim(),
    id: idInput.value.trim(),
    department: departmentInput.value,
    semester: semesterInput.value,
    marks: marksInput.value // still a string here
  };
}

// Returns an error message, or "" if everything is fine
function validateStudent(student) {
  if (!student.name || !student.id || !student.department ||
      !student.semester || student.marks === "") {
    return "Please fill in all fields";
  }

  const marks = Number(student.marks);
  if (marks < 0 || marks > 100) {
    return "Marks must be between 0 and 100";
  }

  // The same ID cannot be used twice (ignoring capital letters)
  const duplicate = students.find(function (item) {
    return item.id !== editingId &&
      item.id.toLowerCase() === student.id.toLowerCase();
  });

  if (duplicate) {
    return "This Student ID already exists";
  }

  return "";
}

/* ---------- CRUD functions ---------- */

// Create
function addStudent(student) {
  students.push(student);
  saveStudents();
}

// Update
function updateStudent(updatedStudent) {
  students = students.map(function (student) {
    return student.id === editingId ? updatedStudent : student;
  });
  saveStudents();
}

// Delete
function deleteStudent(id) {
  const student = students.find(function (item) {
    return item.id === id;
  });

  if (!confirm("Delete " + student.name + " (" + student.id + ")?")) {
    return;
  }

  students = students.filter(function (item) {
    return item.id !== id;
  });

  // If the deleted student was in the form, empty the form
  if (editingId === id) {
    resetForm();
  }

  saveStudents();
  renderStudents();
}

/* ---------- Form functions ---------- */

// Fill the form with a student's data
function startEdit(student) {
  editingId = student.id;

  nameInput.value = student.name;
  idInput.value = student.id;
  departmentInput.value = student.department;
  semesterInput.value = student.semester;
  marksInput.value = student.marks;

  formTitle.textContent = "Edit Student";
  submitButton.textContent = "Update Student";
  cancelButton.hidden = false;
  errorText.textContent = "";
  nameInput.focus();
}

function resetForm() {
  editingId = null;
  studentForm.reset();

  formTitle.textContent = "Add Student";
  submitButton.textContent = "Add Student";
  cancelButton.hidden = true;
  errorText.textContent = "";
}

/* ---------- Read: show students ---------- */

function getSearchResults() {
  const search = searchInput.value.trim().toLowerCase();

  return students.filter(function (student) {
    return student.name.toLowerCase().includes(search) ||
      student.id.toLowerCase().includes(search);
  });
}

function createCell(text) {
  const cell = document.createElement("td");
  cell.textContent = text; // textContent keeps typed HTML as plain text
  return cell;
}

function createButton(label, className, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.className = "btn small " + className;
  button.addEventListener("click", onClick);
  return button;
}

function createRow(student) {
  const row = document.createElement("tr");
  const grade = getGrade(student.marks);

  const gradeCell = createCell(grade);
  gradeCell.className = grade === "F" ? "grade fail" : "grade";

  const actions = document.createElement("div");
  actions.className = "actions";
  actions.append(
    createButton("Edit", "", function () {
      startEdit(student);
    }),
    createButton("Delete", "delete", function () {
      deleteStudent(student.id);
    })
  );

  const actionCell = document.createElement("td");
  actionCell.append(actions);

  row.append(
    createCell(student.name),
    createCell(student.id),
    createCell(student.department),
    createCell(student.semester),
    createCell(student.marks),
    gradeCell,
    actionCell
  );

  return row;
}

function renderStudents() {
  const results = getSearchResults();
  const rows = results.map(createRow);

  studentList.replaceChildren(...rows);
  studentTable.hidden = results.length === 0;
  totalCount.textContent = students.length;

  if (students.length === 0) {
    emptyMessage.textContent = "No student records yet. Add your first student!";
  } else if (results.length === 0) {
    emptyMessage.textContent = "No student matches your search.";
  } else {
    emptyMessage.textContent = "";
  }
}

/* ---------- Event listeners ---------- */

studentForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const student = getFormData();
  const error = validateStudent(student);

  if (error) {
    errorText.textContent = error;
    return;
  }

  student.marks = Number(student.marks);

  if (editingId === null) {
    addStudent(student);
  } else {
    updateStudent(student);
  }

  resetForm();
  renderStudents();
});

cancelButton.addEventListener("click", resetForm);

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  renderStudents();
});

// Also search while typing
searchInput.addEventListener("input", renderStudents);

clearButton.addEventListener("click", function () {
  searchInput.value = "";
  renderStudents();
});

// Show saved students when the page loads
renderStudents();

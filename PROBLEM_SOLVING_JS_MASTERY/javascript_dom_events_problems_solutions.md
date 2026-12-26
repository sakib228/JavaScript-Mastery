# JavaScript DOM & Events Problems & Solutions (16 Problems)

---

### 1. Change Text on Button Click
**Problem:** Select a paragraph `#msg` and change its text when a button `#btn` is clicked.
```javascript
const btn = document.getElementById("btn");
const msg = document.getElementById("msg");
btn.addEventListener("click", () => {
  msg.textContent = "Text updated!";
});
```

### 2. Toggle Dark Mode Class
**Problem:** Toggle a CSS class `dark-mode` on the `<body>` element when clicking `#themeToggle`.
```javascript
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
```

### 3. Live Input Mirror
**Problem:** As the user types into `#inputBox`, display the same text inside `#preview`.
```javascript
const input = document.getElementById("inputBox");
const preview = document.getElementById("preview");
input.addEventListener("input", (e) => {
  preview.textContent = e.target.value;
});
```

### 4. Character Counter for Textarea
**Problem:** Show the remaining characters (out of 100) as a user types in `#bio`.
```javascript
const bio = document.getElementById("bio");
const counter = document.getElementById("counter");
bio.addEventListener("input", () => {
  counter.textContent = `${100 - bio.value.length} characters left`;
});
```

### 5. Simple Counter App (+ / -)
**Problem:** Increment and decrement a counter value shown in `#count` when clicking `#inc` or `#dec`.
```javascript
let count = 0;
const countEl = document.getElementById("count");
document.getElementById("inc").addEventListener("click", () => {
  countEl.textContent = ++count;
});
document.getElementById("dec").addEventListener("click", () => {
  countEl.textContent = --count;
});
```

### 6. Show / Hide Password Toggle
**Problem:** Toggle an input field `#pwd` between `type="password"` and `type="text"`.
```javascript
const pwd = document.getElementById("pwd");
document.getElementById("togglePwd").addEventListener("click", () => {
  pwd.type = pwd.type === "password" ? "text" : "password";
});
```

### 7. Prevent Form Submission & Validate
**Problem:** Prevent default form reload on `#loginForm` and show an alert if `#email` is empty.
```javascript
document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();
  if (!email) {
    alert("Email is required!");
  } else {
    alert("Form submitted!");
  }
});
```

### 8. Add New Item to a List (`createElement`)
**Problem:** Read text from `#todoInput` and append it as a new `<li>` inside `#todoList`.
```javascript
document.getElementById("addBtn").addEventListener("click", () => {
  const input = document.getElementById("todoInput");
  if (!input.value.trim()) return;
  const li = document.createElement("li");
  li.textContent = input.value;
  document.getElementById("todoList").appendChild(li);
  input.value = "";
});
```

### 9. Event Delegation (Remove List Items)
**Problem:** Remove any `<li>` item inside `#todoList` when it is clicked, including dynamically added ones.
```javascript
document.getElementById("todoList").addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.remove();
  }
});
```

### 10. Random Background Color Changer
**Problem:** Change the background color of `document.body` to a random hex color on button click.
```javascript
document.getElementById("colorBtn").addEventListener("click", () => {
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  document.body.style.backgroundColor = randomColor;
});
```

### 11. Keyboard Event Listener (`Enter` Key)
**Problem:** Trigger a search function when the user presses the `Enter` key inside `#search`.
```javascript
document.getElementById("search").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    console.log("Searching for:", e.target.value);
  }
});
```

### 12. Disable Button After Click
**Problem:** Disable a submit button `#submitBtn` and change its text to `"Submitted"` after one click.
```javascript
const submitBtn = document.getElementById("submitBtn");
submitBtn.addEventListener("click", () => {
  submitBtn.disabled = true;
  submitBtn.textContent = "Submitted";
});
```

### 13. Mouse Hover Highlight
**Problem:** Change the background color of `.box` to yellow on `mouseenter` and reset it on `mouseleave`.
```javascript
const box = document.querySelector(".box");
box.addEventListener("mouseenter", () => (box.style.backgroundColor = "yellow"));
box.addEventListener("mouseleave", () => (box.style.backgroundColor = ""));
```

### 14. Modal Open / Close
**Problem:** Show `#modal` when `#openModal` is clicked, and hide it when `#closeModal` is clicked.
```javascript
const modal = document.getElementById("modal");
document.getElementById("openModal").addEventListener("click", () => {
  modal.style.display = "block";
});
document.getElementById("closeModal").addEventListener("click", () => {
  modal.style.display = "none";
});
```

### 15. Track Mouse Coordinates
**Problem:** Display the current mouse `X` and `Y` coordinates inside `#coords` as the mouse moves.
```javascript
const coords = document.getElementById("coords");
document.addEventListener("mousemove", (e) => {
  coords.textContent = `X: ${e.clientX}, Y: ${e.clientY}`;
});
```

### 16. Filter List Items in Real-Time
**Problem:** Hide `<li>` items inside `#items` that do not match the text typed into `#filter`.
```javascript
document.getElementById("filter").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const items = document.querySelectorAll("#items li");
  items.forEach(item => {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(query) ? "" : "none";
  });
});
```
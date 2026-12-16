<h1 align="center">⚡ Phase 05 — JavaScript Events</h1>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-Events-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript Events">
  <img src="https://img.shields.io/badge/Phase-05-blue?style=for-the-badge" alt="Phase 05">
  <img src="https://img.shields.io/badge/Level-Beginner%20to%20Advanced-green?style=for-the-badge" alt="Level">
</p>

<p align="center">
  <b>Learn how JavaScript responds to user interactions and controls browser events.</b>
</p>

---

## 📚 Table of Contents

- [01. Introduction to Events](#01-introduction-to-events)
  - [01.01 What is an Event?](#0101-what-is-an-event)
  - [01.02 Why Do We Use Events?](#0102-why-do-we-use-events)
  - [01.03 How Events Work](#0103-how-events-work)
- [02. Event Listeners](#02-event-listeners)
  - [02.01 addEventListener()](#0201-addeventlistener)
  - [02.02 onclick vs addEventListener()](#0202-onclick-vs-addeventlistener)
- [03. Types of Events](#03-types-of-events)
  - [03.01 Mouse Events](#0301-mouse-events)
  - [03.02 Keyboard Events](#0302-keyboard-events)
  - [03.03 Form Events](#0303-form-events)
- [04. Event Object](#04-event-object)
  - [04.01 What is Event Object?](#0401-what-is-event-object)
  - [04.02 target vs currentTarget](#0402-target-vs-currenttarget)
  - [04.03 Important Event Properties](#0403-important-event-properties)
- [05. Event Propagation](#05-event-propagation)
  - [05.01 What is Event Bubbling?](#0501-what-is-event-bubbling)
  - [05.02 What is Event Capturing?](#0502-what-is-event-capturing)
  - [05.03 Event Propagation Phases](#0503-event-propagation-phases)
- [06. Event Delegation](#06-event-delegation)
- [07. Preventing Default Behavior](#07-preventing-default-behavior)
  - [07.01 preventDefault()](#0701-preventdefault)
  - [07.02 stopPropagation()](#0702-stoppropagation)
- [08. Complete Events Practice Project](#08-complete-events-practice-project)
- [09. Common Event Mistakes](#09-common-event-mistakes)
- [10. Interview Questions](#10-interview-questions)
- [11. Practice Problems](#11-practice-problems)
- [12. Revision Checklist](#12-revision-checklist)

---

## 01. Introduction to Events

### 01.01 What is an Event?

#### 🇬🇧 English Explanation
An **event** is an action or occurrence that happens in the browser and can be detected by JavaScript. Events can be triggered by:
- User interactions
- Browser activities
- Form submissions
- Keyboard actions
- Mouse actions

#### 🇧🇩 সহজ বাংলা Explanation
**Event** হলো Browser-এ ঘটে যাওয়া কোনো action বা ঘটনা, যেটা JavaScript detect করতে পারে। যেমন:
- Button-এ click করা
- Keyboard থেকে key press করা
- Input field-এ কিছু লেখা
- Form submit করা
- Mouse দিয়ে কোনো element-এর উপর যাওয়া

এই ঘটনাগুলোকে JavaScript-এর মাধ্যমে handle করাই **Event Handling**।

#### 💡 Real-Life Example
ধরো, একটি website-এ **Login Button** আছে। User যখন Login Button-এ click করবে, তখন JavaScript একটি function execute করবে।

**HTML:**
```html
<button id="loginBtn">Login</button>
```

**JavaScript:**
```javascript
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", function () {
    console.log("Login Button Clicked!");
});
```

**Expected Output:**
User button-এ click করলে console-এ দেখাবে:
```text
Login Button Clicked!
```

---

### 01.02 Why Do We Use Events?

Events make websites interactive and responsive to user actions.

| Purpose | Example |
| :--- | :--- |
| **Button Interaction** | Click a button |
| **Form Handling** | Submit a login form |
| **Keyboard Interaction** | Press `Enter` |
| **Mouse Interaction** | Hover over a menu |
| **Validation** | Check user input |
| **Dynamic UI** | Open or close a modal |
| **Navigation** | Handle menu interactions |

#### 🚀 Real-Life Applications
- Login and Registration Forms
- Search Suggestions
- Dropdown Menus
- Image Sliders
- Shopping Cart
- To-Do Applications
- Modal Windows
- Dark Mode Toggle

---

### 01.03 How Events Work

#### 🔄 Step-by-Step Process
1. Browser loads the HTML document.
2. JavaScript selects an HTML element.
3. JavaScript attaches an event listener.
4. User performs an action.
5. Browser creates an **Event Object**.
6. The registered event handler executes.

---

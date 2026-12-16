<h1 align="center"> — JavaScript Events — </h1>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-Events-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript Events">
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
#### 💡 Example

**HTML:**
```html
<button id="btn">Click Me</button>
```

**JavaScript:**
```javascript
const button = document.getElementById("btn");

button.addEventListener("click", function () {
    console.log("Button clicked!");
});
```

---

### 01.04 Important Terms

| Term | Meaning |
| :--- | :--- |
| **Event** | An action or occurrence |
| **Event Listener** | Watches for a specific event |
| **Event Handler** | Function that handles an event |
| **Event Object** | Contains information about an event |
| **Event Target** | The object where the event originated |
| **Event Propagation** | How an event travels through the DOM |

---

## 02. Event Listeners

### 02.01 addEventListener()

#### 🇬🇧 English Explanation
`addEventListener()` attaches an event handler to an HTML element. It allows JavaScript to execute a function when a specific event occurs.

#### 🇧🇩 সহজ বাংলা Explanation
কোনো HTML element-এর সঙ্গে event যুক্ত করতে `addEventListener()` ব্যবহার করা হয়। যেমন button-এ click করলে কী কাজ হবে, সেটা এই method দিয়ে নির্ধারণ করা যায়।

#### 📌 Syntax
```javascript
element.addEventListener("eventName", callbackFunction);
```

#### 💡 Basic Example

**HTML:**
```html
<button id="btn">Click Me</button>
```

**JavaScript:**
```javascript
const button = document.getElementById("btn");

button.addEventListener("click", function () {
    console.log("Hello JavaScript!");
});
```

**Expected Output:**
User button-এ click করলে console-এ দেখাবে:
```text
Hello JavaScript!
```

#### ⚡ Using Arrow Function
```javascript
const button = document.getElementById("btn");

button.addEventListener("click", () => {
    console.log("Button Clicked!");
});
```

#### 🧩 Using a Separate Function
```javascript
const button = document.getElementById("btn");

function handleClick() {
    console.log("Button Clicked!");
}

button.addEventListener("click", handleClick);
```

> **Important:** Function-এর নাম pass করার সময় `()` ব্যবহার করবে না। `handleClick` pass করতে হবে, `handleClick()` নয়।

#### 🔁 Multiple Event Listeners
একই element-এ একাধিক event listener যুক্ত করা যায়।

```javascript
const button = document.getElementById("btn");

button.addEventListener("click", function () {
    console.log("First Function");
});

button.addEventListener("click", function () {
    console.log("Second Function");
});
```

**Expected Output:**
```text
First Function
Second Function
```

#### 🗑️ Removing an Event Listener
`removeEventListener()` দিয়ে আগে যুক্ত করা event listener সরানো যায়।

```javascript
const button = document.getElementById("btn");

function handleClick() {
    console.log("Button Clicked!");
}

button.addEventListener("click", handleClick);

button.removeEventListener("click", handleClick);
```

> **Important:** `removeEventListener()` কাজ করার জন্য একই event type, একই function reference এবং matching options ব্যবহার করতে হয়।

---

### 02.02 onclick vs addEventListener()

দুটোই click event handle করতে পারে, তবে তাদের মধ্যে পার্থক্য আছে।

#### Using `onclick`

**HTML:**
```html
<button id="btn">Click Me</button>
```

**JavaScript:**
```javascript
const button = document.getElementById("btn");

button.onclick = function () {
    console.log("Button Clicked!");
};
```

#### Using `addEventListener()`
```javascript
const button = document.getElementById("btn");

button.addEventListener("click", function () {
    console.log("Button Clicked!");
});
```

#### 📊 Comparison Table

| `onclick` | `addEventListener()` |
| :--- | :--- |
| Event handler property | Event registration method |
| একই property-তে নতুন assignment আগের handler replace করে | একাধিক listener যুক্ত করা যায় |
| Event type আলাদাভাবে দিতে হয় না | Event name দিতে হয় |
| `removeEventListener()` দিয়ে সরানো যায় না | `removeEventListener()` দিয়ে সরানো যায় |
| Advanced event options নেই | `capture`, `once`, `passive` ইত্যাদি options আছে |

#### 💡 Example: Multiple Handlers

Using `onclick`:
```javascript
button.onclick = function () {
    console.log("First");
};

button.onclick = function () {
    console.log("Second");
};
```

**Expected Output:**
```text
Second
```
এখানে প্রথম handler replace হয়ে গেছে।

Using `addEventListener()`:
```javascript
button.addEventListener("click", function () {
    console.log("First");
});

button.addEventListener("click", function () {
    console.log("Second");
});
```

---
**Expected Output:**
```text
First
Second
```

#### 💡 Recommendation
Modern JavaScript development-এ সাধারণত `addEventListener()` ব্যবহার করাই ভালো।

---

## 03. Types of Events

JavaScript supports many types of browser events.

### 03.01 Mouse Events

#### 🇬🇧 English Explanation
Mouse events occur when a user interacts with a webpage using a mouse or compatible pointing device.

#### 🇧🇩 সহজ বাংলা Explanation
Mouse দিয়ে কোনো HTML element-এর উপর বিভিন্ন action করলে যে event তৈরি হয়, সেগুলোকে **Mouse Events** বলে।

#### 📋 Common Mouse Events

| Event | Description |
| :--- | :--- |
| `click` | Mouse click |
| `dblclick` | Double click |
| `mousedown` | Mouse button pressed |
| `mouseup` | Mouse button released |
| `mousemove` | Mouse moves |
| `mouseover` | Pointer enters an element or its descendants |
| `mouseout` | Pointer leaves an element or its descendants |
| `mouseenter` | Pointer enters an element |
| `mouseleave` | Pointer leaves an element |
| `contextmenu` | Context menu is requested, usually by right-click |

#### 💡 Example: `click` Event

**HTML:**
```html
<button id="clickBtn">Click Me</button>
```

**JavaScript:**
```javascript
const button = document.getElementById("clickBtn");

button.addEventListener("click", function () {
    console.log("Mouse Clicked!");
});
```

#### 💡 Example: `dblclick` Event
```javascript
button.addEventListener("dblclick", function () {
    console.log("Double Clicked!");
});
```

#### 💡 Example: `mouseenter` Event

**HTML:**
```html
<div id="box">Move Mouse Here</div>
```

**JavaScript:**
```javascript
const box = document.getElementById("box");

box.addEventListener("mouseenter", function () {
    console.log("Mouse Entered!");
});
```

#### 💡 Example: `mouseleave` Event
```javascript
box.addEventListener("mouseleave", function () {
    console.log("Mouse Left!");
});
```

#### 💡 Example: `mousemove` Event
```javascript
box.addEventListener("mousemove", function () {
    console.log("Mouse Moving!");
});
```

#### 🚀 Real-Life Use Cases
- Hover animation
- Dropdown menus
- Image zoom
- Drag and drop interfaces
- Interactive games

---

### 03.02 Keyboard Events

#### 🇬🇧 English Explanation
Keyboard events occur when a user presses or releases a keyboard key.

#### 🇧🇩 সহজ বাংলা Explanation
Keyboard থেকে কোনো key press বা release করলে যে event তৈরি হয়, সেগুলো **Keyboard Events**।

#### 📋 Common Keyboard Events

| Event | Description |
| :--- | :--- |
| `keydown` | A key is pressed |
| `keyup` | A key is released |
| `keypress` | Deprecated; avoid using it |

#### 💡 Example: `keydown`

**HTML:**
```html
<input type="text" id="username" placeholder="Type something">
```

**JavaScript:**
```javascript
const input = document.getElementById("username");

input.addEventListener("keydown", function () {
    console.log("Key Pressed!");
});
```

#### 💡 Example: `keyup`
```javascript
input.addEventListener("keyup", function () {
    console.log("Key Released!");
});
```

#### 🔍 Using Event Object
```javascript
input.addEventListener("keydown", function (event) {
    console.log(event.key);
});
```

If the user presses `A`:
```text
a
```

If the user presses `Enter`:
```text
Enter
```

#### ⌨️ `key` vs `code`
```javascript
document.addEventListener("keydown", function (event) {
    console.log("Key:", event.key);
    console.log("Code:", event.code);
});
```

| Property | Meaning |
| :--- | :--- |
| `event.key` | Character or key value |
| `event.code` | Physical keyboard key identifier |

Example: Enter Key Detection

```javascript
const input = document.getElementById("username");

input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        console.log("Enter key pressed!");
    }
});
```

#### 🚀 Real-Life Use Cases
- Keyboard shortcuts
- Search on Enter
- Game controls
- Form navigation
- Interactive applications

---

### 03.03 Form Events

#### 🇬🇧 English Explanation
Form events occur when users interact with HTML form elements.

#### 🇧🇩 সহজ বাংলা Explanation
Input, textarea, select এবং form-এর সঙ্গে user যখন interaction করে, তখন বিভিন্ন **Form Event** তৈরি হয়।

#### 📋 Common Form Events

| Event | Description |
| :--- | :--- |
| `input` | Value changes during user input |
| `change` | A value is committed or changed |
| `submit` | A form is submitted |
| `focus` | An element receives focus |
| `blur` | An element loses focus |
| `reset` | A form is reset |

#### 💡 Example: `input` Event

**HTML:**
```html
<input type="text" id="name" placeholder="Enter your name">

<p id="result"></p>
```

**JavaScript:**
```javascript
const nameInput = document.getElementById("name");
const result = document.getElementById("result");

nameInput.addEventListener("input", function () {
    result.textContent = nameInput.value;
});
```

**Expected Behavior:**
User `Sakib` type করলে page-এ দেখাবে:
```text
Sakib
```

#### 🔄 `input` vs `change`
- **`input`**: Fires as the user changes the value.
- **`change`**: Fires when a value change is committed. For text inputs, this commonly happens when the field loses focus after a change.

#### 💡 Example: `change` Event

**HTML:**
```html
<select id="language">
    <option value="JavaScript">JavaScript</option>
    <option value="Python">Python</option>
    <option value="Java">Java</option>
</select>
```

**JavaScript:**
```javascript
const language = document.getElementById("language");

language.addEventListener("change", function () {
    console.log(language.value);
});
```

#### 💡 Example: `submit` Event

**HTML:**
```html
<form id="loginForm">
    <input type="text" id="username" placeholder="Username">
    <button type="submit">Login</button>
</form>
```

**JavaScript:**
```javascript
const form = document.getElementById("loginForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    console.log("Form Submitted!");
});
```

#### 💡 Example: `focus` and `blur`
```javascript
const input = document.getElementById("username");

input.addEventListener("focus", function () {
    console.log("Input Focused");
});

input.addEventListener("blur", function () {
    console.log("Input Lost Focus");
});
```

#### 🚀 Real-Life Use Cases
- Live form validation
- Login and registration
- Search boxes
- Dropdown selection
- Password validation

---

## 04. Event Object

### 04.01 What is Event Object?

#### 🇬🇧 English Explanation
An **Event Object** contains information about an event that occurred. When an event handler executes, the browser provides an Event Object to the handler.

#### 🇧🇩 সহজ বাংলা Explanation
কোনো event ঘটলে Browser সেই event সম্পর্কে বিভিন্ন তথ্য দেয়। এই information-গুলো **Event Object**-এর মধ্যে থাকে। যেমন:
- কোন element-এ click হয়েছে?
- কোন keyboard key press হয়েছে?
- Mouse-এর position কোথায়?
- কোন element event receive করেছে?

#### 📌 Syntax
```javascript
element.addEventListener("click", function (event) {
    console.log(event);
});
```

#### 💡 Example

**HTML:**
```html
<button id="btn">Click Me</button>
```

**JavaScript:**
```javascript
const button = document.getElementById("btn");

button.addEventListener("click", function (event) {
    console.log(event);
});
```

Browser Console-এ `MouseEvent` object দেখা যাবে।

---

### 04.02 `target` vs `currentTarget`

- **`event.target`**: The element where the event originally occurred.
- **`event.currentTarget`**: The element whose event listener is currently executing.

#### 💡 Example

**HTML:**
```html
<div id="parent">
    <button id="child">Click Me</button>
</div>
```

**JavaScript:**
```javascript
const parent = document.getElementById("parent");

parent.addEventListener("click", function (event) {
    console.log("Target:", event.target);
    console.log("Current Target:", event.currentTarget);
});
```

**Expected Output:**
Button-এর উপর click করলে:
```text
Target: <button id="child">Click Me</button>

Current Target: <div id="parent">...</div>
```

#### 📊 Comparison

| `target` | `currentTarget` |
| :--- | :--- |
| Original event target | Current listener element |
| Can be a child element | Refers to the listener's element |
| May differ from `currentTarget` | Identifies where this handler is registered |

---

### 04.03 Important Event Properties

| Property | Description |
| :--- | :--- |
| `event.type` | Event name |
| `event.target` | Original event target |
| `event.currentTarget` | Current listener element |
| `event.key` | Keyboard key |
| `event.code` | Physical keyboard key |
| `event.clientX` | Mouse X position relative to viewport |
| `event.clientY` | Mouse Y position relative to viewport |
| `event.pageX` | Mouse X position relative to document |
| `event.pageY` | Mouse Y position relative to document |
| `event.altKey` | Whether Alt key is pressed |
| `event.ctrlKey` | Whether Ctrl key is pressed |
| `event.shiftKey` | Whether Shift key is pressed |
| `event.defaultPrevented` | Whether default action has been prevented |

#### 💡 Example: Event Type
```javascript
button.addEventListener("click", function (event) {
    console.log(event.type);
});
```

**Expected Output:**
```text
click
```

#### 💡 Example: Mouse Position
```javascript
document.addEventListener("click", function (event) {
    console.log("X:", event.clientX);
    console.log("Y:", event.clientY);
});
```
Output depends on where the user clicks.

#### 💡 Example: Modifier Keys
```javascript
document.addEventListener("keydown", function (event) {
    if (event.ctrlKey && event.key.toLowerCase() === "s") {
        console.log("Ctrl + S pressed");
    }
});
```

---

## 05. Event Propagation

**Event Propagation** describes how an event travels through the DOM Tree. There are three phases:
1. Capturing Phase
2. Target Phase
3. Bubbling Phase

### 05.01 What is Event Bubbling?

#### 🇬🇧 English Explanation
**Event Bubbling** means an event travels from the target element upward through its ancestors.

#### 🇧🇩 সহজ বাংলা Explanation
ধরো একটি button-এর ভিতরে একটি div আছে, আর div-এর ভিতরে section আছে। Button-এ click করলে event প্রথমে button-এ ঘটে। এরপর event parent div এবং section-এর দিকে উপরে উঠতে পারে। এটাকে **Event Bubbling** বলে।

#### 💡 Example

**HTML:**
```html
<div id="parent">
    <button id="child">Click Me</button>
</div>
```

**JavaScript:**
```javascript
const parent = document.getElementById("parent");
const child = document.getElementById("child");

parent.addEventListener("click", function () {
    console.log("Parent Clicked");
});

child.addEventListener("click", function () {
    console.log("Child Clicked");
});
```

**Expected Output:**
Button-এ click করলে:
```text
Child Clicked
Parent Clicked
```

#### 🔄 Bubbling Flow

1. Button (Target)
2. Parent Div
3. Body
4. HTML
5. Document

> **Note:** Most common UI events bubble, but not every event does.

---

### 05.02 What is Event Capturing?

#### 🇬🇧 English Explanation
**Event Capturing** means an event travels from the outermost ancestor toward the target element.

#### 🇧🇩 সহজ বাংলা Explanation
**Event Capturing** হলো Bubbling-এর বিপরীত direction। Event প্রথমে outer parent থেকে শুরু হয়, তারপর child element-এর দিকে আসে।

#### 📌 Syntax
```javascript
element.addEventListener("click", callback, true);
```
The third argument `true` enables capture mode.

#### 💡 Example

**HTML:**
```html
<div id="parent">
    <button id="child">Click Me</button>
</div>
```

**JavaScript:**
```javascript
const parent = document.getElementById("parent");
const child = document.getElementById("child");

parent.addEventListener("click", function () {
    console.log("Parent Capturing");
}, true);

child.addEventListener("click", function () {
    console.log("Child Capturing");
}, true);
```

**Expected Output:**
```text
Parent Capturing
Child Capturing
```

#### 🔄 Capturing Flow

1. Document
2. HTML
3. Body
4. Parent Div
5. Button (Target)

---

### 05.03 Event Propagation Phases

#### 📋 Three Phases

| Phase | Description |
| :--- | :--- |
| **Capturing Phase** | Event travels from ancestors toward target |
| **Target Phase** | Event reaches the target |
| **Bubbling Phase** | Event travels from target toward ancestors |

#### 🔀 Visual Flow

```text
           CAPTURING
               ↓

          Document
               |
              HTML
               |
              Body
               |
           Parent Div
               |
          Target Button

               ↑
            BUBBLING
```

#### 💡 Complete Example

**HTML:**
```html
<div id="grandparent">
    <div id="parent">
        <button id="child">Click Me</button>
    </div>
</div>
```

**JavaScript:**
```javascript
const grandparent = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const child = document.getElementById("child");

grandparent.addEventListener("click", function () {
    console.log("Grandparent - Bubbling");
});

parent.addEventListener("click", function () {
    console.log("Parent - Bubbling");
});

child.addEventListener("click", function () {
    console.log("Child - Target");
});
```

**Expected Output:**
Clicking the button produces:
```text
Child - Target
Parent - Bubbling
Grandparent - Bubbling
```

---

## 06. Event Delegation

#### 🇬🇧 English Explanation
**Event Delegation** is a technique where a single event listener is attached to a parent element to handle events from its child elements. It works because of Event Bubbling.

#### 🇧🇩 সহজ বাংলা Explanation
ধরো, তোমার একটি list-এ ১০০টি item আছে। প্রতিটি item-এর জন্য আলাদা event listener না দিয়ে পুরো list-এর parent element-এ একটি event listener যুক্ত করতে পারো। তারপর `event.target` ব্যবহার করে কোন item-এ click হয়েছে তা শনাক্ত করতে পারো। এটাই **Event Delegation**।

#### 💡 Without Event Delegation
```javascript
const items = document.querySelectorAll(".item");

items.forEach(function (item) {
    item.addEventListener("click", function () {
        console.log(item.textContent);
    });
});
```
এখানে প্রতিটি item-এর জন্য আলাদা listener যুক্ত হচ্ছে।

#### 💡 With Event Delegation

**HTML:**
```html
<ul id="menu">
    <li class="item">Home</li>
    <li class="item">About</li>
    <li class="item">Contact</li>
    <li class="item">Services</li>
</ul>
```

**JavaScript:**
```javascript
const menu = document.getElementById("menu");

menu.addEventListener("click", function (event) {
    if (event.target.matches(".item")) {
        console.log(event.target.textContent);
    }
});
```

**Expected Output:**
If user clicks `About`:
```text
About
```
If user clicks `Contact`:
```text
Contact
```

#### 🧩 Handling Nested Elements
Sometimes a child element inside an item may receive the click. Use `closest()` to find the nearest matching item.

**HTML:**
```html
<ul id="menu">
    <li class="item">
        <span>Home</span>
    </li>

    <li class="item">
        <span>About</span>
    </li>
</ul>
```

**JavaScript:**
```javascript
const menu = document.getElementById("menu");

menu.addEventListener("click", function (event) {
    const item = event.target.closest(".item");

    if (item && menu.contains(item)) {
        console.log(item.textContent.trim());
    }
});
```

#### ✅ Benefits of Event Delegation
- Fewer event listeners
- Cleaner code
- Useful for dynamic elements
- Easier event management
- Can improve efficiency when handling many similar elements

#### 🚀 Real-Life Use Cases
- Dynamic To-Do List
- Shopping Cart
- Navigation Menu
- Comment Section
- Dynamic Product List

---

## 07. Preventing Default Behavior

### 07.01 `preventDefault()`

#### 🇬🇧 English Explanation
`preventDefault()` prevents the browser's default action associated with an event, when that action is cancelable.

#### 🇧🇩 সহজ বাংলা Explanation
Browser কিছু HTML element-এর জন্য default behavior নির্ধারণ করে রাখে। যেমন:
- Form submit করলে page reload হতে পারে।
- Link click করলে অন্য page-এ navigate করে।
- Checkbox click করলে checked state পরিবর্তন হয়।

এই default behavior বন্ধ করতে `preventDefault()` ব্যবহার করা হয়, যদি event-এর default action cancelable হয়।

#### 📌 Syntax
```javascript
event.preventDefault();
```

#### 💡 Example: Prevent Form Reload

**HTML:**
```html
<form id="myForm">
    <input type="text" placeholder="Enter Name">

    <button type="submit">Submit</button>
</form>
```

**JavaScript:**
```javascript
const form = document.getElementById("myForm");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    console.log("Form submitted without page reload!");
});
```

**Expected Output:**
```text
Form submitted without page reload!
```

#### 💡 Example: Prevent Link Navigation

**HTML:**
```html
<a href="[https://example.com](https://example.com)" id="link">Visit Website</a>
```

**JavaScript:**
```javascript
const link = document.getElementById("link");

link.addEventListener("click", function (event) {
    event.preventDefault();

    console.log("Navigation Prevented!");
});
```

**Expected Output:**
```text
Navigation Prevented!
```

---

### 07.02 `stopPropagation()`

#### 🇬🇧 English Explanation
`stopPropagation()` prevents an event from continuing through the DOM propagation path. It stops the event from reaching other ancestors or descendants in the propagation path, depending on the current phase. It does not prevent the browser's default action.

#### 🇧🇩 সহজ বাংলা Explanation
Event Bubbling বা Capturing-এর সময় event যেন আর অন্য parent বা descendant listener-এর কাছে না যায়, সেটা বন্ধ করতে `stopPropagation()` ব্যবহার করা হয়।

#### 💡 Example

**HTML:**
```html
<div id="parent">
    <button id="child">Click Me</button>
</div>
```

**JavaScript:**
```javascript
const parent = document.getElementById("parent");
const child = document.getElementById("child");

parent.addEventListener("click", function () {
    console.log("Parent Clicked");
});

child.addEventListener("click", function (event) {
    event.stopPropagation();

    console.log("Child Clicked");
});
```

**Expected Output:**
```text
Child Clicked
```
Parent listener আর execute হবে না।

#### 📊 Important Difference

| `preventDefault()` | `stopPropagation()` |
| :--- | :--- |
| Prevents default browser action | Stops event propagation |
| Does not stop bubbling by itself | Does not prevent default action |
| Used for form/link behavior | Used for event flow control |

> **Important:** `stopImmediatePropagation()` বর্তমান element-এর একই event-এর পরবর্তী listener-গুলোও execute হওয়া বন্ধ করে এবং event propagation থামায়।

#### 💡 Example: `stopImmediatePropagation()`
```javascript
button.addEventListener("click", function (event) {
    console.log("First Listener");

    event.stopImmediatePropagation();
});

button.addEventListener("click", function () {
    console.log("Second Listener");
});
```

**Expected Output:**
```text
First Listener
```

---

## 08. Complete Events Practice Project

### Project: Interactive Counter & Form Validation

#### ✨ Features
- Increase counter
- Decrease counter
- Reset counter
- Handle button clicks
- Read input values
- Validate form submission
- Prevent default form submission

#### 📄 HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript Events Project</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            padding: 30px;
        }

        button {
            padding: 8px 15px;
            margin: 5px;
            cursor: pointer;
        }

        .counter {
            font-size: 30px;
            font-weight: bold;
        }

        .error {
            color: red;
        }

        .success {
            color: green;
        }
    </style>
</head>
<body>

    <h1>JavaScript Events Practice</h1>

    <h2>Counter App</h2>

    <p id="counter" class="counter">0</p>

    <button id="increaseBtn">Increase</button>
    <button id="decreaseBtn">Decrease</button>
    <button id="resetBtn">Reset</button>

    <hr>

    <h2>Registration Form</h2>

    <form id="registrationForm">

        <input
            type="text"
            id="username"
            placeholder="Enter your username"
        >

        <br><br>

        <input
            type="email"
            id="email"
            placeholder="Enter your email"
        >

        <br><br>

        <button type="submit">Register</button>

    </form>

    <p id="message"></p>

    <script src="script.js"></script>

</body>
</html>
```

#### ⚙️ JavaScript
```javascript
// Counter Elements
const counter = document.getElementById("counter");

const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");

let count = 0;

// Increase Counter
increaseBtn.addEventListener("click", function () {
    count++;

    counter.textContent = count;
});

// Decrease Counter
decreaseBtn.addEventListener("click", function () {
    count--;

    counter.textContent = count;
});

// Reset Counter
resetBtn.addEventListener("click", function () {
    count = 0;

    counter.textContent = count;
});

// Form Elements
const form = document.getElementById("registrationForm");

const username = document.getElementById("username");
const email = document.getElementById("email");

const message = document.getElementById("message");

// Form Submission
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const userValue = username.value.trim();
    const emailValue = email.value.trim();

    if (userValue === "" || emailValue === "") {
        message.textContent = "Please fill in all fields!";
        message.className = "error";

        return;
    }

    message.textContent = `Welcome, ${userValue}!`;
    message.className = "success";

    form.reset();
});
```

---
#### 🔍 How This Project Works

| Code / Concept | Purpose |
| :--- | :--- |
| `addEventListener()` | Register event handlers |
| `click` | Detect button clicks |
| `count++` | Increase counter |
| `count--` | Decrease counter |
| `textContent` | Update displayed values |
| `submit` | Detect form submission |
| `preventDefault()` | Prevent default form submission |
| `value` | Read input values |
| `trim()` | Remove surrounding whitespace |
| `reset()` | Reset form fields |

---

## 09. Common Event Mistakes

| Mistake | Problem | Solution |
| :--- | :--- | :--- |
| Calling a handler immediately | Function runs during registration | Pass function reference |
| Using `onclick` repeatedly | Previous handler gets replaced | Use `addEventListener()` |
| Wrong event name | Listener does not work | Check event spelling |
| Missing `event` parameter | Cannot access event object | Add `event` parameter |
| Forgetting `preventDefault()` | Form may reload page | Prevent default submission when needed |
| Confusing `target` and `currentTarget` | Wrong element identified | Understand event propagation |
| Using `stopPropagation()` unnecessarily | Parent handlers do not execute | Use only when required |
| Adding listeners to many dynamic items | New items may not work | Consider Event Delegation |
| Using `keypress` | Deprecated event | Use `keydown` or `keyup` |
| Incorrect `removeEventListener()` | Listener is not removed | Use the same function reference |

#### 💡 Common Mistake Example

**Incorrect:**
```javascript
button.addEventListener("click", handleClick());
```

**Correct:**
```javascript
button.addEventListener("click", handleClick);
```

**Why?**
`handleClick()` immediately executes the function. `handleClick` passes the function reference so the browser can call it when the event occurs.

---

## 10. Interview Questions

### 🟢 Beginner Level

**Q1. What is an Event in JavaScript?**
> **Answer:** An event is an action or occurrence in the browser that JavaScript can detect and respond to.

**Q2. What is Event Handling?**
> **Answer:** Event Handling is the process of responding to browser events using JavaScript.

**Q3. What is `addEventListener()`?**
> **Answer:** It attaches an event handler to an element for a specified event.

**Q4. What is the difference between `onclick` and `addEventListener()`?**
> **Answer:** `onclick` is an event handler property, while `addEventListener()` is a method that supports multiple listeners and event options.

**Q5. Name some Mouse Events.**
> **Answer:** `click`, `dblclick`, `mousedown`, `mouseup`, `mousemove`, `mouseenter`, and `mouseleave`.

---

### 🟡 Intermediate Level

**Q6. What is an Event Object?**
> **Answer:** It contains information about an event, such as its target, type, keyboard key, and mouse position.

**Q7. What is `event.target`?**
> **Answer:** It identifies the element where the event originally occurred.

**Q8. What is `event.currentTarget`?**
> **Answer:** It identifies the element whose event listener is currently executing.

**Q9. What is Event Bubbling?**
> **Answer:** Event Bubbling is the process where an event travels from its target element upward through its ancestors.

**Q10. What is Event Capturing?**
> **Answer:** Event Capturing is the process where an event travels from outer ancestors toward the target.

**Q11. What is Event Delegation?**
> **Answer:** Event Delegation is a technique where one parent listener handles events from multiple child elements.

---

### 🔴 Advanced Level

**Q12. What are the three phases of Event Propagation?**
> **Answer:**
> 1. Capturing Phase
> 2. Target Phase
> 3. Bubbling Phase

**Q13. What is `preventDefault()`?**
> **Answer:** It prevents the browser's default action for a cancelable event.

**Q14. What is `stopPropagation()`?**
> **Answer:** It stops the event from continuing through its propagation path.

**Q15. Does `stopPropagation()` prevent the default browser action?**
> **Answer:** No. It only stops event propagation.

**Q16. Does `preventDefault()` stop Event Bubbling?**
> **Answer:** No. It prevents the default action, not event propagation.

**Q17. Why is Event Delegation useful?**
> **Answer:** It reduces the need for multiple listeners and works well with dynamically created child elements.

**Q18. What is the difference between `keydown` and `keyup`?**
> **Answer:** `keydown` fires when a key is pressed, while `keyup` fires when a key is released.

**Q19. What is the difference between `input` and `change` events?**
> **Answer:** `input` fires as the value changes; `change` fires when a change is committed.

**Q20. What is `stopImmediatePropagation()`?**
> **Answer:** It stops event propagation and prevents other listeners for the same event on the current target from running.

---

## 11. Practice Problems

Try solving these problems without looking at the solution.

### 🟢 Beginner Level
1. Create a button and display a message when it is clicked.
2. Create a button that detects double-click events.
3. Detect when the mouse enters a `div`.
4. Detect when the mouse leaves a `div`.
5. Detect keyboard key presses.
6. Display the pressed key using `event.key`.
7. Detect when the `Enter` key is pressed.
8. Display input text in real time using the `input` event.

### 🟡 Intermediate Level
1. Create a form and handle its `submit` event.
2. Prevent a form from reloading the page.
3. Detect when an input receives `focus`.
4. Detect when an input loses `blur`.
5. Display `event.target` and `event.currentTarget`.
6. Demonstrate Event Bubbling using nested elements.
7. Demonstrate Event Capturing using nested elements.
8. Stop Event Bubbling using `stopPropagation()`.
9. Prevent link navigation using `preventDefault()`.

### 🔴 Advanced Level
1. Create a dynamic list using Event Delegation.
2. Add delete functionality to dynamically created list items.
3. Create a button that detects `Ctrl + S`.
4. Create a menu using Event Delegation.
5. Demonstrate the difference between `stopPropagation()` and `stopImmediatePropagation()`.
6. Build a form with live validation.
7. Create a keyboard-controlled counter.
8. Build a modal that closes when its close button is clicked.

#### 🚀 Mini Project Challenges

| Project | Concepts |
| :--- | :--- |
| **Counter App** | Click Events |
| **Live Search** | Input Event |
| **Form Validation** | Submit, Input, Blur |
| **Keyboard Shortcuts** | Keyboard Events |
| **Interactive Menu** | Mouse Events, Event Delegation |
| **Modal Window** | Click, Event Propagation |
| **Dynamic To-Do List** | Event Delegation |
| **Image Gallery** | Click Events |

---

## 12. Revision Checklist

Before moving to the next phase, make sure you understand these topics:

- [ ] What is an Event?
- [ ] Why do we use Events?
- [ ] How Events work
- [ ] `addEventListener()`
- [ ] `removeEventListener()`
- [ ] `onclick` vs `addEventListener()`
- [ ] Mouse Events
- [ ] Keyboard Events
- [ ] Form Events
- [ ] Event Object
- [ ] `event.target`
- [ ] `event.currentTarget`
- [ ] `event.type`
- [ ] `event.key`
- [ ] Event Bubbling
- [ ] Event Capturing
- [ ] Event Propagation Phases
- [ ] Event Delegation
- [ ] `preventDefault()`
- [ ] `stopPropagation()`
- [ ] `stopImmediatePropagation()`
- [ ] Complete Events Practice Project

---

<h2 align="center">🎯 Phase 05 Completed!</h2>

<p align="center">
  <b>You can now handle user interactions and control browser events using JavaScript.</b>
</p>

<p align="center">
  Keep Practicing • Keep Building • Keep Pushing to GitHub 🚀
</p>

---

**Previous Phase:** Phase 04 — DOM Manipulation  
**Next Phase:** Phase 06 — Advanced DOM & Browser APIs  
**⬅ Back to JavaScript Mastery**

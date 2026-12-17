<h1 align="center">⚡ Phase 06 — Asynchronous JavaScript</h1>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-Asynchronous-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript Asynchronous">
  <img src="https://img.shields.io/badge/Phase-06-blue?style=for-the-badge" alt="Phase 06">
  <img src="https://img.shields.io/badge/Level-Intermediate%20to%20Advanced-green?style=for-the-badge" alt="Level">
</p>

<p align="center">
  <b>Master Callbacks, Promises, Async/Await, Event Loop and Asynchronous Programming.</b>
</p>

---

## 📚 Table of Contents

- [01. Introduction to Asynchronous JavaScript](#01-introduction-to-asynchronous-javascript)
  - [01.01 What is Synchronous JavaScript?](#0101-what-is-synchronous-javascript)
  - [01.02 What is Asynchronous JavaScript?](#0102-what-is-asynchronous-javascript)
  - [01.03 Synchronous vs Asynchronous](#0103-synchronous-vs-asynchronous)
- [02. Callback Functions](#02-callback-functions)
  - [02.01 What is a Callback?](#0201-what-is-a-callback)
  - [02.02 Callback Example](#0202-callback-example)
  - [02.03 Asynchronous Callback](#0203-asynchronous-callback)
- [03. Callback Hell](#03-callback-hell)
  - [03.01 What is Callback Hell?](#0301-what-is-callback-hell)
  - [03.02 Problems with Callback Hell](#0302-problems-with-callback-hell)
  - [03.03 Callback Hell Example](#0303-callback-hell-example)
- [04. Promises](#04-promises)
  - [04.01 What is a Promise?](#0401-what-is-a-promise)
  - [04.02 Promise States](#0402-promise-states)
  - [04.03 Creating a Promise](#0403-creating-a-promise)
  - [04.04 resolve() and reject()](#0404-resolve-and-reject)
- [05. Promise Methods](#05-promise-methods)
  - [05.01 then()](#0501-then)
  - [05.02 catch()](#0502-catch)
  - [05.03 finally()](#0503-finally)
  - [05.04 Promise Chaining](#0504-promise-chaining)
  - [05.05 Promise.all()](#0505-promiseall)
  - [05.06 Promise.race()](#0506-promiserace)
  - [05.07 Promise.allSettled()](#0507-promiseallsettled)
  - [05.08 Promise.any()](#0508-promiseany)
- [06. Async and Await](#06-async-and-await)
  - [06.01 What is async?](#0601-what-is-async)
  - [06.02 What is await?](#0602-what-is-await)
  - [06.03 async/await Example](#0603-asyncawait-example)
  - [06.04 try...catch](#0604-trycatch)
  - [06.05 Error Handling with async/await](#0605-error-handling-with-asyncawait)
- [07. JavaScript Event Loop](#07-javascript-event-loop)
  - [07.01 What is the Event Loop?](#0701-what-is-the-event-loop)
  - [07.02 Call Stack](#0702-call-stack)
  - [07.03 Web APIs](#0703-web-apis)
  - [07.04 Task Queue](#0704-task-queue)
  - [07.05 Microtask Queue](#0705-microtask-queue)
  - [07.06 Microtask vs Macrotask](#0706-microtask-vs-macrotask)
  - [07.07 Event Loop Execution Example](#0707-event-loop-execution-example)
- [08. Complete Asynchronous Practice Project](#08-complete-asynchronous-practice-project)
- [09. Common Mistakes](#09-common-mistakes)
- [10. Interview Questions](#10-interview-questions)
- [11. Practice Problems](#11-practice-problems)
- [12. Revision Checklist](#12-revision-checklist)

---

## 01. Introduction to Asynchronous JavaScript

### 01.01 What is Synchronous JavaScript?

#### 🇬🇧 English Explanation
**Synchronous JavaScript** executes code one statement at a time, in order. Each statement must finish before the next statement starts.

#### 🇧🇩 সহজ বাংলা Explanation
**Synchronous JavaScript**-এ code line by line execute হয়। একটি line শেষ না হলে পরের line execute হবে না।

#### 💡 Example
```javascript
console.log("First");

console.log("Second");

console.log("Third");
```

**Expected Output:**
```text
First
Second
Third
```

#### 🔄 Execution Flow

1. `First`
2. `Second`
3. `Third`

---

### 01.02 What is Asynchronous JavaScript?

#### 🇬🇧 English Explanation
**Asynchronous programming** allows certain operations to complete later without blocking the main JavaScript execution while waiting for them. Examples include:
- Timer
- Network requests
- File operations in environments that support asynchronous I/O
- User interactions

#### 🇧🇩 সহজ বাংলা Explanation
ধরো, তুমি API থেকে data fetch করছো। Data আসতে ৩ সেকেন্ড সময় লাগতে পারে। এই ৩ সেকেন্ড JavaScript যেন শুধু data আসার জন্য বসে না থাকে, বরং অন্য কাজ করতে পারে—এটাই **asynchronous programming**-এর মূল ধারণা।

#### 💡 Example
```javascript
console.log("Start");

setTimeout(function () {
    console.log("Async Task");
}, 2000);

console.log("End");
```

**Expected Output:**
```text
Start
End
Async Task
```

#### 🤔 Why?
`setTimeout()` callback পরে execute হয়। JavaScript এর মধ্যে delay চলার সময় synchronous code execute করতে থাকে।

---

### 01.03 Synchronous vs Asynchronous

| Synchronous | Asynchronous |
| :--- | :--- |
| Executes in sequence | Allows certain work to finish later |
| One operation may block following code | Waiting for async work does not necessarily block other code |
| Simple execution flow | Often requires callbacks, Promises or async/await |
| Example: ordinary statements | Example: `fetch`, timers |

#### 💡 Real-Life Example
ধরো, একটি restaurant-এ খাবার order করেছো।
- **Synchronous:** একজন customer order দিলে খাবার তৈরি হওয়া পর্যন্ত পরবর্তী customer-এর order নেওয়া হচ্ছে না।
- **Asynchronous:** Order নেওয়ার পর খাবার তৈরি হতে থাকে, আর meantime-এ অন্য customer-এর order নেওয়া হচ্ছে।

---

## 02. Callback Functions

### 02.01 What is a Callback?

#### 🇬🇧 English Explanation
A **callback** is a function passed as an argument to another function so that it can be called later or at a specific point.

#### 🇧🇩 সহজ বাংলা Explanation
একটি function-এর argument হিসেবে অন্য function পাঠালে সেটাকে **Callback Function** বলে।

#### 📌 Syntax
```javascript
function mainFunction(callback) {
    callback();
}

function myCallback() {
    console.log("Callback Executed");
}

mainFunction(myCallback);
```

**Expected Output:**
```text
Callback Executed
```

---

### 02.02 Callback Example
```javascript
function greet(name, callback) {
    console.log("Hello " + name);

    callback();
}

function sayWelcome() {
    console.log("Welcome to JavaScript!");
}

greet("Sakib", sayWelcome);
```

**Expected Output:**
```text
Hello Sakib
Welcome to JavaScript!
```

#### 🔍 Explanation
1. `greet()` function call হয়।
2. `"Sakib"` `name` parameter-এ যায় এবং `sayWelcome` function reference `callback` হিসেবে পাঠানো হয়।
3. `greet()` প্রথমে Hello message print করে।
4. তারপর `callback` function execute করে।

---

### 02.03 Asynchronous Callback

#### 💡 Example
```javascript
console.log("Start");

setTimeout(function () {
    console.log("Callback Executed");
}, 2000);

console.log("End");
```

**Expected Output:**
```text
Start
End
Callback Executed
```

> **Important:** সব Callback asynchronous নয়। Callback synchronous বা asynchronous—দুই ধরনেরই হতে পারে।

#### 💡 Synchronous Callback Example
```javascript
[1, 2, 3].forEach(function (number) {
    console.log(number);
});

console.log("Done");
```

**Expected Output:**
```text
1
2
3
Done
```
এখানে `forEach()`-এর callback synchronousভাবে execute হচ্ছে।

---

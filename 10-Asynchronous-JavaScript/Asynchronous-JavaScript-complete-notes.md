<h1 align="center">⚡— Asynchronous JavaScript —⚡ </h1> 

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-Asynchronous-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript Asynchronous">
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
## 03. Callback Hell

### 03.01 What is Callback Hell?

#### 🇬🇧 English Explanation
**Callback Hell** occurs when multiple asynchronous operations are nested inside callbacks, making code difficult to read, maintain and debug.

#### 🇧🇩 সহজ বাংলা Explanation
একটি asynchronous কাজ শেষ হলে আরেকটি কাজ, তারপর আরেকটি কাজ—এভাবে অনেক callback একটার ভিতরে আরেকটা nest করলে code জটিল হয়ে যায়। এটাকে **Callback Hell** বলে।

---

### 03.02 Problems with Callback Hell
- Code difficult to read
- Nested structure becomes complicated
- Error handling becomes harder
- Debugging becomes difficult
- Code maintenance becomes challenging

---

### 03.03 Callback Hell Example
```javascript
setTimeout(function () {
    console.log("Step 1");

    setTimeout(function () {
        console.log("Step 2");

        setTimeout(function () {
            console.log("Step 3");

            setTimeout(function () {
                console.log("Step 4");
            }, 1000);

        }, 1000);

    }, 1000);

}, 1000);
```

**Expected Output:**
```text
Step 1
Step 2
Step 3
Step 4
```
প্রতিটি step-এর মধ্যে ১ সেকেন্ড করে delay আছে।

#### 💡 Solution
**Promises** এবং **async/await** ব্যবহার করলে asynchronous code সহজে organize করা যায়।

---

## 04. Promises

### 04.01 What is a Promise?

#### 🇬🇧 English Explanation
A **Promise** is a JavaScript object representing the eventual completion or failure of an asynchronous operation.

#### 🇧🇩 সহজ বাংলা Explanation
**Promise** হলো এমন একটি object, যেটা ভবিষ্যতে কোনো asynchronous operation সফল হবে নাকি ব্যর্থ হবে, তার result represent করে। Promise তৈরি করার সময় result সঙ্গে সঙ্গে নাও পাওয়া যেতে পারে।

---

### 04.02 Promise States

A Promise has three states:

| State | Meaning |
| :--- | :--- |
| **Pending** | Operation is not settled yet |
| **Fulfilled** | Operation completed successfully |
| **Rejected** | Operation failed |

#### 🔄 Promise State Flow

```text
          Pending
          /     \
         /       \
  Fulfilled    Rejected
```

> **Important:** একবার Promise fulfilled বা rejected হলে সেটি settled হয়ে যায়। Settled Promise-এর state আর পরিবর্তন হয় না।

---

### 04.03 Creating a Promise

#### 📌 Syntax
```javascript
const promise = new Promise(function (resolve, reject) {
    // Async operation

    resolve("Success");

    // reject("Error");
});
```

#### 💡 Example
```javascript
const myPromise = new Promise(function (resolve, reject) {
    const success = true;

    if (success) {
        resolve("Operation Successful");
    } else {
        reject("Operation Failed");
    }
});

myPromise.then(function (result) {
    console.log(result);
});
```

**Expected Output:**
```text
Operation Successful
```

---

### 04.04 `resolve()` and `reject()`

- **`resolve()`**: Promise successfully complete হলে `resolve()` ব্যবহার করা হয়।
- **`reject()`**: Promise failure represent করতে `reject()` ব্যবহার করা হয়।

#### 💡 Example
```javascript
const promise = new Promise(function (resolve, reject) {
    const age = 20;

    if (age >= 18) {
        resolve("You are eligible");
    } else {
        reject("You are not eligible");
    }
});

promise
    .then(function (result) {
        console.log(result);
    })
    .catch(function (error) {
        console.log(error);
    });
```

**Expected Output:**
```text
You are eligible
```

> **Important:** `resolve()` এবং `reject()` call করলে Promise settle হয়। Executor function-এর মধ্যে পরে চলা কোনো callback থেকে একাধিকবার `resolve`/`reject` call হলেও Promise প্রথম settlement-এর result-ই ধরে রাখে।

---

## 05. Promise Methods

### 05.01 `then()`

#### 🇬🇧 English Explanation
`then()` is used to handle a Promise's fulfilled result and optionally its rejected result.

#### 📌 Syntax
```javascript
promise.then(onFulfilled, onRejected);
```

#### 💡 Example
```javascript
const promise = Promise.resolve("Hello Promise");

promise.then(function (result) {
    console.log(result);
});
```

**Expected Output:**
```text
Hello Promise
```

> **Important:** `then()` একটি নতুন Promise return করে, তাই এটি chaining-এর জন্য ব্যবহার করা যায়।

---

### 05.02 `catch()`

#### 🇬🇧 English Explanation
`catch()` handles a rejection or an error propagated through a Promise chain.

#### 📌 Syntax
```javascript
promise.catch(errorHandler);
```

#### 💡 Example
```javascript
const promise = Promise.reject("Something went wrong");

promise.catch(function (error) {
    console.log(error);
});
```

**Expected Output:**
```text
Something went wrong
```

---

### 05.03 `finally()`

#### 🇬🇧 English Explanation
`finally()` executes when a Promise settles, whether it fulfills or rejects.

#### 🇧🇩 সহজ বাংলা Explanation
Promise success হোক বা fail হোক—settle হওয়ার পর cleanup বা common কাজ করার জন্য `finally()` ব্যবহার করা যায়।

---
#### 💡 Example
```javascript
const promise = Promise.resolve("Success");

promise
    .then(function (result) {
        console.log(result);
    })
    .finally(function () {
        console.log("Promise Completed");
    });
```

**Expected Output:**
```text
Success
Promise Completed
```

#### 🚀 Real-Life Use Cases
- Loading indicator বন্ধ করা
- Temporary resource cleanup
- Request শেষ হওয়ার পর common action (দরকার হলে)

---

### 05.04 Promise Chaining

#### 🇬🇧 English Explanation
**Promise Chaining** allows multiple asynchronous or result-processing steps to be connected using successive `then()` calls.

#### 🇧🇩 সহজ বাংলা Explanation
একটি Promise-এর result নিয়ে পরের কাজ, তারপর সেই কাজের result নিয়ে আরও কাজ করতে চাইলে **Promise Chaining** ব্যবহার করা হয়।

#### 💡 Example
```javascript
Promise.resolve(5)
    .then(function (number) {
        return number * 2;
    })
    .then(function (number) {
        return number + 10;
    })
    .then(function (result) {
        console.log(result);
    });
```

**Expected Output:**
```text
20
```

#### 🔄 Execution Flow

```text
5
 ↓
5 × 2 = 10
 ↓
10 + 10 = 20
 ↓
Output: 20
```

> **Important Rule:** পরবর্তী `then()`-এ আগের `then()` থেকে return করা value পাওয়া যায়।

---

### 05.05 `Promise.all()`

#### 🇬🇧 English Explanation
`Promise.all()` takes an iterable of Promises and fulfills when all of them fulfill. It rejects as soon as one of them rejects.

#### 🇧🇩 সহজ বাংলা Explanation
একাধিক Promise-এর result একসঙ্গে collect করতে `Promise.all()` ব্যবহার করা হয়।
- সব Promise সফল হলে result array পাওয়া যায়।
- কোনো একটি Promise reject হলে `Promise.all()` reject হয়।

#### 💡 Example
```javascript
const promise1 = Promise.resolve("HTML");
const promise2 = Promise.resolve("CSS");
const promise3 = Promise.resolve("JavaScript");

Promise.all([promise1, promise2, promise3])
    .then(function (results) {
        console.log(results);
    })
    .catch(function (error) {
        console.log(error);
    });
```

**Expected Output:**
```text
["HTML", "CSS", "JavaScript"]
```

> **Important:** Result array-এর order input Promise-এর order অনুযায়ী হয়, completion order অনুযায়ী নয়।

#### 🚀 Use Cases
- একাধিক API request-এর result একসঙ্গে নেওয়া
- একাধিক independent task complete হওয়া পর্যন্ত অপেক্ষা করলে

---

### 05.06 `Promise.race()`

#### 🇬🇧 English Explanation
`Promise.race()` settles with the result of the first input Promise that settles, whether fulfilled or rejected.

#### 🇧🇩 সহজ বাংলা Explanation
একাধিক Promise-এর মধ্যে যেটা প্রথম settle হবে, তার result বা error `Promise.race()` return করবে।

#### 💡 Example
```javascript
const promise1 = new Promise(function (resolve) {
    setTimeout(function () {
        resolve("First Promise");
    }, 1000);
});

const promise2 = new Promise(function (resolve) {
    setTimeout(function () {
        resolve("Second Promise");
    }, 2000);
});

Promise.race([promise1, promise2])
    .then(function (result) {
        console.log(result);
    });
```

**Expected Output:**
```text
First Promise
```

---

### 05.07 `Promise.allSettled()`

#### 🇬🇧 English Explanation
`Promise.allSettled()` waits for all input Promises to settle and returns an array describing the outcome of each Promise.

#### 🇧🇩 সহজ বাংলা Explanation
একাধিক Promise-এর মধ্যে কিছু success এবং কিছু fail হলেও সবগুলোর result জানতে চাইলে `Promise.allSettled()` ব্যবহার করা যায়।

#### 💡 Example
```javascript
const promise1 = Promise.resolve("Success");

const promise2 = Promise.reject("Failed");

Promise.allSettled([promise1, promise2])
    .then(function (results) {
        console.log(results);
    });
```

**Expected Output:**
```json
[
    {
        "status": "fulfilled",
        "value": "Success"
    },
    {
        "status": "rejected",
        "reason": "Failed"
    }
]
```

#### 🚀 Use Cases
- Multiple API requests-এর সব outcome জানতে
- Batch operations
- Partial failure report করতে

---

### 05.08 `Promise.any()`

#### 🇬🇧 English Explanation
`Promise.any()` fulfills with the first input Promise that fulfills. It rejects with an `AggregateError` if all input Promises reject.

#### 🇧🇩 সহজ বাংলা Explanation
একাধিক Promise-এর মধ্যে যেটা প্রথম সফল হবে, `Promise.any()` তার result return করবে। কোনো Promise reject হলে শুধু সেটার জন্য `Promise.any()` fail করে না।

#### 💡 Example
```javascript
const promise1 = Promise.reject("Failed 1");

const promise2 = new Promise(function (resolve) {
    setTimeout(function () {
        resolve("Success 2");
    }, 1000);
});

const promise3 = Promise.resolve("Success 3");

Promise.any([promise1, promise2, promise3])
    .then(function (result) {
        console.log(result);
    })
    .catch(function (error) {
        console.log(error);
    });
```

**Expected Output:**
```text
Success 3
```

#### 📊 Comparison

| Method | Behavior |
| :--- | :--- |
| `Promise.all()` | All fulfill, or reject on first rejection |
| `Promise.race()` | First settled Promise wins |
| `Promise.allSettled()` | Waits for all to settle |
| `Promise.any()` | First fulfilled Promise wins |

---

## 06. Async and Await

### 06.01 What is `async`?

#### 🇬🇧 English Explanation
The `async` keyword makes a function return a Promise.

#### 🇧🇩 সহজ বাংলা Explanation
কোনো function-এর আগে `async` লিখলে function সবসময় Promise return করে। Function-এর ভিতরে সাধারণ value return করলেও সেটা fulfilled Promise-এর result হিসেবে পাওয়া যায়।

#### 💡 Example
```javascript
async function greet() {
    return "Hello JavaScript";
}

greet().then(function (result) {
    console.log(result);
});
```

**Expected Output:**
```text
Hello JavaScript
```

#### 🔄 Equivalent Concept
```javascript
async function greet() {
    return "Hello";
}
```
Conceptually similar to:
```javascript
function greet() {
    return Promise.resolve("Hello");
}
```

---
### 06.02 What is `await`?

#### 🇬🇧 English Explanation
The `await` keyword pauses the execution of the surrounding `async` function until the awaited Promise settles, then gives its fulfillment value or throws its rejection reason.

#### 🇧🇩 সহজ বাংলা Explanation
`await` কোনো Promise-এর result-এর জন্য অপেক্ষা করে। যে `async` function-এর ভিতরে `await` ব্যবহার করা হয়, সেই function-এর execution ওই জায়গায় pause হয়। কিন্তু JavaScript-এর পুরো main thread block হয়ে যায় না।

#### 📌 Syntax
```javascript
async function myFunction() {
    const result = await somePromise;
}
```

#### 💡 Example
```javascript
function getData() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("Data Loaded");
        }, 2000);
    });
}

async function showData() {
    const result = await getData();

    console.log(result);
}

showData();
```

**Expected Output:**
```text
Data Loaded
```
২ সেকেন্ড পরে output দেখা যাবে।

---

### 06.03 `async`/`await` Example
```javascript
function getUser() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve({
                name: "Sakib",
                role: "Frontend Developer"
            });
        }, 1000);
    });
}

async function displayUser() {
    const user = await getUser();

    console.log(user.name);
    console.log(user.role);
}

displayUser();
```

**Expected Output:**
```text
Sakib
Frontend Developer
```

#### 🔄 Execution Flow

```text
displayUser()
      |
      ↓
await getUser()
      |
      ↓
Promise Pending
      |
      ↓
Async Function Paused
      |
      ↓
Promise Fulfilled
      |
      ↓
Function Resumes
      |
      ↓
User Data Printed
```

---

### 06.04 `try...catch`

#### 🇬🇧 English Explanation
`try...catch` is used to handle errors that occur while executing code.

#### 📌 Syntax
```javascript
try {
    // Code that may throw an error
} catch (error) {
    // Handle error
}
```

#### 💡 Example
```javascript
try {
    console.log(username);
} catch (error) {
    console.log("An error occurred");
}
```

**Expected Output:**
```text
An error occurred
```
`username` declare করা না থাকলে `ReferenceError` হবে, যেটা `catch` handle করবে।

---

### 06.05 Error Handling with `async`/`await`

#### 💡 Example
```javascript
function getData() {
    return new Promise(function (resolve, reject) {
        const success = false;

        if (success) {
            resolve("Data Loaded");
        } else {
            reject("Failed to load data");
        }
    });
}

async function fetchData() {
    try {
        const result = await getData();

        console.log(result);
    } catch (error) {
        console.log("Error:", error);
    }
}

fetchData();
```

**Expected Output:**
```text
Error: Failed to load data
```

> **Important:** `await` করা Promise reject হলে `await` সেই rejection reason throw করে। তাই `try...catch` দিয়ে error handle করা যায়।

---

## 07. JavaScript Event Loop

### 07.01 What is the Event Loop?

#### 🇬🇧 English Explanation
The **Event Loop** coordinates execution between the JavaScript call stack and queued asynchronous callbacks in the host environment.

#### 🇧🇩 সহজ বাংলা Explanation
JavaScript-এর synchronous code call stack-এ execute হয়। Timer, network request এবং browser events-এর মতো কাজের callback পরে execute হওয়ার জন্য queue-তে আসতে পারে। Event Loop দেখে call stack খালি হলে queued callback execute করার সুযোগ দেয়।

#### 🔄 Simplified Flow

```text
JavaScript Code
      |
      ↓
Call Stack
      |
      ↓
Host APIs / Async Operations
      |
      ↓
Queues
      |
      ↓
Event Loop
      |
      ↓
Call Stack
```

---

### 07.02 Call Stack

#### 🇬🇧 English Explanation
The **Call Stack** tracks function execution in JavaScript.

#### 🇧🇩 সহজ বাংলা Explanation
কোন function execute হচ্ছে এবং কোন function-এর ভিতর থেকে আরেকটি function call হয়েছে, তা track করার জন্য **Call Stack** ব্যবহৃত হয়।

#### 💡 Example
```javascript
function first() {
    second();
}

function second() {
    console.log("Hello");
}

first();
```

#### 🔄 Execution Flow

```text
first()
  ↓
second()
  ↓
console.log()
```

**Expected Output:**
```text
Hello
```

---

### 07.03 Web APIs

Browser environment JavaScript-এর বাইরে কিছু কাজের জন্য APIs সরবরাহ করে।

#### 📋 Examples
- `setTimeout()`
- `setInterval()`
- DOM Events
- Fetch API

#### 💡 Example
```javascript
setTimeout(function () {
    console.log("Timer Finished");
}, 1000);
```
Timer-এর waiting browser environment handle করে। সময় শেষ হলে callback task queue-তে আসতে পারে।

> **Note:** Web APIs browser environment-এর অংশ। Node.js-এ asynchronous কাজের জন্য আলাদা runtime APIs ও mechanisms রয়েছে।

---

### 07.04 Task Queue

#### 🇬🇧 English Explanation
The **Task Queue**, commonly associated with the macrotask queue, stores callbacks for tasks such as timer callbacks and certain browser events.

#### 🇧🇩 সহজ বাংলা Explanation
যে asynchronous callback পরে execute হওয়ার জন্য অপেক্ষা করে, সেগুলো task queue-তে আসতে পারে। Call Stack খালি হলে Event Loop queued task execute করার সুযোগ দেয়।

#### 📋 Examples
- `setTimeout()` callback
- `setInterval()` callback
- কিছু browser event callbacks

---

### 07.05 Microtask Queue

#### 🇬🇧 English Explanation
The **Microtask Queue** stores microtasks such as Promise reaction callbacks and `queueMicrotask()` callbacks.

#### 🇧🇩 সহজ বাংলা Explanation
Promise-এর `then()`, `catch()`, `finally()` callback এবং `queueMicrotask()` দিয়ে তৈরি microtask—এগুলো microtask queue-তে execute হওয়ার জন্য অপেক্ষা করে। সাধারণভাবে current synchronous task শেষ হলে microtask queue-এর কাজগুলো আগে process হয়, তারপর পরবর্তী task শুরু হয়।

#### 💡 Example
```javascript
console.log("Start");

Promise.resolve().then(function () {
    console.log("Promise Callback");
});

console.log("End");
```

---
**Expected Output:**
```text
Start
End
Promise Callback
```

---

### 07.06 Microtask vs Macrotask

| Microtask | Macrotask / Task |
| :--- | :--- |
| Promise reaction callbacks | Timer callbacks |
| `queueMicrotask()` callbacks | Certain browser event tasks |
| Current task শেষে process হয় | Microtask processing শেষে পরবর্তী task চলে |
| Usually higher scheduling priority | Runs after microtasks are drained |

#### 💡 Example
```javascript
console.log("Start");

setTimeout(function () {
    console.log("setTimeout");
}, 0);

Promise.resolve().then(function () {
    console.log("Promise");
});

console.log("End");
```

**Expected Output:**
```text
Start
End
Promise
setTimeout
```

#### 🤔 Why?
1. `Start` synchronous code।
2. Timer callback task হিসেবে schedule হয় এবং Promise callback microtask হিসেবে schedule হয়।
3. `End` synchronous code।
4. Synchronous execution শেষ হয়।
5. Microtask queue process হয়, তারপর timer task execute হয়।

> **Important:** `setTimeout(callback, 0)` মানে callback সঙ্গে সঙ্গে execute হবে না। এটি minimum delay-এর পর callback schedule করার সুযোগ দেয়; exact timing browser/runtime scheduling-এর উপর নির্ভর করে।

---

### 07.07 Event Loop Execution Example
```javascript
console.log("1");

setTimeout(function () {
    console.log("2");
}, 0);

Promise.resolve().then(function () {
    console.log("3");
});

console.log("4");
```

**Expected Output:**
```text
1
4
3
2
```

#### 🔍 Execution Explanation

| Step | Operation | Result |
| :--- | :--- | :--- |
| **1** | First `console.log` | `1` |
| **2** | Timer scheduled | — |
| **3** | Promise callback scheduled | — |
| **4** | Last synchronous `console.log` | `4` |
| **5** | Microtask executed | `3` |
| **6** | Timer callback executed | `2` |

---

## 08. Complete Asynchronous Practice Project

### Project: User Data Loader

#### ✨ Features
- Fetch user data from API
- Show loading message
- Handle errors
- Display fetched data
- Use `async`/`await`
- Use `try...catch`

#### 📄 HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Async JavaScript Project</title>
</head>
<body>

    <h1>User Data Loader</h1>

    <button id="loadBtn">Load User</button>

    <p id="status"></p>

    <div id="user"></div>

    <script src="script.js"></script>

</body>
</html>
```

#### ⚙️ JavaScript
```javascript
const loadBtn = document.getElementById("loadBtn");
const status = document.getElementById("status");
const userContainer = document.getElementById("user");

async function loadUser() {
    status.textContent = "Loading...";
    userContainer.textContent = "";

    try {
        const response = await fetch(
            "[https://jsonplaceholder.typicode.com/users/1](https://jsonplaceholder.typicode.com/users/1)"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch user");
        }

        const user = await response.json();

        status.textContent = "User Loaded Successfully";

        userContainer.innerHTML = `
            <h2>${user.name}</h2>
            <p>Email: ${user.email}</p>
            <p>Username: ${user.username}</p>
        `;
    } catch (error) {
        status.textContent = "Error: " + error.message;
    }
}

loadBtn.addEventListener("click", loadUser);
```

#### 🧩 Concepts Used

| Concept | Purpose |
| :--- | :--- |
| `async` | Makes function return a Promise |
| `await` | Waits for Promise result inside `async` function |
| `fetch()` | Sends HTTP request |
| `response.ok` | Checks HTTP success status |
| `response.json()` | Parses JSON response |
| `try...catch` | Handles errors |
| `addEventListener()` | Handles button click |

> **Security Note:** Real applications should avoid inserting untrusted API text using `innerHTML`. Use `textContent` or create DOM elements when rendering user-controlled data.

---
## 09. Common Mistakes

| Mistake | Problem | Solution |
| :--- | :--- | :--- |
| Forgetting `return` in Promise chain | Next step may receive `undefined` | Return the result |
| Forgetting `await` | Promise object may be used instead of its value | Use `await` when needed |
| Using `await` outside allowed context | Syntax error in ordinary scripts | Use `async` function or supported top-level `await` |
| Ignoring Promise rejection | Unhandled rejection may occur | Use `catch()` or `try...catch` |
| Thinking all callbacks are async | Incorrect understanding | Callbacks can be sync or async |
| Thinking `setTimeout(0)` runs immediately | Callback still waits for scheduling | Understand Event Loop |
| Using `Promise.all()` for independent error reporting | One rejection short-circuits result | Use `Promise.allSettled()` if all outcomes are needed |
| Assuming `Promise.race()` returns first success | It returns first settled result | Use `Promise.any()` for first fulfillment |
| Sequentially awaiting independent tasks | Slower than necessary | Start tasks together and use `Promise.all()` |
| Forgetting API status check | HTTP error may not reject `fetch` Promise | Check `response.ok` |

---

## 10. Interview Questions

### 🟢 Beginner Level

**Q1. What is Asynchronous JavaScript?**
> **Answer:** It allows certain operations to complete later without blocking other JavaScript execution while waiting.

**Q2. What is a Callback Function?**
> **Answer:** A function passed to another function to be called later or at a specific point.

**Q3. What is Callback Hell?**
> **Answer:** Deeply nested callbacks that make asynchronous code difficult to read and maintain.

**Q4. What is a Promise?**
> **Answer:** A JavaScript object representing the eventual success or failure of an operation.

**Q5. What are the three Promise states?**
> **Answer:** Pending, Fulfilled and Rejected.

---

### 🟡 Intermediate Level

**Q6. What is the difference between `then()` and `catch()`?**
> **Answer:** `then()` handles fulfillment and can optionally handle rejection; `catch()` handles rejection.

**Q7. What is `finally()`?**
> **Answer:** It executes after a Promise settles, regardless of fulfillment or rejection.

**Q8. What is Promise Chaining?**
> **Answer:** Connecting multiple Promise processing steps using successive `then()` calls.

**Q9. What is the difference between `Promise.all()` and `Promise.allSettled()`?**
> **Answer:** `Promise.all()` rejects when an input rejects; `Promise.allSettled()` waits for all inputs to settle and returns each outcome.

**Q10. What is the difference between `Promise.race()` and `Promise.any()`?**
> **Answer:** `race()` returns the first settled result, while `any()` returns the first fulfilled result.

**Q11. What does `async` do?**
> **Answer:** It makes a function return a Promise.

**Q12. What does `await` do?**
> **Answer:** It pauses the surrounding `async` function until the awaited Promise settles.

---

### 🔴 Advanced Level

**Q13. What is the Event Loop?**
> **Answer:** It coordinates execution between the call stack and queued tasks in the JavaScript host environment.

**Q14. What is the Call Stack?**
> **Answer:** It tracks currently executing functions.

**Q15. What is a Microtask?**
> **Answer:** A queued unit of work such as a Promise reaction callback or `queueMicrotask()` callback.

**Q16. What is a Macrotask?**
> **Answer:** A common informal term for a task such as a timer callback or certain browser event callbacks.

**Q17. Which runs first after synchronous code: Promise callback or `setTimeout` callback?**
> **Answer:** Typically the Promise reaction microtask runs before the timer task.

**Q18. Does `await` block the whole JavaScript thread?**
> **Answer:** No. It pauses the surrounding `async` function while other JavaScript work can continue.

**Q19. Why is `async`/`await` easier to read than nested callbacks?**
> **Answer:** It allows asynchronous code to be written in a sequential style and makes error handling easier with `try...catch`.

**Q20. What is the difference between synchronous and asynchronous callbacks?**
> **Answer:** A synchronous callback executes during the current function call; an asynchronous callback executes later through scheduling.

---

## 11. Practice Problems

Try solving these problems without looking at the solution.

### 🟢 Beginner Level
1. Print three messages synchronously.
2. Use `setTimeout()` to print a message after two seconds.
3. Create a callback function that prints your name.
4. Pass a callback into a greeting function.
5. Create a Promise that resolves successfully.
6. Create a Promise that rejects with an error.
7. Handle a Promise using `then()`.
8. Handle a rejected Promise using `catch()`.

### 🟡 Intermediate Level
1. Use `finally()` to print a completion message.
2. Create a Promise chain that doubles a number and adds five.
3. Demonstrate Callback Hell with three nested timers.
4. Rewrite Callback Hell using Promises.
5. Rewrite Promise chaining using `async`/`await`.
6. Use `Promise.all()` to combine three Promises.
7. Use `Promise.race()` to compare two timer Promises.
8. Use `Promise.allSettled()` to handle success and failure.
9. Use `Promise.any()` to return the first successful result.
10. Handle async errors using `try...catch`.

### 🔴 Advanced Level
1. Predict the output of a mixed Promise and `setTimeout` example.
2. Create a function that fetches data from an API using `async`/`await`.
3. Handle HTTP errors using `response.ok`.
4. Fetch two independent API resources concurrently using `Promise.all()`.
5. Create a loading indicator that appears while data is being fetched.
6. Create a timeout wrapper using `Promise.race()`.
7. Build a retry mechanism for a failed async operation.
8. Create a sequential async task runner.
9. Demonstrate the difference between Promise microtasks and timer tasks.
10. Build a complete API Data Loader with error handling.

---

## 12. Revision Checklist

Before moving to the next phase, make sure you understand these topics:

- [ ] Synchronous JavaScript
- [ ] Asynchronous JavaScript
- [ ] Synchronous vs Asynchronous
- [ ] Callback Functions
- [ ] Asynchronous Callbacks
- [ ] Callback Hell
- [ ] Promises
- [ ] Promise States
- [ ] `resolve()`
- [ ] `reject()`
- [ ] `then()`
- [ ] `catch()`
- [ ] `finally()`
- [ ] Promise Chaining
- [ ] `Promise.all()`
- [ ] `Promise.race()`
- [ ] `Promise.allSettled()`
- [ ] `Promise.any()`
- [ ] `async`
- [ ] `await`
- [ ] `try...catch`
- [ ] Async Error Handling
- [ ] Event Loop
- [ ] Call Stack
- [ ] Web APIs
- [ ] Task Queue
- [ ] Microtask Queue
- [ ] Microtask vs Macrotask
- [ ] API Fetch Practice Project

---

<h2 align="center">🚀 Phase 06 Completed!</h2>

<p align="center">
  <b>You now understand the foundations of asynchronous JavaScript, Promises, async/await and the Event Loop.</b>
</p>

<p align="center">
  Keep Practicing • Keep Building • Keep Pushing to GitHub 🚀
</p>

---

**Previous Phase:** Phase 05 — JavaScript Events  
**Next Phase:** Phase 07 — Fetch API, JSON & HTTP Requests  
**⬅ Back to JavaScript Mastery**

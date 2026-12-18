<h1 align="center">🌐 — API & Fetch</h1>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-API%20%26%20Fetch-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript API Fetch">
  <img src="https://img.shields.io/badge/Level-Intermediate-green?style=for-the-badge" alt="Level">
</p>

<p align="center">
  <b>Learn how to communicate with APIs, work with JSON data, send HTTP requests and build dynamic web applications using Fetch API.</b>
</p>

---

## 📚 Table of Contents

- [01. Introduction to API](#01-introduction-to-api)
  - [01.01 What is API?](#0101-what-is-api)
  - [01.02 Why Do We Use API?](#0102-why-do-we-use-api)
  - [01.03 How API Works](#0103-how-api-works)
  - [01.04 API Request and Response](#0104-api-request-and-response)
- [02. JSON](#02-json)
  - [02.01 What is JSON?](#0201-what-is-json)
  - [02.02 JSON Data Structure](#0202-json-data-structure)
  - [02.03 JSON.stringify()](#0203-jsonstringify)
  - [02.04 JSON.parse()](#0204-jsonparse)
  - [02.05 JavaScript Object vs JSON](#0205-javascript-object-vs-json)
- [03. HTTP Fundamentals](#03-http-fundamentals)
  - [03.01 What is HTTP?](#0301-what-is-http)
  - [03.02 HTTP Methods](#0302-http-methods)
  - [03.03 HTTP Status Codes](#0303-http-status-codes)
  - [03.04 Request Headers](#0304-request-headers)
  - [03.05 Request Body](#0305-request-body)
- [04. Fetch API](#04-fetch-api)
  - [04.01 What is Fetch API?](#0401-what-is-fetch-api)
  - [04.02 Fetch Syntax](#0402-fetch-syntax)
  - [04.03 How Fetch Works](#0403-how-fetch-works)
  - [04.04 Understanding Response Object](#0404-understanding-response-object)
- [05. GET Request](#05-get-request)
  - [05.01 What is GET Request?](#0501-what-is-get-request)
  - [05.02 Basic GET Request](#0502-basic-get-request)
  - [05.03 GET with Async Await](#0503-get-with-async-await)
  - [05.04 Display API Data in DOM](#0504-display-api-data-in-dom)
- [06. POST Request](#06-post-request)
  - [06.01 What is POST Request?](#0601-what-is-post-request)
  - [06.02 POST Request Syntax](#0602-post-request-syntax)
  - [06.03 POST with Fetch API](#0603-post-with-fetch-api)
  - [06.04 Sending JSON Data](#0604-sending-json-data)
- [07. API Error Handling](#07-api-error-handling)
  - [07.01 What is API Error?](#0701-what-is-api-error)
  - [07.02 Network Error](#0702-network-error)
  - [07.03 HTTP Error](#0703-http-error)
  - [07.04 response.ok](#0704-responseok)
  - [07.05 try...catch with Fetch](#0705-trycatch-with-fetch)
- [08. Loading State](#08-loading-state)
  - [08.01 What is Loading State?](#0801-what-is-loading-state)
  - [08.02 Managing Loading State](#0802-managing-loading-state)
  - [08.03 Loading, Success and Error UI](#0803-loading-success-and-error-ui)
- [09. Async Await with Fetch](#09-async-await-with-fetch)
  - [09.01 Fetch using async/await](#0901-fetch-using-asyncawait)
  - [09.02 Sequential API Requests](#0902-sequential-api-requests)
  - [09.03 Parallel API Requests](#0903-parallel-api-requests)
- [10. Working with External APIs](#10-working-with-external-apis)
  - [10.01 What is an External API?](#1001-what-is-an-external-api)
  - [10.02 API Endpoint](#1002-api-endpoint)
  - [10.03 API Parameters](#1003-api-parameters)
  - [10.04 API Documentation](#1004-api-documentation)
  - [10.05 CORS](#1005-cors)
  - [10.06 Working with API Data](#1006-working-with-api-data)
- [11. Complete API Practice Project](#11-complete-api-practice-project)
- [12. Common API & Fetch Mistakes](#12-common-api--fetch-mistakes)
- [13. Interview Questions](#13-interview-questions)
- [14. Practice Problems](#14-practice-problems)
- [15. Revision Checklist](#15-revision-checklist)

---

## 01. Introduction to API

### 01.01 What is API?

#### 🇬🇧 English Explanation
**API** stands for **Application Programming Interface**. An API is a defined interface that allows different software applications or components to communicate and exchange data or functionality. A web API allows a client application to communicate with a server over a network.

#### 🇧🇩 সহজ বাংলা Explanation
**API** হলো এমন একটি interface যার মাধ্যমে এক software অন্য software-এর সঙ্গে communication করতে পারে। ধরো, তুমি একটি Weather App তৈরি করছো। তোমার app নিজে আবহাওয়ার তথ্য সংগ্রহ করছে না। এটি কোনো Weather API থেকে temperature, humidity, location-এর data নিয়ে user-কে দেখাচ্ছে।

#### 🌍 Real-Life Examples

| Application | API Usage |
| :--- | :--- |
| **Weather App** | Weather data |
| **E-commerce Website** | Product and order data |
| **Facebook Login** | Authentication service |
| **Google Maps** | Location and map data |
| **Currency Converter** | Exchange rate data |
| **News Website** | Latest news |
| **React Country App** | Country information |

#### 💡 Example
তোমার frontend request পাঠাতে পারে:
```text
[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)
```
API response হিসেবে user information দিতে পারে:
```json
[
  {
    "id": 1,
    "name": "Leanne Graham",
    "email": "leanne@example.com"
  },
  {
    "id": 2,
    "name": "Ervin Howell",
    "email": "ervin@example.com"
  }
]
```
JavaScript এই data ব্যবহার করে webpage-এ user list display করতে পারে।

---

### 01.02 Why Do We Use API?

API ব্যবহার করার কারণ:
- External data access করা
- Frontend ও Backend-এর মধ্যে communication করা
- Database থেকে data retrieve করা
- Data create, update এবং delete করা
- Third-party services ব্যবহার করা
- Dynamic web applications তৈরি করা
- Application-এর বিভিন্ন component আলাদা রাখা

#### 💡 Real-Life Example
একটি E-commerce website-এ:
```text
Frontend
   |
   | Fetch Product Data
   ↓
Backend API
   |
   | Database Query
   ↓
Database
```
- Frontend API request পাঠায়।
- Backend database থেকে data নিয়ে response পাঠায়।
- Frontend response থেকে product card তৈরি করে।

---

### 01.03 How API Works

#### 🔄 Step-by-Step Process
1. User website open করে।
2. JavaScript API endpoint select করে।
3. Fetch API দিয়ে HTTP request পাঠায়।
4. Server request receive করে।
5. Server প্রয়োজনীয় data process করে।
6. Server HTTP response পাঠায়।
7. JavaScript response data receive করে।
8. JSON data JavaScript object বা array-এ convert হয়।
9. DOM update করে data display করা হয়।

#### 🔀 Flowchart
```text
User
  |
  ↓
Frontend Application
  |
  ↓
Fetch API Request
  |
  ↓
Backend Server
  |
  ↓
Database / Service
  |
  ↓
API Response
  |
  ↓
JavaScript Data Processing
  |
  ↓
DOM Update
  |
  ↓
User Sees Data
```

---

### 01.04 API Request and Response

#### What is Request?
A **Request** is a message sent from a client to a server asking for data or requesting an action.

#### What is Response?
A **Response** is the message sent by the server back to the client after processing the request.

#### 📤 Request Example
```http
GET /users/1 HTTP/1.1
Host: example.com
Accept: application/json
```

#### 📥 Response Example
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "id": 1,
  "name": "Sakib",
  "role": "Frontend Developer"
}
```

#### 📊 Comparison

| Request | Response |
| :--- | :--- |
| Client sends it | Server sends it |
| Contains request information | Contains result information |
| Can include method and headers | Contains status and headers |
| May include a body | May include a body |

---

## 02. JSON

### 02.01 What is JSON?

#### 🇬🇧 English Explanation
**JSON** stands for **JavaScript Object Notation**. JSON is a lightweight text-based data format used to store and exchange structured data.

#### 🇧🇩 সহজ বাংলা Explanation
**JSON** হলো data store এবং exchange করার একটি text-based format। API থেকে সাধারণত JSON format-এ data পাওয়া যায়।

#### 💡 Example
```json
{
  "name": "Sakib",
  "age": 22,
  "isStudent": true,
  "skills": ["HTML", "CSS", "JavaScript"]
}
```

---
#### 📋 JSON Data Types
JSON supports:
- String
- Number
- Boolean
- Array
- Object
- Null

#### 💡 Example
```json
{
  "name": "Sakib",
  "age": 22,
  "isStudent": true,
  "skills": ["HTML", "CSS", "JavaScript"],
  "address": {
    "city": "Dhaka",
    "country": "Bangladesh"
  },
  "nickname": null
}
```

---

### 02.02 JSON Data Structure

#### JSON Object
```json
{
  "name": "Sakib",
  "age": 22
}
```
> **Note:** JSON object-এর key অবশ্যই double quotes-এর মধ্যে string হতে হবে।

#### JSON Array
```json
[
  "HTML",
  "CSS",
  "JavaScript"
]
```

#### Array of Objects
```json
[
  {
    "id": 1,
    "name": "Sakib"
  },
  {
    "id": 2,
    "name": "Maruf"
  },
  {
    "id": 3,
    "name": "Tamim"
  }
]
```

#### 💡 Accessing JavaScript Data
```javascript
const users = [
    {
        id: 1,
        name: "Sakib"
    },
    {
        id: 2,
        name: "Maruf"
    }
];

console.log(users[0].name);
console.log(users[1].name);
```

**Expected Output:**
```text
Sakib
Maruf
```

---

### 02.03 `JSON.stringify()`

#### 🇬🇧 English Explanation
`JSON.stringify()` converts a JavaScript value into a JSON string.

#### 🇧🇩 সহজ বাংলা Explanation
JavaScript object বা array-কে JSON string-এ convert করতে `JSON.stringify()` ব্যবহার করা হয়।

#### 📌 Syntax
```javascript
JSON.stringify(value);
```

#### 💡 Basic Example
```javascript
const user = {
    name: "Sakib",
    age: 22
};

const jsonData = JSON.stringify(user);

console.log(jsonData);
console.log(typeof jsonData);
```

**Expected Output:**
```text
{"name":"Sakib","age":22}
string
```

#### 🎯 Why Do We Use It?
- API-তে JSON data পাঠাতে
- Data text format-এ convert করতে
- JSON-compatible data serialize করতে

#### 💡 Example: Sending Data
```javascript
const user = {
    name: "Sakib",
    role: "Frontend Developer"
};

const jsonData = JSON.stringify(user);

console.log(jsonData);
```

**Expected Output:**
```text
{"name":"Sakib","role":"Frontend Developer"}
```

#### ✨ Pretty JSON
```javascript
const user = {
    name: "Sakib",
    age: 22,
    skills: ["HTML", "CSS", "JavaScript"]
};

const jsonData = JSON.stringify(user, null, 2);

console.log(jsonData);
```

**Expected Output:**
```json
{
  "name": "Sakib",
  "age": 22,
  "skills": [
    "HTML",
    "CSS",
    "JavaScript"
  ]
}
```

---

### 02.04 `JSON.parse()`

#### 🇬🇧 English Explanation
`JSON.parse()` converts a valid JSON string into a JavaScript value.

#### 🇧🇩 সহজ বাংলা Explanation
JSON string-কে JavaScript object বা array-এ convert করতে `JSON.parse()` ব্যবহার করা হয়।

#### 📌 Syntax
```javascript
JSON.parse(jsonString);
```

#### 💡 Basic Example
```javascript
const jsonData = '{"name":"Sakib","age":22}';

const user = JSON.parse(jsonData);

console.log(user);
console.log(user.name);
console.log(user.age);
console.log(typeof user);
```

**Expected Output:**
```text
{ name: "Sakib", age: 22 }
Sakib
22
object
```

> **Important:** Invalid JSON string দিলে `JSON.parse()` `SyntaxError` throw করবে।

#### ⚠️ Error Example
```javascript
const jsonData = "{name: Sakib}";

try {
    const user = JSON.parse(jsonData);

    console.log(user);
} catch (error) {
    console.log("Invalid JSON");
}
```

**Expected Output:**
```text
Invalid JSON
```

---

### 02.05 JavaScript Object vs JSON

| JavaScript Object | JSON |
| :--- | :--- |
| JavaScript-এর data structure | Text-based data format |
| Key-তে quotes optional হতে পারে | Key double quotes-এ থাকতে হয় |
| String value single/double quote হতে পারে | String double quotes-এ হতে হয় |
| Function থাকতে পারে | Function রাখা যায় না |
| `undefined` থাকতে পারে | `undefined` JSON value নয় |
| Direct JavaScript-এ ব্যবহার হয় | Data exchange-এর জন্য ব্যবহৃত হয় |

#### 💡 Example: JavaScript Object
```javascript
const user = {
    name: "Sakib",
    age: 22,
    greet() {
        console.log("Hello");
    }
};
```

#### 📄 JSON Equivalent
```json
{
  "name": "Sakib",
  "age": 22
}
```

---

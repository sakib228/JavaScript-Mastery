<h1 align="left">🌐 — API & Fetch</h1>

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
## 03. HTTP Fundamentals

### 03.01 What is HTTP?

#### 🇬🇧 English Explanation
**HTTP** stands for **Hypertext Transfer Protocol**. HTTP is a protocol used for communication between clients and servers on the web.

#### 🇧🇩 সহজ বাংলা Explanation
Browser বা frontend application server-এর সঙ্গে কীভাবে request এবং response exchange করবে, তার নিয়মগুলোর মধ্যে HTTP একটি গুরুত্বপূর্ণ protocol।

#### 🔒 HTTPS
**HTTPS** হলো HTTP-এর secure version, যেখানে TLS ব্যবহার করে communication encrypt করা হয়। Sensitive data transfer করার সময় HTTPS ব্যবহার করা অত্যন্ত গুরুত্বপূর্ণ।

---

### 03.02 HTTP Methods

HTTP Method request-এর intended action নির্দেশ করে।

| Method | Purpose | Example |
| :--- | :--- | :--- |
| **GET** | Data retrieve করা | Get all users |
| **POST** | Data submit/create করা | Create a user |
| **PUT** | Resource পুরোপুরি replace করা | Replace user |
| **PATCH** | Resource-এর অংশ update করা | Update user email |
| **DELETE** | Resource delete করা | Delete user |

- **GET Example:** `GET /users` — Users data retrieve করবে।
- **POST Example:** `POST /users` — নতুন user create করার request পাঠাবে।
- **PUT Example:** `PUT /users/1` — User 1-এর resource পুরোপুরি update বা replace করতে পারে।
- **PATCH Example:** `PATCH /users/1` — User 1-এর নির্দিষ্ট field update করতে পারে।
- **DELETE Example:** `DELETE /users/1` — User 1 delete করার request পাঠাবে।

> **Important:** HTTP method-এর behavior server API-এর implementation-এর উপরও নির্ভর করে। `GET` request সাধারণত data retrieve করার জন্য ব্যবহৃত হয় এবং intended to be safe; `GET` দিয়ে server-side data change করা উচিত নয়।

---

### 03.03 HTTP Status Codes

#### 🇬🇧 English Explanation
**HTTP Status Code** is a numeric code returned by a server to indicate the result of an HTTP request.

#### 🇧🇩 সহজ বাংলা Explanation
Server request process করার পর request success হয়েছে, redirect হয়েছে, client-side error হয়েছে নাকি server-side error হয়েছে—তা Status Code দিয়ে বোঝায়।

#### 📂 Status Code Categories

| Range | Category |
| :--- | :--- |
| **1xx** | Informational |
| **2xx** | Success |
| **3xx** | Redirection |
| **4xx** | Client Error |
| **5xx** | Server Error |

#### 📋 Common Status Codes

| Status Code | Meaning |
| :--- | :--- |
| **200 OK** | Request successful |
| **201 Created** | Resource created |
| **202 Accepted** | Request accepted for processing |
| **204 No Content** | Successful response with no content |
| **301 Moved Permanently** | Permanent redirect |
| **302 Found** | Temporary redirect |
| **304 Not Modified** | Cached resource can be reused |
| **400 Bad Request** | Invalid request |
| **401 Unauthorized** | Authentication required or failed |
| **403 Forbidden** | Access not allowed |
| **404 Not Found** | Resource not found |
| **405 Method Not Allowed** | Method not supported for resource |
| **409 Conflict** | Request conflicts with current resource state |
| **422 Unprocessable Content** | Request content cannot be processed |
| **429 Too Many Requests** | Rate limit exceeded |
| **500 Internal Server Error** | Server encountered an error |
| **502 Bad Gateway** | Gateway received an invalid response |
| **503 Service Unavailable** | Server temporarily unavailable |
| **504 Gateway Timeout** | Gateway timed out waiting for upstream |

#### 💡 Example
```javascript
fetch("[https://jsonplaceholder.typicode.com/users/1](https://jsonplaceholder.typicode.com/users/1)")
    .then(function (response) {
        console.log(response.status);
    });
```

**Expected Output:**
```text
200
```

---

### 03.04 Request Headers

#### 🇬🇧 English Explanation
**HTTP Headers** provide additional information about the request or response.

#### 🇧🇩 সহজ বাংলা Explanation
Request Header দিয়ে server-কে request সম্পর্কে অতিরিক্ত information দেওয়া হয়।

#### 📋 Common Headers

| Header | Purpose |
| :--- | :--- |
| **Content-Type** | Request body-এর format |
| **Accept** | Client কোন response format আশা করছে |
| **Authorization** | Authentication credentials/token |
| **Cache-Control** | Caching behavior |
| **User-Agent** | Client software information |

#### 💡 Example
```javascript
fetch("[https://example.com/api/users](https://example.com/api/users)", {
    method: "GET",
    headers: {
        Accept: "application/json"
    }
});
```

---

### 03.05 Request Body

#### 🇬🇧 English Explanation
A **Request Body** contains data sent by the client to the server. It is commonly used with `POST`, `PUT` and `PATCH` requests.

#### 🇧🇩 সহজ বাংলা Explanation
Client যখন server-এ নতুন data পাঠায় বা existing data update করে, তখন সেই data request body-তে পাঠানো হয়।

#### 💡 Example
```javascript
const user = {
    name: "Sakib",
    email: "sakib@example.com"
};

fetch("[https://example.com/api/users](https://example.com/api/users)", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(user)
});
```
এখানে object-টি JSON string হিসেবে request body-তে পাঠানো হচ্ছে।

---

## 04. Fetch API

### 04.01 What is Fetch API?

#### 🇬🇧 English Explanation
**Fetch API** is a browser interface for making HTTP requests and handling responses asynchronously. It returns a Promise that fulfills with a `Response` object when the response becomes available.

#### 🇧🇩 সহজ বাংলা Explanation
JavaScript থেকে API-তে HTTP request পাঠানোর জন্য `fetch()` ব্যবহার করা হয়। Fetch API দিয়ে:
- Data retrieve করা
- Data send করা
- API response handle করা
- JSON data process করা
- Error handle করা যায়

#### 📌 Syntax
```javascript
fetch(url);
```

#### 💡 Example
```javascript
fetch("[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        console.log(data);
    })
    .catch(function (error) {
        console.log(error);
    });
```

---

### 04.02 Fetch Syntax
```javascript
fetch(url, options);
```

#### 📋 Parameters

| Parameter | Description |
| :--- | :--- |
| **url** | API endpoint |
| **options** | Method, headers, body ইত্যাদি request configuration |

#### 💡 Example
```javascript
fetch("[https://example.com/api/users](https://example.com/api/users)", {
    method: "GET",
    headers: {
        Accept: "application/json"
    }
});
```

#### ⚙️ Default Behavior
```javascript
fetch(url);
```
Default method হলো: **`GET`**

---

### 04.03 How Fetch Works

#### 🔄 Step-by-Step
1. `fetch()` request শুরু করে।
2. Fetch Promise return করে।
3. Server response আসলে Promise fulfill হয় এবং `Response` object পাওয়া যায়।
4. `response.json()` body read করে JSON parse করে।
5. Parsed data JavaScript value হিসেবে পাওয়া যায় এবং সেই data দিয়ে UI update করা যায়।

#### 🔀 Flow
```text
fetch(url)
    |
    ↓
Promise<Response>
    |
    ↓
HTTP Response Received
    |
    ↓
response.json()
    |
    ↓
Promise<Data>
    |
    ↓
JavaScript Data
    |
    ↓
DOM Update
```

---
### 04.04 Understanding Response Object

| Method / Property | Purpose |
| :--- | :--- |
| `response.json()` | JSON body parse করে |
| `response.text()` | Body text হিসেবে read করে |
| `response.blob()` | Body Blob হিসেবে read করে |

#### 💡 Example
```javascript
fetch("[https://jsonplaceholder.typicode.com/users/1](https://jsonplaceholder.typicode.com/users/1)")
    .then(function (response) {
        console.log(response.status);
        console.log(response.ok);
        console.log(response.statusText);

        return response.json();
    })
    .then(function (data) {
        console.log(data);
    });
```

**Expected Output:**
```text
200
true
OK
```
এরপর user data object print হবে।

> **Important (Response Body):** Response body সাধারণত একবার consume করা যায়। একই response-এর body বারবার `json()` বা `text()` দিয়ে read করার চেষ্টা করলে error হতে পারে।

---

## 05. GET Request

### 05.01 What is GET Request?

#### 🇬🇧 English Explanation
**GET** is an HTTP method used to retrieve data from a server.

#### 🇧🇩 সহজ বাংলা Explanation
Server থেকে data নেওয়ার জন্য `GET` request ব্যবহার করা হয়। যেমন:
- User list
- Product list
- Country list
- News
- Weather data

---

### 05.02 Basic GET Request

#### 💡 Example
```javascript
fetch("[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)")
    .then(function (response) {
        return response.json();
    })
    .then(function (users) {
        console.log(users);
    })
    .catch(function (error) {
        console.log("Error:", error);
    });
```

**Expected Output:**
Array of users:
```json
[
    {
        "id": 1,
        "name": "Leanne Graham",
        "username": "Bret",
        "email": "Sincere@april.biz"
    }
]
```
Actual API response-এ আরও user থাকবে।

---

### 05.03 GET with Async Await

#### 💡 Example
```javascript
async function getUsers() {
    const response = await fetch(
        "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"
    );

    const users = await response.json();

    console.log(users);
}

getUsers();
```

#### 🔄 Execution Flow
```text
getUsers()
    |
    ↓
await fetch()
    |
    ↓
Response Object
    |
    ↓
await response.json()
    |
    ↓
Users Array
    |
    ↓
console.log(users)
```

> **Important:** এখানে `fetch()` এবং `response.json()` দুই জায়গাতেই `await` ব্যবহার করা হয়েছে, কারণ দুটোই Promise return করে।

---

### 05.04 Display API Data in DOM

#### 📄 HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>API Users</title>
</head>
<body>

    <h1>User List</h1>

    <div id="usersContainer"></div>

    <script src="script.js"></script>

</body>
</html>
```

#### ⚙️ JavaScript
```javascript
const usersContainer = document.getElementById("usersContainer");

async function getUsers() {
    const response = await fetch(
        "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"
    );

    if (!response.ok) {
        throw new Error("Failed to fetch users");
    }

    const users = await response.json();

    users.forEach(function (user) {
        const userCard = document.createElement("div");

        const name = document.createElement("h2");
        const email = document.createElement("p");

        name.textContent = user.name;
        email.textContent = user.email;

        userCard.append(name, email);

        usersContainer.appendChild(userCard);
    });
}

getUsers().catch(function (error) {
    usersContainer.textContent = error.message;
});
```

#### 🖥️ Expected UI
```text
User List

Leanne Graham
Sincere@april.biz

Ervin Howell
Shanna@melissa.tv

Clementine Bauch
Nathan@yesenia.net
```
Actual API থেকে আরও user display হবে।

---
## 06. POST Request

### 06.01 What is POST Request?

#### 🇬🇧 English Explanation
**POST** is an HTTP method used to send data to a server to create a new resource.

#### 🇧🇩 সহজ বাংলা Explanation
Server-এ নতুন data পাঠানো বা resource create করার জন্য `POST` request ব্যবহার করা হয়। যেমন:
- New user registration
- Create a product
- Submit a comment
- Create a post

---

### 06.02 POST Request Syntax
```javascript
fetch(url, {
    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(data)
});
```

#### 📋 Important Parts

| Property / Helper | Purpose |
| :--- | :--- |
| `method` | HTTP method specify করে |
| `headers` | Request information দেয় |
| `Content-Type` | Body JSON format জানায় |
| `body` | Server-এ data পাঠায় |
| `JSON.stringify()` | Object-কে JSON string করে |

---

### 06.03 POST with Fetch API

#### 💡 Example
```javascript
const newUser = {
    name: "Sakib",
    email: "sakib@example.com"
};

fetch("[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)", {
    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(newUser)
})
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        console.log(data);
    })
    .catch(function (error) {
        console.log("Error:", error);
    });
```

**Expected Output:**
JSONPlaceholder-এর mock API সাধারণত submitted data-এর সঙ্গে একটি generated ID দিয়ে response দেয়:
```json
{
  "name": "Sakib",
  "email": "sakib@example.com",
  "id": 101
}
```

> **Important:** JSONPlaceholder একটি testing API। `POST` request-এর response successful দেখালেও data permanent database-এ save হয় না।

---

### 06.04 Sending JSON Data

#### JavaScript Object
```javascript
const product = {
    title: "Laptop",
    price: 50000,
    category: "Electronics"
};
```

#### Convert to JSON
```javascript
const jsonData = JSON.stringify(product);

console.log(jsonData);
```

**Expected Output:**
```text
{"title":"Laptop","price":50000,"category":"Electronics"}
```

#### Send to Server
```javascript
fetch("[https://example.com/api/products](https://example.com/api/products)", {
    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(product)
});
```

---

## 07. API Error Handling

### 07.01 What is API Error?

#### 🇬🇧 English Explanation
An **API Error** occurs when a request fails, the server returns an unsuccessful status, or the response cannot be processed as expected.

#### 🇧🇩 সহজ বাংলা Explanation
API request করার সময় বিভিন্ন কারণে error হতে পারে। যেমন:
- Internet connection problem
- Invalid URL
- Server unavailable
- Unauthorized request
- Resource not found
- Invalid response data

---

### 07.02 Network Error
Network error হতে পারে যখন:
- Internet connection নেই
- DNS resolution failure হয় এবং server-এর সঙ্গে connection তৈরি করা যায় না
- Browser CORS policy-এর কারণে response access করতে পারে না

#### 💡 Example
```javascript
fetch("[https://invalid-domain-example.com](https://invalid-domain-example.com)")
    .then(function (response) {
        return response.json();
    })
    .catch(function (error) {
        console.log("Network Error:", error.message);
    });
```

**Expected Behavior:**
Request fail করলে `catch` block execute হতে পারে:
```text
Network Error: Failed to fetch
```
Error message browser অনুযায়ী ভিন্ন হতে পারে।

---

### 07.03 HTTP Error

#### 🇬🇧 English Explanation
An **HTTP Error** occurs when the server returns an unsuccessful HTTP status code, such as `404` or `500`.

#### 🇧🇩 সহজ বাংলা Explanation
Server response পাঠালেও response status error হতে পারে। যেমন:
- `404 Not Found`
- `500 Internal Server Error`

> **Important Fetch Behavior:** Fetch API সাধারণত HTTP error status-এর জন্য Promise reject করে না। যেমন `404` response পেলেও `fetch` Promise fulfilled হতে পারে। তাই `response.ok` check করা প্রয়োজন।

---

### 07.04 `response.ok`

#### 🇬🇧 English Explanation
`response.ok` is a boolean property that is `true` when the HTTP status code is in the `200–299` range.

#### 💡 Example
```javascript
async function getData() {
    const response = await fetch(
        "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"
    );

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    console.log(data);
}

getData();
```

#### 🔀 How It Works
```text
fetch()
   |
   ↓
Response Received
   |
   ↓
Check response.ok
   |
   ├── true  → Parse JSON
   |
   └── false → Throw Error
```

---

### 07.05 `try...catch` with Fetch

#### 💡 Complete Example
```javascript
async function getUsers() {
    try {
        const response = await fetch(
            "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const users = await response.json();

        console.log(users);
    } catch (error) {
        console.log("Something went wrong:", error.message);
    }
}

getUsers();
```

#### 🔄 Error Handling Process
1. Request পাঠানো হয়।
2. Network failure হলে `catch` block execute হয়; HTTP error status হলে `response.ok` `false` হয়।
3. Custom `Error` throw করা হয় এবং `catch` block error handle করে।

> **Important:** `try...catch`-এর ভিতরে `await` করা Promise rejection catch করতে পারে। কিন্তু কোনো Promise `await` না করে return করলে outer `try...catch` সেটার rejection সরাসরি catch করবে না।

---

## 08. Loading State

### 08.01 What is Loading State?

#### 🇬🇧 English Explanation
**Loading State** represents the period when an application is waiting for data or an operation to complete.

#### 🇧🇩 সহজ বাংলা Explanation
API request পাঠানোর পর response আসতে কিছু সময় লাগে। এই সময় user-কে জানানো হয় যে data load হচ্ছে। এটাকে **Loading State** বলে।

#### 📊 Common UI States

| State | Meaning |
| :--- | :--- |
| **Loading** | Data is being requested |
| **Success** | Data loaded successfully |
| **Error** | Request failed |
| **Empty** | Request successful but no data found |

---

### 08.02 Managing Loading State

#### 💡 Example
```javascript
const status = document.getElementById("status");

async function getUsers() {
    status.textContent = "Loading...";

    try {
        const response = await fetch(
            "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"
        );

        if (!response.ok) {
            throw new Error("Failed to load users");
        }

        const users = await response.json();

        status.textContent = "Users Loaded";

        console.log(users);
    } catch (error) {
        status.textContent = error.message;
    }
}

getUsers();
```

#### 🔀 Execution Flow
```text
Start Request
     |
     ↓
Loading...
     |
     ↓
Fetch Data
     |
     ├── Success → Users Loaded
     |
     └── Error → Error Message
```

---

### 08.03 Loading, Success and Error UI

#### 📄 HTML
```html
<h1>API Data</h1>

<button id="loadBtn">Load Users</button>

<p id="status"></p>

<div id="usersContainer"></div>
```

#### ⚙️ JavaScript
```javascript
const loadBtn = document.getElementById("loadBtn");
const status = document.getElementById("status");
const usersContainer = document.getElementById("usersContainer");

async function loadUsers() {
    status.textContent = "Loading...";
    usersContainer.textContent = "";

    loadBtn.disabled = true;

    try {
        const response = await fetch(
            "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"
        );

        if (!response.ok) {
            throw new Error(`Failed: ${response.status}`); }  const users = await response.json();  if (users.length === 0) { status.textContent = "No users found"; return; }  users.forEach(function (user) { const userCard = document.createElement("div");  userCard.textContent = `${user.name} - ${user.email}`;  usersContainer.appendChild(userCard); });  status.textContent = "Data Loaded Successfully"; } catch (error) { status.textContent = `Error: ${error.message}`;
    } finally {
        loadBtn.disabled = false;
    }
}

loadBtn.addEventListener("click", loadUsers);
```

#### 🧩 Concepts Used
- Loading State
- Success State
- Error State
- Empty State
- Fetch API
- Async/Await
- `try...catch...finally`
- DOM Manipulation

---
## 09. Async Await with Fetch

### 09.01 Fetch using `async`/`await`

#### 💡 Example
```javascript
async function getPosts() {
    const response = await fetch(
        "[https://jsonplaceholder.typicode.com/posts](https://jsonplaceholder.typicode.com/posts)"
    );

    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }

    const posts = await response.json();

    console.log(posts);
}

getPosts().catch(function (error) {
    console.log(error.message);
});
```

#### 🔍 Explanation

| Code | Purpose |
| :--- | :--- |
| `async function` | Function returns Promise |
| `await fetch()` | Waits for response |
| `response.ok` | Checks HTTP success |
| `await response.json()` | Parses response body |
| `console.log(posts)` | Displays parsed data |

---

### 09.02 Sequential API Requests

#### 🇬🇧 English Explanation
**Sequential API requests** are executed one after another, where the next request depends on the previous result or is intentionally started later.

#### 🇧🇩 সহজ বাংলা Explanation
একটি API request-এর result পাওয়ার পর অন্য request করতে চাইলে sequential request ব্যবহার করা যায়।

#### 💡 Example
```javascript
async function getUserAndPosts() {
    const userResponse = await fetch(
        "[https://jsonplaceholder.typicode.com/users/1](https://jsonplaceholder.typicode.com/users/1)"
    );

    if (!userResponse.ok) {
        throw new Error("Failed to fetch user");
    }

    const user = await userResponse.json();

    const postsResponse = await fetch(
        `[https://jsonplaceholder.typicode.com/posts?userId=$](https://jsonplaceholder.typicode.com/posts?userId=$){user.id}`
    );

    if (!postsResponse.ok) {
        throw new Error("Failed to fetch posts");
    }

    const posts = await postsResponse.json();

    console.log("User:", user);
    console.log("Posts:", posts);
}

getUserAndPosts().catch(function (error) {
    console.log(error.message);
});
```

#### 🔄 Execution Flow
```text
Fetch User
    |
    ↓
User Data Received
    |
    ↓
Get User ID
    |
    ↓
Fetch User Posts
    |
    ↓
Posts Data Received
```
এখানে দ্বিতীয় request প্রথম request-এর result-এর উপর depend করছে।

---

### 09.03 Parallel API Requests

#### 🇬🇧 English Explanation
**Parallel requests** allow independent API requests to start without waiting for one another.

#### 🇧🇩 সহজ বাংলা Explanation
দুটি API request যদি একে অন্যের result-এর উপর depend না করে, তাহলে দুটো request একসঙ্গে start করা যায়। এতে overall waiting time কমতে পারে।

#### 💡 Example
```javascript
async function getData() {
    const usersPromise = fetch(
        "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"
    );

    const postsPromise = fetch(
        "[https://jsonplaceholder.typicode.com/posts](https://jsonplaceholder.typicode.com/posts)"
    );

    const [usersResponse, postsResponse] = await Promise.all([
        usersPromise,
        postsPromise
    ]);

    if (!usersResponse.ok || !postsResponse.ok) {
        throw new Error("Failed to fetch data");
    }

    const users = await usersResponse.json();
    const posts = await postsResponse.json();

    console.log("Users:", users);
    console.log("Posts:", posts);
}

getData().catch(function (error) {
    console.log(error.message);
});
```

#### 🔀 Execution Flow
```text
              Start
                |
        ┌───────┴───────┐
        ↓               ↓
    Fetch Users     Fetch Posts
        ↓               ↓
        └───────┬───────┘
                ↓
           Promise.all
                ↓
           Parse JSON
                ↓
           Display Data
```

#### 📊 Sequential vs Parallel

| Sequential | Parallel |
| :--- | :--- |
| Request one starts after another | Independent requests start together |
| Useful when next request depends on previous data | Useful when requests are independent |
| Can take longer | Can reduce waiting time |
| Uses multiple `await` steps | Often uses `Promise.all()` |

---

## 10. Working with External APIs

### 10.01 What is an External API?

#### 🇬🇧 English Explanation
An **External API** is an API provided by another service or organization that your application can access.

#### 🇧🇩 সহজ বাংলা Explanation
তোমার project-এর বাইরে অন্য কোনো service data বা functionality দেওয়ার জন্য API provide করলে সেটাকে **External API** বলে।

#### 📋 Examples
- Weather API
- Country API
- News API
- GitHub API
- Currency API
- Movie API
- Product API

---

### 10.02 API Endpoint

#### 🇬🇧 English Explanation
An **API Endpoint** is a specific URL where an API resource or operation can be accessed.

#### 🇧🇩 সহজ বাংলা Explanation
API থেকে কোন data নিতে হবে, তার নির্দিষ্ট URL-কে **Endpoint** বলে।

#### 💡 Example
```text
[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)
```
এখানে:
- `https://jsonplaceholder.typicode.com` — Base URL
- `/users` — Endpoint path

#### 📋 More Examples
- `/users`
- `/users/1`
- `/posts`
- `/posts/1`
- `/comments`

#### 💡 Fetch Example
```javascript
fetch("[https://jsonplaceholder.typicode.com/users/1](https://jsonplaceholder.typicode.com/users/1)")
    .then(function (response) {
        return response.json();
    })
    .then(function (user) {
        console.log(user);
    });
```

---

### 10.03 API Parameters

#### 🇬🇧 English Explanation
**API Parameters** allow clients to specify additional information about the requested data or operation.

#### 🇧🇩 সহজ বাংলা Explanation
API request-এর মাধ্যমে অতিরিক্ত condition বা value পাঠাতে Parameters ব্যবহার করা হয়।

#### 🔗 Query Parameters
Example:
```text
[https://jsonplaceholder.typicode.com/posts?userId=1](https://jsonplaceholder.typicode.com/posts?userId=1)
```
এখানে `userId=1` একটি Query Parameter।

#### 🔗 Multiple Query Parameters
```text
[https://example.com/api/products?category=electronics&limit=10](https://example.com/api/products?category=electronics&limit=10)
```

#### 💡 Fetch Example
```javascript
const url =
    "[https://jsonplaceholder.typicode.com/posts?userId=1](https://jsonplaceholder.typicode.com/posts?userId=1)";

fetch(url)
    .then(function (response) {
        return response.json();
    })
    .then(function (posts) {
        console.log(posts);
    });
```

#### ⚙️ Dynamic Query Parameters
```javascript
const userId = 1;

const url = new URL(
    "[https://jsonplaceholder.typicode.com/posts](https://jsonplaceholder.typicode.com/posts)"
);

url.searchParams.set("userId", userId);

fetch(url)
    .then(function (response) {
        return response.json();
    })
    .then(function (posts) {
        console.log(posts);
    });
```

---
<h1 align="center">🌐 JS-Master — Phase 07: API & Fetch</h1>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Phase-07-blue?style=for-the-badge" alt="Phase 07">
  <img src="https://img.shields.io/badge/Format-Markdown%20Notes-success?style=for-the-badge" alt="Markdown Notes">
  <img src="https://img.shields.io/badge/Language-English%20%2B%20%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE-orange?style=for-the-badge" alt="English + বাংলা">
</p>

<p align="center">
  <b>A structured, practical guide to APIs, JSON, HTTP fundamentals, Fetch API, error handling, loading states, and external API integrations.</b>
</p>

---

## 📌 Overview

এই ডিরেক্টরিতে **API & Fetch** সংক্রান্ত সম্পূর্ণ নোট সংরক্ষিত আছে—API-এর মৌলিক ধারণা ও JSON থেকে শুরু করে HTTP methods/status codes, `fetch()`, `GET`/`POST` requests, `response.ok` error handling, loading states, sequential vs. parallel requests, CORS এবং প্র্যাকটিক্যাল **API User Explorer** প্রজেক্ট পর্যন্ত।

---

## 🗂️ What's Inside the Notes?

| Section | Topic | Key Highlights |
| :--- | :--- | :--- |
| **01** | **Introduction to API** | API কী, কেন ব্যবহার হয়, request-response cycle ও বাস্তব উদাহরণ |
| **02** | **JSON** | JSON data types, `JSON.stringify()`, `JSON.parse()` এবং JS Object বনাম JSON |
| **03** | **HTTP Fundamentals** | HTTP/HTTPS, methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), status codes, headers ও body |
| **04** | **Fetch API** | `fetch()` syntax, execution flow এবং `Response` object (`status`, `ok`, `json()`) |
| **05** | **GET Request** | `GET` দিয়ে data আনা, `async`/`await` ব্যবহার ও DOM-এ user list render |
| **06** | **POST Request** | `Content-Type: application/json` ও `JSON.stringify()` দিয়ে data পাঠানো |
| **07** | **API Error Handling** | Network error বনাম HTTP error, `response.ok` যাচাই ও `try...catch` |
| **08** | **Loading State** | Loading, Success, Error ও Empty UI state পরিচালনা ও button disable/reset |
| **09** | **Async Await with Fetch** | Sequential API requests বনাম `Promise.all()` দিয়ে parallel requests |
| **10** | **External APIs** | Endpoints, query parameters (`URLSearchParams`), API docs, CORS ও `map`/`filter`/`find` |
| **11** | **Practice Project** | **External API User Explorer** — search, reload, loading/error handling ও responsive cards |
| **12** | **Common Mistakes** | `response.json()` মিস করা, 404 reject না হওয়া, CORS, XSS ও API key security |
| **13** | **Interview Questions** | Beginner, Intermediate ও Advanced লেভেলের ২৫টি প্রশ্নোত্তর |
| **14** | **Practice Problems** | ৩০টি কোডিং প্রবলেম এবং ১০টি Mini Project Challenge |
| **15** | **Revision Checklist** | পরবর্তী ধাপে যাওয়ার আগে Self-Check তালিকা |

---

## 📖 How to Read & Study This Note Effectively

### 1. Build the Core Protocol & Data Foundation (01 – 03)
- প্রথমে **01** ও **02** থেকে বুঝে নিন API কীভাবে কাজ করে এবং কখন `JSON.stringify()` ও `JSON.parse()` ব্যবহার করবেন।
- **03** অংশে HTTP methods ও status code category (`2xx`, `4xx`, `5xx`) মুখস্থ না করে লজিক বুঝে নিন।

### 2. Master Fetch, CRUD & Resilience (04 – 08)
- `fetch()` যে শুধু network failure-এ reject করে—এই নিয়মটি মাথায় রেখে **07**-এর `response.ok` প্যাটার্ন অনুশীলন করুন।
- **08**-এর মতো Loading, Empty, Success ও Error state আলাদা করে হ্যান্ডেল করার অভ্যাস গড়ে তুলুন।

### 3. Optimize Requests & External Integrations (09 – 10)
- Dependent data-র জন্য **Sequential** এবং independent data-র জন্য **`Promise.all()`** ব্যবহার করে পার্থক্য যাচাই করুন।
- **CORS** error দেখলে frontend bypass করার চেষ্টা না করে origin, proxy বা server configuration যাচাই করুন।

### 4. Build, Audit & Revise (11 – 15)
- **11** নম্বর সেকশনের **External API User Explorer** রান করে search ও reload ফ্লো পরীক্ষা করুন।
- **12** নম্বর সেকশনের **Common Mistakes** দিয়ে নিজের পুরনো fetch কোড অডিট করুন।
- **14** ও **13** নম্বর সেকশনের সমস্যা ও প্রশ্নোত্তর শেষ করে **15** নম্বর সেকশনের **Revision Checklist** মিলিয়ে নিন।

---

## 🧭 Navigation

- **Previous Phase:** Phase 06 — Asynchronous JavaScript
- **Current Phase:** Phase 07 — API & Fetch
- **Next Phase:** Phase 08 — Advanced API Handling & Browser Storage

<p align="center">
  <b>Keep Practicing • Keep Building • Keep Pushing to GitHub 🚀</b>
</p>

# JavaScript Async & API — 15 Problems with Solutions

- **Level:** Beginner to Intermediate
- **Topic:** Promises, Async/Await, Fetch API, Error Handling
- **Language:** JavaScript

## 📚 Table of Contents
1. [What is Asynchronous JavaScript?](#what-is-asynchronous-javascript)
2. [Problem 01 — Create a Promise](#problem-01--create-a-promise)
3. [Problem 02 — Handle Promise with then and catch](#problem-02--handle-promise-with-then-and-catch)
4. [Problem 03 — Convert Promise Chain to Async/Await](#problem-03--convert-promise-chain-to-asyncawait)
5. [Problem 04 — Create a Delay Function](#problem-04--create-a-delay-function)
6. [Problem 05 — Fetch Data from an API](#problem-05--fetch-data-from-an-api)
7. [Problem 06 — Handle API Errors](#problem-06--handle-api-errors)
8. [Problem 07 — Fetch a Single User](#problem-07--fetch-a-single-user)
9. [Problem 08 — Fetch and Transform User Data](#problem-08--fetch-and-transform-user-data)
10. [Problem 09 — Fetch Posts by User ID](#problem-09--fetch-posts-by-user-id)
11. [Problem 10 — Fetch Multiple APIs in Parallel](#problem-10--fetch-multiple-apis-in-parallel)
12. [Problem 11 — Fetch Multiple APIs Sequentially](#problem-11--fetch-multiple-apis-sequentially)
13. [Problem 12 — Handle Multiple Requests with Promise.allSettled](#problem-12--handle-multiple-requests-with-promiseallsettled)
14. [Problem 13 — Create a Retry Function](#problem-13--create-a-retry-function)
15. [Problem 14 — Implement Loading State](#problem-14--implement-loading-state)
16. [Problem 15 — Search API with Debouncing](#problem-15--search-api-with-debouncing)
17. [Async & API Practice Checklist](#async--api-practice-checklist)

---

## What is Asynchronous JavaScript?

**Asynchronous JavaScript** এমন কাজ handle করতে সাহায্য করে যেগুলো complete হতে সময় লাগে, যেমন:
- API requests
- Network communication
- Timer
- File operations

JavaScript asynchronous কাজের জন্য `Promise`, `async/await`, event loop ইত্যাদি ব্যবহার করে।

### Basic Example
```js
console.log("Start");

setTimeout(() => {
  console.log("Async Task");
}, 1000);

console.log("End");
```

### Output
```text
Start
End
Async Task
```

---

## Problem 01 — Create a Promise

- **Problem:** একটি Promise তৈরি করো, যা 2 seconds পরে `"Data Loaded"` resolve করবে।
- **Expected Output:** `Data Loaded`

### Solution
```js
function loadData() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Data Loaded");
    }, 2000);
  });
}

loadData().then(data => {
  console.log(data);
});
```

### Explanation
Promise-এর `resolve()` successful result return করে। 2 seconds পরে Promise fulfilled হয় এবং `.then()` callback execute হয়।

---

## Problem 02 — Handle Promise with then and catch

- **Problem:** একটি Promise তৈরি করো। Condition true হলে success, false হলে error return করবে।

### Solution
```js
function checkResult(isSuccess) {
  return new Promise((resolve, reject) => {
    if (isSuccess) {
      resolve("Operation Successful");
    } else {
      reject(new Error("Operation Failed"));
    }
  });
}

checkResult(false)
  .then(result => console.log(result))
  .catch(error => console.log(error.message));
```

### Output
```text
Operation Failed
```

### Explanation
- `resolve()` success handle করে।
- `reject()` failure handle করে।
- `.catch()` rejected Promise-এর error handle করে।

---

## Problem 03 — Convert Promise Chain to Async/Await

- **Problem:** Promise chain ব্যবহার করে data load করো, তারপর একই কাজ `async/await` দিয়ে করো।

### Solution — Promise Chain
```js
function getUser() {
  return Promise.resolve({
    id: 1,
    name: "Sakib"
  });
}

getUser()
  .then(user => {
    console.log(user.name);
  })
  .catch(error => {
    console.log(error.message);
  });
```

### Solution — Async/Await
```js
async function displayUser() {
  try {
    const user = await getUser();

    console.log(user.name);
  } catch (error) {
    console.log(error.message);
  }
}

displayUser();
```

### Output
```text
Sakib
```

### Explanation
`await` Promise settle হওয়া পর্যন্ত `async` function-এর execution pause করে। `try...catch` দিয়ে error handle করা যায়।

---

## Problem 04 — Create a Delay Function

- **Problem:** একটি reusable `delay()` function তৈরি করো, যা নির্দিষ্ট milliseconds অপেক্ষা করবে।
- **Input:**
```js
await delay(2000);
console.log("Done");
```
- **Output:** `Done`

### Solution
```js
function delay(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}

async function runTask() {
  console.log("Start");

  await delay(2000);

  console.log("Done");
}

runTask();
```

### Output
```text
Start
// 2 seconds later
Done
```

### Explanation
`setTimeout()` নির্দিষ্ট সময় পর callback execute করে। Promise দিয়ে timer-কে awaitable করা হয়েছে।

---

## Problem 05 — Fetch Data from an API

- **Problem:** JSONPlaceholder API থেকে posts fetch করে প্রথম post-এর title print করো।
- **API:** `https://jsonplaceholder.typicode.com/posts`

### Solution
```js
async function getPosts() {
  try {
    const response = await fetch(
      "[https://jsonplaceholder.typicode.com/posts](https://jsonplaceholder.typicode.com/posts)"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    const posts = await response.json();

    console.log(posts[0].title);
  } catch (error) {
    console.log(error.message);
  }
}

getPosts();
```

### Explanation
1. `fetch()` API request পাঠায়।
2. `response.ok` HTTP response successful কি না check করে।
3. `response.json()` response body-কে JavaScript data-তে convert করে।
4. প্রথম post-এর title print করা হয়।

> **Important:** `fetch()` সাধারণত HTTP 404 বা 500 পেলেই reject করে না। তাই `response.ok` check করা জরুরি।

---

## Problem 06 — Handle API Errors

- **Problem:** API request-এর network error এবং HTTP error handle করো।

### Solution
```js
async function fetchUsers() {
  try {
    const response = await fetch(
      "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const users = await response.json();

    return users;
  } catch (error) {
    console.error("Request Failed:", error.message);
    return [];
  }
}

fetchUsers().then(users => {
  console.log(users);
});
```

### Explanation
- HTTP error হলে নিজে throw করা হচ্ছে।
- Network error হলে `catch` execute হবে।
- Error হলে empty array return করা হচ্ছে।

> **Note:** Empty array return করলে caller-কে বুঝতে হবে এটি error-এর কারণে এসেছে কি না। বড় application-এ error আলাদাভাবে propagate করা ভালো।

---

## Problem 07 — Fetch a Single User

- **Problem:** API থেকে নির্দিষ্ট ID-এর user fetch করো।
- **API:** `https://jsonplaceholder.typicode.com/users/1`

### Solution
```js
async function getUserById(id) {
  try {
    const response = await fetch(
      `[https://jsonplaceholder.typicode.com/users/$](https://jsonplaceholder.typicode.com/users/$){id}`
    );

    if (!response.ok) {
      throw new Error("User Not Found");
    }

    const user = await response.json();

    return user;
  } catch (error) {
    console.log(error.message);
    return null;
  }
}

getUserById(1).then(user => {
  if (user) {
    console.log(user.name);
  }
});
```

### Output
```text
Leanne Graham
```

### Explanation
Dynamic URL তৈরি করতে template literal ব্যবহার করা হয়েছে। API result থেকে user-এর name নেওয়া হচ্ছে।

---

## Problem 08 — Fetch and Transform User Data

- **Problem:** API থেকে users fetch করে শুধু `id`, `name`, `email` নিয়ে নতুন array তৈরি করো।

### Solution
```js
async function getFormattedUsers() {
  try {
    const response = await fetch(
      "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"
    );

    if (!response.ok) {
      throw new Error("Unable to load users");
    }

    const users = await response.json();

    return users.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email
    }));
  } catch (error) {
    console.log(error.message);
    return [];
  }
}

getFormattedUsers().then(users => {
  console.log(users);
});
```

### Explanation
API থেকে অনেক property আসতে পারে। `map()` ব্যবহার করে প্রয়োজনীয় property-গুলো নিয়ে নতুন data structure তৈরি করা হচ্ছে।

---

## Problem 09 — Fetch Posts by User ID

- **Problem:** নির্দিষ্ট user-এর সব post fetch করো।
- **API:** `https://jsonplaceholder.typicode.com/posts?userId=1`

### Solution
```js
async function getPostsByUser(userId) {
  try {
    const response = await fetch(
      `[https://jsonplaceholder.typicode.com/posts?userId=$](https://jsonplaceholder.typicode.com/posts?userId=$){userId}`
    );

    if (!response.ok) {
      throw new Error("Unable to load posts");
    }

    const posts = await response.json();

    return posts;
  } catch (error) {
    console.log(error.message);
    return [];
  }
}

getPostsByUser(1).then(posts => {
  console.log(posts.length);
});
```

### Explanation
Query parameter দিয়ে API-কে filter করার নির্দেশ দেওয়া হচ্ছে। এই API-তে `userId=1` দিলে user 1-এর post পাওয়া যায়।

---

## Problem 10 — Fetch Multiple APIs in Parallel

- **Problem:** Users এবং Posts API একই সময়ে fetch করো।

### Solution
```js
async function getDashboardData() {
  try {
    const [usersResponse, postsResponse] = await Promise.all([
      fetch("[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"),
      fetch("[https://jsonplaceholder.typicode.com/posts](https://jsonplaceholder.typicode.com/posts)")
    ]);

    if (!usersResponse.ok || !postsResponse.ok) {
      throw new Error("Failed to load dashboard data");
    }

    const [users, posts] = await Promise.all([
      usersResponse.json(),
      postsResponse.json()
    ]);

    return {
      users,
      posts
    };
  } catch (error) {
    console.log(error.message);
    return null;
  }
}

getDashboardData().then(data => {
  if (data) {
    console.log(data.users.length);
    console.log(data.posts.length);
  }
});
```

### Explanation
`Promise.all()` একাধিক Promise একসঙ্গে wait করে। সবগুলো successful হলে result array return করে। যেকোনো একটি reject হলে `Promise.all()` reject হয়।

---

## Problem 11 — Fetch Multiple APIs Sequentially

- **Problem:** প্রথমে user fetch করো। এরপর তার ID ব্যবহার করে posts fetch করো।

### Solution
```js
async function getUserWithPosts(userId) {
  try {
    const userResponse = await fetch(
      `[https://jsonplaceholder.typicode.com/users/$](https://jsonplaceholder.typicode.com/users/$){userId}`
    );

    if (!userResponse.ok) {
      throw new Error("User not found");
    }

    const user = await userResponse.json();

    const postsResponse = await fetch(
      `[https://jsonplaceholder.typicode.com/posts?userId=$](https://jsonplaceholder.typicode.com/posts?userId=$){user.id}`
    );

    if (!postsResponse.ok) {
      throw new Error("Posts not found");
    }

    const posts = await postsResponse.json();

    return {
      user,
      posts
    };
  } catch (error) {
    console.log(error.message);
    return null;
  }
}

getUserWithPosts(1).then(data => {
  if (data) {
    console.log(data.user.name);
    console.log(data.posts.length);
  }
});
```

### Explanation
এখানে দ্বিতীয় API request প্রথম API result-এর ওপর depend করে। তাই প্রথম request complete হওয়ার পর দ্বিতীয় request করা হচ্ছে।

---

## Problem 12 — Handle Multiple Requests with Promise.allSettled

- **Problem:** তিনটি API request চালাও। কোনো একটি fail করলেও successful result-গুলো handle করো।

### Solution
```js
async function getMultipleResources() {
  const urls = [
    "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)",
    "[https://jsonplaceholder.typicode.com/posts](https://jsonplaceholder.typicode.com/posts)",
    "[https://jsonplaceholder.typicode.com/comments](https://jsonplaceholder.typicode.com/comments)"
  ];

  const results = await Promise.allSettled(
    urls.map(url => fetch(url))
  );

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`Request ${index + 1}: Success`);
    } else {
      console.log(`Request ${index + 1}: Failed`);
    }
  });
}

getMultipleResources();
```

### Explanation
`Promise.allSettled()` সব Promise settle হওয়া পর্যন্ত অপেক্ষা করে। প্রতিটি result-এর `status` পাওয়া যায়: `fulfilled` অথবা `rejected`।

> **Important:** এখানে `fulfilled` মানে `fetch()` response পেয়েছে। HTTP 404 বা 500 হলে `fetch` Promise fulfilled হতে পারে। HTTP status-ও check করতে হবে।

---

## Problem 13 — Create a Retry Function

- **Problem:** কোনো asynchronous operation fail হলে সর্বোচ্চ 3 বার retry করার function তৈরি করো।

### Solution
```js
async function retryOperation(operation, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (attempt === retries) {
        throw error;
      }

      console.log(`Retrying... Attempt ${attempt + 1}`);
    }
  }
}

async function unstableTask() {
  const success = Math.random() > 0.5;

  if (!success) {
    throw new Error("Temporary Failure");
  }

  return "Task Completed";
}

retryOperation(unstableTask, 3)
  .then(result => console.log(result))
  .catch(error => console.log(error.message));
```

### Explanation
- Operation successful হলে result return হয়।
- Error হলে next attempt চালানো হয়।
- শেষ attempt-ও fail হলে error throw হয়।

> **Note:** এটি simple retry example। Production application-এ retry delay, exponential backoff এবং কোন error retry করা উচিত তা বিবেচনা করতে হয়।

---

## Problem 14 — Implement Loading State

- **Problem:** API data load হওয়ার সময় loading message দেখাও। Data load হলে message সরিয়ে users দেখাও।

### HTML
```html
<p id="loading">Loading users...</p>
<ul id="userList"></ul>
<p id="error"></p>
```

### JavaScript
```js
async function displayUsers() {
  const loading = document.getElementById("loading");
  const userList = document.getElementById("userList");
  const errorElement = document.getElementById("error");

  loading.style.display = "block";
  userList.innerHTML = "";
  errorElement.textContent = "";

  try {
    const response = await fetch(
      "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"
    );

    if (!response.ok) {
      throw new Error("Failed to load users");
    }

    const users = await response.json();

    users.forEach(user => {
      const li = document.createElement("li");
      li.textContent = user.name;

      userList.appendChild(li);
    });
  } catch (error) {
    errorElement.textContent = error.message;
  } finally {
    loading.style.display = "none";
  }
}

displayUsers();
```

### Explanation
- Request শুরু হলে loading দেখানো হয়।
- Data পাওয়া গেলে list render হয়।
- Error হলে error message দেখানো হয়।
- `finally` success বা failure—দুই ক্ষেত্রেই execute হয়।

---

## Problem 15 — Search API with Debouncing

- **Problem:** Search input-এর প্রতিটি keystroke-এ API call না করে user কিছুক্ষণ typing বন্ধ করলে API call করো। এটাকে **Debouncing** বলে।

### HTML
```html
<input id="searchInput" type="text" placeholder="Search posts..." />

<ul id="results"></ul>
<p id="error"></p>
```

### JavaScript
```js
const searchInput = document.getElementById("searchInput");
const results = document.getElementById("results");
const errorElement = document.getElementById("error");

let timer;

function debounceSearch() {
  clearTimeout(timer);

  timer = setTimeout(() => {
    searchPosts(searchInput.value.trim());
  }, 500);
}

async function searchPosts(query) {
  results.innerHTML = "";
  errorElement.textContent = "";

  if (!query) {
    return;
  }

  try {
    const response = await fetch(
      `[https://jsonplaceholder.typicode.com/posts?q=$](https://jsonplaceholder.typicode.com/posts?q=$){encodeURIComponent(query)}`
    );

    if (!response.ok) {
      throw new Error("Search failed");
    }

    const posts = await response.json();

    posts.forEach(post => {
      const li = document.createElement("li");
      li.textContent = post.title;

      results.appendChild(li);
    });
  } catch (error) {
    errorElement.textContent = error.message;
  }
}

searchInput.addEventListener("input", debounceSearch);
```

### Explanation
- Input event হলে timer reset হয়।
- User 500ms typing বন্ধ রাখলে API request যায়।
- `encodeURIComponent()` query-কে URL-safe করে।
- API result list-এ render করা হয়।

> **Important:** Debouncing request frequency কমায়, কিন্তু আগের request cancel করে না। বড় application-এ `AbortController` ব্যবহার করা যেতে পারে।

---

## Async & API Practice Checklist

- [ ] Promise তৈরি করতে পারি
- [ ] `resolve()` এবং `reject()` বুঝি
- [ ] `.then()` ও `.catch()` ব্যবহার করতে পারি
- [ ] `async/await` লিখতে পারি
- [ ] `try...catch...finally` ব্যবহার করতে পারি
- [ ] Fetch API দিয়ে GET request করতে পারি
- [ ] `response.ok` এবং HTTP status check করতে পারি
- [ ] JSON response handle করতে পারি
- [ ] Sequential ও Parallel request-এর পার্থক্য বুঝি
- [ ] `Promise.all()` ব্যবহার করতে পারি
- [ ] `Promise.allSettled()` ব্যবহার করতে পারি
- [ ] API data transform করতে পারি
- [ ] Loading ও Error state implement করতে পারি
- [ ] Debouncing বুঝি

> **Practice Tip:** API problem-গুলো browser console-এ test করার পাশাপাশি HTML page-এ data render করে practice করো। এতে real frontend development-এর অভিজ্ঞতা হবে।

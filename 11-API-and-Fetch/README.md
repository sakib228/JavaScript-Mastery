<h1 align="left">🌐 JS-Master - API & Fetch</h1>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Level-Intermediate-green?style=for-the-badge" alt="Level">
  <img src="https://img.shields.io/badge/Format-Markdown%20Notes-success?style=for-the-badge" alt="Markdown Notes">
  <img src="https://img.shields.io/badge/Language-English%20%2B%20%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE-orange?style=for-the-badge" alt="English + বাংলা">
</p>

<p align="center">
  <b>A structured, practical guide to APIs, JSON, HTTP fundamentals, Fetch API, error handling, loading states, and external API integrations.</b>
</p>

---

## 📌 Overview

এই ডিরেক্টরিতে **API & Fetch** সংক্রান্ত সম্পূর্ণ নোট সংরক্ষিত আছে—API-এর মৌলিক ধারণা ও JSON থেকে শুরু করে HTTP methods/status codes, `fetch()`, `GET`/`POST` requests, `response.ok` error handling, loading states, sequential vs. parallel requests, CORS এবং প্র্যাকটিক্যাল **External API User Explorer** প্রজেক্ট পর্যন্ত। নোটটি এমনভাবে সাজানো হয়েছে যাতে সহজে প্রতিটি কনসেপ্ট বোঝা যায় এবং প্রজেক্ট বা ইন্টারভিউ প্রস্তুতির সময় দ্রুত রেফারেন্স হিসেবে ব্যবহার করা যায়।

---

## 🗂️ What's Inside the Notes?

| Section | Topic | Key Highlights |
| :--- | :--- | :--- |
| **01** | **Introduction to API** | API কী, কেন ব্যবহার হয়, request-response cycle ও বাস্তব উদাহরণ |
| **02** | **JSON** | JSON data types, `JSON.stringify()`, `JSON.parse()` এবং JS Object বনাম JSON |
| **03** | **HTTP Fundamentals** | HTTP/HTTPS, methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), status codes, headers ও body |
| **04** | **Fetch API** | `fetch()` syntax, execution flow এবং `Response` object (`status`, `ok`, `json()`) |
| **05** | **GET Request** | `GET` দিয়ে data আনা, `async`/`await` ব্যবহার ও DOM-এ user list render |
| **06** | **POST Request** | `Content-Type: application/json` ও `JSON.stringify()` দিয়ে server-এ data পাঠানো |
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
- **03** অংশে HTTP methods ও status code category (`2xx`, `4xx`, `5xx`) মুখস্থ না করে প্রতিটি কোডের মূল অর্থ বুঝে নিন।

### 2. Master Fetch, CRUD & Resilience (04 – 08)
- `fetch()` যে শুধু network failure-এ reject করে (404 বা 500-এ নয়)—এই নিয়মটি মাথায় রেখে **07**-এর `response.ok` প্যাটার্ন অনুশীলন করুন।
- **08**-এর মতো Loading, Empty, Success ও Error state আলাদা করে হ্যান্ডেল করার অভ্যাস গড়ে তুলুন।

### 3. Optimize Requests & External Integrations (09 – 10)
- Dependent data-র জন্য **Sequential** এবং independent data-র জন্য **`Promise.all()`** ব্যবহার করে পার্থক্য যাচাই করুন।
- **CORS** error দেখলে frontend থেকে bypass করার চেষ্টা না করে origin, proxy বা server configuration যাচাই করুন।

### 4. Build, Audit & Revise (11 – 15)
- **11** নম্বর সেকশনের **External API User Explorer** প্রজেক্টটি রান করে search ও reload ফ্লো পরীক্ষা করুন।
- **12** নম্বর সেকশনের **Common Mistakes** দিয়ে নিজের পুরনো fetch কোড অডিট করুন।
- **14** ও **13** নম্বর সেকশনের প্রবলেম ও প্রশ্নোত্তর শেষ করে **15** নম্বর সেকশনের **Revision Checklist** মিলিয়ে নিন।

---

## 📁 Suggested Folder Structure

```text
Phase-07-API-and-Fetch/
├── README.md
├── notes.md
└── project-user-explorer/
    ├── index.html
    └── script.js
```

---

## 🧭 Navigation

- **Previous Phase:** Phase 06 — Asynchronous JavaScript
- **Current Phase:** Phase 07 — API & Fetch
- **Next Phase:** Phase 08 — Advanced API Handling & Browser Storage

<p align="center">
  <b>Keep Practicing • Keep Building • Keep Pushing to GitHub 🚀</b>
</p>

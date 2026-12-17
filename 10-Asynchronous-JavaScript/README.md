<h1 align="center">⚡ JS-Master — Phase 06: Asynchronous JavaScript</h1>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Phase-06-blue?style=for-the-badge" alt="Phase 06">
  <img src="https://img.shields.io/badge/Format-Markdown%20Notes-success?style=for-the-badge" alt="Markdown Notes">
  <img src="https://img.shields.io/badge/Language-English%20%2B%20%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE-orange?style=for-the-badge" alt="English + বাংলা">
</p>

<p align="center">
  <b>A structured, practical guide to Callbacks, Promises, Async/Await, and the JavaScript Event Loop.</b>
</p>

---

## 📌 Overview

এই ডিরেক্টরিতে **Asynchronous JavaScript** সংক্রান্ত সম্পূর্ণ নোট সংরক্ষিত আছে—বেসিক ধারণা থেকে শুরু করে Promises, `async`/`await`, Event Loop এবং প্র্যাকটিক্যাল API fetch প্রজেক্ট পর্যন্ত। নোটটি এমনভাবে সাজানো হয়েছে যাতে শিক্ষার্থীরা সহজেই প্রতিটি কনসেপ্ট বুঝতে পারেন এবং ইন্টারভিউ বা প্রজেক্টের কাজে দ্রুত রেফারেন্স হিসেবে ব্যবহার করতে পারেন।

---

## 🗂️ What's Inside the Notes?

| Section | Topic | Key Highlights |
| :--- | :--- | :--- |
| **01** | **Introduction to Async JS** | Synchronous বনাম Asynchronous JavaScript, execution flow ও বাস্তব উদাহরণ |
| **02** | **Callback Functions** | Callback কী, কীভাবে কাজ করে, এবং synchronous বনাম asynchronous callback |
| **03** | **Callback Hell** | Nested callback-এর সমস্যাগুলো, উদাহরণ ও সমাধানের উপায় |
| **04** | **Promises** | Promise কী, ৩টি state (`Pending`, `Fulfilled`, `Rejected`), `resolve()` ও `reject()` |
| **05** | **Promise Methods** | `then()`, `catch()`, `finally()`, chaining, `Promise.all()`, `race()`, `allSettled()`, `any()` |
| **06** | **Async and Await** | `async`/`await` syntax, execution flow এবং `try...catch` দিয়ে error handling |
| **07** | **JavaScript Event Loop** | Call Stack, Web APIs, Task Queue, Microtask Queue ও execution order বিশ্লেষণ |
| **08** | **Practice Project** | **User Data Loader** (HTML + JS) — API fetch, loading state ও error handling |
| **09** | **Common Mistakes** | সাধারণ ভুলগুলো (যেমন `return` বা `await` ভুলে যাওয়া, `response.ok` চেক না করা) ও সমাধান |
| **10** | **Interview Questions** | Beginner, Intermediate ও Advanced লেভেলের ২০টি গুরুত্বপূর্ণ প্রশ্নোত্তর |
| **11** | **Practice Problems** | ধাপে ধাপে অনুশীলনের জন্য ৩০টি কোডিং প্রবলেম |
| **12** | **Revision Checklist** | পরবর্তী ধাপে যাওয়ার আগে Self-Check তালিকা |

---

## 📖 How to Read & Study This Note Effectively

### 1. Build the Core Mental Model (01 – 03)
- প্রথমে **01** থেকে বুঝে নিন কেন JavaScript-এ asynchronous programming প্রয়োজন।
- **02** ও **03** অংশে Callback কীভাবে কাজ করে এবং কেন nested callback (**Callback Hell**) সমস্যা তৈরি করে তা কোড চালিয়ে দেখুন।

### 2. Master Promises & Async/Await (04 – 06)
- Promise-এর ৩টি state এবং `then()` / `catch()` / `finally()` chaining ভালোভাবে অনুশীলন করুন।
- `Promise.all()`, `Promise.race()`, `Promise.allSettled()`, এবং `Promise.any()`-এর পার্থক্য টেবিলটি মনে রাখুন।
- `async`/`await` এবং `try...catch` ব্যবহার করে আগের Promise কোডগুলো নিজে রূপান্তর করার চেষ্টা করুন।

### 3. Understand How JS Actually Runs (07)
- **Event Loop**, **Microtask Queue** (Promises) এবং **Task Queue** (`setTimeout`) কীভাবে একসাথে কাজ করে তা মনোযোগ দিয়ে পড়ুন।
- `07.07`-এর মতো mixed output prediction উদাহরণগুলো না দেখে সমাধান করার চেষ্টা করুন।

### 4. Build, Debug & Revise (08 – 12)
- **08** নম্বর সেকশনের **User Data Loader** প্রজেক্টটি নিজে HTML ও JS ফাইল তৈরি করে রান করুন এবং API error হলে কী ঘটে তা টেস্ট করুন।
- **09** নম্বর সেকশনের **Common Mistakes** দেখে নিন।
- **11** নম্বর সেকশনের **Practice Problems** সমাধান করুন এবং **10** নম্বর সেকশনের **Interview Questions** দিয়ে নিজেকে যাচাই করুন।
- শেষে **12** নম্বর সেকশনের **Revision Checklist** মিলিয়ে নিশ্চিত হোন যে সব টপিক পরিষ্কার।

---

## 🧭 Navigation

- **Previous Phase:** Phase 05 — JavaScript Events
- **Current Phase:** Phase 06 — Asynchronous JavaScript
- **Next Phase:** Phase 07 — Fetch API, JSON & HTTP Requests

<p align="center">
  <b>Keep Practicing • Keep Building • Keep Pushing to GitHub 🚀</b>
</p>

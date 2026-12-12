<h1 align="center">🌐 Phase 04 — DOM & Browser JavaScript</h1>
<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-DOM-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Phase-04-blue?style=for-the-badge" alt="Phase 04">
  <img src="https://img.shields.io/badge/Level-Beginner%20to%20Intermediate-green?style=for-the-badge" alt="Level">
</p>
<p align="center">
  <b>Learn how JavaScript interacts with HTML elements, traverses the DOM tree, and updates webpage content dynamically.</b>
</p>

---

## Overview

The **Document Object Model (DOM)** represents an HTML document as a tree of objects so JavaScript can read, update, create, and remove elements in the browser. This phase covers core selection methods, content and attribute manipulation, CSS class management, DOM traversal, collection differences, a dynamic To-Do List project, interview questions, and practice problems.

---

## Topics Covered

| # | Topic | Key Concepts & Methods |
| :--- | :--- | :--- |
| 01 | **Introduction to DOM** | DOM definition, DOM tree, node types, parent/child/sibling terms, browser rendering flow |
| 02 | **Selecting HTML Elements** | `getElementById()`, `getElementsByClassName()`, `getElementsByTagName()`, `querySelector()`, `querySelectorAll()` |
| 03 | **Reading and Updating Content** | `innerText`, `textContent`, `innerHTML`, `value`, and safe content handling |
| 04 | **Working with HTML Attributes** | `getAttribute()`, `setAttribute()` |
| 05 | **Working with CSS Classes** | `classList`, `add()`, `remove()`, `toggle()`, `contains()`, `replace()` |
| 06 | **Creating and Removing Elements** | `createElement()`, `appendChild()`, `append()`, `remove()`, `removeChild()` |
| 07 | **Parent and Child Elements** | `parentElement`, `children`, `firstElementChild`, `lastElementChild`, `nextElementSibling`, `previousElementSibling`, element vs node navigation |
| 08 | **HTMLCollection vs NodeList** | Live vs static collections, `forEach()` support, array conversion (`Array.from()`, spread syntax) |
| 09 | **Complete DOM Practice Project** | Dynamic To-Do List with task creation, validation, and deletion |
| 10 | **Common DOM Mistakes** | Script loading (`defer`, `DOMContentLoaded`), wrong selectors, XSS risks, collection pitfalls |
| 11 | **Interview Questions** | Beginner, intermediate, and advanced DOM Q&A |
| 12 | **Practice Problems** | Beginner, intermediate, and advanced exercises plus 6 mini-project challenges |
| 13 | **Revision Checklist** | Core topics checklist before moving to Phase 05 |

---

## Mini Project Challenges

| Project | DOM Concepts Used |
| :--- | :--- |
| **Counter App** | `innerText`, `addEventListener()` |
| **Color Changer** | `style`, `classList` |
| **To-Do List** | `createElement()`, `appendChild()`, `remove()` |
| **Image Gallery** | `getAttribute()`, `setAttribute()` |
| **Dark Mode** | `classList.toggle()` |
| **Dynamic Student List** | `value`, `createElement()`, `appendChild()` |

---

## Learning & Revision Checklist

- [ ] Understand what the DOM is, how the DOM tree works, and how browsers parse HTML into DOM nodes.
- [ ] Select single and multiple elements using ID, class, tag, and CSS selectors.
- [ ] Read and update rendered text, all descendant text, HTML markup, and form input values safely.
- [ ] Inspect and modify HTML attributes with `getAttribute()` and `setAttribute()`.
- [ ] Manage styles cleanly using `classList` (`add`, `remove`, `toggle`, `contains`).
- [ ] Create new elements, append them to parent containers, and remove elements from the DOM.
- [ ] Navigate parent, child, and sibling relationships without confusing element and node properties.
- [ ] Distinguish live `HTMLCollection` from live/static `NodeList` and convert them to arrays when needed.
- [ ] Build the **Dynamic To-Do List** project and review common mistakes and interview questions.

---

- **Previous Phase:** Phase 03 — JavaScript Strings & ES6+
- **Next Phase:** Phase 05 — DOM Events & Event Handling
- [⬅ Back to JavaScript Mastery](../README.md)

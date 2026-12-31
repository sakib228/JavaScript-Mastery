# Student Management System

## Project Overview

A small student record app with a dark dashboard design, built with HTML, CSS and Vanilla JavaScript. Records are saved in the browser with `localStorage`. It is part of my JavaScript Mastery practice projects.

## Features

- Add, view, edit and delete students
- Search by name or student ID
- Automatic grade from marks
- Total student count
- Required field and marks range checks
- No duplicate student IDs
- Confirmation before deleting
- Responsive layout

## Technologies Used

- HTML5
- CSS3 (Grid, Flexbox, media queries)
- JavaScript

## JavaScript Concepts Practiced

- Arrays of objects
- `find()`, `filter()`, `map()` and `push()`
- Functions and `if` / `else` conditions
- DOM manipulation
- Form and button event listeners
- `localStorage` with `JSON.stringify` and `JSON.parse`

## CRUD Operations Explanation

| Operation | Meaning | How it works here |
| --- | --- | --- |
| Create | Add a new record | `addStudent()` pushes an object into the array |
| Read | Show records | `renderStudents()` builds the table from the array |
| Update | Change a record | `updateStudent()` uses `map()` to replace one object |
| Delete | Remove a record | `deleteStudent()` uses `filter()` after a confirmation |

After every change, the array is saved to `localStorage` and the table is drawn again.

## Grading Scale

| Marks | Grade | Marks | Grade |
| --- | --- | --- | --- |
| 80 - 100 | A+ | 55 - below 60 | B- |
| 75 - below 80 | A | 50 - below 55 | C+ |
| 70 - below 75 | A- | 45 - below 50 | C |
| 65 - below 70 | B+ | 40 - below 45 | D |
| 60 - below 65 | B | below 40 | F |

## How to Run the Project

1. Download or clone this repository.
2. Open the `05-Student-Management-System` folder.
3. Open `index.html` in your browser.

## Folder Structure

```
05-Student-Management-System/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Author

**Md. Sakib Hossain**

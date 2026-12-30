# JavaScript Quiz Application

## Project Overview

A ten-question JavaScript quiz with a dark theme, built with HTML, CSS and Vanilla JavaScript. It is part of my JavaScript Mastery practice projects.

## Features

- One question at a time with four options
- Selected answer is highlighted
- Cannot continue without choosing an answer
- Question number and progress bar
- Final score and percentage
- Summary of correct and wrong answers
- Restart button
- Responsive design

## Technologies Used

- HTML5
- CSS3
- JavaScript

## JavaScript Concepts Practiced

- Arrays of objects
- Variables to keep track of state
- Functions
- `if` / `else` conditions and the ternary operator
- `forEach()` and `push()`
- DOM manipulation
- Event listeners

## How the Quiz Logic Works

1. Each question is an object with `question`, `options` and `answer` (the index of the correct option).
2. `showQuestion()` displays the question at `currentQuestion`.
3. Clicking an option saves its index in `selectedOption`.
4. `nextQuestion()` checks that something is selected, saves it, and adds 1 to `score` if it matches `answer`.
5. After the last question, `showResult()` calculates `score / total * 100` and builds the summary.
6. `restartQuiz()` resets the variables and starts again.

To add a question, add another object to the `questions` array.

## How to Run the Project

1. Download or clone this repository.
2. Open the `06-Quiz-Application` folder.
3. Open `index.html` in your browser.

## Folder Structure

```
06-Quiz-Application/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Author

**Md. Sakib Hossain**

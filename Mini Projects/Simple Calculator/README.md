# Simple Calculator

A clean, responsive calculator with a dark theme, built with HTML, CSS and Vanilla JavaScript. I made it to practise DOM manipulation, functions, events and operators.

## Features

- Addition, subtraction, multiplication and division
- Decimal numbers
- Chained calculations, solved left to right (`2 + 3 × 4 = 20`)
- AC (clear all) and DEL (delete last digit) buttons
- Friendly message when dividing by zero
- Keyboard support
- Responsive dark UI with subtle neon accents
- No `eval()` and no libraries

## Technologies

- HTML5
- CSS3 (Grid, Flexbox, custom properties, media queries)
- JavaScript

## Keyboard Controls

| Key | Action |
| --- | --- |
| `0` - `9` | Enter a number |
| `.` | Decimal point |
| `+` `-` `*` `/` | Choose an operator |
| `Enter` or `=` | Show the result |
| `Backspace` | Delete last digit |
| `Esc` | Clear all |

## How to Run

1. Download or clone this repository.
2. Open the `01-Simple-Calculator` folder.
3. Open `index.html` in your browser.

## Folder Structure

```
01-Simple-Calculator/
├── index.html
├── style.css
├── script.js
└── README.md
```

## What I Learned

- Selecting elements and updating text with the DOM
- Handling `click` and `keydown` events
- Splitting logic into small functions
- Keeping track of state with variables
- Using `data-*` attributes to read button values
- Handling edge cases such as division by zero
- Why `0.1 + 0.2` is not exactly `0.3` in JavaScript, and how to round it

## Possible Improvements

- Percentage and plus/minus buttons
- Calculation history
- Light theme toggle

## Author

**Md. Sakib Hossain**

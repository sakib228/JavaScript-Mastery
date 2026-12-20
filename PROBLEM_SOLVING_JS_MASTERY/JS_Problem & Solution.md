# 🧠 JavaScript Problem Solving

> **Level:** Beginner → Intermediate  
> **Language:** JavaScript  
> **Goal:** Build Logical Thinking, Problem Solving & Coding Skills

---

## 📚 Table of Contents

- [01. Basic Logic Problems](#01-basic-logic-problems)
  - [Problem 01: Print Numbers 1 to 10](#problem-01-print-numbers-1-to-10)
  - [Problem 02: Sum of Numbers](#problem-02-sum-of-numbers)
  - [Problem 03: Even or Odd](#problem-03-even-or-odd)
  - [Problem 04: Find the Largest Number](#problem-04-find-the-largest-number)
  - [Problem 05: Swap Two Variables](#problem-05-swap-two-variables)
  - [Problem 06: Reverse a String](#problem-06-reverse-a-string)
  - [Problem 07: Check Palindrome](#problem-07-check-palindrome)
  - [Problem 08: Count Vowels](#problem-08-count-vowels)
  - [Problem 09: Factorial](#problem-09-factorial)
  - [Problem 10: Fibonacci Series](#problem-10-fibonacci-series)
  - [Problem 11: Find Maximum in an Array](#problem-11-find-maximum-in-an-array)
  - [Problem 12: Remove Duplicate Values](#problem-12-remove-duplicate-values)

- [02. Number Problems](#02-number-problems)
  - [Problem 13: Positive, Negative or Zero](#problem-13-positive-negative-or-zero)
  - [Problem 14: Check Prime Number](#problem-14-check-prime-number)
  - [Problem 15: Print Prime Numbers](#problem-15-print-prime-numbers)
  - [Problem 16: Reverse a Number](#problem-16-reverse-a-number)
  - [Problem 17: Sum of Digits](#problem-17-sum-of-digits)
  - [Problem 18: Count Digits](#problem-18-count-digits)
  - [Problem 19: Armstrong Number](#problem-19-armstrong-number)
  - [Problem 20: Find GCD](#problem-20-find-gcd)
  - [Problem 21: Find LCM](#problem-21-find-lcm)
  - [Problem 22: Check Perfect Number](#problem-22-check-perfect-number)
  - [Problem 23: Decimal to Binary](#problem-23-decimal-to-binary)
  - [Problem 24: Find Power Without Math.pow()](#problem-24-find-power-without-mathpow)

- [03. Revision Checklist](#03-revision-checklist)
- [04. Keep Practicing](#04-keep-practicing)

---

# 01. Basic Logic Problems

## Problem 01: Print Numbers 1 to 10

### Problem

Print numbers from 1 to 10 using a loop.

### Solution

```javascript
for (let i = 1; i <= 10; i++) {
    console.log(i);
}
```

### Output

```text
1
2
3
4
5
6
7
8
9
10
```

### Explanation

- `i = 1` থেকে loop শুরু।
- `i <= 10` পর্যন্ত চলবে।
- প্রতিবার `i++` দিয়ে ১ বাড়বে।

---

## Problem 02: Sum of Numbers

### Problem

Calculate the sum of numbers from 1 to 10.

### Solution

```javascript
let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;
}

console.log(sum);
```

### Output

```text
55
```

### Explanation

```text
sum = 0
sum = 0 + 1 = 1
sum = 1 + 2 = 3
sum = 3 + 3 = 6
...
sum = 55
```

---

## Problem 03: Even or Odd

### Problem

Check whether a number is even or odd.

### Solution

```javascript
const number = 7;

if (number % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}
```

### Output

```text
Odd
```

### Explanation

`%` হলো Modulus Operator। এটি ভাগশেষ return করে।

```javascript
8 % 2 === 0; // true
7 % 2 === 0; // false
```

---

## Problem 04: Find the Largest Number

### Problem

Find the largest among three numbers.

### Solution

```javascript
const a = 25;
const b = 70;
const c = 45;

if (a >= b && a >= c) {
    console.log(a);
} else if (b >= a && b >= c) {
    console.log(b);
} else {
    console.log(c);
}
```

### Output

```text
70
```

### Explanation

- `&&` মানে AND operator।
- দুইটি condition true হলে overall condition true।
- যে number সবগুলোর চেয়ে বড়, সেটি print হবে।


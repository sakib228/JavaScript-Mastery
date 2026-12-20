# 🧠 JavaScript Problem Solving
📍Basic_Number_Fundamentals_Operators📍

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

---

## Problem 05: Swap Two Variables

### Problem

Swap the values of two variables.

### Solution 1: Using a Temporary Variable

```javascript
let a = 10;
let b = 20;

let temp = a;

a = b;
b = temp;

console.log(a);
console.log(b);
```

### Output

```text
20
10
```

### Solution 2: Using Array Destructuring

```javascript
let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a, b);
```

### Output

```text
20 10
```

---

## Problem 06: Reverse a String

### Problem

Reverse a string without using a built-in reverse method.

### Solution

```javascript
const text = "hello";
let reversed = "";

for (let i = text.length - 1; i >= 0; i--) {
    reversed += text[i];
}

console.log(reversed);
```

### Output

```text
olleh
```

### Explanation

String-এর শেষ index থেকে প্রথম index পর্যন্ত loop চালানো হয়েছে।

---

## Problem 07: Check Palindrome

### Problem

Check whether a string reads the same forward and backward.

### Solution

```javascript
const text = "madam";

let reversed = "";

for (let i = text.length - 1; i >= 0; i--) {
    reversed += text[i];
}

if (text === reversed) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}
```

### Output

```text
Palindrome
```

### Examples

```text
madam → Palindrome
level → Palindrome
hello → Not Palindrome
```

---

## Problem 08: Count Vowels

### Problem

Count vowels in a string.

### Solution

```javascript
const text = "javascript";
let count = 0;

for (let i = 0; i < text.length; i++) {
    const char = text[i].toLowerCase();

    if (
        char === "a" ||
        char === "e" ||
        char === "i" ||
        char === "o" ||
        char === "u"
    ) {
        count++;
    }
}

console.log(count);
```

### Output

```text
3
```

### Explanation

`javascript`-এ vowel হলো `a`, `a`, `i` — মোট ৩টি।

---

## Problem 09: Factorial

### Problem

Find the factorial of a number.

### Formula

```text
5! = 5 × 4 × 3 × 2 × 1 = 120
```

### Solution

```javascript
const number = 5;
let factorial = 1;

for (let i = 1; i <= number; i++) {
    factorial *= i;
}

console.log(factorial);
```

### Output

```text
120
```

### Important

`0! = 1`

---

## Problem 10: Fibonacci Series

### Problem

Print the first 10 Fibonacci numbers.

### Solution

```javascript
let a = 0;
let b = 1;

for (let i = 0; i < 10; i++) {
    console.log(a);

    const next = a + b;

    a = b;
    b = next;
}
```

### Output

```text
0
1
1
2
3
5
8
13
21
34
```

### Explanation

প্রতিটি নতুন number আগের দুইটি number-এর যোগফল।

---

## Problem 11: Find Maximum in an Array

### Problem

Find the largest number in an array without using `Math.max()`.

### Solution

```javascript
const numbers = [10, 25, 7, 80, 45];

let max = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
}

console.log(max);
```

### Output

```text
80
```

### Explanation

- প্রথম element-কে initial maximum ধরা হয়েছে।
- প্রতিটি element-এর সঙ্গে compare করা হয়েছে।
- বড় value পাওয়া গেলে `max` update হয়েছে।

---

## Problem 12: Remove Duplicate Values

### Problem

Remove duplicate numbers from an array.

### Solution 1: Using Loop and includes()

```javascript
const numbers = [1, 2, 2, 3, 4, 4, 5];

const uniqueNumbers = [];

for (let i = 0; i < numbers.length; i++) {
    if (!uniqueNumbers.includes(numbers[i])) {
        uniqueNumbers.push(numbers[i]);
    }
}

console.log(uniqueNumbers);
```

### Output

```javascript
[1, 2, 3, 4, 5]
```

### Solution 2: Using Set

```javascript
const numbers = [1, 2, 2, 3, 4, 4, 5];

const uniqueNumbers = [...new Set(numbers)];

console.log(uniqueNumbers);
```

### Output

```javascript
[1, 2, 3, 4, 5]
```

---

# 02. Number Problems

## Problem 13: Positive, Negative or Zero

### Problem

Determine whether a number is positive, negative or zero.

### Solution

```javascript
const number = -5;

if (number > 0) {
    console.log("Positive");
} else if (number < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}
```

### Output

```text
Negative
```

---

## Problem 14: Check Prime Number

### Problem

Check whether a number is prime.

### Definition

Prime number হলো ১-এর চেয়ে বড় এমন number, যার divisor শুধু ১ এবং নিজে।

### Solution

```javascript
const number = 7;
let isPrime = true;

if (number <= 1) {
    isPrime = false;
} else {
    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }
}

console.log(isPrime ? "Prime" : "Not Prime");
```

### Output

```text
Prime
```


### Explanation

`Math.sqrt(number)` পর্যন্ত divisor check করলেই যথেষ্ট।

---

## Problem 15: Print Prime Numbers

### Problem

Print all prime numbers from 1 to 20.

### Solution

```javascript
for (let number = 2; number <= 20; number++) {
    let isPrime = true;

    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        console.log(number);
    }
}
```

### Output

```text
2
3
5
7
11
13
17
19
```

---

## Problem 16: Reverse a Number

### Problem

Reverse the digits of a number.

### Solution

```javascript
let number = 12345;
let reversed = 0;

while (number > 0) {
    const digit = number % 10;

    reversed = reversed * 10 + digit;

    number = Math.floor(number / 10);
}

console.log(reversed);
```

### Output

```text
54321
```

### Explanation

```text
12345 % 10 = 5
1234 % 10 = 4
123 % 10 = 3
12 % 10 = 2
1 % 10 = 1
```

প্রতিবার শেষ digit বের করে reversed number তৈরি করা হয়েছে।

---

## Problem 17: Sum of Digits

### Problem

Find the sum of digits of a number.

### Solution

```javascript
let number = 1234;
let sum = 0;

while (number > 0) {
    const digit = number % 10;

    sum += digit;

    number = Math.floor(number / 10);
}

console.log(sum);
```

### Output

```text
10
```

### Explanation

```text
1 + 2 + 3 + 4 = 10
```

---

## Problem 18: Count Digits

### Problem

Count the digits in a number.

### Solution 1: Using While Loop

```javascript
let number = 12345;
let count = 0;

while (number > 0) {
    number = Math.floor(number / 10);
    count++;
}

console.log(count);
```

### Output

```text
5
```

### Important Edge Case

Number `0`-এর digit count হলো 1।

Negative number হলে sign বাদ দিয়ে digit count করতে হবে।

### Solution 2: Using Math.abs() and toString()

```javascript
const number = -12345;

const count = Math.abs(number).toString().length;

console.log(count);
```

### Output

```text
5
```

---

## Problem 19: Armstrong Number

### Problem

Check whether a number is an Armstrong number.

### Definition

একটি number-এর প্রতিটি digit-কে মোট digit count-এর power-এ উন্নীত করে যোগ করলে original number পাওয়া গেলে সেটি Armstrong number।

### Example

```text
153 = 1³ + 5³ + 3³
153 = 1 + 125 + 27
153 = 153
```

### Solution

```javascript
const number = 153;

const digits = number.toString().split("");

const power = digits.length;

let sum = 0;

for (let i = 0; i < digits.length; i++) {
    sum += Number(digits[i]) ** power;
}

if (sum === number) {
    console.log("Armstrong Number");
} else {
    console.log("Not Armstrong Number");
}
```

### Output

```text
Armstrong Number
```

### Examples

```text
153  → Armstrong
370  → Armstrong
371  → Armstrong
9474 → Armstrong
123  → Not Armstrong
```

---

## Problem 20: Find GCD

### Problem

Find the Greatest Common Divisor of two numbers.

### Definition

GCD হলো দুইটি number-এর সবচেয়ে বড় common divisor।

### Solution: Euclidean Algorithm

```javascript
let a = 48;
let b = 18;

while (b !== 0) {
    const remainder = a % b;

    a = b;
    b = remainder;
}

console.log(a);
```

### Output

```text
6
```

### Explanation

```text
48 % 18 = 12
18 % 12 = 6
12 % 6 = 0

GCD = 6
```

---

## Problem 21: Find LCM

### Problem

Find the Least Common Multiple of two numbers.

### Formula

```text
LCM × GCD = a × b
```

### Solution

```javascript
let a = 12;
let b = 18;

const originalA = a;
const originalB = b;

while (b !== 0) {
    const remainder = a % b;

    a = b;
    b = remainder;
}

const gcd = a;

const lcm = (originalA * originalB) / gcd;

console.log(lcm);
```

### Output

```text
36
```

### Explanation

```text
GCD(12, 18) = 6

LCM = (12 × 18) / 6
LCM = 36
```

---

## Problem 22: Check Perfect Number

### Problem

Check whether a number is a perfect number.

### Definition

যে number-এর proper divisors-এর sum number-এর সমান, সেটি Perfect Number।

### Example

```text
6-এর proper divisors:
1, 2, 3

1 + 2 + 3 = 6
```

### Solution

```javascript
const number = 6;
let sum = 0;

for (let i = 1; i < number; i++) {
    if (number % i === 0) {
        sum += i;
    }
}

if (sum === number) {
    console.log("Perfect Number");
} else {
    console.log("Not Perfect Number");
}
```

### Output

```text
Perfect Number
```

### Examples

```text
6  → Perfect
28 → Perfect
12 → Not Perfect
```

---

## Problem 23: Decimal to Binary

### Problem

Convert a decimal number into binary without using `toString(2)`.

### Solution 1: Using While Loop

```javascript
let number = 10;
let binary = "";

while (number > 0) {
    const remainder = number % 2;

    binary = remainder + binary;

    number = Math.floor(number / 2);
}

console.log(binary);
```

### Output

```text
1010
```

### Explanation

```text
10 ÷ 2 → remainder 0
5 ÷ 2  → remainder 1
2 ÷ 2  → remainder 0
1 ÷ 2  → remainder 1

Binary = 1010
```

### Solution 2: Using toString()

```javascript
const number = 10;

console.log(number.toString(2));
```

### Output

```text
1010
```

---

## Problem 24: Find Power Without Math.pow()

### Problem

Calculate `2` to the power of `5` without using `Math.pow()` or `**`.

### Solution

```javascript
const base = 2;
const exponent = 5;

let result = 1;

for (let i = 1; i <= exponent; i++) {
    result *= base;
}

console.log(result);
```

### Output

```text
32
```

### Explanation

```text
1 × 2 = 2
2 × 2 = 4
4 × 2 = 8
8 × 2 = 16
16 × 2 = 32
```

---

# 03. Revision Checklist

Use this checklist to track your problem-solving progress.

- [ ] Loop Logic
- [ ] Sum of Numbers
- [ ] Even / Odd
- [ ] Largest Number
- [ ] Variable Swapping
- [ ] String Reversal
- [ ] Palindrome
- [ ] Vowel Counting
- [ ] Factorial
- [ ] Fibonacci
- [ ] Array Maximum
- [ ] Remove Duplicates
- [ ] Positive / Negative / Zero
- [ ] Prime Number
- [ ] Prime Number Series
- [ ] Reverse Number
- [ ] Sum of Digits
- [ ] Count Digits
- [ ] Armstrong Number
- [ ] GCD
- [ ] LCM
- [ ] Perfect Number
- [ ] Decimal to Binary
- [ ] Power Calculation

---

# 04. Keep Practicing

> **Understand the logic first → Write code yourself → Test edge cases → Compare with the solution.**

### Problem-Solving Strategy

1. Understand the problem.
2. Identify the input and expected output.
3. Break the problem into smaller steps.
4. Write the logic using pseudocode.
5. Implement the solution in JavaScript.
6. Test with different inputs.
7. Check edge cases.
8. Optimize your solution when possible.

### Final Reminder

**Consistency is the key to becoming a better programmer.**

Keep practicing every day and focus on understanding the logic rather than memorizing code.

---

**Happy Coding! 🚀**

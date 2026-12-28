# JavaScript Recursion — 15 Problems with Solutions

- **Level:** Beginner to Intermediate
- **Topic:** Recursion, Base Case, Recursive Case, Call Stack
- **Language:** JavaScript

## 📚 Table of Contents
1. [What is Recursion?](#what-is-recursion)
2. [Problem 01 — Print Numbers from 1 to N](#problem-01--print-numbers-from-1-to-n)
3. [Problem 02 — Print Numbers from N to 1](#problem-02--print-numbers-from-n-to-1)
4. [Problem 03 — Sum of First N Numbers](#problem-03--sum-of-first-n-numbers)
5. [Problem 04 — Factorial](#problem-04--factorial)
6. [Problem 05 — Power of a Number](#problem-05--power-of-a-number)
7. [Problem 06 — Fibonacci Number](#problem-06--fibonacci-number)
8. [Problem 07 — Sum of Array Elements](#problem-07--sum-of-array-elements)
9. [Problem 08 — Find Maximum in an Array](#problem-08--find-maximum-in-an-array)
10. [Problem 09 — Count Digits](#problem-09--count-digits)
11. [Problem 10 — Reverse a String](#problem-10--reverse-a-string)
12. [Problem 11 — Check Palindrome](#problem-11--check-palindrome)
13. [Problem 12 — Sum of Digits](#problem-12--sum-of-digits)
14. [Problem 13 — Count Occurrences](#problem-13--count-occurrences)
15. [Problem 14 — Flatten a Nested Array](#problem-14--flatten-a-nested-array)
16. [Problem 15 — Greatest Common Divisor (GCD)](#problem-15--greatest-common-divisor-gcd)
17. [Recursion Practice Checklist](#recursion-practice-checklist)

---

## What is Recursion?

**Recursion** হলো এমন একটি programming technique যেখানে একটি function নিজেকেই call করে ছোট problem solve করতে করতে final result বের করে।

প্রতিটি recursive function-এ সাধারণত দুটি গুরুত্বপূর্ণ অংশ থাকে:
- **Base Case:** যেখানে recursion বন্ধ হবে।
- **Recursive Case:** যেখানে function নিজেকে আবার call করবে।

### Basic Example
```js
function countDown(n) {
  if (n === 0) {
    return;
  }

  console.log(n);
  countDown(n - 1);
}

countDown(5);
```

### Output
```text
5
4
3
2
1
```

---

## Problem 01 — Print Numbers from 1 to N

- **Problem:** Recursion ব্যবহার করে 1 থেকে N পর্যন্ত সংখ্যা print করো।
- **Input:** `printNumbers(5);`
- **Output:** `1, 2, 3, 4, 5` (each on a new line)

### Solution
```js
function printNumbers(n) {
  if (n === 0) {
    return;
  }

  printNumbers(n - 1);
  console.log(n);
}

printNumbers(5);
```

### Explanation
প্রথমে function `n - 1` নিয়ে recursive call করে। সব call শেষ হয়ে ফিরে আসার সময় `console.log(n)` execute হয়। তাই output ছোট থেকে বড় হয়।

---

## Problem 02 — Print Numbers from N to 1

- **Problem:** Recursion ব্যবহার করে N থেকে 1 পর্যন্ত print করো।
- **Input:** `printReverse(5);`
- **Output:** `5, 4, 3, 2, 1` (each on a new line)

### Solution
```js
function printReverse(n) {
  if (n === 0) {
    return;
  }

  console.log(n);
  printReverse(n - 1);
}

printReverse(5);
```

### Explanation
Recursive call করার আগে `console.log()` execute হয়। তাই সংখ্যাগুলো descending order-এ print হয়।

---

## Problem 03 — Sum of First N Numbers

- **Problem:** 1 থেকে N পর্যন্ত সংখ্যার যোগফল recursion দিয়ে বের করো।
- **Input:** `sumNumbers(5);`
- **Output:** `15`

### Solution
```js
function sumNumbers(n) {
  if (n === 0) {
    return 0;
  }

  return n + sumNumbers(n - 1);
}

console.log(sumNumbers(5));
```

### Explanation
```text
sumNumbers(5)
= 5 + sumNumbers(4)
= 5 + 4 + sumNumbers(3)
= 5 + 4 + 3 + 2 + 1 + 0
= 15
```

---

## Problem 04 — Factorial

- **Problem:** একটি positive integer-এর factorial বের করো।
- **Formula:** `n! = n × (n - 1) × (n - 2) × ... × 1`
- **Input:** `factorial(5);`
- **Output:** `120`

### Solution
```js
function factorial(n) {
  if (n <= 1) {
    return 1;
  }

  return n * factorial(n - 1);
}

console.log(factorial(5));
```

### Explanation
```text
5! = 5 × 4 × 3 × 2 × 1
   = 120
```
> **Important:** `0! = 1`।

---

## Problem 05 — Power of a Number

- **Problem:** Recursion ব্যবহার করে base-এর exponent power বের করো।
- **Input:** `power(2, 4);`
- **Output:** `16`

### Solution
```js
function power(base, exponent) {
  if (exponent === 0) {
    return 1;
  }

  return base * power(base, exponent - 1);
}

console.log(power(2, 4));
```

### Explanation
```text
2^4 = 2 × 2 × 2 × 2
    = 16
```
এই solution non-negative integer exponent-এর জন্য।

---

## Problem 06 — Fibonacci Number

- **Problem:** Fibonacci sequence-এর N-th number recursion দিয়ে বের করো।
- **Sequence:** `0, 1, 1, 2, 3, 5, 8, 13...`
- **Input:** `fibonacci(6);`
- **Output:** `8`

### Solution
```js
function fibonacci(n) {
  if (n === 0) {
    return 0;
  }

  if (n === 1) {
    return 1;
  }

  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(6));
```

### Explanation
প্রতিটি Fibonacci number আগের দুটি number-এর যোগফল।  
> **Important:** এই basic recursive solution বড় `N`-এর জন্য slow। কারণ একই subproblem বারবার calculate হয়।

---

## Problem 07 — Sum of Array Elements

- **Problem:** Recursion ব্যবহার করে array-এর সব element-এর sum বের করো।
- **Input:** `sumArray([10, 20, 30, 40]);`
- **Output:** `100`

### Solution
```js
function sumArray(arr, index = 0) {
  if (index === arr.length) {
    return 0;
  }

  return arr[index] + sumArray(arr, index + 1);
}

console.log(sumArray([10, 20, 30, 40]));
```

### Explanation
প্রতিবার একটি element যোগ করে পরের index-এ recursive call করা হচ্ছে। Array শেষ হলে `0` return হয়।

---

## Problem 08 — Find Maximum in an Array

- **Problem:** Recursion ব্যবহার করে array-এর maximum value বের করো।
- **Input:** `findMax([12, 45, 7, 89, 23]);`
- **Output:** `89`

### Solution
```js
function findMax(arr, index = 0) {
  if (index === arr.length - 1) {
    return arr[index];
  }

  const maxOfRest = findMax(arr, index + 1);

  return Math.max(arr[index], maxOfRest);
}

console.log(findMax([12, 45, 7, 89, 23]));
```

### Explanation
শেষ element-কে base case হিসেবে return করা হয়। তারপর প্রতিটি recursive call বর্তমান element ও বাকি array-এর maximum compare করে।  
> **Note:** এই function-এর জন্য array empty হওয়া উচিত নয়।

---

## Problem 09 — Count Digits

- **Problem:** একটি integer-এর মোট digit সংখ্যা recursion দিয়ে বের করো।
- **Input:** `countDigits(12345);`
- **Output:** `5`

### Solution
```js
function countDigits(n) {
  n = Math.abs(n);

  if (n < 10) {
    return 1;
  }

  return 1 + countDigits(Math.floor(n / 10));
}

console.log(countDigits(12345));
```

### Explanation
প্রতিবার `Math.floor(n / 10)` দিয়ে শেষ digit বাদ দেওয়া হচ্ছে। এক digit বাকি থাকলে recursion থেমে যায়।

---

## Problem 10 — Reverse a String

- **Problem:** Recursion ব্যবহার করে একটি string reverse করো।
- **Input:** `reverseString("hello");`
- **Output:** `"olleh"`

### Solution
```js
function reverseString(str) {
  if (str.length <= 1) {
    return str;
  }

  return reverseString(str.slice(1)) + str[0];
}

console.log(reverseString("hello"));
```

### Explanation
প্রথম character বাদ দিয়ে বাকি string reverse করা হয়। তারপর বাদ দেওয়া character-টি শেষে যোগ করা হয়।

---

## Problem 11 — Check Palindrome

- **Problem:** একটি string palindrome কি না recursion দিয়ে check করো। Palindrome মানে সামনে ও পেছনে একই।
- **Input:** `isPalindrome("madam");`
- **Output:** `true`

### Solution
```js
function isPalindrome(str) {
  if (str.length <= 1) {
    return true;
  }

  if (str[0] !== str[str.length - 1]) {
    return false;
  }

  return isPalindrome(str.slice(1, -1));
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));
```

### Output
```text
true
false
```

### Explanation
প্রথম এবং শেষ character compare করা হয়। একই হলে মাঝের অংশ check করা হয়।

---

## Problem 12 — Sum of Digits

- **Problem:** একটি number-এর সব digit যোগ করো।
- **Input:** `sumDigits(1234);`
- **Output:** `10`

### Solution
```js
function sumDigits(n) {
  n = Math.abs(n);

  if (n === 0) {
    return 0;
  }

  return (n % 10) + sumDigits(Math.floor(n / 10));
}

console.log(sumDigits(1234));
```

### Explanation
```text
1234 -> 4 + 3 + 2 + 1 = 10
```
`n % 10` দিয়ে শেষ digit পাওয়া যায়।

---

## Problem 13 — Count Occurrences

- **Problem:** একটি array-তে নির্দিষ্ট value কতবার আছে recursion দিয়ে বের করো।
- **Input:** `countOccurrences([1, 2, 3, 2, 2, 4], 2);`
- **Output:** `3`

### Solution
```js
function countOccurrences(arr, target, index = 0) {
  if (index === arr.length) {
    return 0;
  }

  const count = arr[index] === target ? 1 : 0;

  return count + countOccurrences(arr, target, index + 1);
}

console.log(countOccurrences([1, 2, 3, 2, 2, 4], 2));
```

### Explanation
প্রতিটি element target-এর সঙ্গে compare করা হয়। Match হলে `1`, না হলে `0` যোগ হয়।

---

## Problem 14 — Flatten a Nested Array

- **Problem:** Nested array-কে single-level array-তে convert করো।
- **Input:** `flattenArray([1, [2, 3], [4, [5, 6]]]);`
- **Output:** `[1, 2, 3, 4, 5, 6]`

### Solution
```js
function flattenArray(arr) {
  let result = [];

  for (const item of arr) {
    if (Array.isArray(item)) {
      result = result.concat(flattenArray(item));
    } else {
      result.push(item);
    }
  }

  return result;
}

console.log(flattenArray([1, [2, 3], [4, [5, 6]]]));
```

### Explanation
- Element array হলে তার ভেতরে recursion চালানো হয়।
- Element array না হলে `result`-এ যোগ করা হয়। সব nested level শেষ হলে flattened array return হয়।

---

## Problem 15 — Greatest Common Divisor (GCD)

- **Problem:** দুটি positive integer-এর GCD recursion দিয়ে বের করো।
- **Input:** `gcd(48, 18);`
- **Output:** `6`

### Solution
```js
function gcd(a, b) {
  if (b === 0) {
    return a;
  }

  return gcd(b, a % b);
}

console.log(gcd(48, 18));
```

### Explanation
Euclidean Algorithm ব্যবহার করা হয়েছে।
```text
gcd(48, 18)
gcd(18, 12)
gcd(12, 6)
gcd(6, 0)
= 6
```

---

## Recursion Practice Checklist

- [ ] Base Case বুঝতে পারি
- [ ] Recursive Case লিখতে পারি
- [ ] Call Stack কীভাবে কাজ করে বুঝি
- [ ] Function call-এর return value trace করতে পারি
- [ ] Array ও String নিয়ে recursion করতে পারি
- [ ] Nested data handle করতে পারি
- [ ] Recursion-এর performance limitation বুঝি

> **Practice Tip:** Solution দেখার আগে problem নিজে solve করার চেষ্টা করো। এরপর code trace করে প্রতিটি recursive call-এর return value বুঝে নাও।

# Advanced JavaScript Arrays & Problem-Solving Patterns

## Table of Contents
- [1. Mutability vs Immutability](#1-mutability-vs-immutability)
- [2. Shallow Copy vs Deep Copy](#2-shallow-copy-vs-deep-copy)
- [3. `flat()` and `flatMap()`](#3-flat-and-flatmap)
- [4. Non-mutating Array Methods](#4-non-mutating-array-methods)
- [5. Array of Objects](#5-array-of-objects)
- [6. Frequency Counter Pattern](#6-frequency-counter-pattern)
- [7. Two Pointer Technique](#7-two-pointer-technique)
- [8. Sliding Window Technique](#8-sliding-window-technique)
- [9. Time Complexity of Array Methods](#9-time-complexity-of-array-methods)
- [10. Array Interview Problems](#10-array-interview-problems)

---

## 1. Mutability vs Immutability

JavaScript-এ array modify করলে original array পরিবর্তন হতে পারে।

```javascript
const numbers = [10, 20, 30];

numbers.push(40);

console.log(numbers);
// [10, 20, 30, 40]
```

### Immutable Approach
```javascript
const numbers = [10, 20, 30];

const updatedNumbers = [...numbers, 40];

console.log(numbers);
// [10, 20, 30]

console.log(updatedNumbers);
// [10, 20, 30, 40]
```

> **Note:** React-এ state update করার জন্য এই concept খুব গুরুত্বপূর্ণ।

---

## 2. Shallow Copy vs Deep Copy

```javascript
const original = [[1, 2], [3, 4]];

const copy = [...original];

copy[0][0] = 100;

console.log(original);
// [[100, 2], [3, 4]]
```

কারণ spread operator শুধু outer array copy করেছে। Inner arrays একই reference share করছে।

### Deep Copy-এর জন্য:
```javascript
const original = [[1, 2], [3, 4]];

const copy = structuredClone(original);

copy[0][0] = 100;

console.log(original);
// [[1, 2], [3, 4]]
```

---

## 3. `flat()` and `flatMap()`

Nested array flatten করার জন্য:

```javascript
const numbers = [1, [2, 3], [4, [5]]];

console.log(numbers.flat());
// [1, 2, 3, 4, [5]]

console.log(numbers.flat(2));
// [1, 2, 3, 4, 5]
```

---

## 4. Non-mutating Array Methods

Modern JavaScript-এ কিছু method original array পরিবর্তন না করে নতুন array return করে।

```javascript
const numbers = [30, 10, 20];

console.log(numbers.toSorted((a, b) => a - b));
// [10, 20, 30]

console.log(numbers);
// [30, 10, 20]
```

আরও আছে:
* `toReversed()`
* `toSpliced()`
* `with()`

> এগুলো modern JavaScript এবং React development-এ useful।

---

## 5. Array of Objects

Real-world development-এ এই topic খুবই গুরুত্বপূর্ণ।

```javascript
const students = [
  { name: "Sakib", score: 85 },
  { name: "Rahim", score: 70 },
  { name: "Nila", score: 95 }
];

const topStudent = students.find(
  student => student.score > 90
);

console.log(topStudent);
// { name: "Nila", score: 95 }
```

এখানে object array থেকে নির্দিষ্ট data search করা হচ্ছে।

---

## 6. Frequency Counter Pattern

কোনো value কতবার আছে তা count করা।

```javascript
const numbers = [1, 2, 2, 3, 3, 3];

const frequency = {};

for (const number of numbers) {
  frequency[number] = (frequency[number] || 0) + 1;
}

console.log(frequency);
// { 1: 1, 2: 2, 3: 3 }
```

> এটি coding problem solving-এ খুব useful।

---

## 7. Two Pointer Technique

Sorted array-তে দুইটি pointer ব্যবহার করে problem solve করা।

**Example:** দুটি সংখ্যার যোগফল target-এর সমান কি না।

```javascript
const numbers = [1, 2, 4, 6, 8];
const target = 10;

let left = 0;
let right = numbers.length - 1;

while (left < right) {
  const sum = numbers[left] + numbers[right];

  if (sum === target) {
    console.log(numbers[left], numbers[right]);
    break;
  } else if (sum < target) {
    left++;
  } else {
    right--;
  }
}
```

**Output:**
```text
2 8
```

---

## 8. Sliding Window Technique

Subarray বা consecutive elements নিয়ে problem solve করতে ব্যবহার হয়।

**Example:** তিনটি consecutive number-এর maximum sum।

```javascript
const numbers = [2, 1, 5, 1, 3, 2];
const windowSize = 3;

let windowSum = 0;

for (let i = 0; i < windowSize; i++) {
  windowSum += numbers[i];
}

let maxSum = windowSum;

for (let i = windowSize; i < numbers.length; i++) {
  windowSum += numbers[i];
  windowSum -= numbers[i - windowSize];

  maxSum = Math.max(maxSum, windowSum);
}

console.log(maxSum);
// 9
```

---

## 9. Time Complexity of Array Methods

Interview-এর জন্য জানতে হবে:

| Operation | সাধারণ Complexity |
| :--- | :--- |
| **Access by index** | $O(1)$ |
| **`push()`** | Amortized $O(1)$ |
| **`pop()`** | $O(1)$ |
| **`shift()`** | $O(n)$ |
| **`unshift()`** | $O(n)$ |
| **`includes()`** | $O(n)$ |
| **`indexOf()`** | $O(n)$ |
| **`map()`** | $O(n)$ |
| **`filter()`** | $O(n)$ |
| **`reduce()`** | $O(n)$ |
| **`sort()`** | সাধারণত $O(n \log n)$ |

> এগুলো সাধারণ ধারণা; actual performance implementation এবং input-এর ওপর নির্ভর করতে পারে।

---

## 10. Array Interview Problems

এই problems-গুলো আলাদা Markdown file-এ রাখবে:

1. Find the largest and second-largest number.
2. Remove duplicates from an array.
3. Find missing number.
4. Move all zeros to the end.
5. Find the intersection of two arrays.
6. Rotate an array.
7. Find two numbers whose sum equals target.
8. Find maximum subarray sum.
9. Find frequency of each element.
10. Merge two sorted arrays.
11. Flatten a nested array.
12. Find the longest consecutive sequence.v

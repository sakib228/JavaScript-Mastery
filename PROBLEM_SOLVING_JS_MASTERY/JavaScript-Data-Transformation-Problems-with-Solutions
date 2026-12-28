# JavaScript Data Transformation — 15 Problems with Solutions

- **Level:** Beginner to Intermediate
- **Topic:** `map()`, `filter()`, `reduce()`, `find()`, `sort()`, `flatMap()`
- **Language:** JavaScript

## 📚 Table of Contents
1. [What is Data Transformation?](#what-is-data-transformation)
2. [Problem 01 — Convert Numbers to Squares](#problem-01--convert-numbers-to-squares)
3. [Problem 02 — Extract Names from Objects](#problem-02--extract-names-from-objects)
4. [Problem 03 — Filter Even Numbers](#problem-03--filter-even-numbers)
5. [Problem 04 — Filter Adults](#problem-04--filter-adults)
6. [Problem 05 — Calculate Total Price](#problem-05--calculate-total-price)
7. [Problem 06 — Find the Most Expensive Product](#problem-06--find-the-most-expensive-product)
8. [Problem 07 — Sort Products by Price](#problem-07--sort-products-by-price)
9. [Problem 08 — Group Students by Department](#problem-08--group-students-by-department)
10. [Problem 09 — Count Items by Category](#problem-09--count-items-by-category)
11. [Problem 10 — Remove Duplicate Values](#problem-10--remove-duplicate-values)
12. [Problem 11 — Convert Objects to Lookup Object](#problem-11--convert-objects-to-lookup-object)
13. [Problem 12 — Calculate Average Marks](#problem-12--calculate-average-marks)
14. [Problem 13 — Extract Unique Skills](#problem-13--extract-unique-skills)
15. [Problem 14 — Transform API Data](#problem-14--transform-api-data)
16. [Problem 15 — Filter and Calculate Product Revenue](#problem-15--filter-and-calculate-product-revenue)
17. [Practice Checklist](#practice-checklist)

---

## What is Data Transformation?

**Data Transformation** হলো existing data-কে নতুন format-এ convert করা, প্রয়োজনীয় data বের করা, অথবা data calculate করে নতুন structure তৈরি করা।

JavaScript-এ commonly ব্যবহৃত methods:

| Method | কাজ |
| :--- | :--- |
| `map()` | প্রতিটি element transform করে নতুন array তৈরি করে |
| `filter()` | Condition অনুযায়ী element নির্বাচন করে |
| `reduce()` | Array থেকে single value বা accumulated result তৈরি করে |
| `find()` | প্রথম matching element return করে |
| `sort()` | Array sort করে |
| `flatMap()` | Map করে এক level flatten করে |
| `Set` | Unique value রাখতে সাহায্য করে |

### Sample Data
```js
const products = [
  { id: 1, name: "Laptop", price: 800, category: "Electronics" },
  { id: 2, name: "Phone", price: 500, category: "Electronics" },
  { id: 3, name: "Book", price: 20, category: "Education" },
  { id: 4, name: "Chair", price: 100, category: "Furniture" }
];
```

---

## Problem 01 — Convert Numbers to Squares

- **Problem:** একটি array-এর প্রতিটি number-এর square বের করে নতুন array তৈরি করো।
- **Input:** `[1, 2, 3, 4, 5]`
- **Output:** `[1, 4, 9, 16, 25]`

### Solution
```js
function getSquares(numbers) {
  return numbers.map(number => number * number);
}

console.log(getSquares([1, 2, 3, 4, 5]));
```

### Explanation
`map()` প্রতিটি element-এর ওপর কাজ করে এবং transformed value দিয়ে নতুন array তৈরি করে। Original array পরিবর্তন হয় না।

---

## Problem 02 — Extract Names from Objects

- **Problem:** Student object-এর array থেকে শুধু নামগুলো বের করো।
- **Input:**
```js
const students = [
  { id: 1, name: "Sakib", age: 22 },
  { id: 2, name: "Maruf", age: 23 },
  { id: 3, name: "Tamim", age: 21 }
];
```
- **Output:** `["Sakib", "Maruf", "Tamim"]`

### Solution
```js
const names = students.map(student => student.name);

console.log(names);
```

### Explanation
প্রতিটি student object থেকে `name` property নেওয়া হচ্ছে।

---

## Problem 03 — Filter Even Numbers

- **Problem:** Array থেকে শুধু even number বের করো।
- **Input:** `[1, 2, 3, 4, 5, 6, 7, 8]`
- **Output:** `[2, 4, 6, 8]`

### Solution
```js
function getEvenNumbers(numbers) {
  return numbers.filter(number => number % 2 === 0);
}

console.log(getEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8]));
```

### Explanation
`filter()` শুধু condition true হওয়া element-গুলো return করে।

---

## Problem 04 — Filter Adults

- **Problem:** যেসব user-এর age 18 বা তার বেশি, তাদের বের করো।
- **Input:**
```js
const users = [
  { name: "Sakib", age: 22 },
  { name: "Rafi", age: 16 },
  { name: "Nila", age: 19 },
  { name: "Tuhin", age: 15 }
];
```
- **Output:**
```js
[
  { name: "Sakib", age: 22 },
  { name: "Nila", age: 19 }
]
```

### Solution
```js
const adults = users.filter(user => user.age >= 18);

console.log(adults);
```

### Explanation
প্রতিটি user-এর `age` check করা হয়। Condition true হলে object result array-তে থাকে।

---

## Problem 05 — Calculate Total Price

- **Problem:** Product array-এর সব price যোগ করে total বের করো।
- **Input:**
```js
const products = [
  { name: "Laptop", price: 800 },
  { name: "Phone", price: 500 },
  { name: "Book", price: 20 }
];
```
- **Output:** `1320`

### Solution
```js
const totalPrice = products.reduce((total, product) => {
  return total + product.price;
}, 0);

console.log(totalPrice);
```

### Explanation
`reduce()`-এর `total` accumulator আগের sum ধরে রাখে। প্রথমে `0`, এরপর একে একে price যোগ হয়।

---

## Problem 06 — Find the Most Expensive Product

- **Problem:** Product array থেকে সবচেয়ে বেশি price-এর product বের করো।
- **Input:**
```js
const products = [
  { name: "Laptop", price: 800 },
  { name: "Phone", price: 500 },
  { name: "Book", price: 20 }
];
```
- **Output:** `{ name: "Laptop", price: 800 }`

### Solution
```js
const mostExpensive = products.reduce((max, product) => {
  return product.price > max.price ? product : max;
});

console.log(mostExpensive);
```

### Explanation
প্রতিটি product-এর price বর্তমান maximum-এর সঙ্গে compare করা হয়।  
> **Note:** এই example-এ array empty নয় ধরে নেওয়া হয়েছে।

---

## Problem 07 — Sort Products by Price

- **Problem:** Product-গুলোকে price অনুযায়ী low to high sort করো।
- **Input:**
```js
[
  { name: "Laptop", price: 800 },
  { name: "Book", price: 20 },
  { name: "Phone", price: 500 }
]
```
- **Output:**
```js
[
  { name: "Book", price: 20 },
  { name: "Phone", price: 500 },
  { name: "Laptop", price: 800 }
]
```

### Solution
```js
const sortedProducts = [...products].sort((a, b) => {
  return a.price - b.price;
});

console.log(sortedProducts);
```

### Explanation
`sort()` compare function-এর মাধ্যমে numeric sorting করা হয়। `[...products]` দিয়ে copy নেওয়া হয়েছে, কারণ `sort()` original array mutate করে।

---

## Problem 08 — Group Students by Department

- **Problem:** Student-দের department অনুযায়ী group করো।
- **Input:**
```js
const students = [
  { name: "Sakib", department: "CSE" },
  { name: "Maruf", department: "CSE" },
  { name: "Nila", department: "EEE" },
  { name: "Rafi", department: "BBA" }
];
```
- **Output:**
```js
{
  CSE: ["Sakib", "Maruf"],
  EEE: ["Nila"],
  BBA: ["Rafi"]
}
```

### Solution
```js
const groupedStudents = students.reduce((groups, student) => {
  const department = student.department;

  if (!groups[department]) {
    groups[department] = [];
  }

  groups[department].push(student.name);

  return groups;
}, {});

console.log(groupedStudents);
```

### Explanation
- Department key আগে আছে কি না check করা হয়।
- না থাকলে empty array তৈরি হয়, এবং student name ওই department-এর array-তে যোগ হয়।

---

## Problem 09 — Count Items by Category

- **Problem:** Product array-তে প্রতিটি category-তে কয়টি product আছে তা count করো।
- **Input:**
```js
const products = [
  { name: "Laptop", category: "Electronics" },
  { name: "Phone", category: "Electronics" },
  { name: "Book", category: "Education" },
  { name: "Chair", category: "Furniture" }
];
```
- **Output:**
```js
{
  Electronics: 2,
  Education: 1,
  Furniture: 1
}
```

### Solution
```js
const categoryCount = products.reduce((count, product) => {
  const category = product.category;

  count[category] = (count[category] || 0) + 1;

  return count;
}, {});

console.log(categoryCount);
```

### Explanation
যদি category আগে থেকে থাকে, তার count `1` বাড়ে। না থাকলে `0 + 1` দিয়ে প্রথম count শুরু হয়।

---

## Problem 10 — Remove Duplicate Values

- **Problem:** একটি array থেকে duplicate value বাদ দিয়ে unique array তৈরি করো।
- **Input:** `[1, 2, 2, 3, 4, 4, 5]`
- **Output:** `[1, 2, 3, 4, 5]`

### Solution
```js
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
```

### Explanation
`Set` duplicate value রাখে না। Spread operator দিয়ে `Set`-কে আবার array-তে convert করা হয়।

---

## Problem 11 — Convert Objects to Lookup Object

- **Problem:** Array of user objects থেকে ID-কে key হিসেবে ব্যবহার করে একটি object তৈরি করো।
- **Input:**
```js
const users = [
  { id: 101, name: "Sakib" },
  { id: 102, name: "Maruf" },
  { id: 103, name: "Tamim" }
];
```
- **Output:**
```js
{
  101: { id: 101, name: "Sakib" },
  102: { id: 102, name: "Maruf" },
  103: { id: 103, name: "Tamim" }
}
```

### Solution
```js
const usersById = users.reduce((result, user) => {
  result[user.id] = user;

  return result;
}, {});

console.log(usersById);
```

### Explanation
প্রতিটি user-এর ID object-এর key হিসেবে ব্যবহৃত হচ্ছে। এভাবে ID দিয়ে দ্রুত user খুঁজে পাওয়া যায়।

---

## Problem 12 — Calculate Average Marks

- **Problem:** Student-দের marks থেকে average বের করো।
- **Input:**
```js
const students = [
  { name: "Sakib", marks: 80 },
  { name: "Maruf", marks: 90 },
  { name: "Tamim", marks: 70 }
];
```
- **Output:** `80`

### Solution
```js
const totalMarks = students.reduce((total, student) => {
  return total + student.marks;
}, 0);

const average = students.length === 0
  ? 0
  : totalMarks / students.length;

console.log(average);
```

### Explanation
প্রথমে সব marks যোগ করা হয়। এরপর student সংখ্যা দিয়ে ভাগ করলে average পাওয়া যায়।

---

## Problem 13 — Extract Unique Skills

- **Problem:** একাধিক developer-এর skill array থেকে unique skill list তৈরি করো।
- **Input:**
```js
const developers = [
  { name: "Sakib", skills: ["HTML", "CSS", "JavaScript"] },
  { name: "Maruf", skills: ["JavaScript", "Node.js"] },
  { name: "Tamim", skills: ["Python", "HTML"] }
];
```
- **Output:** `["HTML", "CSS", "JavaScript", "Node.js", "Python"]`

### Solution
```js
const allSkills = developers.flatMap(developer => developer.skills);

const uniqueSkills = [...new Set(allSkills)];

console.log(uniqueSkills);
```

### Explanation
`flatMap()` সব skill array-কে এক array-তে নিয়ে আসে। এরপর `Set` duplicate skill বাদ দেয়।

---

## Problem 14 — Transform API Data

- **Problem:** API থেকে পাওয়া user data-কে frontend-এর জন্য simple format-এ convert করো।
- **Input:**
```js
const apiUsers = [
  {
    id: 1,
    firstName: "Sakib",
    lastName: "Hossain",
    email: "sakib@example.com"
  },
  {
    id: 2,
    firstName: "Maruf",
    lastName: "Hasan",
    email: "maruf@example.com"
  }
];
```
- **Expected Output:**
```js
[
  {
    id: 1,
    fullName: "Sakib Hossain",
    email: "sakib@example.com"
  },
  {
    id: 2,
    fullName: "Maruf Hasan",
    email: "maruf@example.com"
  }
]
```

### Solution
```js
const formattedUsers = apiUsers.map(user => ({
  id: user.id,
  fullName: `${user.firstName} ${user.lastName}`,
  email: user.email
}));

console.log(formattedUsers);
```

### Explanation
API-এর original object থেকে প্রয়োজনীয় property নিয়ে নতুন object তৈরি করা হচ্ছে। এটি frontend data formatting-এর একটি common কাজ।

---

## Problem 15 — Filter and Calculate Product Revenue

- **Problem:** যেসব product-এর stock আছে, তাদের total potential revenue বের করো।
- **Formula:** `Revenue = Price × Quantity`
- **Input:**
```js
const products = [
  { name: "Laptop", price: 800, stock: 2 },
  { name: "Phone", price: 500, stock: 0 },
  { name: "Book", price: 20, stock: 10 }
];
```
- **Output:** `1800`

### Solution
```js
const revenue = products
  .filter(product => product.stock > 0)
  .reduce((total, product) => {
    return total + product.price * product.stock;
  }, 0);

console.log(revenue);
```

### Explanation
প্রথমে stock আছে এমন product filter করা হয়। এরপর প্রতিটি product-এর price ও stock multiply করে total revenue যোগ করা হয়।

```text
Laptop = 800 × 2 = 1600
Book   = 20 × 10 = 200
Total  = 1800
```

---

## Practice Checklist

- [ ] `map()` দিয়ে data transform করতে পারি
- [ ] `filter()` দিয়ে condition অনুযায়ী data select করতে পারি
- [ ] `reduce()` দিয়ে total ও grouped data তৈরি করতে পারি
- [ ] `find()` ও `sort()` ব্যবহার করতে পারি
- [ ] Array of Objects handle করতে পারি
- [ ] Nested arrays transform করতে পারি
- [ ] Method chaining বুঝি
- [ ] Original array mutate হওয়ার বিষয়টি বুঝি
- [ ] API response format করতে পারি

> **Practice Tip:** প্রতিটি problem প্রথমে `for` loop দিয়ে solve করো। তারপর `map()`, `filter()`, বা `reduce()` ব্যবহার করে আবার solve করার চেষ্টা করো।

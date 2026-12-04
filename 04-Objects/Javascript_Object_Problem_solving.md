# JavaScript Object Problem Solving — 15 Questions + Solutions

## Table of Contents
- [Problem 01: Extract & Rename Properties via Destructuring](#problem-01-extract--rename-properties-via-destructuring)
- [Problem 02: Safe Default Values with Destructuring & Nullish Coalescing](#problem-02-safe-default-values-with-destructuring--nullish-coalescing)
- [Problem 03: Nested Object Destructuring & Optional Chaining](#problem-03-nested-object-destructuring--optional-chaining)
- [Problem 04: Dynamic Property Key Creation (Computed Property Names)](#problem-04-dynamic-property-key-creation-computed-property-names)
- [Problem 05: Immutable Property Update Using Spread](#problem-05-immutable-property-update-using-spread)
- [Problem 06: Remove Sensitive Fields Using Rest Destructuring](#problem-06-remove-sensitive-fields-using-rest-destructuring)
- [Problem 07: Deep Clone vs Shallow Clone Check](#problem-07-deep-clone-vs-shallow-clone-check)
- [Problem 08: Count Total Properties Using `Object.keys()`](#problem-08-count-total-properties-using-objectkeys)
- [Problem 09: Sum Numeric Values Using `Object.values()`](#problem-09-sum-numeric-values-using-objectvalues)
- [Problem 10: Transform Object Entries (`Object.entries()` + `Object.fromEntries()`)](#problem-10-transform-object-entries-objectentries--objectfromentries)
- [Problem 11: Merge Configuration Objects Safely](#problem-11-merge-configuration-objects-safely)
- [Problem 12: Own Property vs Prototype Property Check](#problem-12-own-property-vs-prototype-property-check)
- [Problem 13: Computed Getter & Validated Setter](#problem-13-computed-getter--validated-setter)
- [Problem 14: JSON Round-Trip Serialization & Parsing](#problem-14-json-round-trip-serialization--parsing)
- [Problem 15: Group Array of Objects by Category](#problem-15-group-array-of-objects-by-category)

---

## Problem 01: Extract & Rename Properties via Destructuring

### Problem Description
Extract `name` and `department` from a student object and rename them to `studentName` and `dept` during destructuring.

### Input
```javascript
const student = {
  name: "Sakib",
  department: "CSE",
  university: "BUBT"
};
```

### Expected Output
```text
Sakib - CSE
```

### Logic / Explanation
Object destructuring-এ `key: newVariableName` syntax ব্যবহার করে property বের করার সময়ই নতুন variable নাম দেওয়া যায়। এতে original object অপরিবর্তিত থাকে।

### JavaScript Solution Code
```javascript
const student = {
  name: "Sakib",
  department: "CSE",
  university: "BUBT"
};

const { name: studentName, department: dept } = student;

console.log(`${studentName} - ${dept}`);
```

---

## Problem 02: Safe Default Values with Destructuring & Nullish Coalescing

### Problem Description
Extract `role` from a user profile object with a default of `"Member"`, and compute final points using `?? 0` when `points` is `null` or `undefined`.

### Input
```javascript
const profile = {
  username: "sakib228",
  points: null
};
```

### Expected Output
```text
sakib228 | Role: Member | Points: 0
```

### Logic / Explanation
Destructuring default কাজ করে কেবল `undefined` হলে; `points` যেহেতু `null`, তাই `?? 0` ব্যবহার করে `0` fallback নেওয়া হয়েছে।

### JavaScript Solution Code
```javascript
const profile = {
  username: "sakib228",
  points: null
};

const { username, role = "Member", points } = profile;
const safePoints = points ?? 0;

console.log(`${username} | Role: ${role} | Points: ${safePoints}`);
```

---

## Problem 03: Nested Object Destructuring & Optional Chaining

### Problem Description
Safely read `city` and `postalCode` from a nested `address` object where `postalCode` or `address` might be missing.

### Input
```javascript
const user = {
  name: "Sakib",
  address: {
    city: "Dhaka"
  }
};
```

### Expected Output
```text
Dhaka | Postal: N/A
```

### Logic / Explanation
Optional chaining (`?.`) intermediate missing/nullish property-তে `TypeError` আটকে `undefined` return করে, এবং `??` দিয়ে `"N/A"` দেখানো হয়।

### JavaScript Solution Code
```javascript
const user = {
  name: "Sakib",
  address: {
    city: "Dhaka"
  }
};

const city = user.address?.city ?? "N/A";
const postalCode = user.address?.postalCode ?? "N/A";

console.log(`${city} | Postal: ${postalCode}`);
```

---

## Problem 04: Dynamic Property Key Creation (Computed Property Names)

### Problem Description
Build an object dynamically using a variable `fieldName` as the key and `fieldValue` as its value.

### Input
```javascript
const fieldName = "email";
const fieldValue = "sakib@example.com";
```

### Expected Output
```text
{ email: "sakib@example.com" }
```

### Logic / Explanation
Object literal-এর ভেতরে `[fieldName]` লিখলে variable-এর মান property key হিসেবে evaluate হয় (computed property name)।

### JavaScript Solution Code
```javascript
const fieldName = "email";
const fieldValue = "sakib@example.com";

const formData = {
  [fieldName]: fieldValue
};

console.log(formData);
```

---
## Problem 05: Immutable Property Update Using Spread

### Problem Description
Update `price` of a product from `50000` to `45000` without mutating the original product object.

### Input
```javascript
const product = {
  id: 1,
  name: "Laptop",
  price: 50000
};
```

### Expected Output
```text
Original Price: 50000
Discounted Price: 45000
```

### Logic / Explanation
Spread operator (`...product`) দিয়ে নতুন object তৈরি করে পরে `price: 45000` দিলে মূল `product` object-এর মান বদলায় না।

### JavaScript Solution Code
```javascript
const product = {
  id: 1,
  name: "Laptop",
  price: 50000
};

const discountedProduct = {
  ...product,
  price: 45000
};

console.log(`Original Price: ${product.price}`);
console.log(`Discounted Price: ${discountedProduct.price}`);
```

---

## Problem 06: Remove Sensitive Fields Using Rest Destructuring

### Problem Description
Create a public user object excluding the `password` field without mutating the original object.

### Input
```javascript
const account = {
  id: 101,
  username: "sakib",
  password: "secret_password_123"
};
```

### Expected Output
```text
{ id: 101, username: "sakib" }
```

### Logic / Explanation
Destructuring-এ `password` আলাদা করে নিয়ে `...publicAccount` rest syntax ব্যবহার করলে বাকি সব property নতুন object-এ জমা হয়।

### JavaScript Solution Code
```javascript
const account = {
  id: 101,
  username: "sakib",
  password: "secret_password_123"
};

const { password, ...publicAccount } = account;

console.log(publicAccount);
```

---

## Problem 07: Deep Clone vs Shallow Clone Check

### Problem Description
Clone a nested settings object deeply using `structuredClone()`, modify `theme.mode` in the clone, and verify the original remains untouched.

### Input
```javascript
const settings = {
  theme: { mode: "dark", accent: "cyan" },
  notifications: true
};
```

### Expected Output
```text
Original Mode: dark
Cloned Mode: light
```

### Logic / Explanation
Shallow copy করলে nested `theme` object-এর reference এক থাকত; `structuredClone()` nested object-সহ আলাদা copy তৈরি করে।

### JavaScript Solution Code
```javascript
const settings = {
  theme: { mode: "dark", accent: "cyan" },
  notifications: true
};

const clonedSettings = structuredClone(settings);
clonedSettings.theme.mode = "light";

console.log(`Original Mode: ${settings.theme.mode}`);
console.log(`Cloned Mode: ${clonedSettings.theme.mode}`);
```

---

## Problem 08: Count Total Properties Using `Object.keys()`

### Problem Description
Count how many own properties exist in a given object.

### Input
```javascript
const course = {
  code: "CSE-317",
  title: "Compiler Design",
  credits: 3,
  semester: "Fall"
};
```

### Expected Output
```text
4
```

### Logic / Explanation
`Object.keys(course)` object-এর সব own enumerable key-এর একটি array return করে, যার `.length` property সংখ্যা বলে দেয়।

### JavaScript Solution Code
```javascript
const course = {
  code: "CSE-317",
  title: "Compiler Design",
  credits: 3,
  semester: "Fall"
};

const propertyCount = Object.keys(course).length;

console.log(propertyCount);
```

---

## Problem 09: Sum Numeric Values Using `Object.values()`

### Problem Description
Calculate the total marks across all subjects stored as properties in a `marks` object.

### Input
```javascript
const marks = {
  math: 90,
  english: 85,
  science: 78,
  algorithm: 92
};
```

### Expected Output
```text
345
```

### Logic / Explanation
`Object.values(marks)` সব value নিয়ে `[90, 85, 78, 92]` array বানায়; এরপর `reduce()` দিয়ে যোগফল বের করা হয়।

### JavaScript Solution Code
```javascript
const marks = {
  math: 90,
  english: 85,
  science: 78,
  algorithm: 92
};

const totalMarks = Object.values(marks).reduce((sum, score) => sum + score, 0);

console.log(totalMarks);
```

---

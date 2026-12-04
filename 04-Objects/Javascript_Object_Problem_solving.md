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
## Problem 10: Transform Object Entries (`Object.entries()` + `Object.fromEntries()`)

### Problem Description
Double every item's price in a price map object and return a new object with updated prices.

### Input
```javascript
const prices = {
  keyboard: 1500,
  mouse: 800,
  hoodie: 1200
};
```

### Expected Output
```text
{ keyboard: 3000, mouse: 1600, hoodie: 2400 }
```

### Logic / Explanation
`Object.entries(prices)` দিয়ে `[key, value]` pair বের করে `.map()` দিয়ে value দ্বিগুণ করা হয়, তারপর `Object.fromEntries()` দিয়ে আবার object বানানো হয়।

### JavaScript Solution Code
```javascript
const prices = {
  keyboard: 1500,
  mouse: 800,
  hoodie: 1200
};

const doubledPrices = Object.fromEntries(
  Object.entries(prices).map(([item, price]) => [item, price * 2])
);

console.log(doubledPrices);
```

---

## Problem 11: Merge Configuration Objects Safely

### Problem Description
Merge `defaultConfig` and `userConfig` into a new object where `userConfig` overrides matching keys without mutating either input object.

### Input
```javascript
const defaultConfig = { retries: 3, timeout: 5000, cache: true };
const userConfig = { timeout: 2000, cache: false };
```

### Expected Output
```text
{ retries: 3, timeout: 2000, cache: false }
```

### Logic / Explanation
Empty object `{}`-কে প্রথম target হিসেবে রেখে `Object.assign({}, defaultConfig, userConfig)` call করলে মূল দুটি object অপরিবর্তিত থাকে এবং পরের source-এর key আগেরটাকে overwrite করে।

### JavaScript Solution Code
```javascript
const defaultConfig = { retries: 3, timeout: 5000, cache: true };
const userConfig = { timeout: 2000, cache: false };

const finalConfig = Object.assign({}, defaultConfig, userConfig);

console.log(finalConfig);
```

---

## Problem 12: Own Property vs Prototype Property Check

### Problem Description
Given an object `admin` inheriting from `baseUser`, check whether `"role"` is an own property or inherited via prototype chain.

### Input
```javascript
const baseUser = { role: "Viewer" };
const admin = Object.create(baseUser);
admin.username = "sakib";
```

### Expected Output
```text
username own: true | role own: false | role in admin: true
```

### Logic / Explanation
`Object.hasOwn()` শুধু নিজস্ব property চেক করে, whereas `in` operator prototype chain-সহ property খুঁজে পায়।

### JavaScript Solution Code
```javascript
const baseUser = { role: "Viewer" };
const admin = Object.create(baseUser);
admin.username = "sakib";

const usernameOwn = Object.hasOwn(admin, "username");
const roleOwn = Object.hasOwn(admin, "role");
const roleInAdmin = "role" in admin;

console.log(`username own: ${usernameOwn} | role own: ${roleOwn} | role in admin: ${roleInAdmin}`);
```

---

## Problem 13: Computed Getter & Validated Setter

### Problem Description
Create a `rectangle` object with `width` and `height`, a getter `area` (`width * height`), and a setter `width` that rejects non-positive values.

### Input
```javascript
const rectangle = {
  width: 5,
  height: 4,
  get area() {
    return this.width * this.height;
  },
  set newWidth(value) {
    if (value > 0) {
      this.width = value;
    }
  }
};
```

### Expected Output
```text
20
50
```

### Logic / Explanation
Getter (`get area()`) property-এর মতো read করলে dynamically ক্ষেত্রফল হিসাব করে, এবং setter (`set newWidth(value)`) assign করার সময় validation চালায়।

### JavaScript Solution Code
```javascript
const rectangle = {
  width: 5,
  height: 4,
  get area() {
    return this.width * this.height;
  },
  set newWidth(value) {
    if (value > 0) {
      this.width = value;
    }
  }
};

console.log(rectangle.area);
rectangle.newWidth = 10;
rectangle.newWidth = -3; // Ignored because <= 0
console.log(rectangle.area);
```

---

## Problem 14: JSON Round-Trip Serialization & Parsing

### Problem Description
Convert a JavaScript task object to a JSON string using `JSON.stringify()`, then parse it back with `JSON.parse()` and read a property.

### Input
```javascript
const task = {
  id: 42,
  title: "Finish JS Objects Chapter",
  completed: true
};
```

### Expected Output
```text
{"id":42,"title":"Finish JS Objects Chapter","completed":true}
Finish JS Objects Chapter
```

### Logic / Explanation
`JSON.stringify()` object-কে JSON string-এ রূপান্তর করে (network/storage-এর জন্য উপযোগী) এবং `JSON.parse()` সেই string থেকে আবার object ফিরিয়ে দেয়।

### JavaScript Solution Code
```javascript
const task = {
  id: 42,
  title: "Finish JS Objects Chapter",
  completed: true
};

const jsonString = JSON.stringify(task);
const restoredTask = JSON.parse(jsonString);

console.log(jsonString);
console.log(restoredTask.title);
```

---

## Problem 15: Group Array of Objects by Category

### Problem Description
Group an array of items by their `category` property into an object where each key is a category and each value is an array of matching items.

### Input
```javascript
const items = [
  { name: "Laptop", category: "Tech" },
  { name: "Hoodie", category: "Apparel" },
  { name: "Mouse", category: "Tech" }
];
```

### Expected Output
```text
{
  Tech: [
    { name: "Laptop", category: "Tech" },
    { name: "Mouse", category: "Tech" }
  ],
  Apparel: [
    { name: "Hoodie", category: "Apparel" }
  ]
}
```

### Logic / Explanation
`reduce()` ব্যবহার করে accumulator object-এর ভেতরে `[item.category]` dynamic key তৈরি করা হয়; key আগে না থাকলে `[]` initialize করে item push করা হয়।

### JavaScript Solution Code
```javascript
const items = [
  { name: "Laptop", category: "Tech" },
  { name: "Hoodie", category: "Apparel" },
  { name: "Mouse", category: "Tech" }
];

const groupedByCategory = items.reduce((acc, item) => {
  const key = item.category;
  if (!acc[key]) {
    acc[key] = [];
  }
  acc[key].push(item);
  return acc;
}, {});

console.log(groupedByCategory);
```

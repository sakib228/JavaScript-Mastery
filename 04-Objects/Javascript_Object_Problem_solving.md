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

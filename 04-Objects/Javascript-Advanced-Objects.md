# Advanced JavaScript Objects

## Table of Contents
- [01. Advanced Object Destructuring](#01-advanced-object-destructuring)
- [02. Nested Object Destructuring](#02-nested-object-destructuring)
- [03. Computed Property Names](#03-computed-property-names)
- [04. Property Shorthand](#04-property-shorthand)
- [05. Object Spread Operator](#05-object-spread-operator)
- [06. Object Rest Operator](#06-object-rest-operator)
- [07. Shallow Copy vs Deep Copy](#07-shallow-copy-vs-deep-copy)
- [08. `Object.keys()`](#08-objectkeys)
- [09. `Object.values()`](#09-objectvalues)
- [10. `Object.entries()`](#10-objectentries)
- [11. `Object.fromEntries()`](#11-objectfromentries)
- [12. `Object.assign()`](#12-objectassign)
- [13. `Object.freeze()`](#13-objectfreeze)
- [14. `Object.seal()`](#14-objectseal)
- [15. Property Descriptors](#15-property-descriptors)
- [16. Getters and Setters](#16-getters-and-setters)
- [17. `Object.create()`](#17-objectcreate)
- [18. Prototype and Prototype Chain](#18-prototype-and-prototype-chain)
- [19. Optional Chaining](#19-optional-chaining)
- [20. Nullish Coalescing Operator](#20-nullish-coalescing-operator)
- [21. `Object.hasOwn()`](#21-objecthasown)
- [22. `in` Operator](#22-in-operator)
- [23. `JSON.stringify()` and `JSON.parse()`](#23-jsonstringify-and-jsonparse)
- [24. Object Reference and Equality](#24-object-reference-and-equality)
- [25. Common Mistakes](#25-common-mistakes)
- [26. Interview Questions](#26-interview-questions)
- [27. Practice Problems](#27-practice-problems)
- [28. Summary](#28-summary)

---

## 01. Advanced Object Destructuring

**English Explanation:**  
Advanced object destructuring allows us to extract properties, rename variables, assign default values, and extract nested properties from objects.

**সহজ বাংলা Explanation:**  
Object থেকে একাধিক property সহজে বের করা, variable-এর নাম পরিবর্তন করা এবং default value সেট করার জন্য destructuring ব্যবহার করা হয়।

**Syntax:**
```javascript
const { property1, property2 } = object;
```

### Example 1: Basic Destructuring
```javascript
const user = {
  name: "Sakib",
  age: 22,
  city: "Dhaka"
};

const { name, age } = user;

console.log(name);
console.log(age);
```

**Expected Output:**
```text
Sakib
22
```

### Example 2: Renaming Variables
```javascript
const user = {
  name: "Sakib",
  age: 22
};

const { name: userName, age: userAge } = user;

console.log(userName);
console.log(userAge);
```

**Expected Output:**
```text
Sakib
22
```

### Example 3: Default Values
```javascript
const user = {
  name: "Sakib"
};

const { name, age = 18 } = user;

console.log(name);
console.log(age);
```

**Expected Output:**
```text
Sakib
18
```

---

## 02. Nested Object Destructuring

**English Explanation:**  
Nested destructuring allows us to extract properties from objects inside another object.

**সহজ বাংলা Explanation:**  
একটি object-এর ভিতরে অন্য object থাকলে সেখান থেকে সরাসরি property বের করাকে nested destructuring বলে।

**Example:**
```javascript
const student = {
  name: "Sakib",
  address: {
    city: "Dhaka",
    country: "Bangladesh"
  }
};

const {
  name,
  address: { city, country }
} = student;

console.log(name);
console.log(city);
console.log(country);
```

**Expected Output:**
```text
Sakib
Dhaka
Bangladesh
```

---

## 03. Computed Property Names

**English Explanation:**  
Computed property names allow us to dynamically create object property names using expressions or variables.

**সহজ বাংলা Explanation:**  
Variable-এর value ব্যবহার করে dynamically object-এর property তৈরি করাকে computed property names বলে।

**Example:**
```javascript
const property = "username";

const user = {
  [property]: "Sakib"
};

console.log(user);
```

**Expected Output:**
```text
{ username: "Sakib" }
```

---

## 04. Property Shorthand

**English Explanation:**  
Property shorthand allows us to create object properties using variables with the same name.

**সহজ বাংলা Explanation:**  
Variable এবং object property-এর নাম একই হলে shorthand syntax ব্যবহার করে code ছোট করা যায়।

**Example:**
```javascript
const name = "Sakib";
const age = 22;

const user = {
  name,
  age
};

console.log(user);
```

**Expected Output:**
```text
{ name: "Sakib", age: 22 }
```

---

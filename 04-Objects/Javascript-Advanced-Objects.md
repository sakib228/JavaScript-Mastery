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
## 05. Object Spread Operator

**English Explanation:**  
The spread operator (`...`) allows us to copy or combine properties from existing objects into a new object.

**সহজ বাংলা Explanation:**  
একটি object-এর properties অন্য object-এর মধ্যে copy বা combine করার জন্য spread operator ব্যবহার করা হয়।

**Example:**
```javascript
const user = {
  name: "Sakib",
  age: 22
};

const updatedUser = {
  ...user,
  city: "Dhaka"
};

console.log(updatedUser);
```

**Expected Output:**
```text
{
  name: "Sakib",
  age: 22,
  city: "Dhaka"
}
```

> **Important Note:** Object spread performs a shallow copy, not a deep copy.

---

## 06. Object Rest Operator

**English Explanation:**  
The rest operator collects remaining object properties into a new object.

**সহজ বাংলা Explanation:**  
Destructuring-এর সময় কিছু property আলাদা করে নেওয়ার পর বাকি properties একটি নতুন object-এ রাখার জন্য rest operator ব্যবহার করা হয়।

**Example:**
```javascript
const user = {
  name: "Sakib",
  age: 22,
  city: "Dhaka",
  country: "Bangladesh"
};

const { name, ...otherInfo } = user;

console.log(name);
console.log(otherInfo);
```

**Expected Output:**
```text
Sakib
{ age: 22, city: "Dhaka", country: "Bangladesh" }
```

---

## 07. Shallow Copy vs Deep Copy

**English Explanation:**  
A shallow copy copies the top-level properties of an object but shares nested object references. A deep copy creates an independent copy of nested objects as well.

**সহজ বাংলা Explanation:**  
Shallow copy করলে nested object-এর reference একই থাকতে পারে। Deep copy করলে nested data-সহ আলাদা copy তৈরি হয়।

### Example: Shallow Copy
```javascript
const user = {
  name: "Sakib",
  address: {
    city: "Dhaka"
  }
};

const copyUser = { ...user };

copyUser.address.city = "Faridpur";

console.log(user.address.city);
```

**Expected Output:**
```text
Faridpur
```
> কারণ nested `address` object-এর reference share হয়েছে।

### Example: Deep Copy (`structuredClone()`)
```javascript
const user = {
  name: "Sakib",
  address: {
    city: "Dhaka"
  }
};

const copyUser = structuredClone(user);

copyUser.address.city = "Faridpur";

console.log(user.address.city);
console.log(copyUser.address.city);
```

**Expected Output:**
```text
Dhaka
Faridpur
```

> **Important Note:** `structuredClone()` supported structured-cloneable data-এর জন্য ব্যবহার করা যায়। Functions বা কিছু special values clone করা যায় না।

---

## 08. `Object.keys()`

**English Explanation:**  
`Object.keys()` returns an array containing an object's own enumerable string-keyed property names.

**সহজ বাংলা Explanation:**  
Object-এর সব enumerable string property-এর key একটি array আকারে পাওয়ার জন্য `Object.keys()` ব্যবহার করা হয়।

**Example:**
```javascript
const user = {
  name: "Sakib",
  age: 22,
  city: "Dhaka"
};

console.log(Object.keys(user));
```

**Expected Output:**
```text
["name", "age", "city"]
```

---
---

## 09. `Object.values()`

**English Explanation:**  
`Object.values()` returns an array containing an object's own enumerable string-keyed property values.

**সহজ বাংলা Explanation:**  
Object-এর সব enumerable property-এর value একটি array আকারে পাওয়ার জন্য `Object.values()` ব্যবহার করা হয়।

**Example:**
```javascript
const user = {
  name: "Sakib",
  age: 22,
  city: "Dhaka"
};

console.log(Object.values(user));
```

**Expected Output:**
```text
["Sakib", 22, "Dhaka"]
```

---

## 10. `Object.entries()`

**English Explanation:**  
`Object.entries()` returns an array of an object's own enumerable string-keyed key-value pairs.

**সহজ বাংলা Explanation:**  
Object-এর key এবং value একসাথে array আকারে পাওয়ার জন্য `Object.entries()` ব্যবহার করা হয়।

**Example:**
```javascript
const user = {
  name: "Sakib",
  age: 22
};

console.log(Object.entries(user));
```

**Expected Output:**
```text
[
  ["name", "Sakib"],
  ["age", 22]
]
```

---

## 11. `Object.fromEntries()`

**English Explanation:**  
`Object.fromEntries()` converts an iterable of key-value pairs into an object.

**সহজ বাংলা Explanation:**  
Key-value pair-এর array থেকে নতুন object তৈরি করতে `Object.fromEntries()` ব্যবহার করা হয়।

**Example:**
```javascript
const entries = [
  ["name", "Sakib"],
  ["age", 22]
];

const user = Object.fromEntries(entries);

console.log(user);
```

**Expected Output:**
```text
{ name: "Sakib", age: 22 }
```

---

## 12. `Object.assign()`

**English Explanation:**  
`Object.assign()` copies enumerable own properties from one or more source objects into a target object.

**সহজ বাংলা Explanation:**  
এক বা একাধিক object-এর properties অন্য একটি target object-এ copy করতে `Object.assign()` ব্যবহার করা হয়।

**Example:**
```javascript
const user = {
  name: "Sakib"
};

const details = {
  age: 22,
  city: "Dhaka"
};

const result = Object.assign({}, user, details);

console.log(result);
```

**Expected Output:**
```text
{
  name: "Sakib",
  age: 22,
  city: "Dhaka"
}
```

> **Important Note:** `Object.assign()` shallow copy করে এবং target object পরিবর্তন করে।

---

## 13. `Object.freeze()`

**English Explanation:**  
`Object.freeze()` prevents adding, removing, or changing an object's own properties.

**সহজ বাংলা Explanation:**  
Object-এর existing property add, delete বা update হওয়া বন্ধ করতে `Object.freeze()` ব্যবহার করা হয়।

**Example:**
```javascript
const user = {
  name: "Sakib",
  age: 22
};

Object.freeze(user);

user.age = 25;
user.city = "Dhaka";

console.log(user);
```

**Expected Output:**
```text
{ name: "Sakib", age: 22 }
```

> **Important Note:** `Object.freeze()` shallow operation। Nested object আলাদাভাবে freeze না করলে পরিবর্তন করা সম্ভব।

---

## 14. `Object.seal()`

**English Explanation:**  
`Object.seal()` prevents adding or removing properties but allows modifying existing writable properties.

**সহজ বাংলা Explanation:**  
`Object.seal()` ব্যবহার করলে নতুন property যোগ করা বা পুরোনো property delete করা যায় না। তবে existing property-এর value পরিবর্তন করা যায়।

**Example:**
```javascript
const user = {
  name: "Sakib",
  age: 22
};

Object.seal(user);

user.age = 25;
user.city = "Dhaka";

delete user.name;

console.log(user);
```

**Expected Output:**
```text
{ name: "Sakib", age: 25 }
```

---
## 15. Property Descriptors

**English Explanation:**  
Property descriptors define the behavior and characteristics of object properties.

**সহজ বাংলা Explanation:**  
Object-এর কোনো property কীভাবে কাজ করবে, সেটির `writable`, `enumerable` এবং `configurable` behavior নিয়ন্ত্রণ করতে property descriptors ব্যবহার করা হয়।

**Example:**
```javascript
const user = {};

Object.defineProperty(user, "name", {
  value: "Sakib",
  writable: false,
  enumerable: true,
  configurable: false
});

console.log(user.name);
```

**Expected Output:**
```text
Sakib
```

### Important Properties

| Property | Meaning |
| :--- | :--- |
| **`writable`** | Value পরিবর্তন করা যাবে কি না |
| **`enumerable`** | Loop বা `Object.keys`-এ দেখা যাবে কি না |
| **`configurable`** | Property delete বা descriptor পরিবর্তন করা যাবে কি না |

---

## 16. Getters and Setters

**English Explanation:**  
Getters and setters allow us to define custom behavior when accessing or modifying object properties.

**সহজ বাংলা Explanation:**  
Object-এর property read বা update করার সময় custom logic চালানোর জন্য getter এবং setter ব্যবহার করা হয়।

**Example:**
```javascript
const user = {
  firstName: "Sakib",
  lastName: "Hossain",

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  },

  set fullName(value) {
    const parts = value.split(" ");
    this.firstName = parts[0];
    this.lastName = parts[1];
  }
};

console.log(user.fullName);

user.fullName = "Rahim Ahmed";

console.log(user.fullName);
```

**Expected Output:**
```text
Sakib Hossain
Rahim Ahmed
```

---

## 17. `Object.create()`

**English Explanation:**  
`Object.create()` creates a new object using another object as its prototype.

**সহজ বাংলা Explanation:**  
একটি existing object-কে prototype হিসেবে ব্যবহার করে নতুন object তৈরি করতে `Object.create()` ব্যবহার করা হয়।

**Example:**
```javascript
const person = {
  greet() {
    return "Hello!";
  }
};

const user = Object.create(person);

user.name = "Sakib";

console.log(user.name);
console.log(user.greet());
```

**Expected Output:**
```text
Sakib
Hello!
```

---

## 18. Prototype and Prototype Chain

**English Explanation:**  
A prototype is an object from which another object can inherit properties and methods. The prototype chain is the mechanism JavaScript uses to look up properties through linked prototypes.

**সহজ বাংলা Explanation:**  
একটি object অন্য object থেকে property এবং method ব্যবহার করতে পারে prototype-এর মাধ্যমে। কোনো property নিজের object-এ না থাকলে JavaScript prototype chain অনুসরণ করে সেটি খোঁজে।

**Example:**
```javascript
const animal = {
  eat() {
    return "Eating...";
  }
};

const dog = Object.create(animal);

dog.bark = function () {
  return "Woof!";
};

console.log(dog.bark());
console.log(dog.eat());
```

**Expected Output:**
```text
Woof!
Eating...
```

---

## 19. Optional Chaining

**English Explanation:**  
Optional chaining (`?.`) allows us to safely access nested properties without causing an error when an intermediate value is `null` or `undefined`.

**সহজ বাংলা Explanation:**  
Nested object-এর কোনো property missing, `null` বা `undefined` হলে error এড়াতে optional chaining ব্যবহার করা হয়।

**Example:**
```javascript
const user = {
  name: "Sakib",
  address: {
    city: "Dhaka"
  }
};

console.log(user.address?.city);
console.log(user.contact?.phone);
```

**Expected Output:**
```text
Dhaka
undefined
```

---

## 20. Nullish Coalescing Operator

**English Explanation:**  
The nullish coalescing operator (`??`) provides a fallback value when the left-hand side is `null` or `undefined`.

**সহজ বাংলা Explanation:**  
কোনো value `null` অথবা `undefined` হলে default value দেওয়ার জন্য `??` ব্যবহার করা হয়।

**Example:**
```javascript
const user = {
  name: "Sakib",
  age: null
};

const age = user.age ?? 18;

console.log(age);
```

**Expected Output:**
```text
18
```

### Important Difference
`||` এবং `??` এক নয়।

```javascript
console.log(0 || 10);
console.log(0 ?? 10);
```

**Expected Output:**
```text
10
0
```

---

## 21. `Object.hasOwn()`

**English Explanation:**  
`Object.hasOwn()` checks whether an object directly contains a specified property.

**সহজ বাংলা Explanation:**  
কোনো property সরাসরি object-এর নিজের property কি না, তা check করতে `Object.hasOwn()` ব্যবহার করা হয়।

**Example:**
```javascript
const user = {
  name: "Sakib",
  age: 22
};

console.log(Object.hasOwn(user, "name"));
console.log(Object.hasOwn(user, "city"));
```

**Expected Output:**
```text
true
false
```

---
## 22. `in` Operator

**English Explanation:**  
The `in` operator checks whether a property exists in an object or anywhere in its prototype chain.

**সহজ বাংলা Explanation:**  
কোনো property object-এর মধ্যে অথবা তার prototype chain-এ আছে কি না, তা check করতে `in` operator ব্যবহার করা হয়।

**Example:**
```javascript
const user = {
  name: "Sakib",
  age: 22
};

console.log("name" in user);
console.log("city" in user);
```

**Expected Output:**
```text
true
false
```

> **Difference:** `Object.hasOwn()` শুধু নিজের property check করে। `in` operator নিজের property এবং inherited property দুটোই check করে।

---

## 23. `JSON.stringify()` and `JSON.parse()`

**English Explanation:**  
`JSON.stringify()` converts a JavaScript value into a JSON string. `JSON.parse()` converts a valid JSON string into a JavaScript value.

**সহজ বাংলা Explanation:**  
JavaScript object-কে JSON string-এ convert করতে `JSON.stringify()` ব্যবহার করা হয়। JSON string-কে আবার JavaScript object-এ convert করতে `JSON.parse()` ব্যবহার করা হয়।

**Example:**
```javascript
const user = {
  name: "Sakib",
  age: 22
};

const jsonData = JSON.stringify(user);

console.log(jsonData);

const parsedData = JSON.parse(jsonData);

console.log(parsedData.name);
```

**Expected Output:**
```text
{"name":"Sakib","age":22}
Sakib
```

---

## 24. Object Reference and Equality

**English Explanation:**  
Objects are compared by reference, not by their property values. Two objects with identical properties are not equal unless they refer to the same object.

**সহজ বাংলা Explanation:**  
JavaScript-এ দুটি object-এর properties একই হলেও তারা আলাদা object হলে `===` দিয়ে compare করলে `false` পাওয়া যায়। কারণ object comparison reference অনুযায়ী হয়।

**Example:**
```javascript
const user1 = {
  name: "Sakib"
};

const user2 = {
  name: "Sakib"
};

console.log(user1 === user2);

const user3 = user1;

console.log(user1 === user3);
```

**Expected Output:**
```text
false
true
```

---

## 25. Common Mistakes

1. Confusing shallow copy with deep copy.
2. Thinking `Object.freeze()` freezes nested objects automatically.
3. Forgetting that objects are compared by reference.
4. Confusing `||` with `??`.
5. Using dot notation for dynamic property access.
6. Forgetting that `Object.assign()` modifies its target.
7. Assuming `Object.keys()` includes inherited properties.
8. Assuming `const` makes an object immutable.

---

## 26. Interview Questions

1. What is object destructuring?
2. What is nested destructuring?
3. What is the difference between spread and rest operators?
4. What is shallow copy?
5. What is deep copy?
6. What is the difference between `Object.assign()` and spread?
7. What is `structuredClone()`?
8. What is the difference between `Object.keys()`, `Object.values()`, and `Object.entries()`?
9. What is the difference between `Object.freeze()` and `Object.seal()`?
10. What are property descriptors?
11. What are getters and setters?
12. What is a prototype?
13. What is the prototype chain?
14. What is optional chaining?
15. What is the difference between `||` and `??`?
16. What is the difference between `Object.hasOwn()` and `in`?
17. Why are two identical objects not equal using `===`?
18. What is the difference between JSON and JavaScript objects?

---

## 27. Practice Problems

### Beginner Level
1. Extract object properties using destructuring.
2. Rename object properties during destructuring.
3. Set default values using destructuring.
4. Create a new object using spread operator.
5. Convert an object into an array using `Object.entries()`.

### Intermediate Level
1. Extract nested object properties.
2. Merge three objects using spread.
3. Remove a property using destructuring and rest.
4. Convert an array of key-value pairs into an object.
5. Create a deep copy using `structuredClone()`.

### Advanced Level
1. Create a getter and setter for a full name.
2. Prevent object modifications using `Object.freeze()`.
3. Create an object using `Object.create()`.
4. Check own and inherited properties.
5. Compare two objects and explain reference equality.

---

## 28. Summary

| Concept | Purpose |
| :--- | :--- |
| **Destructuring** | Extract object properties |
| **Spread** | Copy and merge properties |
| **Rest** | Collect remaining properties |
| **`Object.keys()`** | Get property names |
| **`Object.values()`** | Get property values |
| **`Object.entries()`** | Get key-value pairs |
| **`Object.fromEntries()`** | Create object from entries |
| **`Object.assign()`** | Copy properties |
| **`structuredClone()`** | Deep clone supported data |
| **`Object.freeze()`** | Prevent property changes |
| **`Object.seal()`** | Prevent adding/removing properties |
| **Getters & Setters** | Control property access |
| **Prototype** | Share properties and methods |
| **Optional Chaining** | Safely access nested properties |
| **Nullish Coalescing** | Provide fallback values |

> **Final Goal:** Understand advanced JavaScript objects and apply them confidently in real-world JavaScript and React projects.

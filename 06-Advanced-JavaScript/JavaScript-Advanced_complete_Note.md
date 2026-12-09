# 🚀 Advanced JavaScript — Complete Learning Notes

A complete guide to ES6+ Features, JavaScript Core Concepts, and Additional Advanced Topics.

- **Level:** Intermediate to Advanced
- **Language:** English + সহজ বাংলা
- **Purpose:** Learning, Practice, Interview Preparation & GitHub Documentation
---
# 📚 Table of Contents

- [01. Introduction to Advanced JavaScript](#01-introduction-to-advanced-javascript)

- [02. ES6+ Features](#02-es6-features)
  - [02.01 Modern Variables (let, const)](#0201-modern-variables-let-const)
  - [02.02 Arrow Functions](#0202-arrow-functions)
  - [02.03 Template Literals](#0203-template-literals)
  - [02.04 Destructuring](#0204-destructuring)
  - [02.05 Spread Operator](#0205-spread-operator)
  - [02.06 Rest Operator](#0206-rest-operator)
  - [02.07 Enhanced Object Literals](#0207-enhanced-object-literals)
  - [02.08 Default Parameters](#0208-default-parameters)
  - [02.09 Optional Chaining](#0209-optional-chaining)
  - [02.10 Nullish Coalescing](#0210-nullish-coalescing)
  - [02.11 Modules (Import & Export)](#0211-modules-import--export)
  - [02.12 Array & Object Modern Methods](#0212-array--object-modern-methods)

- [03. JavaScript Core Concepts](#03-javascript-core-concepts)
  - [03.01 Data Types](#0301-data-types)
  - [03.02 Primitive vs Non-Primitive](#0302-primitive-vs-non-primitive)
  - [03.03 Pass by Value vs Reference](#0303-pass-by-value-vs-reference)
  - [03.04 Scope](#0304-scope)
  - [03.05 Hoisting](#0305-hoisting)
  - [03.06 Temporal Dead Zone (TDZ)](#0306-temporal-dead-zone-tdz)
  - [03.07 Closure](#0307-closure)
  - [03.08 Execution Context](#0308-execution-context)
  - [03.09 Call Stack](#0309-call-stack)
  - [03.10 Lexical Environment](#0310-lexical-environment)
  - [03.11 this Keyword](#0311-this-keyword)
  - [03.12 Prototype](#0312-prototype)
  - [03.13 Prototypal Inheritance](#0313-prototypal-inheritance)
  - [03.14 Event Loop](#0314-event-loop)
  - [03.15 Microtask & Macrotask Queue](#0315-microtask--macrotask-queue)
  - [03.16 Synchronous vs Asynchronous](#0316-synchronous-vs-asynchronous)
  - [03.17 Equality (== vs ===)](#0317-equality--vs-)
  - [03.18 null vs undefined](#0318-null-vs-undefined)
  - [03.19 NaN](#0319-nan)
  - [03.20 Truthy vs Falsy](#0320-truthy-vs-falsy)
  - [03.21 Shallow Copy vs Deep Copy](#0321-shallow-copy-vs-deep-copy)

- [04. Additional Advanced Topics](#04-additional-advanced-topics)
  - [04.01 Higher-Order Functions](#0401-higher-order-functions)
  - [04.02 Callback Functions](#0402-callback-functions)
  - [04.03 First-Class Functions](#0403-first-class-functions)
  - [04.04 Pure Functions](#0404-pure-functions)
  - [04.05 Recursion](#0405-recursion)
  - [04.06 IIFE](#0406-iife)
  - [04.07 call(), apply() & bind()](#0407-call-apply--bind)
  - [04.08 Constructor Functions](#0408-constructor-functions)
  - [04.09 Classes](#0409-classes)
  - [04.10 Static Methods](#0410-static-methods)
  - [04.11 Getters & Setters](#0411-getters--setters)
  - [04.12 Iterators](#0412-iterators)
  - [04.13 Generators](#0413-generators)
  - [04.14 Map & Set](#0414-map--set)
  - [04.15 WeakMap & WeakSet](#0415-weakmap--weakset)
  - [04.16 Promise Methods](#0416-promise-methods)
  - [04.17 Microtask & Macrotask Queues](#0417-microtask--macrotask-queues)
  - [04.18 Error Handling](#0418-error-handling)
  - [04.19 Regular Expressions (RegExp)](#0419-regular-expressions-regexp)
  - [04.20 Symbols](#0420-symbols)
  - [04.21 BigInt](#0421-bigint)
  - [04.22 Property Descriptors](#0422-property-descriptors)
  - [04.23 Object.freeze() & Object.seal()](#0423-objectfreeze--objectseal)
  - [04.24 JSON Serialization](#0424-json-serialization)
  - [04.25 Memory Management & Garbage Collection](#0425-memory-management--garbage-collection)

- [05. Practice Problems](#05-practice-problems)
- [06. Interview Questions](#06-interview-questions)
- [07. Common Mistakes](#07-common-mistakes)
- [08. Revision Checklist](#08-revision-checklist)
- [09. Learning Resources](#09-learning-resources)
- [10. Conclusion](#10-conclusion)
---

## 02. ES6+ Features

ES6 (ECMAScript 2015) introduced important JavaScript features. These features make code cleaner, more readable, and easier to maintain.

---

### 1. let & const

#### English Explanation
`let` and `const` are modern ways to declare variables in JavaScript.
- `let`: Used when a variable's value needs to change.
- `const`: Used when a variable should not be reassigned.

Both are block-scoped.

#### সহজ বাংলা Explanation
আগে JavaScript-এ variable declare করার জন্য `var` ব্যবহার করা হতো। ES6 থেকে `let` এবং `const` এসেছে।
- `let` ব্যবহার করবো যখন variable-এর value পরিবর্তন হতে পারে।
- `const` ব্যবহার করবো যখন variable-টিকে নতুন value assign করতে চাই না।

#### Syntax
```javascript
let variableName = value;
const variableName = value;
```

#### Example
```javascript
let age = 20;
age = 25;

const country = "Bangladesh";

console.log(age);
console.log(country);
```

**Expected Output:**
```text
25
Bangladesh
```

#### Important Difference
| Feature | `var` | `let` | `const` |
| :--- | :--- | :--- | :--- |
| **Scope** | Function | Block | Block |
| **Reassign** | Yes | Yes | No |
| **Redeclare in same scope** | Yes | No | No |
| **Hoisted** | Yes | Yes | Yes |
| **Before declaration** | `undefined` | TDZ error | TDZ error |

> **Important:** `const` object বা array-এর property পরিবর্তন করা যায়, কিন্তু variable-টিকে নতুন object বা array দিয়ে reassign করা যায় না।

```javascript
const user = {
    name: "Sakib"
};

user.name = "Rahim";

console.log(user.name);
```

**Output:**
```text
Rahim
```

#### Common Mistakes
- `const` declare করার সময় initial value না দেওয়া।
- `let` এবং `const`-কে function-scoped মনে করা।
- `const` object-এর property পরিবর্তন করা যাবে না মনে করা।

#### Practice
1. `let` দিয়ে একটি `score` variable তৈরি করো এবং update করো। `const` দিয়ে একটি `student` object তৈরি করো।
2. `var`, `let`, `const`-এর scope পরীক্ষা করো।

---

### 2. Arrow Functions

#### English Explanation
Arrow functions provide a shorter syntax for writing functions. They also have lexical `this`, meaning they do not create their own `this` binding.

#### সহজ বাংলা Explanation
Arrow function হলো function লেখার একটি short syntax। এটি বিশেষভাবে callback এবং array methods-এর ক্ষেত্রে অনেক ব্যবহার হয়।

#### Syntax
```javascript
const functionName = (parameters) => {
    // code
};
```

#### Example
```javascript
const add = (a, b) => {
    return a + b;
};

console.log(add(10, 20));
```

**Output:**
```text
30
```

#### Short Syntax
```javascript
const square = number => number * number;

console.log(square(5));
```

**Output:**
```text
25
```

#### Arrow Function vs Regular Function
| Regular Function | Arrow Function |
| :--- | :--- |
| Own `this` binding | Lexical `this` |
| Can be used as constructor | Cannot be used with `new` |
| Has `arguments` object | No own `arguments` |
| Traditional syntax | Short syntax |

> **Important:** Arrow functions-এর নিজস্ব `this` নেই। তাই object method হিসেবে ব্যবহার করার সময় সতর্ক থাকতে হবে।

```javascript
const user = {
    name: "Sakib",

    regularFunction() {
        console.log(this.name);
    },

    arrowFunction: () => {
        console.log(this.name);
    }
};

user.regularFunction();
user.arrowFunction();
```

প্রথমটি `Sakib` print করবে। দ্বিতীয়টির `this` surrounding lexical scope থেকে আসবে, তাই সাধারণ browser script-এ `undefined` হতে পারে।

#### Practice
1. Arrow function দিয়ে দুইটি সংখ্যার যোগফল বের করো এবং একটি number-এর square বের করো।
2. Arrow function দিয়ে array-এর প্রতিটি element double করো।

---

### 3. Template Literals

#### English Explanation
Template literals allow us to create strings using backticks (`` ` ``) and insert expressions using `${}`.

#### সহজ বাংলা Explanation
আগে string-এর মধ্যে variable বসাতে `+` ব্যবহার করতে হতো। Template literals ব্যবহার করলে সহজেই variable এবং expression বসানো যায়।

#### Syntax
```javascript
`Text ${expression}`
```

#### Example
```javascript
const name = "Sakib";
const age = 22;

const message = `My name is ${name} and I am ${age} years old.`;

console.log(message);
```

**Output:**
```text
My name is Sakib and I am 22 years old.
```

#### Expression Example
```javascript
const a = 10;
const b = 20;

console.log(`Total: ${a + b}`);
```

**Output:**
```text
Total: 30
```

#### Multiline String
```javascript
const message = `
Hello,
Welcome to JavaScript.
Keep Learning!
`;

console.log(message);
```

#### Real-Life Use Cases
- Dynamic message
- HTML templates
- API data display
- User profile information

#### Practice
1. Name ও age দিয়ে একটি introduction তৈরি করো।
2. দুইটি সংখ্যার result template literal দিয়ে দেখাও।
3. একটি product-এর name ও price দিয়ে message তৈরি করো।

---

### 4. Destructuring

#### English Explanation
Destructuring allows us to extract values from arrays or properties from objects and assign them to variables.

#### সহজ বাংলা Explanation
Array বা object থেকে data বের করে সহজে আলাদা variable-এ রাখার পদ্ধতিকে destructuring বলে।

#### A. Array Destructuring
```javascript
const colors = ["Red", "Green", "Blue"];

const [first, second, third] = colors;

console.log(first);
console.log(second);
console.log(third);
```

**Output:**
```text
Red
Green
Blue
```

#### B. Object Destructuring
```javascript
const student = {
    name: "Sakib",
    age: 22,
    department: "CSE"
};

const { name, age } = student;

console.log(name);
console.log(age);
```

**Output:**
```text
Sakib
22
```

#### C. Renaming Variables
```javascript
const user = {
    name: "Sakib"
};

const { name: userName } = user;

console.log(userName);
```

**Output:**
```text
Sakib
```

#### D. Default Value
```javascript
const numbers = [10];

const [a, b = 20] = numbers;

console.log(a, b);
```

**Output:**
```text
10 20
```

#### E. Nested Destructuring
```javascript
const student = {
    name: "Sakib",
    address: {
        city: "Dhaka"
    }
};

const {
    address: { city }
} = student;

console.log(city);
```

**Output:**
```text
Dhaka
```

#### Practice
1. Array থেকে প্রথম তিনটি value destructure করো।
2. Object থেকে `name`, `age` বের করো।
3. Nested object থেকে `city` বের করো।

---

### 5. Spread Operator

#### English Explanation
The spread operator (`...`) expands iterable elements or object properties into another array, object, or function call.

#### সহজ বাংলা Explanation
Spread operator কোনো array বা object-এর value-গুলোকে ছড়িয়ে দেয়।

#### Example: Array Copy
```javascript
const numbers = [10, 20, 30];

const newNumbers = [...numbers];

console.log(newNumbers);
```

**Output:**
```text
[10, 20, 30]
```

#### Merge Arrays
```javascript
const a = [1, 2];
const b = [3, 4];

const result = [...a, ...b];

console.log(result);
```

**Output:**
```text
[1, 2, 3, 4]
```

#### Object Spread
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

**Output:**
```text
{ name: "Sakib", age: 22, city: "Dhaka" }
```
#### Function Argument
```javascript
const numbers = [10, 20, 30];

console.log(Math.max(...numbers));
```

**Output:**
```text
30
```

> **Important:** Spread দিয়ে copy করলে nested object-এর ক্ষেত্রে এটি shallow copy তৈরি করে।

#### Practice
1. দুইটি array merge করো।
2. একটি object copy করে নতুন property যোগ করো।
3. Array-এর maximum value বের করো।

---

### 6. Rest Operator

#### English Explanation
The rest operator (`...`) collects multiple elements into a single array or object.

#### সহজ বাংলা Explanation
Rest operator একাধিক value-কে এক জায়গায় collect করে।

#### Example
```javascript
function add(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

console.log(add(10, 20, 30));
```

**Output:**
```text
60
```

#### Rest in Destructuring
```javascript
const numbers = [10, 20, 30, 40];

const [first, ...remaining] = numbers;

console.log(first);
console.log(remaining);
```

**Output:**
```text
10
[20, 30, 40]
```

#### Spread vs Rest
| Spread | Rest |
| :--- | :--- |
| Expands values | Collects values |
| Used in function calls | Used in function parameters |
| Used in array/object copying | Used in destructuring |

#### Important Rules
- Rest parameter অবশ্যই শেষ parameter হতে হবে।
- একটি function-এ একাধিক rest parameter দেওয়া যায় না।

#### Practice
1. Rest parameter দিয়ে unlimited sum function তৈরি করো।
2. Array-এর প্রথম element রেখে বাকিগুলো collect করো।
3. Function-এ একাধিক argument নিয়ে average বের করো।

---

### 7. Default Parameters

#### English Explanation
Default parameters provide default values when an argument is missing or explicitly passed as `undefined`.

#### সহজ বাংলা Explanation
Function call করার সময় কোনো argument না দিলে default value ব্যবহার করা যায়।

#### Example
```javascript
function greet(name = "Guest") {
    return `Hello, ${name}`;
}

console.log(greet("Sakib"));
console.log(greet());
```

**Output:**
```text
Hello, Sakib
Hello, Guest
```

> **Important:** `null` দিলে default parameter ব্যবহার হবে না।

```javascript
function show(value = 100) {
    console.log(value);
}

show(undefined);
show(null);
```

**Output:**
```text
100
null
```

#### Practice
1. Default country parameter তৈরি করো।
2. Default discount দিয়ে price calculation করো।
3. Default value সহ greeting function তৈরি করো।

---

### 8. Enhanced Object Literals

#### English Explanation
Enhanced object literals provide shorter syntax for defining object properties and methods.

#### A. Property Shorthand
```javascript
const name = "Sakib";
const age = 22;

const student = {
    name,
    age
};

console.log(student);
```

**Output:**
```text
{ name: "Sakib", age: 22 }
```

#### B. Method Shorthand
```javascript
const user = {
    name: "Sakib",

    greet() {
        return `Hello ${this.name}`;
    }
};

console.log(user.greet());
```

**Output:**
```text
Hello Sakib
```

#### C. Computed Property Names
```javascript
const key = "email";

const user = {
    [key]: "sakib@example.com"
};

console.log(user);
```

**Output:**
```text
{ email: "sakib@example.com" }
```

#### Practice
1. Shorthand property দিয়ে `student` object তৈরি করো এবং object-এর মধ্যে method তৈরি করো।
2. Dynamic property name ব্যবহার করো।

---

### 9. Optional Chaining

#### English Explanation
Optional chaining (`?.`) safely accesses nested object properties or methods without throwing an error when an intermediate value is `null` or `undefined`.

#### সহজ বাংলা Explanation
কোনো object-এর nested property না থাকলে সাধারণত error হতে পারে। Optional chaining ব্যবহার করলে error না দিয়ে `undefined` return করে।

#### Example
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

**Output:**
```text
Dhaka
undefined
```

#### Optional Method Call
```javascript
const user = {};

user.greet?.();
```

যদি `greet` method না থাকে, তাহলে error হবে না।

#### Practice
1. Nested object থেকে `city` safely access করো।
2. Optional chaining দিয়ে missing phone number access করো এবং optional method call পরীক্ষা করো।

---

### 10. Nullish Coalescing

#### English Explanation
The nullish coalescing operator (`??`) returns the right-hand value only when the left-hand value is `null` or `undefined`.

#### সহজ বাংলা Explanation
কোনো value যদি শুধু `null` বা `undefined` হয়, তখন default value দেওয়ার জন্য `??` ব্যবহার করা হয়।

#### Example
```javascript
const username = null;

const result = username ?? "Guest";

console.log(result);
```

**Output:**
```text
Guest
```

#### Difference Between `||` and `??`
```javascript
console.log(0 || 100);
console.log(0 ?? 100);

console.log("" || "Default");
console.log("" ?? "Default");
```

**Output:**
```text
100
0
Default

```

#### Important
| Operator | Default কখন নেয়? |
| :--- | :--- |
| `\|\|` | যেকোনো falsy value হলে |
| `??` | শুধু `null` বা `undefined` হলে |

#### Practice
1. Nullish coalescing দিয়ে default username তৈরি করো এবং `0` value নিয়ে `||` এবং `??` compare করো।
2. Empty string নিয়ে দুই operator-এর behavior পরীক্ষা করো।

---

### 11. Ternary Operator

#### English Explanation
The ternary operator is a short alternative to an `if...else` statement.

#### Syntax
```javascript
condition ? expressionIfTrue : expressionIfFalse;
```

#### Example
```javascript
const age = 20;

const result = age >= 18 ? "Adult" : "Minor";

console.log(result);
```

**Output:**
```text
Adult
```

#### Nested Ternary
```javascript
const marks = 85;

const grade =
    marks >= 80 ? "A+" :
    marks >= 70 ? "A" :
    marks >= 60 ? "A-" : "Fail";

console.log(grade);
```

**Output:**
```text
A+
```

> **Important:** Nested ternary বেশি ব্যবহার করলে code পড়া কঠিন হতে পারে। জটিল logic-এর জন্য `if...else` ভালো।

#### Practice
1. Age দিয়ে adult/minor check করো এবং marks দিয়ে grade বের করো।
2. Number positive না negative check করো।

---

### 12. Modules: import & export

#### English Explanation
JavaScript modules allow us to split code into separate files and share variables, functions, and classes between them.

#### সহজ বাংলা Explanation
বড় project-এ সব code একটি file-এ না রেখে বিভিন্ন file-এ ভাগ করে রাখা হয়। `export` দিয়ে কোনো কিছু বাইরে পাঠানো হয় এবং `import` দিয়ে অন্য file-এ ব্যবহার করা হয়।

#### Named Export
`math.js`
```javascript
export const add = (a, b) => a + b;

export const subtract = (a, b) => a - b;
```

`app.js`
```javascript
import { add, subtract } from "./math.js";

console.log(add(10, 5));
console.log(subtract(10, 5));
```

**Output:**
```text
15
5
```

#### Default Export
`greet.js`
```javascript
export default function greet(name) {
    return `Hello ${name}`;
}
```

`app.js`
```javascript
import greet from "./greet.js";

console.log(greet("Sakib"));
```

**Output:**
```text
Hello Sakib
```

#### Important Difference
| Named Export | Default Export |
| :--- | :--- |
| Multiple named exports possible | One default export per module |
| Import uses `{}` | Import does not require `{}` |
| Import name must match unless aliased | Import name can be chosen freely |

#### Browser Setup
```html
<script type="module" src="app.js"></script>
```

#### Practice
1. একটি `math.js` file তৈরি করো।
2. `add` এবং `subtract` function export করো।
3. অন্য file-এ import করে ব্যবহার করো।

---

## 03. JavaScript Core Concepts

এই অংশটি সবচেয়ে গুরুত্বপূর্ণ। এখানে JavaScript-এর internal behavior, memory, execution এবং language rules বুঝতে হবে।

---

### 13. Primitive vs Non-Primitive

#### English Explanation
JavaScript data types are broadly divided into primitive and non-primitive types.

#### Primitive Types
- String
- Number
- Boolean
- Undefined
- Null
- BigInt
- Symbol

Primitive values are immutable values.

#### Non-Primitive Types
- Object
- Array
- Function
- Date
- Map
- Set

These are objects or object-based structures.

#### Example
```javascript
let a = 10;
let b = a;

b = 20;

console.log(a);
console.log(b);
```

**Output:**
```text
10
20
```

#### Object Example
```javascript
const user1 = {
    name: "Sakib"
};

const user2 = user1;

user2.name = "Rahim";

console.log(user1.name);
console.log(user2.name);
```

**Output:**
```text
Rahim
Rahim
```

#### Comparison
| Primitive | Non-Primitive |
| :--- | :--- |
| String, Number, Boolean etc. | Object, Array, Function etc. |
| Value is immutable | Object properties can be changed |
| Assignment copies the value | Assignment copies the reference value |
| Compared by value | Objects are compared by identity |

> **Important:** JavaScript-এ Array এবং Function-ও object category-এর অন্তর্ভুক্ত।

#### Practice
1. Primitive variable copy করে পরিবর্তন করো।
2. Object copy করে property পরিবর্তন করো।
3. Array-এর reference behavior পরীক্ষা করো।

---

### 14. Pass by Value vs Reference

#### English Explanation
JavaScript function arguments are passed by value. For objects, the copied value is a reference to the same object.

#### সহজ বাংলা Explanation
JavaScript-এ function-এ argument পাঠানোর সময় value copy হয়। Primitive হলে value-এর copy যায়। Object হলে reference-এর copy যায়। তাই function-এর ভেতর object-এর property পরিবর্তন করলে original object-ও পরিবর্তিত হতে পারে।

#### Primitive Example
```javascript
let number = 10;

function changeValue(value) {
    value = 50;
}

changeValue(number);

console.log(number);
```

**Output:**
```text
10
```

#### Object Example
```javascript
const user = {
    name: "Sakib"
};

function changeName(person) {
    person.name = "Rahim";
}

changeName(user);

console.log(user.name);
```

**Output:**
```text
Rahim
```

#### Reassignment Example
```javascript
let user = {
    name: "Sakib"
};

function replaceUser(person) {
    person = {
        name: "Rahim"
    };
}

replaceUser(user);

console.log(user.name);
```

**Output:**
```text
Sakib
```

> **Important Interview Point:** JavaScript is pass-by-value. Object references are also passed by value. JavaScript is not traditionally pass-by-reference.

---
### 15. Scope

#### English Explanation
Scope determines where variables can be accessed in a program.

#### Types of Scope
1. Global Scope
2. Function Scope
3. Block Scope

#### A. Global Scope
```javascript
const name = "Sakib";

function showName() {
    console.log(name);
}

showName();
console.log(name);
```

**Output:**
```text
Sakib
Sakib
```

#### B. Function Scope
```javascript
function test() {
    var age = 22;
    console.log(age);
}

test();

// console.log(age); // ReferenceError
```

#### C. Block Scope
```javascript
if (true) {
    let city = "Dhaka";
    const country = "Bangladesh";

    console.log(city);
}

// console.log(city); // ReferenceError
```

#### `var` vs `let` Scope
```javascript
if (true) {
    var a = 10;
    let b = 20;
}

console.log(a);
// console.log(b);
```

**Output:**
```text
10
```

#### Scope Chain
JavaScript কোনো variable খুঁজে না পেলে বাইরের lexical scope-এ খোঁজে। এভাবে outer scope পর্যন্ত search চলতে পারে।

#### Practice
1. Global variable তৈরি করো।
2. Function-এর ভেতরে local variable তৈরি করো।
3. Block scope পরীক্ষা করো।
4. Scope chain-এর উদাহরণ তৈরি করো।

---

### 16. Hoisting

#### English Explanation
Hoisting describes how JavaScript processes declarations before executing code. It does not mean that JavaScript physically moves all code to the top.

#### সহজ বাংলা Explanation
JavaScript execution-এর আগে declarations process করে। এর কারণে কিছু variable বা function declaration code-এ declaration-এর আগেও access করা যায়।

#### `var` Example
```javascript
console.log(a);

var a = 10;
```

**Output:**
```text
undefined
```

**Conceptually:**
```javascript
var a;

console.log(a);

a = 10;
```

#### `let` Example
```javascript
// console.log(age);

let age = 22;
```

এখানে declaration-এর আগে access করলে `ReferenceError` হবে।

#### Function Declaration
```javascript
greet();

function greet() {
    console.log("Hello JavaScript");
}
```

**Output:**
```text
Hello JavaScript
```

#### Function Expression
```javascript
// greet(); // TypeError or ReferenceError depending on declaration

const greet = function () {
    console.log("Hello");
};
```

#### Important
- `var` declaration initialized with `undefined` during its setup.
- `let` and `const` are initialized when execution reaches their declarations.
- Function declarations can be called before their source position.

---

### 17. Temporal Dead Zone (TDZ)

#### English Explanation
The Temporal Dead Zone is the period between entering a scope and the point where a `let` or `const` variable is initialized.

#### সহজ বাংলা Explanation
`let` বা `const` variable scope-এ প্রবেশ করার পর declaration line execute হওয়ার আগ পর্যন্ত সময়কে TDZ বলে। এই সময় variable access করলে `ReferenceError` হয়।

#### Example
```javascript
{
    // TDZ starts

    // console.log(name); // ReferenceError

    let name = "Sakib";

    // TDZ ends
    console.log(name);
}
```

**Output:**
```text
Sakib
```

> **Important:** TDZ শুধু block scope-এর বিষয় নয়; function এবং module scope-এও হতে পারে।

#### Practice
1. `let` দিয়ে TDZ পরীক্ষা করো এবং `const` দিয়ে TDZ পরীক্ষা করো।
2. `var` এবং `let`-এর behavior compare করো।

---

### 18. Closure

#### English Explanation
A closure is created when a function remembers and can access variables from its outer lexical scope, even after that outer function has finished executing.

#### সহজ বাংলা Explanation
কোনো inner function তার outer function-এর variable মনে রাখতে পারে, এমনকি outer function execution শেষ হওয়ার পরেও। এটিই closure।

#### Example
```javascript
function outer() {
    let count = 0;

    function inner() {
        count++;
        console.log(count);
    }

    return inner;
}

const counter = outer();

counter();
counter();
counter();
```

**Output:**
```text
1
2
3
```

#### How It Works
1. `outer()` execute হয় এবং `count` variable তৈরি হয়।
2. `inner` function return হয়। `outer()` শেষ হলেও `inner` function `count` access করতে পারে।
3. প্রতিবার call করলে `count` update হয়।

#### Real-Life Use Cases
- Data privacy
- Counter functions
- Function factories
- Event handlers
- Maintaining state

#### Practice
1. Counter function তৈরি করো।
2. Private balance function তৈরি করো।
3. Multiplier function তৈরি করো।

---

### 19. Execution Context

#### English Explanation
An execution context is the environment in which JavaScript code is evaluated and executed.

#### Main Types
1. Global Execution Context
2. Function Execution Context
3. Eval Execution Context (less commonly used)

#### Execution Context Phases
- **Creation Phase:**
  - Environment setup
  - Variable and function declarations processing
  - Scope and `this` setup
- **Execution Phase:**
  - Code executes line by line.
  - Values are assigned.
  - Functions are called.

#### Example
```javascript
var name = "Sakib";

function greet() {
    var message = "Hello";

    console.log(message);
}

greet();
```

#### Conceptual Flow
```text
Global Execution Context
        |
        | greet() called
        v
Function Execution Context
        |
        | function completes
        v
Returns to Global Context
```

> **Important:** Execution context এবং call stack সম্পর্কিত, কিন্তু একই জিনিস নয়। Execution context হলো execution environment; call stack হলো execution contexts-এর tracking mechanism।

---

### 20. Call Stack

#### English Explanation
The call stack is a Last In, First Out (LIFO) structure used to track function execution.

#### সহজ বাংলা Explanation
কোন function কখন call হচ্ছে এবং কোন function শেষ হওয়ার পর কোথায় ফিরে যাবে, সেটি track করার জন্য call stack ব্যবহৃত হয়।

#### Example
```javascript
function first() {
    console.log("First");

    second();
}

function second() {
    console.log("Second");

    third();
}

function third() {
    console.log("Third");
}

first();
```

**Output:**
```text
First
Second
Third
```

#### Call Stack Flow
```text
first()
  |
  └── second()
        |
        └── third()
```

`third()` শেষ হলে সেটি stack থেকে বের হয়, তারপর `second()`, এরপর `first()`।

#### Stack Overflow
```javascript
function repeat() {
    repeat();
}

repeat();
```

এটি শেষ না হওয়া recursive call তৈরি করে। ফলে call stack overflow হতে পারে।

#### Practice
1. তিনটি nested function তৈরি করো।
2. Function call order predict করো এবং recursion দিয়ে stack behavior পরীক্ষা করো।

---

### 21. Lexical Environment

#### English Explanation
A lexical environment is an internal structure that stores identifier bindings and references to the outer lexical environment.

#### সহজ বাংলা Explanation
কোন scope-এর মধ্যে কোন variable আছে এবং বাইরের কোন scope থেকে variable access করা যাবে, সেই সম্পর্ক বোঝাতে lexical environment ধারণাটি ব্যবহৃত হয়।

#### Example
```javascript
const globalName = "Sakib";

function outer() {
    const outerName = "Rahim";

    function inner() {
        const innerName = "Karim";

        console.log(globalName);
        console.log(outerName);
        console.log(innerName);
    }

    inner();
}

outer();
```

**Output:**
```text
Sakib
Rahim
Karim
```

#### Lexical Environment Chain
```text
Global Environment
       |
       v
Outer Function Environment
       |
       v
Inner Function Environment
```
> **Important:** JavaScript lexical scoping ব্যবহার করে। Function কোথায় লেখা হয়েছে, সেটি তার outer scope নির্ধারণ করে; কোথা থেকে call হয়েছে, সেটি নয়।
### 22. this Keyword

#### English Explanation
`this` refers to a value determined by how a function is called, except for arrow functions, which inherit `this` lexically.

#### সহজ বাংলা Explanation
`this` keyword-এর value function কীভাবে call হচ্ছে তার ওপর নির্ভর করে।

#### A. Object Method
```javascript
const user = {
    name: "Sakib",

    showName() {
        console.log(this.name);
    }
};

user.showName();
```

**Output:**
```text
Sakib
```

#### B. Regular Function
```javascript
function show() {
    console.log(this);
}

show();
```

Strict mode-এ `this` হবে `undefined`; non-strict browser script-এ global object হতে পারে।

#### C. Arrow Function
```javascript
const user = {
    name: "Sakib",

    show: () => {
        console.log(this.name);
    }
};

user.show();
```

Arrow function নিজের `this` তৈরি করে না। Surrounding lexical scope-এর `this` ব্যবহার করে।

#### D. Constructor
```javascript
function Student(name) {
    this.name = name;
}

const student = new Student("Sakib");

console.log(student.name);
```

**Output:**
```text
Sakib
```

> **Important:** `this`-এর behavior নির্ভর করে call site এবং function type-এর ওপর।

---

### 23. Prototype

#### English Explanation
A prototype is an object from which another object can inherit properties and methods.

#### সহজ বাংলা Explanation
JavaScript object অন্য object থেকে property এবং method access করতে পারে। এই inheritance system-এর মূল ভিত্তি হলো prototype।

#### Example
```javascript
const user = {
    name: "Sakib"
};

console.log(Object.getPrototypeOf(user));
```

**Output:**
`user` object-এর prototype object দেখাবে।

#### Prototype Method
```javascript
function Person(name) {
    this.name = name;
}

Person.prototype.greet = function () {
    return `Hello ${this.name}`;
};

const person = new Person("Sakib");

console.log(person.greet());
```

**Output:**
```text
Hello Sakib
```

#### Important Difference
- `Person.prototype`: constructor function-এর prototype object, যা `new` দিয়ে তৈরি instance-গুলোর prototype হিসেবে ব্যবহৃত হয়।
- `person`-এর internal prototype: `Person.prototype`-এর দিকে reference করে।

#### Practice
1. Constructor function তৈরি করো।
2. Prototype-এ method যোগ করো।
3. Instance থেকে method access করো।

---

### 24. Prototypal Inheritance

#### English Explanation
Prototypal inheritance allows an object to access properties and methods from another object through the prototype chain.

#### Example
```javascript
const parent = {
    greet() {
        console.log("Hello from parent");
    }
};

const child = Object.create(parent);

child.name = "Sakib";

child.greet();

console.log(child.name);
```

**Output:**
```text
Hello from parent
Sakib
```

#### Prototype Chain
```text
child
  |
  v
parent
  |
  v
Object.prototype
  |
  v
null
```

#### Class Inheritance
```javascript
class Animal {
    eat() {
        console.log("Eating...");
    }
}

class Dog extends Animal {
    bark() {
        console.log("Barking...");
    }
}

const dog = new Dog();

dog.eat();
dog.bark();
```

**Output:**
```text
Eating...
Barking...
```

> **Important:** JavaScript class syntax-এর inheritance-ও prototype-based inheritance-এর ওপর নির্ভর করে।

---

### 25. Event Loop

#### English Explanation
The event loop coordinates execution between the call stack and asynchronous task queues.

#### সহজ বাংলা Explanation
JavaScript-এর main thread-এ call stack থাকে। Asynchronous কাজ complete হলে তার callback queue-তে অপেক্ষা করতে পারে। Event loop দেখে call stack খালি হলে কোন queued task execute করা যাবে।

#### Example
```javascript
console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

console.log("End");
```

**Output:**
```text
Start
End
Timer
```

#### Why?
1. `Start` synchronous code।
2. `setTimeout` timer registration করে।
3. `End` synchronous code execute হয়।
4. Timer callback ready হলে task queue-তে অপেক্ষা করে এবং call stack খালি হলে callback execute হয়।

#### Simplified Flow
```text
Call Stack
    |
    v
Web APIs / Runtime APIs
    |
    v
Task Queues
    |
    v
Event Loop
    |
    v
Call Stack
```

> **Important:** Browser এবং Node.js-এর runtime details আলাদা হতে পারে। Event loop-এর exact scheduling rules বুঝতে microtask এবং task queue-ও শিখতে হবে।

---

### 26. Synchronous vs Asynchronous

#### Synchronous
Code একটার পর একটা execute হয়। আগের কাজ শেষ না হলে পরের কাজ শুরু হয় না।

```javascript
console.log("One");
console.log("Two");
console.log("Three");
```

**Output:**
```text
One
Two
Three
```

#### Asynchronous
কিছু কাজ later completion-এর জন্য schedule করা যায়, যাতে অন্য code execution চলতে পারে।

```javascript
console.log("One");

setTimeout(() => {
    console.log("Two");
}, 1000);

console.log("Three");
```

**Output:**
```text
One
Three
Two
```

#### Comparison
| Synchronous | Asynchronous |
| :--- | :--- |
| Sequential execution | Later completion possible |
| Can block following work | Allows other work to continue |
| Simple flow | Requires scheduling/handling |
| Example: normal calculation | Example: timer, network request |

#### Practice
1. Synchronous code লিখো।
2. `setTimeout()` ব্যবহার করো।
3. Output order predict করো।

---

### 27. Garbage Collection

#### English Explanation
Garbage collection is the automatic process of identifying and reclaiming memory that is no longer reachable.

#### সহজ বাংলা Explanation
যে object বা data আর program থেকে access করা সম্ভব নয়, JavaScript engine তার memory পরে automatically clean করতে পারে।

#### Example
```javascript
let user = {
    name: "Sakib"
};

user = null;
```

এখানে object-এর অন্য কোনো reference না থাকলে সেটি garbage collection-এর জন্য eligible হতে পারে।

#### Mark-and-Sweep Concept
1. Garbage collector reachable objects চিহ্নিত করে।
2. Unreachable objects শনাক্ত করে।
3. Unreachable memory reclaim করতে পারে।

#### Memory Leak Causes
- Unnecessary global variables
- Unremoved event listeners
- Unreleased timers
- Unintended retained references
- Closures holding large unused data

> **Important:** Garbage collection কখন হবে, তা programmer সাধারণত সরাসরি control করতে পারে না।

---

### 28. == vs ===

#### English Explanation
`==` compares values after type coercion when necessary.
`===` compares values without type coercion and checks both type and value.

#### Example
```javascript
console.log(5 == "5");
console.log(5 === "5");
```

**Output:**
```text
true
false
```

#### More Examples
```javascript
console.log(0 == false);
console.log(0 === false);

console.log(null == undefined);
console.log(null === undefined);
```

**Output:**
```text
true
false
true
false
```

#### Comparison
| `==` | `===` |
| :--- | :--- |
| Loose equality | Strict equality |
| May perform type coercion | No type coercion |
| Can produce surprising results | More predictable |

> **Recommendation:** সাধারণত `===` ব্যবহার করো, যদি বিশেষভাবে loose equality দরকার না হয়।

---

### 29. null vs undefined

#### `undefined`
কোনো variable declare করা হয়েছে কিন্তু value assign করা হয়নি, অথবা কোনো property নেই — এমন ক্ষেত্রে `undefined` পাওয়া যেতে পারে।

#### `null`
`null` হলো intentional absence of value বোঝানোর জন্য ব্যবহৃত value।

#### Example
```javascript
let name;

const user = {
    age: 22
};

const selectedUser = null;

console.log(name);
console.log(user.email);
console.log(selectedUser);
```

**Output:**
```text
undefined
undefined
null
```

#### Comparison
| `undefined` | `null` |
| :--- | :--- |
| Missing/uninitialized value | Intentional absence of value |
| `typeof` returns `"undefined"` | `typeof` returns `"object"` |
| Often assigned by JavaScript | Usually assigned intentionally |

> **Important:** `typeof null === "object"` একটি historical JavaScript behavior।

---

### 30. NaN

#### English Explanation
`NaN` stands for Not-a-Number. It represents an invalid numeric result.

#### Example
```javascript
const result = "hello" / 2;

console.log(result);
console.log(Number.isNaN(result));
```

**Output:**
```text
NaN
true
```

#### Important Behavior
```javascript
console.log(NaN === NaN);
console.log(Number.isNaN(NaN));
```

**Output:**
```text
false
true
```

#### How to Check `NaN`
Prefer:
```javascript
Number.isNaN(value);
```

`isNaN()` global function আগে type conversion করতে পারে, কিন্তু `Number.isNaN()` সেই conversion করে না।

#### Practice
1. Invalid number calculation তৈরি করো।
2. `Number.isNaN()` দিয়ে check করো এবং `isNaN()` ও `Number.isNaN()` compare করো।

---
### 31. Truthy vs Falsy

#### English Explanation
JavaScript values are converted to Boolean in Boolean contexts. Falsy values behave like `false`; other values are truthy.

#### Falsy Values
- `false`
- `0`
- `-0`
- `0n`
- `""`
- `null`
- `undefined`
- `NaN`

#### Example
```javascript
console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean("Hello"));
console.log(Boolean([]));
console.log(Boolean({}));
```

**Output:**
```text
false
false
true
true
true
```

> **Important:** Empty array `[]` এবং empty object `{}` truthy।

#### Practical Example
```javascript
const username = "";

if (username) {
    console.log("Username exists");
} else {
    console.log("Username is empty");
}
```

**Output:**
```text
Username is empty
```

#### Practice
নিচের প্রতিটি value-এর Boolean conversion predict করো:
```javascript
Boolean("0");
Boolean("false");
Boolean([]);
Boolean({});
Boolean(null);
Boolean(undefined);
Boolean(" ");
```

---

### 32. Shallow Copy vs Deep Copy

#### Shallow Copy
Shallow copy creates a new outer object, but nested objects may still share references.

#### Deep Copy
Deep copy creates an independent copy of nested data as well.

#### Shallow Copy Example
```javascript
const original = {
    name: "Sakib",
    address: {
        city: "Dhaka"
    }
};

const copy = { ...original };

copy.name = "Rahim";
copy.address.city = "Chittagong";

console.log(original.name);
console.log(original.address.city);
```

**Output:**
```text
Sakib
Chittagong
```

কারণ nested `address` object-এর reference share হয়েছে।

#### Deep Copy with `structuredClone()`
```javascript
const original = {
    name: "Sakib",
    address: {
        city: "Dhaka"
    }
};

const copy = structuredClone(original);

copy.address.city = "Chittagong";

console.log(original.address.city);
console.log(copy.address.city);
```

**Output:**
```text
Dhaka
Chittagong
```

#### Comparison
| Shallow Copy | Deep Copy |
| :--- | :--- |
| Copies outer level | Copies nested structures |
| Nested references may be shared | Nested data is independently copied |
| Usually faster and simpler | May require more memory and processing |
| Spread, `Object.assign` | `structuredClone` for supported values |

> **Important:** `JSON.parse(JSON.stringify(value))` কিছু simple data-এর জন্য copy তৈরি করতে পারে, কিন্তু এটি সব JavaScript value preserve করে না। যেমন `undefined`, functions, symbols, special object types ইত্যাদির ক্ষেত্রে সমস্যা হতে পারে। `structuredClone()` ব্যবহার করার আগে মনে রাখতে হবে এটি functions এবং কিছু বিশেষ value clone করতে পারে না।

---

## 04. Additional Advanced JavaScript Topics

এই অংশের topic-গুলো ES6+ এবং Core Concepts-এর বাইরে আরও গভীর JavaScript knowledge তৈরি করবে।

---

### 33. Higher-Order Functions

#### English Explanation
A higher-order function is a function that accepts another function as an argument, returns a function, or both.

#### Example
```javascript
function calculate(a, b, operation) {
    return operation(a, b);
}

function add(x, y) {
    return x + y;
}

console.log(calculate(10, 20, add));
```

**Output:**
```text
30
```

#### Real-Life Use Cases
- `map()`
- `filter()`
- `reduce()`
- Event listeners
- Reusable utility functions

---

### 34. Callback Functions

#### English Explanation
A callback is a function passed to another function and invoked by that function.

#### Example
```javascript
function greet(name, callback) {
    console.log(`Hello ${name}`);

    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("Sakib", sayBye);
```

**Output:**
```text
Hello Sakib
Goodbye!
```

#### Asynchronous Callback
```javascript
setTimeout(() => {
    console.log("Task completed");
}, 1000);
```

> **Important:** Callback নিজে asynchronous নয়। Callback synchronous বা asynchronous — দুইভাবেই ব্যবহার হতে পারে।

---

### 35. First-Class Functions

#### English Explanation
JavaScript treats functions as first-class citizens. Functions can be assigned to variables, passed as arguments, and returned from other functions.

#### Example
```javascript
const greet = function () {
    return "Hello JavaScript";
};

console.log(greet());
```

**Output:**
```text
Hello JavaScript
```

#### Function as Argument
```javascript
function execute(fn) {
    return fn();
}

console.log(execute(() => "Learning JS"));
```

**Output:**
```text
Learning JS
```

---

### 36. Pure Functions & Side Effects

#### Pure Function
A pure function:
1. Returns the same output for the same input.
2. Does not modify external state or produce observable side effects.

#### Example
```javascript
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));
```

**Output:**
```text
30
```

#### Impure Function
```javascript
let total = 0;

function addToTotal(value) {
    total += value;
    return total;
}
```

এটি বাইরের `total` variable পরিবর্তন করছে।

#### Side Effects
- Modifying external variables
- Updating the DOM
- Writing to files
- Sending network requests
- Logging output

---

### 37. Recursion

#### English Explanation
Recursion occurs when a function calls itself to solve a smaller version of a problem.

#### Example: Factorial
```javascript
function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
}

console.log(factorial(5));
```

**Output:**
```text
120
```

#### Important Parts
- Base case
- Recursive case

Base case না থাকলে infinite recursion এবং stack overflow হতে পারে।

---

### 38. IIFE

#### English Explanation
IIFE stands for Immediately Invoked Function Expression. It is a function expression that runs immediately after being defined.

#### Example
```javascript
(function () {
    console.log("IIFE executed");
})();
```

**Output:**
```text
IIFE executed
```

#### Arrow IIFE
```javascript
(() => {
    console.log("Arrow IIFE");
})();
```

**Output:**
```text
Arrow IIFE
```

#### Use Cases
- Creating a local scope
- Avoiding global variable pollution
- Running initialization code

Modern JavaScript modules also provide their own scope.

---

### 39. call(), apply(), bind()

এই তিনটি method দিয়ে regular function-এর `this` value নির্ধারণ করা যায়।

#### `call()`
Arguments আলাদা আলাদা পাঠানো হয়।

```javascript
function greet(city) {
    console.log(`${this.name} lives in ${city}`);
}

const user = {
    name: "Sakib"
};

greet.call(user, "Dhaka");
```

**Output:**
```text
Sakib lives in Dhaka
```

#### `apply()`
Arguments array হিসেবে পাঠানো হয়।

```javascript
greet.apply(user, ["Dhaka"]);
```

**Output:**
```text
Sakib lives in Dhaka
```

#### `bind()`
নতুন function return করে, যেখানে `this` binding সেট করা থাকে।

```javascript
const newGreet = greet.bind(user, "Dhaka");

newGreet();
```

**Output:**
```text
Sakib lives in Dhaka
```

#### Comparison
| Method | Behavior |
| :--- | :--- |
| `call()` | Immediately invokes function |
| `apply()` | Immediately invokes with argument list |
| `bind()` | Returns a new bound function |

---

### 40. Constructor Functions

#### English Explanation
Constructor functions are regular functions commonly used with `new` to create objects.

#### Example
```javascript
function Student(name, department) {
    this.name = name;
    this.department = department;
}

const student1 = new Student("Sakib", "CSE");

console.log(student1.name);
console.log(student1.department);
```

**Output:**
```text
Sakib
CSE
```

> **Important:** `new` ব্যবহার করলে:
> 1. একটি নতুন object তৈরি হয়।
> 2. নতুন object-এর prototype constructor-এর `prototype` property-এর সঙ্গে যুক্ত হয়।
> 3. Constructor function নতুন object-কে `this` হিসেবে পায়।
> 4. নতুন object return হয়, যদি constructor অন্য কোনো object explicitly return না করে।

---

### 41. Classes & Constructors

#### English Explanation
Classes provide a cleaner syntax for creating objects and implementing inheritance in JavaScript.

#### Example
```javascript
class Student {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    introduce() {
        return `I am ${this.name}, studying ${this.department}`;
    }
}

const student = new Student("Sakib", "CSE");

console.log(student.introduce());
```

**Output:**
```text
I am Sakib, studying CSE
```

#### Inheritance
```javascript
class Person {
    constructor(name) {
        this.name = name;
    }

    greet() {
        console.log(`Hello ${this.name}`);
    }
}

class Student extends Person {
    study() {
        console.log("Studying JavaScript");
    }
}

const student = new Student("Sakib");

student.greet();
student.study();
```

**Output:**
```text
Hello Sakib
Studying JavaScript
```

---

### 42. Static Methods

#### English Explanation
Static methods belong to the class itself rather than its instances.

#### Example
```javascript
class MathHelper {
    static add(a, b) {
        return a + b;
    }
}

console.log(MathHelper.add(10, 20));
```

**Output:**
```text
30
```

> **Important:** সাধারণভাবে static method class-এর মাধ্যমে call করা হয়, instance-এর মাধ্যমে নয়।

---

### 43. Getters & Setters

#### English Explanation
Getters and setters allow controlled access to object properties.

#### Example
```javascript
class User {
    constructor(name) {
        this._name = name;
    }

    get name() {
        return this._name;
    }

    set name(value) {
        this._name = value;
    }
}

const user = new User("Sakib");

console.log(user.name);

user.name = "Rahim";

console.log(user.name);
```

**Output:**
```text
Sakib
Rahim
```

#### Use Cases
- Data validation
- Controlled property access
- Computed properties

---

### 44. Iterators & Iterables

#### English Explanation
An iterable is an object that provides an iterator through `Symbol.iterator`. An iterator is an object that produces values through a `next()` method.

#### Example
```javascript
const numbers = [10, 20, 30];

const iterator = numbers[Symbol.iterator]();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
```

**Output:**
```text
{ value: 10, done: false }
{ value: 20, done: false }
{ value: 30, done: false }
{ value: undefined, done: true }
```

#### Common Iterables
- Array
- String
- Map
- Set

---

### 45. Generators

#### English Explanation
Generators are special functions that can pause and resume execution using `yield`.

#### Example
```javascript
function* generateNumbers() {
    yield 10;
    yield 20;
    yield 30;
}

const generator = generateNumbers();

console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
```

**Output:**
```text
{ value: 10, done: false }
{ value: 20, done: false }
{ value: 30, done: false }
{ value: undefined, done: true }
```

> **Important:** Generator function call করলে সরাসরি final value পাওয়া যায় না; একটি generator object পাওয়া যায়।

---

### 46. Map & Set

#### `Map`
`Map` stores key-value pairs. Keys can be values of any type.

```javascript
const userRoles = new Map();

userRoles.set("Sakib", "Admin");
userRoles.set("Rahim", "Editor");

console.log(userRoles.get("Sakib"));
console.log(userRoles.size);
```

**Output:**
```text
Admin
2
```

#### `Set`
`Set` stores unique values.

```javascript
const numbers = new Set([10, 20, 20, 30]);

console.log(numbers);
console.log(numbers.size);
```

**Output:**
```text
Set(3) { 10, 20, 30 }
3
```

#### Comparison
| `Map` | `Set` |
| :--- | :--- |
| Stores key-value pairs | Stores unique values |
| Keys can be any type | No separate keys |
| `set()` adds/updates entries | `add()` adds values |
| `get()` retrieves values | `has()` checks values |

---

### 47. WeakMap & WeakSet

#### `WeakMap`
`WeakMap` stores key-value pairs where keys must be objects or non-registered symbols supported by the language specification. Object keys are weakly held.

#### Example
```javascript
const weakMap = new WeakMap();

const user = {};

weakMap.set(user, {
    role: "Admin"
});

console.log(weakMap.get(user));
```

**Output:**
```text
{ role: "Admin" }
```
#### `WeakSet`
`WeakSet` stores weakly held object values.

```javascript
const weakSet = new WeakSet();

const user = {};

weakSet.add(user);

console.log(weakSet.has(user));
```

**Output:**
```text
true
```

#### Important Differences
- `WeakMap` এবং `WeakSet` iterable নয়। এদের `size` property নেই।
- Object keys/values-এর weak references garbage collection-এর সঙ্গে কাজ করে।
- এগুলো সাধারণত object-related metadata রাখার জন্য ব্যবহার করা হয়।

---

### 48. Promise Methods

#### `Promise`
`Promise` represents the eventual completion or failure of an asynchronous operation.

#### Promise States
1. Pending
2. Fulfilled
3. Rejected

#### Example
```javascript
const promise = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve("Task completed");
    } else {
        reject("Task failed");
    }
});

promise
    .then(result => console.log(result))
    .catch(error => console.log(error))
    .finally(() => console.log("Finished"));
```

**Output:**
```text
Task completed
Finished
```

#### `Promise.all()`
সব Promise fulfill হলে result array দেয়। কোনো একটি reject হলে returned Promise reject হয়।

```javascript
Promise.all([
    Promise.resolve(10),
    Promise.resolve(20)
]).then(console.log);
```

**Output:**
```text
[10, 20]
```

#### `Promise.allSettled()`
সব Promise settle হওয়া পর্যন্ত অপেক্ষা করে।

```javascript
Promise.allSettled([
    Promise.resolve("Success"),
    Promise.reject("Error")
]).then(console.log);
```

**Output:**
প্রতিটি Promise-এর status এবং value/reason-সহ array।

#### `Promise.race()`
যে Promise আগে settle করে, তার result দেয়।

#### `Promise.any()`
প্রথম fulfilled Promise-এর result দেয়। সব reject হলে `AggregateError` reject করে।

#### Comparison
| Method | Behavior |
| :--- | :--- |
| `all()` | All fulfill required |
| `allSettled()` | Waits for all to settle |
| `race()` | First settled result |
| `any()` | First fulfilled result |

---

### 49. Microtask & Macrotask Queues

#### English Explanation
JavaScript runtimes schedule asynchronous callbacks using different task queues.

#### Microtask Examples
- Promise `.then()`, `.catch()`, `.finally()` call
- `queueMicrotask()`
- `MutationObserver` callbacks in browsers

#### Task (Often Called Macrotask) Examples
- `setTimeout()`
- `setInterval()`
- Browser event callbacks

#### Example
```javascript
console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");
```

**Output:**
```text
Start
End
Promise
Timeout
```

#### Why?
1. Synchronous code first executes.
2. Microtasks are processed after the current task.
3. Timer callback runs in a later task.

> **Important:** এই ordering সাধারণ event-loop model-এর ভিত্তিতে বোঝানো হয়েছে। Browser এবং Node.js-এর কিছু scheduling detail আলাদা হতে পারে।

---

### 50. Error Handling

#### English Explanation
Error handling allows programs to respond to unexpected situations without crashing unnecessarily.

#### `try...catch`
```javascript
try {
    const result = JSON.parse("{invalid json}");
    console.log(result);
} catch (error) {
    console.log("Something went wrong");
}
```

**Output:**
```text
Something went wrong
```

#### `finally`
```javascript
try {
    console.log("Try block");
} catch (error) {
    console.log("Catch block");
} finally {
    console.log("Finally block");
}
```

**Output:**
```text
Try block
Finally block
```
#### `throw`
```javascript
function checkAge(age) {
    if (age < 18) {
        throw new Error("Not eligible");
    }

    return "Eligible";
}

try {
    console.log(checkAge(16));
} catch (error) {
    console.log(error.message);
}
```

**Output:**
```text
Not eligible
```

#### Custom Error
```javascript
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

throw new ValidationError("Invalid input");
```

শেষের example-টি standalone execution-এ uncaught error তৈরি করবে; বাস্তব code-এ উপযুক্ত `try...catch` দিয়ে handle করতে হবে।

---

### 51. Regular Expressions

#### English Explanation
Regular expressions are patterns used to search, match, and manipulate strings.

#### Example
```javascript
const text = "JavaScript is powerful";

const pattern = /JavaScript/;

console.log(pattern.test(text));
```

**Output:**
```text
true
```

#### Common Patterns
| Pattern | Meaning |
| :--- | :--- |
| `\d` | Digit |
| `\w` | Word character |
| `\s` | Whitespace |
| `+` | One or more |
| `*` | Zero or more |
| `^` | Start of string |
| `$` | End of string |
| `.` | Any character except line terminators by default |

#### Example: Find Numbers
```javascript
const text = "My age is 22";

console.log(text.match(/\d+/));
```

**Output:**
```text
["22"]
```

#### Example: Replace
```javascript
const text = "Hello World";

console.log(text.replace(/World/, "JavaScript"));
```

**Output:**
```text
Hello JavaScript
```

---

### 52. Symbols

#### English Explanation
`Symbol` is a primitive data type used to create unique values, often used as object property keys.

#### Example
```javascript
const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1 === id2);
```

**Output:**
```text
false
```

#### Symbol as Object Key
```javascript
const id = Symbol("userId");

const user = {
    name: "Sakib",
    [id]: 101
};

console.log(user[id]);
```

**Output:**
```text
101
```

> **Important:** একই description দিয়ে `Symbol` তৈরি করলেও প্রতিটি `Symbol` unique হয়।

---

### 53. BigInt

#### English Explanation
`BigInt` represents integers larger than the maximum safe integer supported by the `Number` type.

#### Example
```javascript
const bigNumber = 9007199254740993n;

console.log(bigNumber);
console.log(typeof bigNumber);
```

**Output:**
```text
9007199254740993n
bigint
```

#### Calculation
```javascript
const a = 100n;
const b = 200n;

console.log(a + b);
```

**Output:**
```text
300n
```

> **Important:** `BigInt` এবং `Number` সরাসরি arithmetic operation-এ mix করা যায় না।

```javascript
// 10n + 5; // TypeError

console.log(10n + BigInt(5));
```

**Output:**
```text
15n
```

---

### 54. Object Property Descriptors

#### English Explanation
Property descriptors define the behavior of object properties.

#### Example
```javascript
const user = {
    name: "Sakib"
};

console.log(Object.getOwnPropertyDescriptor(user, "name"));
```

A normal object property created using an object literal typically has:
- `writable`: `true`
- `enumerable`: `true`
- `configurable`: `true`

#### Define Property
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

**Output:**
```text
Sakib
```

#### Important
- `writable`: value change করা যাবে কি না।
- `enumerable`: সাধারণ enumeration-এ property দেখা যাবে কি না।
- `configurable`: property delete বা descriptor change করা যাবে কি না।

---

### 55. Object.freeze() & Object.seal()

#### `Object.freeze()`
Object-এর existing properties-এর value পরিবর্তন, property add বা delete করা যায় না।

```javascript
const user = {
    name: "Sakib"
};

Object.freeze(user);

user.name = "Rahim";

console.log(user.name);
```

**Output:**
```text
Sakib
```

#### `Object.seal()`
Existing properties-এর value পরিবর্তন করা যায়, কিন্তু property add বা delete করা যায় না।

```javascript
const user = {
    name: "Sakib"
};

Object.seal(user);

user.name = "Rahim";

console.log(user.name);
```

**Output:**
```text
Rahim
```

#### Comparison
| `freeze()` | `seal()` |
| :--- | :--- |
| Cannot add properties | Cannot add properties |
| Cannot delete properties | Cannot delete properties |
| Cannot modify existing values | Can modify writable existing values |
| Prevents extensions | Prevents extensions |

> **Important:** দুটিই shallow operation। Nested objects automatically frozen বা sealed হয় না।

---

### 56. JSON Serialization

#### English Explanation
JSON (JavaScript Object Notation) is a text format used to exchange structured data.

#### `JSON.stringify()`
JavaScript value-কে JSON string-এ convert করে।

```javascript
const user = {
    name: "Sakib",
    age: 22
};

const jsonData = JSON.stringify(user);

console.log(jsonData);
```

**Output:**
```text
{"name":"Sakib","age":22}
```

#### `JSON.parse()`
JSON string-কে JavaScript value-তে convert করে।

```javascript
const jsonData = '{"name":"Sakib","age":22}';

const user = JSON.parse(jsonData);

console.log(user.name);
```

**Output:**
```text
Sakib
```

> **Important:** JSON-এ JavaScript-এর সব value সরাসরি represent করা যায় না। যেমন `function`, `Symbol`, এবং `undefined` JSON format-এর supported values নয়।
---

### 57. Memory Management

#### English Explanation
Memory management is the process of allocating, using, and releasing memory during program execution.

#### Main Stages
1. Allocate memory.
2. Use allocated memory.
3. Release memory when no longer needed.

#### Example
```javascript
let user = {
    name: "Sakib",
    age: 22
};

user = null;
```

যদি object-এর আর কোনো reachable reference না থাকে, garbage collector ভবিষ্যতে memory reclaim করতে পারে।

#### Common Memory Leak Sources
- Unnecessary global references
- Event listeners not removed when no longer needed
- Timers left running
- Unintentionally retained DOM elements
- Large objects retained by closures

#### Best Practices
- Unused references clear করো।
- প্রয়োজন না হলে timers বন্ধ করো এবং event listeners cleanup করো।
- অপ্রয়োজনীয় global variables এড়িয়ে চলো এবং বড় data structure ব্যবহারের পর প্রয়োজনীয় cleanup করো।

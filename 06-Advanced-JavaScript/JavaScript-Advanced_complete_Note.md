# 🚀 Advanced JavaScript — Complete Learning Notes

A complete guide to ES6+ Features, JavaScript Core Concepts, and Additional Advanced Topics.

- **Level:** Intermediate to Advanced
- **Language:** English + সহজ বাংলা
- **Purpose:** Learning, Practice, Interview Preparation & GitHub Documentation

---

## 📚 Table of Contents

### 02. ES6+ Features
1. [let & const](#1-let--const)
2. [Arrow Functions](#2-arrow-functions)
3. [Template Literals](#3-template-literals)
4. [Destructuring](#4-destructuring)
5. [Spread Operator](#5-spread-operator)
6. [Rest Operator](#6-rest-operator)
7. [Default Parameters](#7-default-parameters)
8. [Enhanced Object Literals](#8-enhanced-object-literals)
9. [Optional Chaining](#9-optional-chaining)
10. [Nullish Coalescing](#10-nullish-coalescing)
11. [Ternary Operator](#11-ternary-operator)
12. [Modules: import & export](#12-modules-import--export)

### 03. JavaScript Core Concepts
13. [Primitive vs Non-Primitive](#13-primitive-vs-non-primitive)
14. [Pass by Value vs Reference](#14-pass-by-value-vs-reference)
15. [Scope](#15-scope)
16. [Hoisting](#16-hoisting)
17. [Temporal Dead Zone (TDZ)](#17-temporal-dead-zone-tdz)
18. [Closure](#18-closure)
19. [Execution Context](#19-execution-context)
20. [Call Stack](#20-call-stack)
21. [Lexical Environment](#21-lexical-environment)
*(Remaining core & additional advanced topics will follow in the next parts)*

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

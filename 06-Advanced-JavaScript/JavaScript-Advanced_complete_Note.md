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

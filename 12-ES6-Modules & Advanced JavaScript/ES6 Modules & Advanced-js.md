<h1 align="left">⚡- ES6 Modules & Advanced JavaScript</h1>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-Advanced-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript Advanced">
  <img src="https://img.shields.io/badge/Level-Advanced-green?style=for-the-badge" alt="Advanced Level">
</p>

<p align="center">
  <b>Master ES6 Modules, OOP, Collections, Iterators, Generators, Browser Storage, Performance Optimization and Advanced JavaScript Concepts.</b>
</p>

---

## 📚 Table of Contents

- [01. Advanced JavaScript Introduction](#01-advanced-javascript-introduction)
  - [01.01 What is Advanced JavaScript?](#0101-what-is-advanced-javascript)
  - [01.02 Why Learn Advanced JavaScript?](#0102-why-learn-advanced-javascript)
- [02. Object-Oriented JavaScript](#02-object-oriented-javascript)
  - [02.01 Classes](#0201-classes)
  - [02.02 Constructor](#0202-constructor)
  - [02.03 Inheritance](#0203-inheritance)
  - [02.04 Encapsulation](#0204-encapsulation)
  - [02.05 Static Methods](#0205-static-methods)
  - [02.06 Getters and Setters](#0206-getters-and-setters)
- [03. Map and Set Collections](#03-map-and-set-collections)
  - [03.01 Map](#0301-map)
  - [03.02 Set](#0302-set)
  - [03.03 WeakMap](#0303-weakmap)
  - [03.04 WeakSet](#0304-weakset)
- [04. Symbol](#04-symbol)
  - [04.01 What is Symbol?](#0401-what-is-symbol)
  - [04.02 Symbol as Object Property](#0402-symbol-as-object-property)
  - [04.03 Well-Known Symbols](#0403-well-known-symbols)
- [05. Iterators and Generators](#05-iterators-and-generators)
  - [05.01 Iterators](#0501-iterators)
  - [05.02 Iterable Protocol](#0502-iterable-protocol)
  - [05.03 Generators](#0503-generators)
  - [05.04 yield and next()](#0504-yield-and-next)
- [06. Browser Storage](#06-browser-storage)
  - [06.01 Local Storage](#0601-local-storage)
  - [06.02 Session Storage](#0602-session-storage)
  - [06.03 Cookies](#0603-cookies)
  - [06.04 Storage Comparison](#0604-storage-comparison)
- [07. Performance Optimization](#07-performance-optimization)
  - [07.01 Debouncing](#0701-debouncing)
  - [07.02 Throttling](#0702-throttling)
  - [07.03 Debouncing vs Throttling](#0703-debouncing-vs-throttling)
- [08. Regular Expressions](#08-regular-expressions)
  - [08.01 What is RegExp?](#0801-what-is-regexp)
  - [08.02 Regex Syntax](#0802-regex-syntax)
  - [08.03 Regex Methods](#0803-regex-methods)
  - [08.04 Practical Validation](#0804-practical-validation)
- [09. ES6 Modules](#09-es6-modules)
  - [09.01 What is a Module?](#0901-what-is-a-module)
  - [09.02 Named Export and Import](#0902-named-export-and-import)
  - [09.03 Default Export and Import](#0903-default-export-and-import)
  - [09.04 Mixed Exports](#0904-mixed-exports)
  - [09.05 Module Scope](#0905-module-scope)
  - [09.06 Dynamic Import](#0906-dynamic-import)
  - [09.07 Import and Export Best Practices](#0907-import-and-export-best-practices)
- [10. Complete Advanced JavaScript Project](#10-complete-advanced-javascript-project)
- [11. Common Mistakes](#11-common-mistakes)
- [12. Interview Questions](#12-interview-questions)
- [13. Practice Problems](#13-practice-problems)
- [14. Revision Checklist](#14-revision-checklist)

---

## 01. Advanced JavaScript Introduction

### 01.01 What is Advanced JavaScript?

#### 🇬🇧 English Explanation
**Advanced JavaScript** refers to deeper language concepts, browser APIs, design patterns, performance techniques, and features used to build maintainable and scalable applications.

#### 🇧🇩 সহজ বাংলা Explanation
JavaScript-এর basic syntax, function, array, object, DOM, events এবং API শেখার পর language-এর আরও powerful feature ও advanced concept শেখাকে **Advanced JavaScript** বলা হয়।

#### 📋 Advanced Topics
- Object-Oriented Programming
- Classes and Inheritance
- Encapsulation
- Map and Set
- WeakMap and WeakSet
- Symbol
- Iterators and Generators
- Local Storage and Session Storage
- Cookies
- Debouncing and Throttling
- Regular Expressions
- ES6 Modules
- Dynamic Import

---

### 01.02 Why Learn Advanced JavaScript?

Advanced JavaScript helps developers:
- Write reusable and maintainable code
- Organize large projects
- Manage application state
- Improve performance
- Work with browser storage
- Build scalable applications
- Understand modern libraries and frameworks
- Prepare for advanced interviews

#### 🌍 Real-Life Applications

| Concept | Real-Life Application |
| :--- | :--- |
| **Classes** | User, Product, Cart models |
| **Inheritance** | Reusable related classes |
| **Encapsulation** | Protect internal state |
| **Map** | Store keyed data |
| **Set** | Remove duplicate values |
| **WeakMap** | Associate metadata with objects |
| **Generator** | Lazy data processing |
| **Local Storage** | Save theme or preferences |
| **Session Storage** | Temporary tab-specific state |
| **Cookies** | Authentication/session-related data |
| **Debouncing** | Search input optimization |
| **Throttling** | Scroll and resize optimization |
| **RegExp** | Form validation and text matching |
| **Modules** | Organize application files |
| **Dynamic Import** | Load features on demand |

---

## 02. Object-Oriented JavaScript

### 02.01 Classes

#### 🇬🇧 English Explanation
A **class** is a template for creating objects with shared properties and methods. JavaScript classes provide a structured syntax for working with objects and prototype-based inheritance.

#### 🇧🇩 সহজ বাংলা Explanation
একই ধরনের অনেক object তৈরি করতে `class` ব্যবহার করা যায়। ধরো, তোমার website-এ অনেক user থাকবে। প্রত্যেক user-এর `name`, `email` এবং login করার method থাকতে পারে। একটি class তৈরি করে সেই class থেকে অনেক user object তৈরি করা যায়।

#### 📌 Syntax
```javascript
class ClassName {
    constructor() {
        // Initialize properties
    }

    methodName() {
        // Method logic
    }
}
```

#### 💡 Basic Example
```javascript
class Student {
    study() {
        console.log("Student is studying");
    }
}

const student1 = new Student();

student1.study();
```

**Expected Output:**
```text
Student is studying
```

#### 💡 Real-Life Example
```javascript
class Product {
    display() {
        console.log("Product Information");
    }
}

const product1 = new Product();
const product2 = new Product();

product1.display();
product2.display();
```

**Expected Output:**
```text
Product Information
Product Information
```

> **Important:** JavaScript class bodies execute in strict mode. Class declarations are not usable before their declaration is evaluated, unlike some function declarations.

---

### 02.02 Constructor

#### 🇬🇧 English Explanation
A **constructor** is a special method inside a class that runs when a new object is created using `new`. It is commonly used to initialize object properties.

#### 🇧🇩 সহজ বাংলা Explanation
`new` দিয়ে কোনো class থেকে নতুন object তৈরি করলে ভেতরের `constructor` method স্বয়ংক্রিয়ভাবে চলে এবং object-এর initial property গুলো set করে।

---
```javascript
student1.introduce();
```

**Expected Output:**
```text
My name is Sakib
I am 22 years old
```

#### 🔍 Line-by-Line Explanation
- `class Student {` — একটি `Student` class তৈরি করা হচ্ছে।
- `constructor(name, age) {` — Object তৈরি করার সময় `name` এবং `age` receive করবে।
- `this.name = name;` — Current object-এর `name` property set করছে।
- `this.age = age;` — Current object-এর `age` property set করছে।
- `const student1 = new Student("Sakib", 22);` — `Student` class থেকে নতুন object তৈরি হচ্ছে।

#### 💡 Multiple Objects
```javascript
class User {
    constructor(name, role) {
        this.name = name;
        this.role = role;
    }
}

const user1 = new User("Sakib", "Frontend Developer");
const user2 = new User("Tuhin", "Backend Developer");

console.log(user1);
console.log(user2);
```

**Expected Output:**
```text
User {
    name: "Sakib",
    role: "Frontend Developer"
}

User {
    name: "Tuhin",
    role: "Backend Developer"
}
```

> **Note:** Browser console object display environment অনুযায়ী ভিন্ন হতে পারে।

---

### 02.03 Inheritance

#### 🇬🇧 English Explanation
**Inheritance** allows one class to reuse and extend the properties and methods of another class. The class being inherited from is called the **parent** or **base class**. The class that inherits is called the **child** or **derived class**.

#### 🇧🇩 সহজ বাংলা Explanation
একটি class-এর feature অন্য class-এ ব্যবহার করার জন্য **Inheritance** ব্যবহার করা হয়। ধরো, `Person` class-এর `name` এবং `introduce` method আছে। `Student` class `Person` থেকে inherit করলে `Student`-এর object-ও `name` এবং `introduce` method পাবে।

#### 📌 Syntax
```javascript
class Parent {
    // Parent properties and methods
}

class Child extends Parent {
    // Child properties and methods
}
```

#### 💡 Basic Example
```javascript
class Person {
    constructor(name) {
        this.name = name;
    }

    introduce() {
        console.log(`My name is ${this.name}`);
    }
}

class Student extends Person {
    study() {
        console.log("I am studying JavaScript");
    }
}

const student1 = new Student("Sakib");

student1.introduce();
student1.study();
```

**Expected Output:**
```text
My name is Sakib
I am studying JavaScript
```

#### 🔍 Explanation
- `Person` হলো Parent Class।
- `Student` হলো Child Class।
- `extends Person` দিয়ে inheritance করা হয়েছে।
- `Student` parent-এর `introduce()` method ব্যবহার করছে।
- `Student` নিজের `study()` method-ও ব্যবহার করছে।

#### 🔑 `super()`
`super()` parent class-এর constructor call করতে ব্যবহৃত হয়। Derived class-এ constructor লিখলে `this` ব্যবহার করার আগে `super()` call করতে হয়।

#### 💡 Example
```javascript
class Person {
    constructor(name) {
        this.name = name;
    }
}

class Student extends Person {
    constructor(name, course) {
        super(name);
        this.course = course;
    }
}

const student1 = new Student("Sakib", "JS-Master");
console.log(student1.name, student1.course);
```

---
```javascript
class Person {
    constructor(name) {
        this.name = name;
    }
}

class Student extends Person {
    constructor(name, department) {
        super(name);

        this.department = department;
    }

    display() {
        console.log(this.name);
        console.log(this.department);
    }
}

const student1 = new Student("Sakib", "CSE");

student1.display();
```

**Expected Output:**
```text
Sakib
CSE
```

#### 🔁 Method Overriding
Child class parent-এর method নিজের মতো করে redefine করতে পারে।

```javascript
class Animal {
    sound() {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    sound() {
        console.log("Dog barks");
    }
}

const dog = new Dog();

dog.sound();
```

**Expected Output:**
```text
Dog barks
```

---

### 02.04 Encapsulation

#### 🇬🇧 English Explanation
**Encapsulation** means keeping an object's internal state and implementation details controlled behind a public interface. JavaScript supports private class fields using the `#` prefix.

#### 🇧🇩 সহজ বাংলা Explanation
কোনো object-এর internal data সরাসরি বাইরে থেকে access বা modify করা বন্ধ করে controlled method দিয়ে ব্যবহার করাকে **Encapsulation** বলে।

#### 💡 Example
```javascript
class BankAccount {
    #balance = 0;

    deposit(amount) {
        if (amount <= 0) {
            console.log("Invalid amount");
            return;
        }

        this.#balance += amount;
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount();

account.deposit(1000);

console.log(account.getBalance());
```

**Expected Output:**
```text
1000
```

#### ⚠️ Trying to Access Private Field
```javascript
console.log(account.#balance);
```
এটি class-এর বাইরে private field access করার চেষ্টা। ফলে `SyntaxError` হবে।

#### 🎯 Benefits
- Internal data protected থাকে
- Controlled access পাওয়া যায়
- Invalid state তৈরি হওয়ার সম্ভাবনা কমে
- Code maintain করা সহজ হয়

#### 🌍 Real-Life Example
Bank account-এর balance সরাসরি user পরিবর্তন করতে পারবে না। Deposit বা withdraw method দিয়ে balance update করতে হবে।

---

### 02.05 Static Methods

#### 🇬🇧 English Explanation
**Static methods** belong to the class itself rather than individual instances. They are called using the class name.

#### 🇧🇩 সহজ বাংলা Explanation
Static method object তৈরি না করেই class থেকে call করা যায়।

#### 📌 Syntax
```javascript
class ClassName {
    static methodName() {
        // Logic
    }
}

ClassName.methodName();
```

#### 💡 Example
```javascript
class MathHelper {
    static add(a, b) {
        return a + b;
    }
}

console.log(MathHelper.add(10, 20));
```

**Expected Output:**
```text
30
```

> **Important:**
> ```javascript
> const helper = new MathHelper();
> helper.add(10, 20);
> ```
> এভাবে call করলে error হবে, কারণ `add()` static method।

#### 🌍 Real-Life Use Cases
- Utility methods
- Data validation helpers
- Factory methods
- Shared calculations

---

### 02.06 Getters and Setters

#### 🇬🇧 English Explanation
**Getters and setters** provide controlled access to object properties:
- **Getter** reads a value.
- **Setter** updates a value.

#### 🇧🇩 সহজ বাংলা Explanation
কোনো property-এর value read বা update করার সময় custom logic ব্যবহার করতে getter এবং setter ব্যবহার করা যায়।

#### 💡 Example
```javascript
class User {
    constructor(name) {
        this._name = name;
    }

    get name() {
        return this._name;
    }

    set name(newName) {
        if (newName.trim() === "") {
            console.log("Name cannot be empty");
            return;
        }

        this._name = newName;
    }
}

const user = new User("Sakib");

console.log(user.name);

user.name = "Tuhin";

console.log(user.name);
```

**Expected Output:**
```text
Sakib
Tuhin
```

> **Important:** Getter এবং Setter property-এর মতো ব্যবহার হয়। `user.name` লিখলে getter call হয় এবং `user.name = "Tuhin";` লিখলে setter call হয়। `_name` শুধু naming convention অনুযায়ী internal property বোঝায়; এটি নিজে থেকে private নয়। Actual private field চাইলে `#name` ব্যবহার করতে হবে।

---

## 03. Map and Set Collections

### 03.01 Map

#### 🇬🇧 English Explanation
A **Map** is a collection of key-value pairs where keys can be values of any type.

#### 🇧🇩 সহজ বাংলা Explanation
সাধারণ object-এ key সাধারণত string বা symbol হয়। `Map`-এ key হিসেবে string, number, object, function এমনকি অন্য `Map`-ও ব্যবহার করা যায়।

#### 📌 Syntax
```javascript
const map = new Map();
```

#### 💡 Example
```javascript
const userMap = new Map();

userMap.set("name", "Sakib");
userMap.set("age", 22);
userMap.set("role", "Developer");

console.log(userMap.get("name"));
console.log(userMap.get("age"));
console.log(userMap.size);
```

**Expected Output:**
```text
Sakib
22
3
```

#### 📋 Important Map Methods

| Method / Property | Purpose |
| :--- | :--- |
| `set(key, value)` | Add or update entry |
| `get(key)` | Get value |
| `has(key)` | Check key exists |
| `delete(key)` | Delete entry |
| `clear()` | Remove all entries |
| `size` | Number of entries |

#### 🔄 Iterating Map
```javascript
const map = new Map([
    ["name", "Sakib"],
    ["role", "Developer"]
]);

for (const [key, value] of map) {
    console.log(key, value);
}
```

**Expected Output:**
```text
name Sakib
role Developer
```

#### 🧩 Object as Map Key
```javascript
const user1 = { id: 1 };
const user2 = { id: 2 };

const userMap = new Map();

userMap.set(user1, "Sakib");
userMap.set(user2, "Tuhin");

console.log(userMap.get(user1));
console.log(userMap.get(user2));
```

**Expected Output:**
```text
Sakib
Tuhin
```

#### 🌍 Real-Life Use Cases
- User session data
- Cache
- Lookup tables
- Object-based keys
- Counting repeated items

---

### 03.02 Set

#### 🇬🇧 English Explanation
A **Set** is a collection of unique values. Duplicate values are automatically ignored.

#### 🇧🇩 সহজ বাংলা Explanation
Array-তে duplicate value থাকতে পারে। `Set`-এ একই value একাধিকবার add করলে একবারই থাকবে।

#### 💡 Example
```javascript
const numbers = new Set();

numbers.add(10);
numbers.add(20);
numbers.add(10);
numbers.add(30);

console.log(numbers);
console.log(numbers.size);
```

**Expected Output:**
```text
Set(3) {10, 20, 30}
3
```

#### 🧹 Array থেকে Duplicate Remove
```javascript
const numbers = [10, 20, 10, 30, 20, 40];

const uniqueNumbers = [...new Set(numbers)];

console.log(uniqueNumbers);
```

**Expected Output:**
```text
[10, 20, 30, 40]
```

#### 📋 Set Methods

| Method / Property | Purpose |
| :--- | :--- |
| `add(value)` | Add value |
| `has(value)` | Check value |
| `delete(value)` | Delete value |
| `clear()` | Remove all |
| `size` | Number of values |

#### 🌍 Real-Life Use Cases
- Remove duplicate data
- Store unique tags
- Track visited IDs
- Store selected categories

---

### 03.03 WeakMap

#### 🇬🇧 English Explanation
A **WeakMap** stores key-value pairs where keys must be objects or non-registered symbols. Object keys are held weakly, meaning the WeakMap does not keep an otherwise unreachable object alive solely because it is a key.

#### 🇧🇩 সহজ বাংলা Explanation
`WeakMap`-এর key হিসেবে object ব্যবহার করা যায়। Object-এর অন্য কোনো strong reference না থাকলে garbage collector সেটিকে remove করতে পারে, যদিও সেটি `WeakMap`-এর key ছিল।

#### 💡 Example
```javascript
let user = {
    name: "Sakib"
};

const weakMap = new WeakMap();

weakMap.set(user, {
    loginTime: "10:00 AM"
});

console.log(weakMap.get(user));
```

**Expected Output:**
```text
{
    loginTime: "10:00 AM"
}
```

> **Important:** `WeakMap` সাধারণভাবে object key ব্যবহার করে, এর `size` property নেই, এটি iterable নয় (`keys()`, `values()`, বা `entries()` method নেই), এবং garbage collection-এর সঙ্গে compatible weak references ব্যবহার করে।

#### 🌍 Use Cases
- Object metadata
- Private data association
- DOM element metadata
- Caching tied to object lifetime

---

### 03.04 WeakSet

#### 🇬🇧 English Explanation
A **WeakSet** stores unique object references weakly.

#### 🇧🇩 সহজ বাংলা Explanation
`WeakSet`-এ object রাখা যায়, কিন্তু object reference অন্য কোথাও না থাকলে garbage collector সেটিকে collect করতে পারে।

#### 💡 Example
```javascript
let user1 = {
    name: "Sakib"
};

const weakSet = new WeakSet();

weakSet.add(user1);

console.log(weakSet.has(user1));
```

**Expected Output:**
```text
true
```

> **Important:** `WeakSet` object বা non-registered symbol value support করে, iterable নয়, `size` property নেই এবং primitive values store করতে পারে না।

#### 🌍 Use Case
কোন object আগে process হয়েছে, সেটা track করতে `WeakSet` ব্যবহার করা যায়।

---

## 04. Symbol

### 04.01 What is Symbol?

#### 🇬🇧 English Explanation
**Symbol** is a primitive data type used to create unique identifiers.

#### 🇧🇩 সহজ বাংলা Explanation
`Symbol` এমন একটি primitive value, যা unique identifier হিসেবে ব্যবহার করা যায়।

#### 💡 Example
```javascript
const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1 === id2);
```

**Expected Output:**
```text
false
```

#### 🤔 Why?
দুটো `Symbol`-এর description একই হলেও Symbol value আলাদা।

---
### 04.02 Symbol as Object Property
```javascript
const userId = Symbol("userId");

const user = {
    name: "Sakib",
    [userId]: 101
};

console.log(user.name);
console.log(user[userId]);
```

**Expected Output:**
```text
Sakib
101
```

> **Important:** Symbol-keyed properties সাধারণত `Object.keys()` এবং `JSON.stringify()` দিয়ে পাওয়া যায় না। তবে `Object.getOwnPropertySymbols()` বা `Reflect.ownKeys()` দিয়ে Symbol property discover করা যায়।

---

### 04.03 Well-Known Symbols
JavaScript কিছু built-in Symbol ব্যবহার করে language behavior customize করার সুযোগ দেয়।

#### 📋 Examples
- `Symbol.iterator`
- `Symbol.toPrimitive`
- `Symbol.toStringTag`
- `Symbol.hasInstance`

#### 💡 Example: `Symbol.iterator`
```javascript
const numbers = [10, 20, 30];

const iterator = numbers[Symbol.iterator]();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
```

**Expected Output:**
```text
{ value: 10, done: false }
{ value: 20, done: false }
{ value: 30, done: false }
{ value: undefined, done: true }
```

---

## 05. Iterators and Generators

### 05.01 Iterators

#### 🇬🇧 English Explanation
An **Iterator** is an object that provides a sequence of values through its `next()` method. Each call to `next()` returns an object containing:
- `value`
- `done`

#### 🇧🇩 সহজ বাংলা Explanation
Iterator এমন একটি object, যেটা একবারে একটি করে value দেয়। `next()` call করলে পরবর্তী value পাওয়া যায়।

#### 💡 Example
```javascript
const numbers = [10, 20, 30];

const iterator = numbers[Symbol.iterator]();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
```

**Expected Output:**
```text
{ value: 10, done: false }
{ value: 20, done: false }
{ value: 30, done: false }
{ value: undefined, done: true }
```

#### 📋 Iterator Result

| Property | Meaning |
| :--- | :--- |
| `value` | Current value |
| `done` | Whether iteration has finished |

---

### 05.02 Iterable Protocol

#### 🇬🇧 English Explanation
An **iterable** is an object that implements the `Symbol.iterator` method and returns an iterator.

#### 🇧🇩 সহজ বাংলা Explanation
যে object-এর `Symbol.iterator` method আছে এবং সেটি iterator return করে, তাকে iterable বলে।

#### 📋 Common Iterables
- Array
- String
- Map
- Set

#### 💡 Example
```javascript
const name = "JS";

for (const character of name) {
    console.log(character);
}
```

**Expected Output:**
```text
J
S
```

#### 🧩 Custom Iterable
```javascript
const customIterable = {
    values: [10, 20, 30],

    [Symbol.iterator]() {
        let index = 0;
        const values = this.values;

        return {
            next() {
                if (index < values.length) {
                    return {
                        value: values[index++],
                        done: false
                    };
                }

                return {
                    value: undefined,
                    done: true
                };
            }
        };
    }
};

for (const value of customIterable) {
    console.log(value);
}
```

**Expected Output:**
```text
10
20
30
```

---

### 05.03 Generators

#### 🇬🇧 English Explanation
A **Generator Function** is a special function that can pause and resume its execution using the `yield` keyword.

#### 🇧🇩 সহজ বাংলা Explanation
Generator function একবারে সব value return না করে `yield` দিয়ে একটি করে value দিতে পারে। পরে আবার execution resume করা যায়।

#### 📌 Syntax
```javascript
function* generatorName() {
    yield value1;
    yield value2;
}
```

#### 💡 Example
```javascript
function* numbers() {
    yield 10;
    yield 20;
    yield 30;
}

const generator = numbers();

console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
```

**Expected Output:**
```text
{ value: 10, done: false }
{ value: 20, done: false }
{ value: 30, done: false }
{ value: undefined, done: true }
```

---

### 05.04 `yield` and `next()`
- **`yield`**: Generator execution pause করে এবং value produce করে।
- **`next()`**: Generator execution resume করে এবং পরবর্তী `yield` value return করে।

#### 💡 Example
```javascript
function* generateNumbers() {
    console.log("Start");

    yield 1;

    console.log("Continue");

    yield 2;

    console.log("Finish");
}

const generator = generateNumbers();

console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
```

**Expected Output:**
```text
Start
{ value: 1, done: false }

Continue
{ value: 2, done: false }

Finish
{ value: undefined, done: true }
```

> **Important:** Generator function call করলে function body সঙ্গে সঙ্গে execute হয় না। এটি একটি Generator Object return করে।

#### 🌍 Real-Life Use Cases
- Lazy sequences
- Large data processing
- Custom iteration
- Step-by-step execution
- Infinite sequences

---

## 06. Browser Storage

### 06.01 Local Storage

#### 🇬🇧 English Explanation
**Local Storage** is browser storage that allows websites to store string data across browser sessions.

#### 🇧🇩 সহজ বাংলা Explanation
Local Storage-এ data রাখলে browser বন্ধ করে আবার খুললেও সাধারণত data থেকে যায়।

#### 💾 Save Data
```javascript
localStorage.setItem("username", "Sakib");
```

#### 📖 Get Data
```javascript
const username = localStorage.getItem("username");

console.log(username);
```

**Expected Output:**
```text
Sakib
```

#### 🗑️ Remove Data
```javascript
localStorage.removeItem("username");
```

#### 🧹 Clear All Data
```javascript
localStorage.clear();
```

#### 🧩 Store Object
Local Storage শুধু string store করে। Object store করতে JSON ব্যবহার করতে হয়।
```javascript
const user = {
    name: "Sakib",
    role: "Developer"
};

localStorage.setItem("user", JSON.stringify(user));
```

#### 📖 Read Object
```javascript
const storedUser = JSON.parse(localStorage.getItem("user"));

console.log(storedUser.name);
console.log(storedUser.role);
```

**Expected Output:**
```text
Sakib
Developer
```

#### 🌍 Real-Life Use Cases
- Dark Mode Preference
- Language Preference
- Shopping Cart Draft
- User Settings
- Simple Offline Data

---

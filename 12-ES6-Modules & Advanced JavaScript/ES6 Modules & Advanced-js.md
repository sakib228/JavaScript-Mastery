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
> **Security Note:** Local Storage-এ password, session token বা sensitive personal information রাখা উচিত নয়। JavaScript access করতে পারে এমন storage XSS হলে exposed হতে পারে।

---

### 06.02 Session Storage

#### 🇬🇧 English Explanation
**Session Storage** stores string data for a particular browsing context, typically a browser tab.

#### 🇧🇩 সহজ বাংলা Explanation
Session Storage-এ রাখা data সাধারণত ওই tab-এর session চলাকালীন থাকে। Tab বন্ধ করলে session storage data clear হয়ে যায়।

#### 💾 Save Data
```javascript
sessionStorage.setItem("currentStep", "2");
```

#### 📖 Get Data
```javascript
const step = sessionStorage.getItem("currentStep");

console.log(step);
```

**Expected Output:**
```text
2
```

#### 🗑️ Remove Data
```javascript
sessionStorage.removeItem("currentStep");
```

#### 🧹 Clear Data
```javascript
sessionStorage.clear();
```

#### 🌍 Real-Life Use Cases
- Multi-step form progress
- Temporary tab-specific state
- One-session UI state
- Temporary filters

---

### 06.03 Cookies

#### 🇬🇧 English Explanation
**Cookies** are small pieces of data stored by the browser and associated with a website. They can be sent to the server with matching HTTP requests, depending on their attributes and browser rules.

#### 🇧🇩 সহজ বাংলা Explanation
Cookie হলো browser-এ রাখা ছোট data, যা website-এর সঙ্গে associated থাকে। কিছু cookie browser request-এর সঙ্গে server-এ পাঠায়।

#### 🍪 Create Cookie
```javascript
document.cookie = "username=Sakib; path=/";
```

#### 📖 Read Cookies
```javascript
console.log(document.cookie);
```

**Expected Output:**
```text
username=Sakib
```

#### ⏳ Cookie Expiration
```javascript
document.cookie = "username=Sakib; max-age=3600; path=/";
```
`max-age=3600` মানে cookie প্রায় এক ঘণ্টা valid থাকবে।

#### 📋 Cookie Attributes

| Attribute | Purpose |
| :--- | :--- |
| `expires` | Expiration date |
| `max-age` | Lifetime in seconds |
| `path` | URL path scope |
| `domain` | Domain scope |
| `secure` | HTTPS connection-এ পাঠানো |
| `samesite` | Cross-site request behavior control |
| `httponly` | JavaScript access বন্ধ; server সেট করে |

#### 🔒 Important Security Concepts
- `HttpOnly` cookie JavaScript থেকে read করা যায় না।
- `Secure` cookie HTTPS connection-এর জন্য সীমাবদ্ধ।
- `SameSite` cross-site cookie behavior নিয়ন্ত্রণে সাহায্য করে।
- Cookie authentication-এর ক্ষেত্রে server-side security এবং CSRF protection গুরুত্বপূর্ণ।

#### 🌍 Real-Life Use Cases
- Session Management
- Authentication-related session identifiers
- User Preferences
- Server-side session systems

---

### 06.04 Storage Comparison

| Feature | Local Storage | Session Storage | Cookies |
| :--- | :--- | :--- | :--- |
| **Storage type** | Browser storage | Browser storage | Browser cookie store |
| **Data format** | String | String | String |
| **Typical lifetime** | Persistent | Tab session | Configurable |
| **Sent automatically with HTTP requests** | No | No | Matching cookies may be sent |
| **Capacity** | Usually larger than cookies | Usually larger than cookies | Small |
| **JavaScript access** | Yes | Yes | Usually, except `HttpOnly` |
| **Common use** | Preferences | Temporary tab state | Server session and request state |

> **Important:** Local Storage এবং Session Storage দুটোই synchronous API। বড় data বা heavy storage operation-এর জন্য এগুলো UI block করতে পারে। `IndexedDB` বেশি complex structured data-এর জন্য উপযুক্ত হতে পারে।

---

## 07. Performance Optimization

### 07.01 Debouncing

#### 🇬🇧 English Explanation
**Debouncing** delays the execution of a function until a specified time has passed without another call.

#### 🇧🇩 সহজ বাংলা Explanation
User বারবার event trigger করলে function সঙ্গে সঙ্গে প্রতিবার execute না করে, user কিছুক্ষণ থামার পর একবার execute করানোকে **Debouncing** বলে।

#### 🌍 Real-Life Example
Search input-এ user typing করছে। প্রতিটি character-এর জন্য API request না পাঠিয়ে, user typing বন্ধ করার `300ms` পরে request পাঠানো যায়।

#### 💡 Basic Example
```javascript
function debounce(callback, delay) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback.apply(this, args);
        }, delay);
    };
}
```

#### ⚙️ Usage
```javascript
function searchData(value) {
    console.log("Searching:", value);
}

const debouncedSearch = debounce(searchData, 300);

debouncedSearch("J");
debouncedSearch("Ja");
debouncedSearch("Java");
debouncedSearch("JavaScript");
```

**Expected Output:**
```text
Searching: JavaScript
```
শেষ call-এর `300ms` পরে output হবে, যদি এর মধ্যে আর call না হয়।

#### 🔍 Explanation
- `clearTimeout(timer);` — আগের scheduled call cancel করে।
- `setTimeout(...)` — নতুন delay schedule করে।

#### 🌍 Real-Life Use Cases
- Search Suggestions
- API Search
- Form Validation
- Autosave
- Window Resize Handling

---

### 07.02 Throttling

#### 🇬🇧 English Explanation
**Throttling** limits how frequently a function can execute during repeated calls.

#### 🇧🇩 সহজ বাংলা Explanation
User event বারবার trigger করলেও function নির্দিষ্ট interval-এর আগে execute হতে দেয় না।

#### 💡 Example
```javascript
function throttle(callback, delay) {
    let lastCall = 0;

    return function (...args) {
        const now = Date.now();

        if (now - lastCall >= delay) {
            lastCall = now;

            callback.apply(this, args);
        }
    };
}
```

#### ⚙️ Usage
```javascript
function handleScroll() {
    console.log("Scroll Event Handled");
}

const throttledScroll = throttle(handleScroll, 1000);

window.addEventListener("scroll", throttledScroll);
```

#### 🔍 Behavior
এক সেকেন্ডের মধ্যে অনেক scroll event হলেও function সর্বোচ্চ নির্দিষ্ট interval অনুযায়ী execute হবে।

#### 🌍 Real-Life Use Cases
- Scroll Event Handling
- Resize Event Handling
- Mouse Movement Tracking
- Continuous UI Updates

---

### 07.03 Debouncing vs Throttling

| Debouncing | Throttling |
| :--- | :--- |
| শেষ call-এর পরে delay দিয়ে execute করে | নির্দিষ্ট interval অনুযায়ী execute করে |
| Repeated calls timer reset করে | Repeated calls execution rate limit করে |
| Search input-এর জন্য useful | Scroll বা resize-এর জন্য useful |
| User typing শেষ হলে কাজ করে | User action চলার সময় controlled update দেয় |

> **Interview Tip:**
> - Debouncing: "Wait until the user stops triggering the event."
> - Throttling: "Limit how often the function can run."

---

## 08. Regular Expressions

### 08.01 What is RegExp?

#### 🇬🇧 English Explanation
A **Regular Expression** is a pattern used to search, match, validate or replace text.

#### 🇧🇩 সহজ বাংলা Explanation
Text-এর মধ্যে নির্দিষ্ট pattern খুঁজতে বা validate করতে Regular Expression ব্যবহার করা হয়।

#### 💡 Example
```javascript
const pattern = /javascript/i;

console.log(pattern.test("I am learning JavaScript"));
```

**Expected Output:**
```text
true
```

#### 🔍 Explanation
- `/javascript/` — pattern
- `i` flag — case-insensitive matching

---

### 08.02 Regex Syntax

#### 📋 Common Characters

| Pattern | Meaning |
| :--- | :--- |
| `.` | Any character except line terminators by default |
| `\d` | Digit |
| `\D` | Non-digit |
| `\w` | Word character |
| `\W` | Non-word character |
| `\s` | Whitespace |
| `\S` | Non-whitespace |
| `^` | Start of input |
| `$` | End of input |
| `*` | Zero or more |
| `+` | One or more |
| `?` | Zero or one |
| `{n}` | Exactly `n` times |
| `{n,m}` | Between `n` and `m` times |
| `[abc]` | One of `a`, `b` or `c` |
| `[a-z]` | Character in range |
| `[^abc]` | Not `a`, `b` or `c` |
| `()` | Capture group |
| `\|` | OR |

#### 💡 Example: Digits Only
```javascript
const pattern = /^\d+$/;

console.log(pattern.test("12345"));
console.log(pattern.test("123abc"));
```

**Expected Output:**
```text
true
false
```

#### 💡 Example: Starts With
```javascript
const pattern = /^Hello/;

console.log(pattern.test("Hello World"));
console.log(pattern.test("World Hello"));
```

**Expected Output:**
```text
true
false
```

---

### 08.03 Regex Methods

#### `test()`
Returns `true` or `false` depending on whether a match is found.
```javascript
const pattern = /\d+/;

console.log(pattern.test("JavaScript 2026"));
```
**Expected Output:**
```text
true
```

#### `match()`
Returns match information or `null`.
```javascript
const text = "I have 2 apples and 5 oranges";

console.log(text.match(/\d+/g));
```
**Expected Output:**
```text
["2", "5"]
```

#### `replace()`
Replaces matched text.
```javascript
const text = "Hello World";

console.log(text.replace(/World/, "JavaScript"));
```
**Expected Output:**
```text
Hello JavaScript
```

#### `replaceAll()`
```javascript
const text = "cat cat cat";

console.log(text.replaceAll("cat", "dog"));
```
**Expected Output:**
```text
dog dog dog
```

#### 📋 Important Flags

| Flag | Meaning |
| :--- | :--- |
| `g` | Global matching |
| `i` | Case-insensitive |
| `m` | Multiline anchors |
| `s` | Dot matches line terminators |
| `u` | Unicode-aware mode |
| `y` | Sticky matching |
| `d` | Match indices |

---
#### 🇧🇩 সহজ বাংলা Explanation
বড় JavaScript project-এ সব code একটি file-এ না রেখে আলাদা file-এ ভাগ করা যায়। এক file থেকে function, variable বা class export করে অন্য file-এ import করা যায়।

#### 📁 Example Project Structure
```text
12-ES6-Modules/
│
├── index.html
├── main.js
├── math.js
├── user.js
└── utils.js
```

#### 📄 HTML
```html
<script type="module" src="main.js"></script>
```

> **Important:** Browser-এ ES Modules ব্যবহার করলে সাধারণত project local server দিয়ে চালানো উচিত। `file://` দিয়ে সরাসরি open করলে module loading বা CORS-related সমস্যা হতে পারে।

---

### 09.02 Named Export and Import

#### 🇬🇧 English Explanation
**Named exports** allow a module to export multiple values by their names.

#### 🇧🇩 সহজ বাংলা Explanation
একটি file থেকে একাধিক function, variable বা class export করতে চাইলে Named Export ব্যবহার করা যায়।

#### `math.js`
```javascript
export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}
```

#### `main.js`
```javascript
import { add, subtract } from "./math.js";

console.log(add(10, 5));
console.log(subtract(10, 5));
```

**Expected Output:**
```text
15
5
```

> **Important:** Named import-এ export-এর নাম match করতে হয়।

---

### 09.03 Default Export and Import

#### 🇬🇧 English Explanation
A module can have one **default export**.

#### 🇧🇩 সহজ বাংলা Explanation
একটি file থেকে প্রধান একটি value বা function export করতে Default Export ব্যবহার করা হয়।

#### `user.js`
```javascript
export default function getUser() {
    return {
        name: "Sakib",
        role: "Developer"
    };
}
```

#### `main.js`
```javascript
import getUser from "./user.js";

const user = getUser();

console.log(user.name);
console.log(user.role);
```

**Expected Output:**
```text
Sakib
Developer
```

> **Important:** Default import-এর local name নিজের মতো রাখা যায়।
> ```javascript
> import fetchUser from "./user.js";
> ```
> এখানে `fetchUser` local name, যদিও export করা function-এর নাম `getUser`।

---

### 09.04 Mixed Exports
একটি module-এ named export এবং default export দুটোই থাকতে পারে।

#### `utils.js`
```javascript
export const appName = "JavaScript Mastery";

export function greet(name) {
    return `Hello ${name}`;
}

export default function getVersion() {
    return "1.0.0";
}
```

#### `main.js`
```javascript
import getVersion, { appName, greet } from "./utils.js";

console.log(appName);
console.log(greet("Sakib"));
console.log(getVersion());
```

**Expected Output:**
```text
JavaScript Mastery
Hello Sakib
1.0.0
```

---

### 09.05 Module Scope

#### 🇬🇧 English Explanation
Variables and functions declared inside a module are scoped to that module unless exported.

#### 🇧🇩 সহজ বাংলা Explanation
একটি module-এর variable বা function অন্য file-এ সরাসরি access করা যায় না, export না করলে।

#### 💡 Example

#### `secret.js`
```javascript
const secret = "Hidden Data";

export function getSecret() {
    return secret;
}
```

#### `main.js`
```javascript
import { getSecret } from "./secret.js";

console.log(getSecret());
```

**Expected Output:**
```text
Hidden Data
```
`secret` সরাসরি import করা যাবে না, কারণ সেটি export করা হয়নি।

#### 📋 Module Features
- Module scope
- Explicit imports and exports
- Strict mode automatically
- Module code is deferred in browser HTML by default
- Import/export dependency structure

---

### 09.06 Dynamic Import

#### 🇬🇧 English Explanation
**Dynamic Import** loads a module on demand and returns a Promise.

#### 🇧🇩 সহজ বাংলা Explanation
সব module page load-এর সময় import না করে, প্রয়োজন হলে পরে load করতে চাইলে Dynamic Import ব্যবহার করা হয়।

#### 📌 Syntax
```javascript
import("./module.js")
    .then(function (module) {
        // Use module
    });
```

#### 💡 Example

#### `math.js`
```javascript
export function multiply(a, b) {
    return a * b;
}
```

#### `main.js`
```javascript
async function loadMath() {
    const mathModule = await import("./math.js");

    console.log(mathModule.multiply(5, 4));
}

loadMath();
```

**Expected Output:**
```text
20
```

#### 🔘 Dynamic Import with Button
```html
<button id="loadBtn">Load Math Module</button>
```
```javascript
const button = document.getElementById("loadBtn");

button.addEventListener("click", async function () {
    const mathModule = await import("./math.js");

    console.log(mathModule.multiply(10, 5));
});
```

**Expected Output:**
Button click করলে:
```text
50
```

#### 🌍 Real-Life Use Cases
- Lazy Loading
- Large application code splitting
- Load feature only when needed
- Conditional module loading
- Improve initial load performance

---

### 09.07 Import and Export Best Practices
- Keep each module focused on one responsibility.
- Use named exports for multiple related values.
- Use default export when a module has one primary value.
- Avoid circular dependencies where possible.
- Use clear file names.
- Keep module dependencies organized.
- Use dynamic import for features that do not need initial loading.
- Prefer bundlers for production apps with complex module dependencies.
- Use `type="module"` in browser HTML.
- Run browser module projects through a local development server.

---
## 10. Complete Advanced JavaScript Project

### Project: Advanced User Manager

#### ✨ Features
- Create user objects using classes
- Store users in a `Map`
- Keep unique roles in a `Set`
- Save user data in Local Storage
- Use modules to organize code
- Add debounced search
- Validate usernames with RegExp
- Display user information

#### 📁 Project Structure
```text
advanced-user-manager/
│
├── index.html
├── main.js
├── User.js
├── storage.js
└── utils.js
```

#### `User.js`
```javascript
export class User {
    constructor(id, name, role) {
        this.id = id;
        this.name = name;
        this.role = role;
    }

    display() {
        return `${this.name} - ${this.role}`;
    }
}
```

#### `storage.js`
```javascript
export function saveUsers(users) {
    const userArray = Array.from(users.values());

    localStorage.setItem("users", JSON.stringify(userArray));
}

export function loadUsers() {
    const storedUsers = localStorage.getItem("users");

    return storedUsers ? JSON.parse(storedUsers) : [];
}
```

#### `utils.js`
```javascript
export function debounce(callback, delay) {
    let timer;

    return function (...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback.apply(this, args);
        }, delay);
    };
}

export const usernamePattern = /^[a-zA-Z0-9_]{3,16}$/;
```

#### `index.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Advanced User Manager</title>
</head>
<body>

    <h1>Advanced User Manager</h1>

    <form id="userForm">
        <input id="username" placeholder="Username" required>
        <input id="role" placeholder="Role" required>

        <button type="submit">Add User</button>
    </form>

    <input id="search" placeholder="Search users">

    <p id="message"></p>

    <ul id="userList"></ul>

    <script type="module" src="main.js"></script>

</body>
</html>
```

#### `main.js`
```javascript
import { User } from "./User.js";

import { saveUsers, loadUsers } from "./storage.js";

import { debounce, usernamePattern } from "./utils.js";

const userForm = document.getElementById("userForm");
const usernameInput = document.getElementById("username");
const roleInput = document.getElementById("role");

const searchInput = document.getElementById("search");
const message = document.getElementById("message");
const userList = document.getElementById("userList");

const users = new Map();
const roles = new Set();

let nextId = 1;

// Load Stored Users
loadUsers().forEach(function (userData) {
    const user = new User(
        userData.id,
        userData.name,
        userData.role
    );

    users.set(user.id, user);
    roles.add(user.role);

    nextId = Math.max(nextId, user.id + 1);
});

// Display Users
function renderUsers(list = users.values()) {
    userList.textContent = "";

    for (const user of list) {
        const li = document.createElement("li");

        li.textContent = user.display();

        userList.appendChild(li);
    }
}

// Add User
userForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const role = roleInput.value.trim();

    if (!usernamePattern.test(username)) {
        message.textContent =
            "Username must be 3-16 characters and contain only letters, numbers or underscore.";

        return;
    }

    const user = new User(nextId++, username, role);

    users.set(user.id, user);
    roles.add(user.role);

    saveUsers(users);

    message.textContent = "User added successfully!";

    userForm.reset();

    renderUsers();
});

// Debounced Search
const handleSearch = debounce(function () {
    const searchValue = searchInput.value.toLowerCase();

    const filteredUsers = [...users.values()].filter(function (user) {
        return user.name.toLowerCase().includes(searchValue);
    });

    renderUsers(filteredUsers);
}, 300);

searchInput.addEventListener("input", handleSearch);

// Initial Display
renderUsers();
```

#### 🧩 Concepts Used

| Concept | Purpose |
| :--- | :--- |
| **Class** | Create `User` objects |
| **Constructor** | Initialize user properties |
| **Map** | Store users by ID |
| **Set** | Store unique roles |
| **Local Storage** | Persist user data |
| **JSON.stringify** | Convert array to JSON |
| **JSON.parse** | Convert JSON back to data |
| **ES6 Modules** | Organize project files |
| **Dynamic imports** | Load modules when needed |
| **Debouncing** | Optimize search |
| **RegExp** | Validate username |
| **DOM Manipulation** | Display user data |

> **Important Project Notes:**
> - This project stores demo user data in Local Storage.
> - Do not store passwords or sensitive authentication data in Local Storage.
> - Real applications should validate input on the server as well.
> - A production project may need duplicate checks, error handling, accessibility improvements and a database.

---

## 11. Common Mistakes

| Mistake | Problem | Solution |
| :--- | :--- | :--- |
| Calling static method on instance | Method is not available there | Call it using class name |
| Accessing private field outside class | `SyntaxError` | Use public methods |
| Forgetting `super()` in derived constructor | `this` cannot be used before `super()` | Call `super()` first |
| Treating `_property` as private | It is only a naming convention | Use `#property` |
| Using object as Map key without same reference | Key lookup fails | Reuse the same object reference |
| Expecting WeakMap to be iterable | WeakMap has no iteration methods | Use `Map` when iteration is needed |
| Storing object directly in Local Storage | Object becomes string incorrectly | Use `JSON.stringify()` |
| Parsing invalid JSON | `SyntaxError` | Validate and handle errors |
| Storing sensitive tokens in Local Storage | XSS can expose data | Use secure authentication design |
| Using cookies without security attributes | Risky session behavior | Set suitable `Secure`, `HttpOnly`, `SameSite` attributes |
| Debouncing without clearing timer | Multiple callbacks may run | Use `clearTimeout` |
| Throttling without tracking time | Function may execute too frequently | Use timestamps or timer control |
| Forgetting regex anchors | Pattern may match only part of input | Use `^` and `$` for whole-input validation |
| Importing without module setup | Browser may fail to load modules | Use `type="module"` |
| Wrong import path | Module loading error | Check relative path and file extension |
| Confusing default and named exports | Import error | Match the export type |
| Assuming Dynamic Import is synchronous | Module value unavailable immediately | Use `await` or `.then()` |

---

## 12. Interview Questions

### Beginner Level
- **Q1. What is a JavaScript Class?**  
  **Answer:** A class is a template for creating objects with properties and methods.
- **Q2. What is a Constructor?**  
  **Answer:** A special class method that runs when an instance is created and initializes its properties.
- **Q3. What is Inheritance?**  
  **Answer:** A mechanism that allows one class to reuse and extend another class's properties and methods.
- **Q4. What is a Static Method?**  
  **Answer:** A method that belongs to the class itself rather than its instances.
- **Q5. What are Getters and Setters?**  
  **Answer:** Special methods that provide controlled property access and updates.

### Intermediate Level
- **Q6. What is Encapsulation?**  
  **Answer:** Encapsulation keeps internal state and implementation details controlled behind an interface.
- **Q7. What is the difference between Map and Object?**  
  **Answer:** `Map` supports keys of any type and has built-in collection methods; ordinary object keys are generally strings or symbols.
- **Q8. What is Set?**  
  **Answer:** A collection of unique values.
- **Q9. What is the difference between Map and WeakMap?**  
  **Answer:** `Map` is iterable and strongly retains its keys; `WeakMap` weakly retains eligible object keys and is not iterable.
- **Q10. What is Symbol?**  
  **Answer:** A primitive type used to create unique identifiers.
- **Q11. What is an Iterator?**  
  **Answer:** An object that produces values through its `next()` method.
- **Q12. What is a Generator?**  
  **Answer:** A special function that can pause and resume execution using `yield`.

### Advanced Level
- **Q13. What is the difference between Local Storage and Session Storage?**  
  **Answer:** Local Storage generally persists across sessions; Session Storage is associated with a particular browsing context and session.
- **Q14. What is a Cookie?**  
  **Answer:** Small browser-stored data associated with a website and potentially sent with matching HTTP requests.
- **Q15. What is Debouncing?**  
  **Answer:** Delaying a function until a specified period passes without another call.
- **Q16. What is Throttling?**  
  **Answer:** Limiting how frequently a function executes during repeated calls.
- **Q17. What is a Regular Expression?**  
  **Answer:** A pattern used to search, match, validate or replace text.
- **Q18. What is an ES6 Module?**  
  **Answer:** A JavaScript file that can encapsulate code and export values for other modules to import.
- **Q19. What is the difference between Named Export and Default Export?**  
  **Answer:** A module can have multiple named exports but only one default export.
- **Q20. What is Dynamic Import?**  
  **Answer:** A function-like `import()` expression that loads a module on demand and returns a Promise.
- **Q21. Why are modules useful in large applications?**  
  **Answer:** They organize code into reusable files with explicit dependencies and module scope.
- **Q22. What is the difference between Debouncing and Throttling?**  
  **Answer:** Debouncing waits for repeated calls to stop; throttling limits execution frequency.
- **Q23. Why is Local Storage not suitable for sensitive authentication data?**  
  **Answer:** JavaScript can access it, so an XSS vulnerability may expose stored data.
- **Q24. What is the difference between Iterable and Iterator?**  
  **Answer:** An iterable provides a `Symbol.iterator` method; an iterator provides a `next()` method that returns iteration results.

---
## 13. Practice Problems

### Beginner Level
1. Create a `Student` class with `name` and `department`.
2. Create a constructor that initializes `name`, `age` and `role`.
3. Create three objects from the same class.
4. Create a class with a `display` method.
5. Create a parent class and child class using inheritance.
6. Override a parent method in the child class.
7. Create a static method that adds two numbers.
8. Create a getter and setter for a user's `name`.
9. Use a private field to store account balance.
10. Create a class with a `deposit` method.

### Intermediate Level
1. Store user data in a `Map`.
2. Use an object as a `Map` key.
3. Remove duplicate values from an array using `Set`.
4. Create a `WeakMap` that stores metadata for objects.
5. Create a `WeakSet` to track processed objects.
6. Create unique IDs using `Symbol`.
7. Use an Array Iterator and inspect `next()` results.
8. Build a custom iterable object.
9. Create a Generator that produces numbers one at a time.
10. Use a Generator to create a sequence of even numbers.

### Advanced Level
1. Save a user's theme preference in Local Storage.
2. Save temporary form progress in Session Storage.
3. Create and read a cookie.
4. Build a debounced search input.
5. Build a throttled scroll event handler.
6. Compare Debouncing and Throttling with a live example.
7. Validate a username using RegExp.
8. Extract all numbers from a string using RegExp.
9. Split JavaScript code into multiple ES6 modules.
10. Use named and default exports in one module.
11. Create a Dynamic Import example.
12. Build a class-based User Manager.
13. Use `Map` and `Set` to manage users and roles.
14. Persist users to Local Storage.
15. Build a modular search application using Debouncing and RegExp.

### 🎯 Mini Project Challenges

| Project | Concepts |
| :--- | :--- |
| **Student Management** | Classes, Constructor |
| **Bank Account** | Encapsulation, Getters |
| **User Role Manager** | `Map`, `Set` |
| **Object Metadata Tracker** | `WeakMap` |
| **Unique ID Generator** | `Symbol` |
| **Lazy Number Sequence** | Generator |
| **Theme Switcher** | Local Storage |
| **Multi-Step Form** | Session Storage |
| **Search Suggestions** | Debouncing |
| **Scroll Tracker** | Throttling |
| **Username Validator** | RegExp |
| **Modular Calculator** | ES6 Modules |
| **Lazy Feature Loader** | Dynamic Import |
| **Advanced User Manager** | Classes, `Map`, `Set`, Storage, Modules |

---

## 14. Revision Checklist

- [ ] Advanced JavaScript Introduction
- [ ] Classes
- [ ] Constructor
- [ ] Inheritance
- [ ] `extends`
- [ ] `super()`
- [ ] Method Overriding
- [ ] Encapsulation
- [ ] Private Fields
- [ ] Static Methods
- [ ] Getters and Setters
- [ ] `Map`
- [ ] `Set`
- [ ] `WeakMap`
- [ ] `WeakSet`
- [ ] `Symbol`
- [ ] Well-Known Symbols
- [ ] Iterators
- [ ] Iterable Protocol
- [ ] Generators
- [ ] `yield`
- [ ] `next()`
- [ ] Local Storage
- [ ] Session Storage
- [ ] Cookies
- [ ] Storage Comparison
- [ ] Debouncing
- [ ] Throttling
- [ ] Debouncing vs Throttling
- [ ] Regular Expressions
- [ ] Regex Syntax and Flags
- [ ] `test()`
- [ ] `match()`
- [ ] `replace()`
- [ ] ES6 Modules
- [ ] Named Export
- [ ] Default Export
- [ ] Module Scope
- [ ] Dynamic Import
- [ ] Complete Advanced JavaScript Project

---

<h2 align="center">🚀 Phase 08 Completed!</h2>
<p align="center">
  <b>You now understand important advanced JavaScript concepts, browser storage, performance techniques and modular application structure.</b>
</p>
<p align="center">
  Keep Practicing • Keep Building • Keep Pushing to GitHub 🚀
</p>

- **Previous Phase:** Phase 07 — API & Fetch
- **Next Phase:** Phase 09 — Advanced JavaScript Problem Solving & Projects
- ⬅ [Back to JavaScript Mastery](../README.md)

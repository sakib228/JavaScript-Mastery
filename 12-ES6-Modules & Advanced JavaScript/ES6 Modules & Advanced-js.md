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

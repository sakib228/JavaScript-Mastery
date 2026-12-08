# 🔤 01. JavaScript String Basics

**Phase 05 — String Methods**

---

## 📚 Table of Contents
- [1. What Is a String?](#1-what-is-a-string)
- [2. Why Do We Use Strings?](#2-why-do-we-use-strings)
- [3. How to Create Strings](#3-how-to-create-strings)
- [4. String Data Type](#4-string-data-type)
- [5. String Concatenation](#5-string-concatenation)
- [6. String Conversion](#6-string-conversion)
- [7. Escape Characters](#7-escape-characters)
- [8. Real-Life Use Cases](#8-real-life-use-cases)
- [9. Common Mistakes](#9-common-mistakes)
- [10. Interview Questions](#10-interview-questions)
- [11. Practice Problems](#11-practice-problems)
- [Final Revision](#-final-revision)

---

## 1. What Is a String?

**English Explanation:**  
A **String** is a primitive data type in JavaScript used to represent text. A string can contain:
- Letters
- Numbers
- Symbols
- Spaces
- Special characters

**সহজ বাংলা Explanation:**  
JavaScript-এ যেকোনো Text বা লেখা সংরক্ষণ করার জন্য **String** ব্যবহার করা হয়। যেমন:
- Name
- Email
- Address
- Phone number
- Message
- Product name

```javascript
const name = "Sakib";
const university = "BUBT";
const message = "I am learning JavaScript";

console.log(name);
console.log(university);
console.log(message);
```

**Expected Output:**
```text
Sakib
BUBT
I am learning JavaScript
```

---

## 2. Why Do We Use Strings?

We use strings to:
1. Store user information.
2. Display messages.
3. Handle form inputs.
4. Work with API responses.
5. Search and manipulate text.
6. Validate user input.

### Real-Life Example
```javascript
const user = {
  name: "Sakib",
  email: "sakib@example.com",
  role: "Frontend Developer"
};

console.log(user.name);
console.log(user.email);
console.log(user.role);
```

---

## 3. How to Create Strings

JavaScript provides three common ways to create strings.

### A. Single Quotes
```javascript
const text = 'Hello JavaScript';

console.log(text);
```

### B. Double Quotes
```javascript
const text = "Hello JavaScript";

console.log(text);
```

### C. Template Literals
Template literals use backticks (`` ` ``).

```javascript
const text = `Hello JavaScript`;

console.log(text);
```

### Important Difference

| Type | Syntax |
| :--- | :--- |
| **Single Quotes** | `'Hello'` |
| **Double Quotes** | `"Hello"` |
| **Template Literals** | `` `Hello` `` |

> Template literals support variable interpolation and multiline strings.

---

## 4. String Data Type

We can check a value's data type using `typeof`.

```javascript
const name = "Sakib";
const age = 22;

console.log(typeof name);
console.log(typeof age);
```

**Expected Output:**
```text
string
number
```

> **Remember:** `"100"` is a **String**, but `100` is a **Number**.
> ```javascript
> console.log(typeof "100"); // string
> console.log(typeof 100);   // number
> ```

---

## 5. String Concatenation

**English Explanation:**  
Concatenation means joining two or more strings together.

**সহজ বাংলা Explanation:**  
একাধিক String একসাথে যুক্ত করাকে **String Concatenation** বলে।

### Using `+` Operator
```javascript
const firstName = "Md. Sakib";
const lastName = "Hossain";

const fullName = firstName + " " + lastName;

console.log(fullName);
```

**Expected Output:**
```text
Md. Sakib Hossain
```

### Using `+=` Operator
```javascript
let message = "Hello";

message += " JavaScript";

console.log(message);
```

**Expected Output:**
```text
Hello JavaScript
```

### Using Template Literals
```javascript
const name = "Sakib";
const language = "JavaScript";

console.log(`My name is ${name}. I am learning ${language}.`);
```

**Expected Output:**
```text
My name is Sakib. I am learning JavaScript.
```

---

## 6. String Conversion

Sometimes we need to convert other data types into strings. JavaScript provides:
- `String()`
- `.toString()`

### Using `String()`
```javascript
const number = 100;

const result = String(number);

console.log(result);
console.log(typeof result);
```

**Expected Output:**
```text
100
string
```

### Using `.toString()`
```javascript
const number = 500;

const result = number.toString();

console.log(result);
console.log(typeof result);
```

**Expected Output:**
```text
500
string
```

### Important Difference
`String()` can convert `null` and `undefined` into strings:
```javascript
console.log(String(null));      // "null"
console.log(String(undefined)); // "undefined"
```
But calling `.toString()` directly on `null` or `undefined` causes a `TypeError`.

---

## 7. Escape Characters

Escape characters allow us to use special characters inside strings.

| Escape | Meaning |
| :--- | :--- |
| **`\n`** | New Line |
| **`\t`** | Tab |
| **`\'`** | Single Quote |
| **`\"`** | Double Quote |
| **`\\`** | Backslash |

### Example 1: New Line
```javascript
console.log("Hello\nJavaScript");
```

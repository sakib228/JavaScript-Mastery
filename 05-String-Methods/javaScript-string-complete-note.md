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
**Output:**
```text
Hello
JavaScript
```

### Example 2: Single Quote
```javascript
console.log('It\'s JavaScript');
```

**Output:**
```text
It's JavaScript
```

### Example 3: Tab
```javascript
console.log("Name:\tSakib");
```

**Output:**
```text
Name:   Sakib
```

---

## 8. Real-Life Use Cases

### User Information
```javascript
const username = "sakib123";

console.log(`Welcome, ${username}!`);
```

### Product Information
```javascript
const productName = "Laptop";
const price = 55000;

console.log(`Product: ${productName}, Price: ${price}`);
```

### Form Input
```javascript
const email = "sakib@gmail.com";

console.log(typeof email);
```

---

## 9. Common Mistakes

### Mistake 1: Confusing String and Number
```javascript
console.log("5" + 2);
```

**Output:**
```text
52
```
> Because `"5"` is a String, `+` performs string concatenation instead of numeric addition.

### Mistake 2: Using Wrong Quotes
```javascript
const message = "Hello JavaScript;
```
> This creates a `SyntaxError` because the closing quote is missing.

### Mistake 3: Forgetting Backticks
```javascript
const name = "Sakib";

console.log("Hello ${name}");
```

**Output:**
```text
Hello ${name}
```

**Correct:**
```javascript
console.log(`Hello ${name}`); ```  ---  ## 10. Interview Questions  ### Q1. What is a String in JavaScript? A String is a primitive data type used to represent text.  ### Q2. How many ways can we create a string literal? Three common ways: - Single quotes (`'...'`) - Double quotes (`"..."`) - Backticks (`` `...` ``)  ### Q3. What is String Concatenation? Joining two or more strings together.  ### Q4. What is the difference between `"100"` and `100`? `"100"` is a **String**, while `100` is a **Number**.  ### Q5. What does `typeof` return for a string? It returns `"string"`.  ### Q6. What is a template literal? A backtick-based string that supports variable/expression interpolation (`${...}`) and multiline text.

---

## 11. Practice Problems

### Beginner Level
1. Create a variable containing your full name.
2. Store your university name in a string.
3. Create three strings using single quotes, double quotes, and backticks.
4. Check the data type of `"JavaScript"`.
5. Convert `2026` into a string.

### Intermediate Level
1. Join your first name and last name.
2. Create a sentence using template literals.
3. Print two lines using `\n`.
4. Create a message using `+=`.
5. Convert a boolean value into a string.

### Challenge Level
1. Create a product description using three variables.
2. Create a student introduction using template literals.
3. Compare `"10"` and `10` using `typeof`.
4. Create a string containing single quotes and double quotes.
5. Explain why `"5" + 5` produces `"55"`.

---

## 🎯 Final Revision
- String is a primitive data type.
- Strings represent text.
- Three common string literal styles exist.
- `typeof` checks the data type.
- `+` joins strings.
- `String()` converts values into strings.
- Template literals use backticks.
- Escape characters represent special characters.

[⬅ Back to String Methods README](./README.md)

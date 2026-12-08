# 🔤 JavaScript String — Complete Mastery Notes

**JavaScript Mastery | Phase 05 — String Methods**  
**Beginner to Advanced | English + বাংলা | Examples | Practice | Interview**

---

## 📚 Table of Contents

### 01. String Fundamentals
- [1. What is a String?](#1-what-is-a-string)
- [2. Why Do We Use Strings?](#2-why-do-we-use-strings)
- [3. Creating Strings](#3-creating-strings)
- [4. String Data Type](#4-string-data-type)
- [5. Escape Characters](#5-escape-characters)
- [6. String Conversion](#6-string-conversion)

### 02. String Length & Character Access
- [7. String Length](#7-string-length)
- [8. Accessing Characters](#8-accessing-characters)
- [9. `at()` Method](#9-at-method)
- [10. Character Methods](#10-character-methods)

### 03. Searching Methods
- [11. `includes()`](#11-includes)
- [12. `indexOf()`](#12-indexof)
- [13. `lastIndexOf()`](#13-lastindexof)
- [14. `startsWith()`](#14-startswith)
- [15. `endsWith()`](#15-endswith)

### 04. Extraction Methods
- [16. `slice()`](#16-slice)
- [17. `substring()`](#17-substring)
- [18. `slice()` vs `substring()`](#18-slice-vs-substring)

### 05. Modification Methods
- [19. `replace()`](#19-replace)
- [20. `replaceAll()`](#20-replaceall)
- [21. `concat()`](#21-concat)

### 06. Case Conversion
- [22. `toUpperCase()`](#22-touppercase)
- [23. `toLowerCase()`](#23-tolowercase)
- [24. Locale Case Conversion](#24-locale-case-conversion)

### 07. Splitting & Joining
- [25. `split()`](#25-split)
- [26. `join()`](#26-join)
- [27. `split()` vs `join()`](#27-split-vs-join)

### 08. Trimming & Padding
- [28. `trim()`](#28-trim)
- [29. `trimStart()` & `trimEnd()`](#29-trimstart--trimend)
- [30. `padStart()` & `padEnd()`](#30-padstart--padend)

### 09. Template Literals
- [31. Template Literals](#31-template-literals)
- [32. String Interpolation](#32-string-interpolation)
- [33. Multiline Strings](#33-multiline-strings)
- [34. Tagged Templates](#34-tagged-templates)

### 10. Advanced Concepts
- [35. String Immutability](#35-string-immutability)
- [36. String Comparison](#36-string-comparison)
- [37. Regular Expressions](#37-regular-expressions)
- [38. Advanced String Methods](#38-advanced-string-methods)
- [39. Unicode & Emoji](#39-unicode--emoji)

### 11. Problem Solving
- [40. 20 String Coding Problems](#40-20-string-coding-problems)

### 12. Interview Preparation
- [41. Important Interview Questions](#41-important-interview-questions)
- [42. Common Mistakes](#42-common-mistakes)
- [43. Final Revision Checklist](#43-final-revision-checklist)

---

## 01. String Fundamentals

### 1. What is a String?

**English Explanation:**  
A **String** is a primitive data type in JavaScript used to represent text. A string can contain:
- Letters
- Numbers
- Symbols
- Spaces
- Special characters

**সহজ বাংলা Explanation:**  
JavaScript-এ String ব্যবহার করা হয় যেকোনো ধরনের Text সংরক্ষণ করার জন্য। যেমন:
- নিজের নাম
- Email address
- Mobile number
- Message
- Product name
- Website URL

**Example:**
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

### 2. Why Do We Use Strings?

String ব্যবহার করি কারণ JavaScript application-এ অনেক Text নিয়ে কাজ করতে হয়।

#### Real-Life Examples

| Situation | Example |
| :--- | :--- |
| **User Name** | `"Sakib"` |
| **Email** | `"sakib@gmail.com"` |
| **Password** | `"abc123"` |
| **Product Name** | `"Mechanical Keyboard"` |
| **Search Input** | `"JavaScript Tutorial"` |
| **Website URL** | `"https://example.com"` |

**Example:**
```javascript
const user = {
  name: "Sakib",
  email: "sakib@gmail.com",
  role: "Frontend Developer"
};

console.log(user.name);
console.log(user.email);
console.log(user.role);
```

**Output:**
```text
Sakib
sakib@gmail.com
Frontend Developer
```

---

### 3. Creating Strings

JavaScript-এ তিনভাবে String তৈরি করা যায়।

1. **Single Quotes:**
   ```javascript
   const firstName = 'Sakib';
   ```
2. **Double Quotes:**
   ```javascript
   const lastName = "Hossain";
   ```
3. **Backticks:**
   ```javascript
   const university = `BUBT`;
   ```

#### Complete Example
```javascript
const a = 'JavaScript';
const b = "JavaScript";
const c = `JavaScript`;

console.log(a);
console.log(b);
console.log(c);
```

**Output:**
```text
JavaScript
JavaScript
JavaScript
```

> **Important:** Backticks বিশেষভাবে গুরুত্বপূর্ণ, কারণ এগুলো দিয়ে Template Literals ব্যবহার করা যায়।

---

### 4. String Data Type

JavaScript-এ String একটি **Primitive Data Type**।

**Example:**
```javascript
const name = "Sakib";

console.log(typeof name);
```

**Output:**
```text
string
```

#### String vs Number
```javascript
const a = "100";
const b = 100;

console.log(typeof a);
console.log(typeof b);
```

**Output:**
```text
string
number
```

> দুটো দেখতে একই রকম হলেও Data Type আলাদা।

---

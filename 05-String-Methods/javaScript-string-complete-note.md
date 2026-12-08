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
### 5. Escape Characters

Escape Characters ব্যবহার করা হয় String-এর মধ্যে বিশেষ কিছু character দেখানোর জন্য।

| Escape Character | Meaning |
| :--- | :--- |
| **`\n`** | New Line |
| **`\t`** | Tab |
| **`\'`** | Single Quote |
| **`\"`** | Double Quote |
| **`\\`** | Backslash |

**Example:**
```javascript
console.log("Hello\nJavaScript");

console.log("Hello\tJavaScript");

console.log("It's JavaScript");

console.log("I am \"Sakib\"");
```

**Output:**
```text
Hello
JavaScript

Hello	JavaScript

It's JavaScript

I am "Sakib"
```

---

### 6. String Conversion

অন্যান্য Data Type-কে String-এ Convert করা যায়।

#### `String()`
```javascript
const number = 100;

const result = String(number);

console.log(result);
console.log(typeof result);
```

**Output:**
```text
100
string
```

#### `toString()`
```javascript
const number = 500;

const result = number.toString();

console.log(result);
console.log(typeof result);
```

**Output:**
```text
500
string
```

#### Difference

| `String()` | `toString()` |
| :--- | :--- |
| General conversion function | Value-এর method |
| `null` convert করতে পারে | `null`-এর উপর call করা যায় না |
| `undefined` convert করতে পারে | `undefined`-এর উপর call করা যায় না |

```javascript
console.log(String(null));      // "null"
console.log(String(undefined)); // "undefined"
```

---

## 02. String Length & Character Access

### 7. String Length

`length` property দিয়ে String-এর length জানা যায়।

**Syntax:**
```javascript
string.length
```

**Example:**
```javascript
const language = "JavaScript";

console.log(language.length);
```

**Output:**
```text
10
```

**সহজ বাংলা Explanation:**  
String-এর মধ্যে কতগুলো UTF-16 code unit আছে, তা `length` property দিয়ে জানা যায়।

#### Real-Life Example
```javascript
const password = "abc123";

if (password.length >= 6) {
  console.log("Password length valid");
} else {
  console.log("Password too short");
}
```

**Output:**
```text
Password length valid
```

> **Important:** `length` একটি property, method নয়।  
> * ভুল: `language.length();`  
> * সঠিক: `language.length;`

---

### 8. Accessing Characters

String-এর প্রতিটি Character-এর একটি Index থাকে। Index শুরু হয় `0` থেকে।

**Example:**
```javascript
const text = "JavaScript";

console.log(text[0]);
console.log(text[1]);
console.log(text[2]);
console.log(text[3]);
```

**Output:**
```text
J
a
v
a
```

#### Index Diagram
```text
String:  J  a  v  a  S  c  r  i  p  t
Index:   0  1  2  3  4  5  6  7  8  9
```

#### Last Character
```javascript
const text = "JavaScript";

console.log(text[text.length - 1]);
```

**Output:**
```text
t
```

#### Out of Range
```javascript
const text = "Hello";

console.log(text[10]);
```

**Output:**
```text
undefined
```

---

### 9. `at()` Method

`at()` method দিয়ে Index ব্যবহার করে Character access করা যায়। এটির বিশেষ সুবিধা হলো Negative Index ব্যবহার করা যায়।

**Syntax:**
```javascript
string.at(index)
```

**Example:**
```javascript
const text = "JavaScript";

console.log(text.at(0));
console.log(text.at(4));
console.log(text.at(-1));
console.log(text.at(-2));
```

**Output:**
```text
J
S
t
p
```

#### `at()` vs Bracket Notation

| Feature | `at()` | `[]` |
| :--- | :---: | :---: |
| **Positive Index** | Yes | Yes |
| **Negative Index** | Yes | No |
| **Out of Range** | `undefined` | `undefined` |

#### Real-Life Example
```javascript
const username = "sakib";

const lastCharacter = username.at(-1);

console.log(lastCharacter);
```

**Output:**
```text
b
```

---
### 10. Character Methods

JavaScript-এ Character নিয়ে কাজ করার জন্য কিছু গুরুত্বপূর্ণ method রয়েছে।

#### 1. `charAt()`
নির্দিষ্ট Index-এর Character return করে।
```javascript
const text = "JavaScript";

console.log(text.charAt(0));
console.log(text.charAt(4));
```

**Output:**
```text
J
S
```

#### 2. `charCodeAt()`
নির্দিষ্ট Index-এর UTF-16 code unit return করে।
```javascript
const text = "ABC";

console.log(text.charCodeAt(0));
console.log(text.charCodeAt(1));
console.log(text.charCodeAt(2));
```

**Output:**
```text
65
66
67
```

#### 3. `codePointAt()`
Unicode code point return করে।
```javascript
const text = "😊";

console.log(text.codePointAt(0));
```

**Output:**
```text
128522
```

#### Difference

| Method | Return |
| :--- | :--- |
| **`charAt()`** | Character |
| **`charCodeAt()`** | UTF-16 code unit |
| **`codePointAt()`** | Unicode code point |
| **`at()`** | Character |

---

## 03. Searching Methods

### 11. `includes()`

`includes()` check করে কোনো নির্দিষ্ট Text String-এর মধ্যে আছে কি না।

**Syntax:**
```javascript
string.includes(searchValue);
```

**Example:**
```javascript
const text = "I love JavaScript";

console.log(text.includes("JavaScript"));
console.log(text.includes("Python"));
```

**Output:**
```text
true
false
```

#### Real-Life Example
```javascript
const email = "sakib@gmail.com";

if (email.includes("@")) {
  console.log("Email contains @");
} else {
  console.log("Invalid email");
}
```

**Output:**
```text
Email contains @
```

> **Note:** এটি শুধু basic example, সম্পূর্ণ email validation নয়।

---

### 12. `indexOf()`

`indexOf()` কোনো Text প্রথম কোথায় পাওয়া গেছে তার Index return করে।

**Syntax:**
```javascript
string.indexOf(searchValue);
```

**Example:**
```javascript
const text = "JavaScript";

console.log(text.indexOf("a"));
console.log(text.indexOf("S"));
console.log(text.indexOf("z"));
```

**Output:**
```text
1
4
-1
```

> কোনো Text পাওয়া না গেলে `-1` return করে।

#### Starting Position
```javascript
const text = "banana";

console.log(text.indexOf("a", 2));
```

**Output:**
```text
3
```

---

### 13. `lastIndexOf()`

`lastIndexOf()` কোনো Text-এর শেষ occurrence-এর Index return করে।

**Example:**
```javascript
const text = "banana";

console.log(text.indexOf("a"));
console.log(text.lastIndexOf("a"));
```

**Output:**
```text
1
5
```

#### Difference

| Method | কাজ |
| :--- | :--- |
| **`indexOf()`** | প্রথম occurrence |
| **`lastIndexOf()`** | শেষ occurrence |

---

### 14. `startsWith()`

String কোনো নির্দিষ্ট Text দিয়ে শুরু হয়েছে কি না check করে।

**Syntax:**
```javascript
string.startsWith(searchValue);
```

**Example:**
```javascript
const website = "[https://example.com](https://example.com)";

console.log(website.startsWith("https"));
console.log(website.startsWith("http"));
console.log(website.startsWith("www"));
```

**Output:**
```text
true
true
false
```

> **Real-Life Use Case:** URL-এর prefix check করতে এটি ব্যবহার করা যায়।

---

### 15. `endsWith()`

String কোনো নির্দিষ্ট Text দিয়ে শেষ হয়েছে কি না check করে।

**Example:**
```javascript
const fileName = "index.html";

console.log(fileName.endsWith(".html"));
console.log(fileName.endsWith(".js"));
```

**Output:**
```text
true
false
```

#### Real-Life Use Case
```javascript
const file = "app.js";

if (file.endsWith(".js")) {
  console.log("JavaScript File");
}
```

**Output:**
```text
JavaScript File
```

---

## 04. Extraction Methods

### 16. `slice()`

`slice()` String-এর নির্দিষ্ট অংশ extract করে নতুন String return করে।

**Syntax:**
```javascript
string.slice(start, end);
```
- `start` = যে Index থেকে শুরু হবে
- `end` = যে Index-এর আগে শেষ হবে (`end` index include হয় না)

#### Example 1
```javascript
const text = "JavaScript";

console.log(text.slice(0, 4));
```

**Output:**
```text
Java
```

#### Example 2
```javascript
const text = "JavaScript";

console.log(text.slice(4));
```

**Output:**
```text
Script
```

#### Example 3 — Negative Index
```javascript
const text = "JavaScript";

console.log(text.slice(-6));
```

**Output:**
```text
Script
```

#### Example 4
```javascript
const text = "JavaScript";

console.log(text.slice(-6, -3));
```

**Output:**
```text
Scr
```

---
### 17. `substring()`

`substring()` নির্দিষ্ট Index-এর মধ্যবর্তী অংশ return করে।

**Syntax:**
```javascript
string.substring(start, end);
```

**Example:**
```javascript
const text = "JavaScript";

console.log(text.substring(0, 4));
console.log(text.substring(4));
```

**Output:**
```text
Java
Script
```

#### Negative Index
```javascript
const text = "JavaScript";

console.log(text.substring(-3, 4));
```

**Output:**
```text
Java
```

> `substring()` negative value-কে `0` হিসেবে বিবেচনা করে।

---

### 18. `slice()` vs `substring()`

| Feature | `slice()` | `substring()` |
| :--- | :--- | :--- |
| **Extract Text** | Yes | Yes |
| **Negative Index** | Supported | Treated as `0` |
| **Start > End** | Empty String (`""`) | Arguments swapped |
| **Original String** | Unchanged | Unchanged |

**Example:**
```javascript
const text = "JavaScript";

console.log(text.slice(4, 1));
console.log(text.substring(4, 1));
```

**Output:**
```text

ava
```

#### Which One Should You Use?
সাধারণত `slice()` ব্যবহার করাই ভালো, কারণ Negative Index support করে এবং behavior সহজে বোঝা যায়।

> **Note:** `substr()` নামে একটি legacy method আছে। নতুন code-এ এটি ব্যবহার না করে `slice()` ব্যবহার করো।

---

## 05. Modification Methods

### 19. `replace()`

`replace()` String-এর নির্দিষ্ট অংশ replace করে নতুন String return করে।

**Syntax:**
```javascript
string.replace(searchValue, newValue);
```

**Example:**
```javascript
const text = "I love Java";

const result = text.replace("Java", "JavaScript");

console.log(result);
```

**Output:**
```text
I love JavaScript
```

#### Important Example
```javascript
const text = "apple apple apple";

console.log(text.replace("apple", "mango"));
```

**Output:**
```text
mango apple apple
```

> সাধারণ String search value ব্যবহার করলে `replace()` প্রথম occurrence replace করে।

---

### 20. `replaceAll()`

`replaceAll()` সব matching occurrence replace করে।

**Example:**
```javascript
const text = "apple apple apple";

const result = text.replaceAll("apple", "mango");

console.log(result);
```

**Output:**
```text
mango mango mango
```

#### `replace()` vs `replaceAll()`

| `replace()` | `replaceAll()` |
| :--- | :--- |
| String search value হলে প্রথম match | সব match |
| Regex ব্যবহার করা যায় | Global Regex ব্যবহার করা যায় |
| Original String পরিবর্তন করে না | Original String পরিবর্তন করে না |

#### Regex Example
```javascript
const text = "apple apple apple";

console.log(text.replace(/apple/g, "mango"));
```

**Output:**
```text
mango mango mango
```

---

### 21. `concat()`

`concat()` একাধিক String একসাথে যুক্ত করে।

**Syntax:**
```javascript
string1.concat(string2, string3);
```

**Example:**
```javascript
const firstName = "Md. Sakib";
const lastName = "Hossain";

const fullName = firstName.concat(" ", lastName);

console.log(fullName);
```

**Output:**
```text
Md. Sakib Hossain
```

#### Alternative Method
```javascript
const firstName = "Md. Sakib";
const lastName = "Hossain";

console.log(firstName + " " + lastName);
```

**Output:**
```text
Md. Sakib Hossain
```

> Template Literals দিয়েও করা যায়:
> ```javascript
> console.log(`${firstName} ${lastName}`);
> ```

---

## 06. Case Conversion

### 22. `toUpperCase()`

String-এর সব Letter Uppercase করে।

**Example:**
```javascript
const text = "javascript";

console.log(text.toUpperCase());
```

**Output:**
```text
JAVASCRIPT
```

---

### 23. `toLowerCase()`

String-এর সব Letter Lowercase করে।

**Example:**
```javascript
const text = "JAVASCRIPT";

console.log(text.toLowerCase());
```

**Output:**
```text
javascript
```

#### Real-Life Example — Case-Insensitive Check
```javascript
const userInput = "ADMIN";

if (userInput.toLowerCase() === "admin") {
  console.log("Welcome Admin");
}
```

**Output:**
```text
Welcome Admin
```

---

### 24. Locale Case Conversion

কিছু ভাষায় Uppercase/Lowercase conversion-এর বিশেষ নিয়ম থাকে। তাই JavaScript-এ Locale-aware method রয়েছে।

#### Methods
```javascript
text.toLocaleUpperCase();
text.toLocaleLowerCase();
```

**Example:**
```javascript
const text = "istanbul";

console.log(text.toLocaleUpperCase("tr"));
```

**Output:**
```text
İSTANBUL
```

> Turkish ভাষার casing rules-এর কারণে এখানে সাধারণ `I`-এর পরিবর্তে dotted `İ` এসেছে।

---
## 07. Splitting & Joining

### 25. `split()`

`split()` String-কে ভাগ করে Array তৈরি করে।

**Syntax:**
```javascript
string.split(separator);
```

#### Example 1 — Space
```javascript
const text = "I love JavaScript";

const result = text.split(" ");

console.log(result);
```

**Output:**
```text
[ 'I', 'love', 'JavaScript' ]
```

#### Example 2 — Comma
```javascript
const fruits = "Apple,Banana,Mango";

console.log(fruits.split(","));
```

**Output:**
```text
[ 'Apple', 'Banana', 'Mango' ]
```

#### Example 3 — Character
```javascript
const text = "HELLO";

console.log(text.split(""));
```

**Output:**
```text
[ 'H', 'E', 'L', 'L', 'O' ]
```

> **Unicode Note:** Emoji বা complex Unicode text-এর ক্ষেত্রে `split("")` সবসময় visible character অনুযায়ী ভাগ করে না। প্রয়োজনে `[...text]` অথবা `Intl.Segmenter` ব্যবহার করো।

#### Example 4 — Limit
```javascript
const text = "HTML CSS JavaScript React";

console.log(text.split(" ", 2));
```

**Output:**
```text
[ 'HTML', 'CSS' ]
```

---

### 26. `join()`

`join()` Array-এর সব Element-কে যুক্ত করে String তৈরি করে।

**Syntax:**
```javascript
array.join(separator);
```

**Example:**
```javascript
const fruits = ["Apple", "Banana", "Mango"];

console.log(fruits.join(" "));
console.log(fruits.join(", "));
console.log(fruits.join("-"));
```

**Output:**
```text
Apple Banana Mango
Apple, Banana, Mango
Apple-Banana-Mango
```

---

### 27. `split()` vs `join()`

| `split()` | `join()` |
| :--- | :--- |
| String method | Array method |
| String → Array | Array → String |
| Separator দিয়ে ভাগ করে | Separator দিয়ে যুক্ত করে |

#### Complete Example
```javascript
const text = "Learn JavaScript Daily";

// String to Array
const words = text.split(" ");

console.log(words);

// Array to String
const result = words.join("-");

console.log(result);
```

**Output:**
```text
[ 'Learn', 'JavaScript', 'Daily' ]

Learn-JavaScript-Daily
```

#### Real-Life Use Case
```javascript
const names = "Sakib,Maruf,Tamim";

const nameArray = names.split(",");

console.log(nameArray);

const result = nameArray.join(" | ");

console.log(result);
```

**Output:**
```text
[ 'Sakib', 'Maruf', 'Tamim' ]

Sakib | Maruf | Tamim
```

---

## 08. Trimming & Padding

### 28. `trim()`

`trim()` String-এর শুরু এবং শেষের Extra Whitespace remove করে।

**Example:**
```javascript
const text = "   JavaScript   ";

console.log(text.trim());
```

**Output:**
```text
JavaScript
```

#### Real-Life Example
```javascript
const userName = "   Sakib   ";

const cleanName = userName.trim();

console.log(cleanName);
```

**Output:**
```text
Sakib
```

---

### 29. `trimStart()` & `trimEnd()`

#### `trimStart()`
শুধু শুরু থেকে Whitespace remove করে।
```javascript
const text = "   JavaScript";

console.log(text.trimStart());
```

**Output:**
```text
JavaScript
```

#### `trimEnd()`
শুধু শেষ থেকে Whitespace remove করে।
```javascript
const text = "JavaScript   ";

console.log(text.trimEnd());
```

**Output:**
```text
JavaScript
```

#### Comparison

| Method | কাজ |
| :--- | :--- |
| **`trim()`** | দুই পাশ |
| **`trimStart()`** | বাম পাশ |
| **`trimEnd()`** | ডান পাশ |

---

### 30. `padStart()` & `padEnd()`

নির্দিষ্ট Length পূরণ করার জন্য String-এর শুরু বা শেষে Character যোগ করে।

#### `padStart()`
```javascript
const number = "7";

console.log(number.padStart(3, "0"));
```

**Output:**
```text
007
```

#### `padEnd()`
```javascript
const text = "JS";

console.log(text.padEnd(5, "*"));
```

**Output:**
```text
JS***
```

#### Real-Life Example — Invoice Number
```javascript
const invoiceNumber = "25";

const formatted = invoiceNumber.padStart(5, "0");

console.log(formatted);
```

**Output:**
```text
00025
```

---

## 09. Template Literals

### 31. Template Literals

Template Literals হলো Backtick (`` ` ``) দিয়ে লেখা String।

**Syntax:**
```javascript
`Your text ${expression}`
```

**Example:**
```javascript
const name = "Sakib";

const message = `Hello ${name}`;

console.log(message);
```

**Output:**
```text
Hello Sakib
```

---

### 32. String Interpolation

String-এর মধ্যে সরাসরি Variable বা Expression ব্যবহার করাকে Interpolation বলে।

#### Example 1
```javascript
const name = "Sakib";
const age = 22;

console.log(`My name is ${name} and I am ${age} years old.`);
```

**Output:**
```text
My name is Sakib and I am 22 years old.
```

#### Example 2 — Expression
```javascript
const a = 10;
const b = 20;

console.log(`Total: ${a + b}`);
```

**Output:**
```text
Total: 30
```

#### Example 3 — Function
```javascript
function greet(name) {
  return `Welcome ${name}`;
}

console.log(`${greet("Sakib")} to JavaScript`);
```

**Output:**
```text
Welcome Sakib to JavaScript
```

---

### 33. Multiline Strings

Template Literals ব্যবহার করে সহজেই Multiline String তৈরি করা যায়।

**Example:**
```javascript
const message = `
Hello Everyone,

Welcome to JavaScript Mastery.

Keep Learning!
`;

console.log(message);
```

**Output:**
```text
Hello Everyone,

Welcome to JavaScript Mastery.

Keep Learning!
```

#### Real-Life Use Case
```javascript
const product = "Keyboard";
const price = 3500;

const details = `
Product: ${product}
Price: ${price}
Status: Available
`;

console.log(details);
```

---
### 34. Tagged Templates

Tagged Template হলো এমন একটি Template Literal, যা Function-এর মাধ্যমে process করা হয়।

**Example:**
```javascript
function myTag(strings, value) {
  return strings[0] + value.toUpperCase() + strings[1];
}

const name = "sakib";

const result = myTag`Hello ${name}!`;

console.log(result);
```

**Output:**
```text
Hello SAKIB!
```

> এটি Advanced JavaScript concept। কিছু Library এবং Framework-এ Tagged Templates ব্যবহার করা হয়।

---

## 10. Advanced Concepts

### 35. String Immutability

**English Explanation:**  
JavaScript Strings are immutable. This means the original String cannot be modified after creation. String methods return a new String instead of changing the original value.

**সহজ বাংলা Explanation:**  
String তৈরি হওয়ার পর এর Character সরাসরি পরিবর্তন করা যায় না। কোনো String পরিবর্তন করতে চাইলে নতুন String তৈরি করতে হয়।

#### Example 1
```javascript
let text = "hello";

text[0] = "H";

console.log(text);
```

**Output:**
```text
hello
```

> Original String পরিবর্তন হয়নি।

#### Example 2
```javascript
let text = "hello";

const result = text.toUpperCase();

console.log(text);
console.log(result);
```

**Output:**
```text
hello
HELLO
```

#### Example 3 — Reassignment
```javascript
let text = "hello";

text = text.toUpperCase();

console.log(text);
```

**Output:**
```text
HELLO
```

> এখানে পুরোনো String mutate হয়নি; variable-এ নতুন String assign হয়েছে।

#### Important Difference

| Immutability | `const` |
| :--- | :--- |
| Value পরিবর্তন না হওয়ার বৈশিষ্ট্য | Variable reassignment আটকায় |
| String immutable | `const` variable reassign করা যায় না |
| `let` দিয়েও String immutable থাকে | `let` variable reassign করা যায় |

---

### 36. String Comparison

দুইটি String compare করার জন্য বিভিন্ন Operator এবং Method রয়েছে।

#### 1. Strict Equality (`===`)
```javascript
console.log("JavaScript" === "JavaScript");
console.log("JavaScript" === "javascript");
```

**Output:**
```text
true
false
```

#### 2. Case-Insensitive Comparison
```javascript
const a = "JavaScript";
const b = "javascript";

console.log(a.toLowerCase() === b.toLowerCase());
```

**Output:**
```text
true
```

#### 3. Relational Comparison
```javascript
console.log("apple" < "banana");
console.log("cat" > "apple");
```

**Output:**
```text
true
true
```

> String relational comparison সাধারণত UTF-16 code unit-এর ক্রম অনুযায়ী হয়।

#### 4. `localeCompare()`
Locale-aware String comparison-এর জন্য ব্যবহার হয়।

```javascript
console.log("apple".localeCompare("banana"));
```

**Result:** Negative number (`less than 0`)

সাধারণভাবে:
- Negative → প্রথম String আগে শুরু হবে
- Zero → সমান
- Positive → প্রথম String পরে

#### Sorting Example
```javascript
const names = ["Zara", "apple", "Mina"];

names.sort((a, b) => a.localeCompare(b));

console.log(names);
```

**Output:**
```text
[ 'apple', 'Mina', 'Zara' ]
```

---

### 37. Regular Expressions

Regular Expression বা Regex হলো Text Pattern খুঁজে বের করার একটি Powerful Technique।

<Image alt="Regular expression pattern matching diagram for filename and extension validation" caption="Regex pattern matching structure" src="image_agent_tag_6317575027755153192"/>

**Syntax:**
```javascript
const pattern = /pattern/flags;
```

#### Common Regex Symbols

| Symbol | Meaning |
| :--- | :--- |
| `\d` | Digit |
| `\w` | Word character |
| `\s` | Whitespace |
| `.` | Any character except line terminators by default |
| `^` | Start |
| `$` | End |
| `+` | One or more |
| `*` | Zero or more |
| `?` | Zero or one |
| `{n}` | Exactly `n` times |
| `[abc]` | `a`, `b`, or `c` |
| `()` | Group |
| `\|` | OR |

#### Common Flags

| Flag | Meaning |
| :--- | :--- |
| `g` | Global |
| `i` | Case-insensitive |
| `m` | Multiline |
| `s` | DotAll |
| `u` | Unicode-aware |
| `y` | Sticky |
| `d` | Match indices |
| `v` | Unicode sets mode |

#### Example 1 — Find Digits
```javascript
const text = "My age is 22";

console.log(text.match(/\d+/g));
```

**Output:**
```text
[ '22' ]
```

#### Example 2 — Check Digits
```javascript
const number = "12345";

console.log(/^\d+$/.test(number));
```

**Output:**
```text
true
```

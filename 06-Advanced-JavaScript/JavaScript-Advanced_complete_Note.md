# 🔤 JavaScript String — Complete Mastery Notes

> **JavaScript Mastery | Phase 05 — String Methods**  
> Beginner to Advanced | English + বাংলা | Examples | Practice | Interview

---

# 📚 Table of Contents

## 01. String Fundamentals
1. [What is a String?](#1-what-is-a-string)
2. [Why Do We Use Strings?](#2-why-do-we-use-strings)
3. [Creating Strings](#3-creating-strings)
4. [String Data Type](#4-string-data-type)
5. [Escape Characters](#5-escape-characters)
6. [String Conversion](#6-string-conversion)

## 02. String Length & Character Access
7. [String Length](#7-string-length)
8. [Accessing Characters](#8-accessing-characters)
9. [at() Method](#9-at-method)
10. [Character Methods](#10-character-methods)

## 03. Searching Methods
11. [includes()](#11-includes)
12. [indexOf()](#12-indexof)
13. [lastIndexOf()](#13-lastindexof)
14. [startsWith()](#14-startswith)
15. [endsWith()](#15-endswith)

## 04. Extraction Methods
16. [slice()](#16-slice)
17. [substring()](#17-substring)
18. [slice() vs substring()](#18-slice-vs-substring)

## 05. Modification Methods
19. [replace()](#19-replace)
20. [replaceAll()](#20-replaceall)
21. [concat()](#21-concat)

## 06. Case Conversion
22. [toUpperCase()](#22-touppercase)
23. [toLowerCase()](#23-tolowercase)
24. [Locale Case Conversion](#24-locale-case-conversion)

## 07. Splitting & Joining
25. [split()](#25-split)
26. [join()](#26-join)
27. [split() vs join()](#27-split-vs-join)

## 08. Trimming & Padding
28. [trim()](#28-trim)
29. [trimStart() & trimEnd()](#29-trimstart--trimend)
30. [padStart() & padEnd()](#30-padstart--padend)

## 09. Template Literals
31. [Template Literals](#31-template-literals)
32. [String Interpolation](#32-string-interpolation)
33. [Multiline Strings](#33-multiline-strings)
34. [Tagged Templates](#34-tagged-templates)

## 10. Advanced Concepts
35. [String Immutability](#35-string-immutability)
36. [String Comparison](#36-string-comparison)
37. [Regular Expressions](#37-regular-expressions)
38. [Advanced String Methods](#38-advanced-string-methods)
39. [Unicode & Emoji](#39-unicode--emoji)

## 11. Problem Solving
40. [20 String Coding Problems](#40-20-string-coding-problems)

## 12. Interview Preparation
41. [Important Interview Questions](#41-important-interview-questions)
42. [Common Mistakes](#42-common-mistakes)
43. [Final Revision Checklist](#43-final-revision-checklist)

---

# 01. STRING FUNDAMENTALS

## 1. What is a String?

### English Explanation

A String is a primitive data type in JavaScript used to represent text.

A string can contain:

- Letters
- Numbers
- Symbols
- Spaces
- Special characters

### সহজ বাংলা Explanation

JavaScript-এ String ব্যবহার করা হয় যেকোনো ধরনের Text সংরক্ষণ করার জন্য।

যেমন:

- নিজের নাম
- Email address
- Mobile number
- Message
- Product name
- Website URL

### Example

```javascript
const name = "Sakib";
const university = "BUBT";
const message = "I am learning JavaScript";

console.log(name);
console.log(university);
console.log(message);
```

### Expected Output

```text
Sakib
BUBT
I am learning JavaScript
```

---

## 2. Why Do We Use Strings?

String ব্যবহার করি কারণ JavaScript application-এ অনেক Text নিয়ে কাজ করতে হয়।

### Real-Life Examples

| Situation | Example |
|---|---|
| User Name | "Sakib" |
| Email | "sakib@gmail.com" |
| Password | "abc123" |
| Product Name | "Mechanical Keyboard" |
| Search Input | "JavaScript Tutorial" |
| Website URL | "https://example.com" |

### Example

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

### Output

```text
Sakib
sakib@gmail.com
Frontend Developer
```

---

## 3. Creating Strings

JavaScript-এ তিনভাবে String তৈরি করা যায়।

### 1. Single Quotes

```javascript
const firstName = 'Sakib';
```

### 2. Double Quotes

```javascript
const lastName = "Hossain";
```

### 3. Backticks

```javascript
const university = `BUBT`;
```

### Complete Example

```javascript
const a = 'JavaScript';
const b = "JavaScript";
const c = `JavaScript`;

console.log(a);
console.log(b);
console.log(c);
```

### Output

```text
JavaScript
JavaScript
JavaScript
```

**Important:** Backticks বিশেষভাবে গুরুত্বপূর্ণ, কারণ এগুলো দিয়ে Template Literals ব্যবহার করা যায়।

---

## 4. String Data Type

JavaScript-এ String একটি Primitive Data Type।

### Example

```javascript
const name = "Sakib";

console.log(typeof name);
```

### Output

```text
string
```

### String vs Number

```javascript
const a = "100";
const b = 100;

console.log(typeof a);
console.log(typeof b);
```

### Output

```text
string
number
```

দুটো দেখতে একই রকম হলেও Data Type আলাদা।

---

## 5. Escape Characters

Escape Characters ব্যবহার করা হয় String-এর মধ্যে বিশেষ কিছু character দেখানোর জন্য।

| Escape Character | Meaning |
|---|---|
| `\n` | New Line |
| `\t` | Tab |
| `\'` | Single Quote |
| `\"` | Double Quote |
| `\\` | Backslash |

### Example

```javascript
console.log("Hello\nJavaScript");

console.log("Hello\tJavaScript");

console.log("It's JavaScript");

console.log("I am \"Sakib\"");
```

### Output

```text
Hello
JavaScript

Hello    JavaScript

It's JavaScript

I am "Sakib"
```

---

## 6. String Conversion

অন্যান্য Data Type-কে String-এ Convert করা যায়।

### String()

```javascript
const number = 100;

const result = String(number);

console.log(result);
console.log(typeof result);
```

### Output

```text
100
string
```

### toString()

```javascript
const number = 500;

const result = number.toString();

console.log(result);
console.log(typeof result);
```

### Output

```text
500
string
```

### Difference

| String() | toString() |
|---|---|
| General conversion function | Value-এর method |
| null convert করতে পারে | null-এর উপর call করা যায় না |
| undefined convert করতে পারে | undefined-এর উপর call করা যায় না |

Example:

```javascript
console.log(String(null));      // "null"
console.log(String(undefined)); // "undefined"
```

---

# 02. STRING LENGTH & CHARACTER ACCESS

## 7. String Length

`length` property দিয়ে String-এর length জানা যায়।

### Syntax

```javascript
string.length
```

### Example

```javascript
const language = "JavaScript";

console.log(language.length);
```

### Output

```text
10
```

### সহজ বাংলা Explanation

String-এর মধ্যে কতগুলো UTF-16 code unit আছে, তা `length` property দিয়ে জানা যায়।

### Real-Life Example

```javascript
const password = "abc123";

if (password.length >= 6) {
    console.log("Password length valid");
} else {
    console.log("Password too short");
}
```

### Output

```text
Password length valid
```

**Important:** `length` একটি property, method নয়।

ভুল:

```javascript
language.length();
```

সঠিক:

```javascript
language.length;
```

---

## 8. Accessing Characters

String-এর প্রতিটি Character-এর একটি Index থাকে।

Index শুরু হয় `0` থেকে।

### Example

```javascript
const text = "JavaScript";

console.log(text[0]);
console.log(text[1]);
console.log(text[2]);
console.log(text[3]);
```

### Output

```text
J
a
v
a
```

### Index Diagram

```text
String:  J  a  v  a  S  c  r  i  p  t
Index:   0  1  2  3  4  5  6  7  8  9
```

### Last Character

```javascript
const text = "JavaScript";

console.log(text[text.length - 1]);
```

Output:

```text
t
```

### Out of Range

```javascript
const text = "Hello";

console.log(text[10]);
```

Output:

```text
undefined
```

---

## 9. at() Method

`at()` method দিয়ে Index ব্যবহার করে Character access করা যায়।

এটির বিশেষ সুবিধা হলো Negative Index ব্যবহার করা যায়।

### Syntax

```javascript
string.at(index)
```

### Example

```javascript
const text = "JavaScript";

console.log(text.at(0));
console.log(text.at(4));
console.log(text.at(-1));
console.log(text.at(-2));
```

### Output

```text
J
S
t
p
```

### at() vs Bracket Notation

| Feature | at() | [] |
|---|---|---|
| Positive Index | Yes | Yes |
| Negative Index | Yes | No |
| Out of Range | undefined | undefined |

### Real-Life Example

```javascript
const username = "sakib";

const lastCharacter = username.at(-1);

console.log(lastCharacter);
```

Output:

```text
b
```

---

## 10. Character Methods

JavaScript-এ Character নিয়ে কাজ করার জন্য কিছু গুরুত্বপূর্ণ method রয়েছে।

### 1. charAt()

নির্দিষ্ট Index-এর Character return করে।

```javascript
const text = "JavaScript";

console.log(text.charAt(0));
console.log(text.charAt(4));
```

Output:

```text
J
S
```

### 2. charCodeAt()

নির্দিষ্ট Index-এর UTF-16 code unit return করে।

```javascript
const text = "ABC";

console.log(text.charCodeAt(0));
console.log(text.charCodeAt(1));
console.log(text.charCodeAt(2));
```

Output:

```text
65
66
67
```

### 3. codePointAt()

Unicode code point return করে।

```javascript
const text = "😊";

console.log(text.codePointAt(0));
```

Output:

```text
128522
```

### Difference

| Method | Return |
|---|---|
| charAt() | Character |
| charCodeAt() | UTF-16 code unit |
| codePointAt() | Unicode code point |
| at() | Character |

---

# 03. STRING SEARCHING METHODS

## 11. includes()

`includes()` check করে কোনো নির্দিষ্ট Text String-এর মধ্যে আছে কি না।

### Syntax

```javascript
string.includes(searchValue);
```

### Example

```javascript
const text = "I love JavaScript";

console.log(text.includes("JavaScript"));
console.log(text.includes("Python"));
```

### Output

```text
true
false
```

### Real-Life Example

```javascript
const email = "sakib@gmail.com";

if (email.includes("@")) {
    console.log("Email contains @");
} else {
    console.log("Invalid email");
}
```

Output:

```text
Email contains @
```

**Note:** এটি শুধু basic example, সম্পূর্ণ email validation নয়।

---

## 12. indexOf()

`indexOf()` কোনো Text প্রথম কোথায় পাওয়া গেছে তার Index return করে।

### Syntax

```javascript
string.indexOf(searchValue);
```

### Example

```javascript
const text = "JavaScript";

console.log(text.indexOf("a"));
console.log(text.indexOf("S"));
console.log(text.indexOf("z"));
```

### Output

```text
1
4
-1
```

কোনো Text পাওয়া না গেলে `-1` return করে।

### Starting Position

```javascript
const text = "banana";

console.log(text.indexOf("a", 2));
```

Output:

```text
3
```

---

## 13. lastIndexOf()

`lastIndexOf()` কোনো Text-এর শেষ occurrence-এর Index return করে।

### Example

```javascript
const text = "banana";

console.log(text.indexOf("a"));
console.log(text.lastIndexOf("a"));
```

### Output

```text
1
5
```

### Difference

| Method | কাজ |
|---|---|
| indexOf() | প্রথম occurrence |
| lastIndexOf() | শেষ occurrence |

---

## 14. startsWith()

String কোনো নির্দিষ্ট Text দিয়ে শুরু হয়েছে কি না check করে।

### Syntax

```javascript
string.startsWith(searchValue);
```

### Example

```javascript
const website = "https://example.com";

console.log(website.startsWith("https"));
console.log(website.startsWith("http"));
console.log(website.startsWith("www"));
```

### Output

```text
true
true
false
```

### Real-Life Use Case

URL-এর prefix check করতে এটি ব্যবহার করা যায়।

---

## 15. endsWith()

String কোনো নির্দিষ্ট Text দিয়ে শেষ হয়েছে কি না check করে।

### Example

```javascript
const fileName = "index.html";

console.log(fileName.endsWith(".html"));
console.log(fileName.endsWith(".js"));
```

### Output

```text
true
false
```

### Real-Life Use Case

File extension check করতে ব্যবহার করা যায়।

```javascript
const file = "app.js";

if (file.endsWith(".js")) {
    console.log("JavaScript File");
}
```

Output:

```text
JavaScript File
```

---

# 04. STRING EXTRACTION METHODS

## 16. slice()

`slice()` String-এর নির্দিষ্ট অংশ extract করে নতুন String return করে।

### Syntax

```javascript
string.slice(start, end);
```

- `start` = যে Index থেকে শুরু হবে।
- `end` = যে Index-এর আগে শেষ হবে।
- End Index include হয় না।

### Example 1

```javascript
const text = "JavaScript";

console.log(text.slice(0, 4));
```

Output:

```text
Java
```

### Example 2

```javascript
const text = "JavaScript";

console.log(text.slice(4));
```

Output:

```text
Script
```

### Example 3 — Negative Index

```javascript
const text = "JavaScript";

console.log(text.slice(-6));
```

Output:

```text
Script
```

### Example 4

```javascript
const text = "JavaScript";

console.log(text.slice(-6, -3));
```

Output:

```text
Scr
```

---

## 17. substring()

`substring()` নির্দিষ্ট Index-এর মধ্যবর্তী অংশ return করে।

### Syntax

```javascript
string.substring(start, end);
```

### Example

```javascript
const text = "JavaScript";

console.log(text.substring(0, 4));
console.log(text.substring(4));
```

### Output

```text
Java
Script
```

### Negative Index

```javascript
const text = "JavaScript";

console.log(text.substring(-3, 4));
```

Output:

```text
Java
```

`substring()` negative value-কে `0` হিসেবে বিবেচনা করে।

---

## 18. slice() vs substring()

| Feature | slice() | substring() |
|---|---|---|
| Extract Text | Yes | Yes |
| Negative Index | Supported | Treated as 0 |
| Start > End | Empty String | Arguments swapped |
| Original String | Unchanged | Unchanged |

### Example

```javascript
const text = "JavaScript";

console.log(text.slice(4, 1));
console.log(text.substring(4, 1));
```

Output:

```text

ava
```

### Which One Should You Use?

সাধারণত `slice()` ব্যবহার করাই ভালো, কারণ Negative Index support করে এবং behavior সহজে বোঝা যায়।

**Note:** `substr()` নামে একটি legacy method আছে। নতুন code-এ এটি ব্যবহার না করে `slice()` ব্যবহার করো।

---

# 05. STRING MODIFICATION METHODS

## 19. replace()

`replace()` String-এর নির্দিষ্ট অংশ replace করে নতুন String return করে।

### Syntax

```javascript
string.replace(searchValue, newValue);
```

### Example

```javascript
const text = "I love Java";

const result = text.replace("Java", "JavaScript");

console.log(result);
```

### Output

```text
I love JavaScript
```

### Important Example

```javascript
const text = "apple apple apple";

console.log(text.replace("apple", "mango"));
```

Output:

```text
mango apple apple
```

সাধারণ String search value ব্যবহার করলে `replace()` প্রথম occurrence replace করে।

---

## 20. replaceAll()

`replaceAll()` সব matching occurrence replace করে।

### Example

```javascript
const text = "apple apple apple";

const result = text.replaceAll("apple", "mango");

console.log(result);
```

### Output

```text
mango mango mango
```

### replace() vs replaceAll()

| replace() | replaceAll() |
|---|---|
| String search value হলে প্রথম match | সব match |
| Regex ব্যবহার করা যায় | Regex ব্যবহার করা যায় |
| Original String পরিবর্তন করে না | Original String পরিবর্তন করে না |

### Regex Example

```javascript
const text = "apple apple apple";

console.log(text.replace(/apple/g, "mango"));
```

Output:

```text
mango mango mango
```

---

## 21. concat()

`concat()` একাধিক String একসাথে যুক্ত করে।

### Syntax

```javascript
string1.concat(string2, string3);
```

### Example

```javascript
const firstName = "Md. Sakib";
const lastName = "Hossain";

const fullName = firstName.concat(" ", lastName);

console.log(fullName);
```

### Output

```text
Md. Sakib Hossain
```

### Alternative Method

```javascript
const firstName = "Md. Sakib";
const lastName = "Hossain";

console.log(firstName + " " + lastName);
```

Output:

```text
Md. Sakib Hossain
```

Template Literals দিয়েও করা যায়:

```javascript
console.log(`${firstName} ${lastName}`);
```

---

# 06. STRING CASE CONVERSION

## 22. toUpperCase()

String-এর সব Letter Uppercase করে।

### Example

```javascript
const text = "javascript";

console.log(text.toUpperCase());
```

Output:

```text
JAVASCRIPT
```

---

## 23. toLowerCase()

String-এর সব Letter Lowercase করে।

### Example

```javascript
const text = "JAVASCRIPT";

console.log(text.toLowerCase());
```

Output:

```text
javascript
```

### Real-Life Example — Case-Insensitive Check

```javascript
const userInput = "ADMIN";

if (userInput.toLowerCase() === "admin") {
    console.log("Welcome Admin");
}
```

Output:

```text
Welcome Admin
```

---

## 24. Locale Case Conversion

কিছু ভাষায় Uppercase/Lowercase conversion-এর বিশেষ নিয়ম থাকে।

তাই JavaScript-এ Locale-aware method রয়েছে।

### Methods

```javascript
text.toLocaleUpperCase();
text.toLocaleLowerCase();
```

### Example

```javascript
const text = "istanbul";

console.log(text.toLocaleUpperCase("tr"));
```

Output:

```text
İSTANBUL
```

Turkish ভাষার casing rules-এর কারণে এখানে সাধারণ `I`-এর পরিবর্তে dotted `İ` এসেছে।

---

# 07. STRING SPLITTING & JOINING

## 25. split()

`split()` String-কে ভাগ করে Array তৈরি করে।

### Syntax

```javascript
string.split(separator);
```

### Example 1 — Space

```javascript
const text = "I love JavaScript";

const result = text.split(" ");

console.log(result);
```

Output:

```text
[ 'I', 'love', 'JavaScript' ]
```

### Example 2 — Comma

```javascript
const fruits = "Apple,Banana,Mango";

console.log(fruits.split(","));
```

Output:

```text
[ 'Apple', 'Banana', 'Mango' ]
```

### Example 3 — Character

```javascript
const text = "HELLO";

console.log(text.split(""));
```

Output:

```text
[ 'H', 'E', 'L', 'L', 'O' ]
```

**Unicode Note:** Emoji বা complex Unicode text-এর ক্ষেত্রে `split("")` সবসময় visible character অনুযায়ী ভাগ করে না। প্রয়োজনে `[...text]` অথবা `Intl.Segmenter` ব্যবহার করো।

### Example 4 — Limit

```javascript
const text = "HTML CSS JavaScript React";

console.log(text.split(" ", 2));
```

Output:

```text
[ 'HTML', 'CSS' ]
```

---

## 26. join()

`join()` Array-এর সব Element-কে যুক্ত করে String তৈরি করে।

### Syntax

```javascript
array.join(separator);
```

### Example

```javascript
const fruits = ["Apple", "Banana", "Mango"];

console.log(fruits.join(" "));
console.log(fruits.join(", "));
console.log(fruits.join("-"));
```

### Output

```text
Apple Banana Mango
Apple, Banana, Mango
Apple-Banana-Mango
```

---

## 27. split() vs join()

| split() | join() |
|---|---|
| String method | Array method |
| String → Array | Array → String |
| Separator দিয়ে ভাগ করে | Separator দিয়ে যুক্ত করে |

### Complete Example

```javascript
const text = "Learn JavaScript Daily";

// String to Array
const words = text.split(" ");

console.log(words);

// Array to String
const result = words.join("-");

console.log(result);
```

### Output

```text
[ 'Learn', 'JavaScript', 'Daily' ]

Learn-JavaScript-Daily
```

### Real-Life Use Case

Comma-separated data process করা:

```javascript
const names = "Sakib,Maruf,Tamim";

const nameArray = names.split(",");

console.log(nameArray);

const result = nameArray.join(" | ");

console.log(result);
```

Output:

```text
[ 'Sakib', 'Maruf', 'Tamim' ]

Sakib | Maruf | Tamim
```

---

# 08. STRING TRIMMING & PADDING

## 28. trim()

`trim()` String-এর শুরু এবং শেষের Extra Whitespace remove করে।

### Example

```javascript
const text = "   JavaScript   ";

console.log(text.trim());
```

Output:

```text
JavaScript
```

### Real-Life Example

User Form Input clean করা:

```javascript
const userName = "   Sakib   ";

const cleanName = userName.trim();

console.log(cleanName);
```

Output:

```text
Sakib
```

---

## 29. trimStart() & trimEnd()

### trimStart()

শুধু শুরু থেকে Whitespace remove করে।

```javascript
const text = "   JavaScript";

console.log(text.trimStart());
```

Output:

```text
JavaScript
```

### trimEnd()

শুধু শেষ থেকে Whitespace remove করে।

```javascript
const text = "JavaScript   ";

console.log(text.trimEnd());
```

Output:

```text
JavaScript
```

### Comparison

| Method | কাজ |
|---|---|
| trim() | দুই পাশ |
| trimStart() | বাম পাশ |
| trimEnd() | ডান পাশ |

---

## 30. padStart() & padEnd()

নির্দিষ্ট Length পূরণ করার জন্য String-এর শুরু বা শেষে Character যোগ করে।

### padStart()

```javascript
const number = "7";

console.log(number.padStart(3, "0"));
```

Output:

```text
007
```

### padEnd()

```javascript
const text = "JS";

console.log(text.padEnd(5, "*"));
```

Output:

```text
JS***
```

### Real-Life Example — Invoice Number

```javascript
const invoiceNumber = "25";

const formatted = invoiceNumber.padStart(5, "0");

console.log(formatted);
```

Output:

```text
00025
```

---

# 09. STRING TEMPLATE LITERALS

## 31. Template Literals

Template Literals হলো Backtick দিয়ে লেখা String।

### Syntax

```javascript
`Your text ${expression}`
```

### Example

```javascript
const name = "Sakib";

const message = `Hello ${name}`;

console.log(message);
```

Output:

```text
Hello Sakib
```

---

## 32. String Interpolation

String-এর মধ্যে সরাসরি Variable বা Expression ব্যবহার করাকে Interpolation বলে।

### Example 1

```javascript
const name = "Sakib";
const age = 22;

console.log(`My name is ${name} and I am ${age} years old.`);
```

Output:

```text
My name is Sakib and I am 22 years old.
```

### Example 2 — Expression

```javascript
const a = 10;
const b = 20;

console.log(`Total: ${a + b}`);
```

Output:

```text
Total: 30
```

### Example 3 — Function

```javascript
function greet(name) {
    return `Welcome ${name}`;
}

console.log(`${greet("Sakib")} to JavaScript`);
```

Output:

```text
Welcome Sakib to JavaScript
```

---

## 33. Multiline Strings

Template Literals ব্যবহার করে সহজেই Multiline String তৈরি করা যায়।

### Example

```javascript
const message = `
Hello Everyone,

Welcome to JavaScript Mastery.

Keep Learning!
`;

console.log(message);
```

Output:

```text
Hello Everyone,

Welcome to JavaScript Mastery.

Keep Learning!
```

### Real-Life Use Case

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

## 34. Tagged Templates

Tagged Template হলো এমন একটি Template Literal, যা Function-এর মাধ্যমে process করা হয়।

### Example

```javascript
function myTag(strings, value) {
    return strings[0] + value.toUpperCase() + strings[1];
}

const name = "sakib";

const result = myTag`Hello ${name}!`;

console.log(result);
```

### Output

```text
Hello SAKIB!
```

এটি Advanced JavaScript concept। কিছু Library এবং Framework-এ Tagged Templates ব্যবহার করা হয়।

---

# 10. ADVANCED STRING CONCEPTS

## 35. String Immutability

### English Explanation

JavaScript Strings are immutable.

This means the original String cannot be modified after creation.

String methods return a new String instead of changing the original value.

### সহজ বাংলা Explanation

String তৈরি হওয়ার পর এর Character সরাসরি পরিবর্তন করা যায় না।

কোনো String পরিবর্তন করতে চাইলে নতুন String তৈরি করতে হয়।

### Example 1

```javascript
let text = "hello";

text[0] = "H";

console.log(text);
```

Output:

```text
hello
```

Original String পরিবর্তন হয়নি।

### Example 2

```javascript
let text = "hello";

const result = text.toUpperCase();

console.log(text);
console.log(result);
```

Output:

```text
hello
HELLO
```

### Example 3 — Reassignment

```javascript
let text = "hello";

text = text.toUpperCase();

console.log(text);
```

Output:

```text
HELLO
```

এখানে পুরোনো String mutate হয়নি; variable-এ নতুন String assign হয়েছে।

### Important Difference

| Immutability | const |
|---|---|
| Value পরিবর্তন না হওয়ার বৈশিষ্ট্য | Variable reassignment আটকায় |
| String immutable | const variable reassign করা যায় না |
| let দিয়েও String immutable থাকে | let variable reassign করা যায় |

---

## 36. String Comparison

দুইটি String compare করার জন্য বিভিন্ন Operator এবং Method রয়েছে।

### 1. Strict Equality

```javascript
console.log("JavaScript" === "JavaScript");
console.log("JavaScript" === "javascript");
```

Output:

```text
true
false
```

### 2. Case-Insensitive Comparison

```javascript
const a = "JavaScript";
const b = "javascript";

console.log(a.toLowerCase() === b.toLowerCase());
```

Output:

```text
true
```

### 3. Relational Comparison

```javascript
console.log("apple" < "banana");
console.log("cat" > "apple");
```

Output:

```text
true
true
```

String relational comparison সাধারণত UTF-16 code unit-এর ক্রম অনুযায়ী হয়।

### 4. localeCompare()

Locale-aware String comparison-এর জন্য ব্যবহার হয়।

```javascript
console.log("apple".localeCompare("banana"));
```

Result:

```text
Negative number
```

সাধারণভাবে:

- Negative → প্রথম String আগে।
- Zero → সমান।
- Positive → প্রথম String পরে।

### Sorting Example

```javascript
const names = ["Zara", "apple", "Mina"];

names.sort((a, b) => a.localeCompare(b));

console.log(names);
```

Output:

```text
[ 'apple', 'Mina', 'Zara' ]
```

---

## 37. Regular Expressions

Regular Expression বা Regex হলো Text Pattern খুঁজে বের করার একটি Powerful Technique।

### Syntax

```javascript
const pattern = /pattern/flags;
```

### Common Regex Symbols

| Symbol | Meaning |
|---|---|
| `\d` | Digit |
| `\w` | Word character |
| `\s` | Whitespace |
| `.` | Any character except line terminators by default |
| `^` | Start |
| `$` | End |
| `+` | One or more |
| `*` | Zero or more |
| `?` | Zero or one |
| `{n}` | Exactly n times |
| `[abc]` | a, b, or c |
| `()` | Group |
| `|` | OR |

### Common Flags

| Flag | Meaning |
|---|---|
| `g` | Global |
| `i` | Case-insensitive |
| `m` | Multiline |
| `s` | DotAll |
| `u` | Unicode-aware |
| `y` | Sticky |
| `d` | Match indices |
| `v` | Unicode sets mode |

### Example 1 — Find Digits

```javascript
const text = "My age is 22";

console.log(text.match(/\d+/g));
```

Output:

```text
[ '22' ]
```

### Example 2 — Check Digits

```javascript
const number = "12345";

console.log(/^\d+$/.test(number));
```

Output:

```text
true
```

### Example 3 — Remove Spaces

```javascript
const text = "JavaScript is awesome";

console.log(text.replace(/\s/g, ""));
```

Output:

```text
JavaScriptisawesome
```

### Example 4 — Case-Insensitive Search

```javascript
const text = "JavaScript";

console.log(/javascript/i.test(text));
```

Output:

```text
true
```

### Example 5 — Find All Matches

```javascript
const text = "I have 10 books and 20 pens";

console.log(text.match(/\d+/g));
```

Output:

```text
[ '10', '20' ]
```

### Important Regex Methods

```javascript
text.match(regex);
text.matchAll(regex);
text.search(regex);
text.replace(regex, replacement);
text.split(regex);
regex.test(text);
regex.exec(text);
```

**Important:** Regex দিয়ে basic email বা phone format check করা যায়, কিন্তু complete real-world validation-এর জন্য আরও robust rules প্রয়োজন।

---

## 38. Advanced String Methods

### 1. repeat()

একটি String নির্দিষ্ট সংখ্যক বার repeat করে।

```javascript
console.log("JS ".repeat(3));
```

Output:

```text
JS JS JS
```

### 2. normalize()

Unicode text-এর equivalent representation normalize করতে ব্যবহার হয়।

```javascript
const a = "\u00F1";
const b = "n\u0303";

console.log(a === b);

console.log(
    a.normalize("NFC") === b.normalize("NFC")
);
```

Output:

```text
false
true
```

### 3. String.raw()

Template Literal-এর raw content return করে।

```javascript
console.log(String.raw`Hello\nWorld`);
```

Output:

```text
Hello\nWorld
```

### 4. isWellFormed()

String-এ unpaired surrogate আছে কি না check করে।

```javascript
const text = "Hello";

if (typeof text.isWellFormed === "function") {
    console.log(text.isWellFormed());
}
```

Output:

```text
true
```

### 5. toWellFormed()

Unpaired surrogate থাকলে replacement character দিয়ে well-formed String তৈরি করে।

```javascript
const text = "Hello";

if (typeof text.toWellFormed === "function") {
    console.log(text.toWellFormed());
}
```

Output:

```text
Hello
```

### 6. Intl.Segmenter

Language-aware ভাবে Text-কে Word, Sentence বা Grapheme-এ ভাগ করতে পারে।

```javascript
const segmenter = new Intl.Segmenter("en", {
    granularity: "word"
});

const text = "Hello JavaScript World";

const words = [...segmenter.segment(text)];

console.log(words.map(item => item.segment));
```

Output:

```text
[ 'Hello', ' ', 'JavaScript', ' ', 'World' ]
```

**Note:** Modern API ব্যবহার করার আগে target browser ও Node.js version support check করবে।

---

## 39. Unicode & Emoji

JavaScript String UTF-16 encoding ব্যবহার করে।

এ কারণে সব visible character-এর length এক হয় না।

### Example

```javascript
console.log("A".length);
console.log("😊".length);
```

Output:

```text
1
2
```

### Spread Operator

```javascript
const emoji = "😊";

console.log([...emoji].length);
```

Output:

```text
1
```

### Difference

| Technique | কী গণনা করে |
|---|---|
| `text.length` | UTF-16 code units |
| `[...text].length` | Unicode code points |
| `Intl.Segmenter` | Grapheme clusters, অর্থাৎ ব্যবহারকারীর চোখে দেখা character-এর কাছাকাছি unit |

**Important:** `[...text]` সাধারণ emoji-এর ক্ষেত্রে সাহায্য করে, কিন্তু সব complex emoji sequence বা combined character-এর জন্য যথেষ্ট নয়। সেখানে `Intl.Segmenter` ব্যবহার করা ভালো।

---

# 11. STRING PROBLEM SOLVING

## 40. 20 String Coding Problems

নিচের Problem-গুলো নিজে solve করার চেষ্টা করবে। তারপর Solution দেখবে।

---

### Problem 01 — Reverse a String

**Question:** একটি String reverse করো।

```javascript
function reverseString(text) {
    return [...text].reverse().join("");
}

console.log(reverseString("hello"));
```

Output:

```text
olleh
```

---

### Problem 02 — Check Palindrome

**Question:** String সামনে ও পেছন থেকে একই কি না check করো।

```javascript
function isPalindrome(text) {
    const clean = text.toLowerCase();

    return clean === [...clean].reverse().join("");
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));
```

Output:

```text
true
false
```

---

### Problem 03 — Count Vowels

**Question:** String-এ কতগুলো Vowel আছে?

```javascript
function countVowels(text) {
    const matches = text.match(/[aeiou]/gi);

    return matches ? matches.length : 0;
}

console.log(countVowels("JavaScript"));
```

Output:

```text
3
```

---

### Problem 04 — Count Characters

```javascript
function countCharacters(text) {
    return [...text].length;
}

console.log(countCharacters("JavaScript"));
```

Output:

```text
10
```

---

### Problem 05 — Capitalize First Letter

```javascript
function capitalize(text) {
    if (!text) return text;

    return text[0].toUpperCase() + text.slice(1);
}

console.log(capitalize("javascript"));
```

Output:

```text
Javascript
```

---

### Problem 06 — Capitalize Every Word

```javascript
function titleCase(text) {
    return text
        .toLowerCase()
        .replace(/\b[a-z]/g, char => char.toUpperCase());
}

console.log(titleCase("learn javascript daily"));
```

Output:

```text
Learn Javascript Daily
```

---

### Problem 07 — Remove All Spaces

```javascript
function removeSpaces(text) {
    return text.replace(/\s+/g, "");
}

console.log(removeSpaces("JavaScript is awesome"));
```

Output:

```text
JavaScriptisawesome
```

---

### Problem 08 — Count Words

```javascript
function countWords(text) {
    const clean = text.trim();

    if (!clean) return 0;

    return clean.split(/\s+/).length;
}

console.log(countWords("I love JavaScript"));
```

Output:

```text
3
```

---

### Problem 09 — Find Longest Word

```javascript
function longestWord(sentence) {
    const words = sentence.trim().split(/\s+/);

    return words.reduce((longest, word) => {
        return word.length > longest.length ? word : longest;
    }, "");
}

console.log(longestWord("I love JavaScript programming"));
```

Output:

```text
programming
```

---

### Problem 10 — Remove Duplicate Characters

```javascript
function removeDuplicates(text) {
    return [...new Set(text)].join("");
}

console.log(removeDuplicates("banana"));
```

Output:

```text
ban
```

---

### Problem 11 — Character Frequency

```javascript
function characterFrequency(text) {
    const result = {};

    for (const char of text) {
        result[char] = (result[char] || 0) + 1;
    }

    return result;
}

console.log(characterFrequency("hello"));
```

Output:

```text
{ h: 1, e: 1, l: 2, o: 1 }
```

---

### Problem 12 — Check Anagram

**Question:** দুটি String-এর Character একই সংখ্যায় আছে কি না check করো।

```javascript
function isAnagram(a, b) {
    const normalize = text =>
        text.toLowerCase()
            .replace(/\s/g, "")
            .split("")
            .sort()
            .join("");

    return normalize(a) === normalize(b);
}

console.log(isAnagram("listen", "silent"));
```

Output:

```text
true
```

---

### Problem 13 — First Non-Repeating Character

```javascript
function firstUniqueCharacter(text) {
    const frequency = new Map();

    for (const char of text) {
        frequency.set(
            char,
            (frequency.get(char) || 0) + 1
        );
    }

    for (const char of text) {
        if (frequency.get(char) === 1) {
            return char;
        }
    }

    return null;
}

console.log(firstUniqueCharacter("aabbcdd"));
```

Output:

```text
c
```

---

### Problem 14 — Count Specific Character

```javascript
function countCharacter(text, target) {
    let count = 0;

    for (const char of text) {
        if (char === target) {
            count++;
        }
    }

    return count;
}

console.log(countCharacter("banana", "a"));
```

Output:

```text
3
```

---

### Problem 15 — Replace Vowels

```javascript
function replaceVowels(text) {
    return text.replace(/[aeiou]/gi, "*");
}

console.log(replaceVowels("javascript"));
```

Output:

```text
j*v*scr*pt
```

---

### Problem 16 — Check URL Prefix

```javascript
function isSecureURL(url) {
    return url.startsWith("https://");
}

console.log(isSecureURL("https://example.com"));
console.log(isSecureURL("http://example.com"));
```

Output:

```text
true
false
```

---

### Problem 17 — Extract Numbers

```javascript
function extractNumbers(text) {
    return text.match(/\d+/g) || [];
}

console.log(extractNumbers("A12 B7 C300"));
```

Output:

```text
[ '12', '7', '300' ]
```

---

### Problem 18 — Convert to Kebab Case

```javascript
function kebabCase(text) {
    return text
        .trim()
        .toLowerCase()
        .replace(/\s+/g, "-");
}

console.log(kebabCase("JavaScript String Methods"));
```

Output:

```text
javascript-string-methods
```

---

### Problem 19 — Check String Rotation

```javascript
function isRotation(a, b) {
    return (
        a.length === b.length &&
        (a + a).includes(b)
    );
}

console.log(isRotation("abcd", "cdab"));
console.log(isRotation("abcd", "acbd"));
```

Output:

```text
true
false
```

---

### Problem 20 — Most Frequent Character

```javascript
function mostFrequentCharacter(text) {
    const frequency = new Map();

    for (const char of text) {
        frequency.set(
            char,
            (frequency.get(char) || 0) + 1
        );
    }

    let maxCount = 0;
    let result = null;

    for (const [char, count] of frequency) {
        if (count > maxCount) {
            maxCount = count;
            result = char;
        }
    }

    return result;
}

console.log(mostFrequentCharacter("success"));
```

Output:

```text
s
```

---

# 12. INTERVIEW PREPARATION

## 41. Important Interview Questions

### Basic Questions

**Q1. What is a String in JavaScript?**

Answer: A String is a primitive data type used to represent text.

**Q2. Is String a primitive or reference type?**

Answer: String is a primitive data type.

**Q3. Are JavaScript Strings mutable?**

Answer: No. JavaScript Strings are immutable.

**Q4. What does `typeof "hello"` return?**

Answer: `"string"`.

**Q5. What are the three ways to create a String?**

Answer:
- Single Quotes
- Double Quotes
- Backticks

### Method-Based Questions

**Q6. What is the difference between `slice()` and `substring()`?**

Answer: `slice()` supports negative indexes, while `substring()` treats negative values as zero and swaps reversed arguments.

**Q7. What does `includes()` return?**

Answer: Boolean (`true` or `false`).

**Q8. What does `indexOf()` return if no match is found?**

Answer: `-1`.

**Q9. What is the difference between `replace()` and `replaceAll()`?**

Answer: With a string search value, `replace()` replaces the first occurrence, while `replaceAll()` replaces all occurrences.

**Q10. What does `split()` return?**

Answer: An Array.

**Q11. What does `trim()` do?**

Answer: Removes whitespace from both ends of a String.

**Q12. What is `padStart()` used for?**

Answer: Adds characters at the beginning until the target length is reached.

### Advanced Questions

**Q13. Why does `"😊".length` return 2?**

Answer: Because the emoji is represented by two UTF-16 code units.

**Q14. Does `toUpperCase()` modify the original String?**

Answer: No. It returns a new String.

**Q15. What is a Template Literal?**

Answer: A backtick-delimited String that supports interpolation and multiline text.

**Q16. What is Regular Expression?**

Answer: A pattern used to search, match, validate, or replace text.

**Q17. What is the purpose of `localeCompare()`?**

Answer: Locale-aware String comparison and sorting.

**Q18. What is the difference between `charCodeAt()` and `codePointAt()`?**

Answer: `charCodeAt()` returns a UTF-16 code unit, while `codePointAt()` returns a Unicode code point.

**Q19. What is the difference between `String()` and `toString()`?**

Answer: Both can convert values to strings, but `String()` also handles `null` and `undefined`.

**Q20. What is the difference between `at()` and bracket notation?**

Answer: `at()` supports negative indexes, while bracket notation does not.

---

## 42. Common Mistakes

### Mistake 01 — Confusing String and Number

```javascript
console.log("5" + 2);
```

Output:

```text
52
```

কারণ `"5"` একটি String।

### Mistake 02 — Calling length as a Method

Wrong:

```javascript
const text = "Hello";

console.log(text.length());
```

Correct:

```javascript
console.log(text.length);
```

### Mistake 03 — Forgetting Immutability

```javascript
let text = "hello";

text.toUpperCase();

console.log(text);
```

Output:

```text
hello
```

Correct:

```javascript
text = text.toUpperCase();

console.log(text);
```

Output:

```text
HELLO
```

### Mistake 04 — Confusing split() and join()

```javascript
const text = "HTML CSS JS";

const result = text.split(" ");

console.log(result);
```

Output:

```text
[ 'HTML', 'CSS', 'JS' ]
```

`split()` String-কে Array বানায়।

`join()` Array-কে String বানায়।

### Mistake 05 — Case-Sensitive Searching

```javascript
const text = "JavaScript";

console.log(text.includes("javascript"));
```

Output:

```text
false
```

কারণ JavaScript String searching case-sensitive।

### Mistake 06 — Forgetting End Index Exclusion

```javascript
const text = "JavaScript";

console.log(text.slice(0, 4));
```

Output:

```text
Java
```

Index `4` include হয়নি।

---

## 43. Final Revision Checklist

### String Fundamentals
- [ ] What is String?
- [ ] String Creation
- [ ] String Data Type
- [ ] Escape Characters
- [ ] String Conversion

### Character Access
- [ ] length
- [ ] Indexing
- [ ] at()
- [ ] charAt()
- [ ] charCodeAt()
- [ ] codePointAt()

### Searching
- [ ] includes()
- [ ] indexOf()
- [ ] lastIndexOf()
- [ ] startsWith()
- [ ] endsWith()

### Extraction
- [ ] slice()
- [ ] substring()
- [ ] slice vs substring

### Modification
- [ ] replace()
- [ ] replaceAll()
- [ ] concat()

### Formatting
- [ ] toUpperCase()
- [ ] toLowerCase()
- [ ] trim()
- [ ] trimStart()
- [ ] trimEnd()
- [ ] padStart()
- [ ] padEnd()

### Advanced
- [ ] split()
- [ ] join()
- [ ] Template Literals
- [ ] String Immutability
- [ ] String Comparison
- [ ] Regular Expressions
- [ ] Unicode
- [ ] normalize()
- [ ] repeat()
- [ ] Intl.Segmenter

### Problem Solving
- [ ] Reverse String
- [ ] Palindrome
- [ ] Count Vowels
- [ ] Character Frequency
- [ ] Anagram
- [ ] Remove Duplicates
- [ ] First Unique Character
- [ ] Most Frequent Character

---

# 🎯 Final Learning Goal

By completing this chapter, you should be able to:

1. Understand JavaScript Strings deeply.
2. Use built-in String methods confidently.
3. Manipulate and format text.
4. Understand String immutability.
5. Work with Regular Expressions.
6. Handle common Unicode scenarios.
7. Solve String-related coding problems.
8. Answer JavaScript String interview questions.

> **Remember:** Don't just memorize methods. Understand how they work, practice their use cases, and learn to solve problems independently.

**Keep Learning. Keep Practicing. Keep Building. 🚀**

---

**JavaScript Mastery — Phase 05 Complete Note**  
[⬅ Back to JavaScript Mastery](../README.md)

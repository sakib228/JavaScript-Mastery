# JavaScript Object Methods - সম্পূর্ণ নোট

এই নোটে JavaScript-এর **Object**-এর সব গুরুত্বপূর্ণ **static methods** এবং **prototype methods** আছে।

প্রতিটি মেথডে থাকবে:
- **কী কাজ করে**
- **কীভাবে কাজ করে**
- **কোথায় লাগে**
- **উদাহরণ**
- **Practice Question**

---

## Table of Contents
- [Static Methods](#static-methods)
  - [1. `Object.keys()`](#1-objectkeys)
  - [2. `Object.values()`](#2-objectvalues)
  - [3. `Object.entries()`](#3-objectentries)
  - [4. `Object.fromEntries()`](#4-objectfromentries)
  - [5. `Object.assign()`](#5-objectassign)
  - [6. `Object.create()`](#6-objectcreate)
  - [7. `Object.freeze()`](#7-objectfreeze)
  - [8. `Object.seal()`](#8-objectseal)
  - [9. `Object.preventExtensions()`](#9-objectpreventextensions)
  - [10. `Object.is()`](#10-objectis)
  - [11. `Object.hasOwn()` (Modern - ES2022)](#11-objecthasown-modern---es2022)
  - [12. `Object.getOwnPropertyNames()`](#12-objectgetownpropertynames)
  - [13. `Object.getPrototypeOf()` & `Object.setPrototypeOf()`](#13-objectgetprototypeof--objectsetprototypeof)
  - [14. `Object.defineProperty()`](#14-objectdefineproperty)
- [Prototype Methods (`Object.prototype`)](#prototype-methods-objectprototype)
  - [`hasOwnProperty()`](#hasownproperty)
  - [`toString()`](#tostring)
  - [`valueOf()`](#valueof)
- [Quick Summary Table](#quick-summary-table)
- [Practice Section (Extra)](#practice-section-extra)

---

## Static Methods

### 1. `Object.keys()`

**কী কাজ করে:**  
একটা object-এর সব **enumerable own property**-এর key গুলো একটা array আকারে return করে।

**কীভাবে কাজ করে:**  
শুধুমাত্র object-এর নিজস্ব (own) এবং enumerable property গুলোর key নেয়। Inherited property আসে না।

**কোথায় লাগে:**  
- Object-এর key গুলো loop করতে
- Form data / API response-এর key চেক করতে
- Dynamic property access করতে

**উদাহরণ:**
```javascript
const user = {
  name: "Rahim",
  age: 25,
  city: "Dhaka"
};

console.log(Object.keys(user)); // ["name", "age", "city"]
```

> **Practice Question:**  
> নিচের object থেকে শুধু key গুলো print করো।
> ```javascript
> const product = { id: 101, title: "Laptop", price: 55000 };
> ```

---

### 2. `Object.values()`

**কী কাজ করে:**  
Object-এর সব enumerable own property-এর value গুলো একটা array আকারে return করে।

**কীভাবে কাজ করে:**  
`Object.keys()`-এর মতোই কাজ করে, শুধু key-এর পরিবর্তে value নেয়।

**কোথায় লাগে:**  
- Value গুলো নিয়ে হিসাব করতে (যেমন: sum, average)
- Value চেক করতে

**উদাহরণ:**
```javascript
const marks = { math: 90, english: 85, science: 78 };

console.log(Object.values(marks)); // [90, 85, 78]
```

> **Practice Question:**  
> `Object.values()` ব্যবহার করে `marks`-এর total বের করো।

---

### 3. `Object.entries()`

**কী কাজ করে:**  
Object-এর key-value pair গুলোকে `[key, value]` আকারে array of arrays return করে।

**কীভাবে কাজ করে:**  
প্রতিটি property-কে একটা ছোট array বানিয়ে একটি বড় array-তে রাখে।

**কোথায় লাগে:**  
- `for...of` loop দিয়ে key ও value একসাথে ব্যবহার করতে
- `Map`-এ convert করতে
- Data transform করতে

**উদাহরণ:**
```javascript
const person = { name: "Karim", age: 30 };

console.log(Object.entries(person));
// [["name", "Karim"], ["age", 30]]

for (let [key, value] of Object.entries(person)) {
  console.log(`${key}: ${value}`);
}
```

> **Practice Question:**  
> `Object.entries()` ব্যবহার করে প্রত্যেক key-value print করো।

---

### 4. `Object.fromEntries()`

**কী কাজ করে:**  
Array of `[key, value]` থেকে আবার object তৈরি করে (এটি `Object.entries()`-এর উল্টো)।

**কীভাবে কাজ করে:**  
`Map` বা entries array-কে object-এ রূপান্তর করে।

**কোথায় লাগে:**  
- `URLSearchParams` থেকে object বানাতে
- `Map` → `Object` convert করতে
- Data clean বা transform করার পর নতুন object বানাতে

**উদাহরণ:**
```javascript
const entries = [["name", "Sara"], ["age", 22]];
const obj = Object.fromEntries(entries);

console.log(obj); // { name: "Sara", age: 22 }
```

> **Practice Question:**  
> নিচের array থেকে object বানাও:
> ```javascript
> [["brand", "Samsung"], ["model", "S24"]]
> ```

---

### 5. `Object.assign()`

**কী কাজ করে:**  
এক বা একাধিক object-এর property গুলো target object-এ copy করে।

**কীভাবে কাজ করে:**  
Source object গুলো থেকে target-এ property কপি করে (shallow copy)। একই key থাকলে পরের source আগেরটাকে overwrite করে।

**কোথায় লাগে:**  
- Object merge করতে
- Default value সেট করতে
- Shallow copy করতে

**উদাহরণ:**
```javascript
const target = { a: 1 };
const source1 = { b: 2 };
const source2 = { c: 3, a: 99 };

Object.assign(target, source1, source2);
console.log(target); // { a: 99, b: 2, c: 3 }
```

> **Practice Question:**  
> দুইটা object merge করে নতুন object বানাও (original object পরিবর্তন না করে)।

---
### 6. `Object.create()`

**কী কাজ করে:**  
একটা নির্দিষ্ট prototype দিয়ে নতুন object তৈরি করে।

**কীভাবে কাজ করে:**  
প্রথম argument হিসেবে prototype নেয়, এবং দ্বিতীয় argument-এ নতুন object-এর properties define করা যায়।

**কোথায় লাগে:**  
- Inheritance তৈরি করতে
- Pure prototype-based object বানাতে
- `null` prototype object বানাতে (security-এর জন্য)

**উদাহরণ:**
```javascript
const animal = {
  eats: true,
  walk() {
    console.log("Walking...");
  }
};

const rabbit = Object.create(animal);
rabbit.jumps = true;

console.log(rabbit.eats); // true (inherited)
rabbit.walk();            // Walking...
```

> **Practice Question:**  
> `Object.create()` দিয়ে একটা object বানাও যার prototype হবে `{ greet() { console.log("Hello") } }`।

---

### 7. `Object.freeze()`

**কী কাজ করে:**  
Object-কে সম্পূর্ণ lock করে দেয়। কোনো property add, delete বা change করা যায় না।

**কীভাবে কাজ করে:**  
Object-কে immutable করে তোলে (shallow freeze)। Nested object freeze হয় না।

**কোথায় লাগে:**  
- Configuration object lock করতে
- Constant data রাখতে
- অনিচ্ছাকৃত mutation বা bug কমাতে

**উদাহরণ:**
```javascript
const config = { api: "[https://api.example.com](https://api.example.com)", version: 1 };
Object.freeze(config);

config.version = 2;     // কাজ করবে না
config.newProp = "x";   // কাজ করবে না

console.log(config);    // { api: "[https://api.example.com](https://api.example.com)", version: 1 }
```

> **Practice Question:**  
> একটা object freeze করে দেখাও যে property-এর value change হচ্ছে না।

---

### 8. `Object.seal()`

**কী কাজ করে:**  
নতুন property add বা delete করা যায় না, কিন্তু existing property-এর value change করা যায়।

**কীভাবে কাজ করে:**  
প্রতিটি property-এর জন্য `configurable: false` করে দেয়, কিন্তু `writable` আগের মতোই থাকে।

**কোথায় লাগে:**  
- Object-এর structure fix রাখতে চাইলে কিন্তু value update করতে চাইলে

**উদাহরণ:**
```javascript
const user = { name: "Rafi" };
Object.seal(user);

user.name = "Rafi Updated"; // সম্ভব
user.age = 25;              // সম্ভব না
delete user.name;           // সম্ভব না

console.log(user);          // { name: "Rafi Updated" }
```

---

### 9. `Object.preventExtensions()`

**কী কাজ করে:**  
Object-এ নতুন property add করা বন্ধ করে দেয়। তবে existing property delete ও modify করা যায়।

**কীভাবে কাজ করে:**  
Object-কে non-extensible করে তোলে।

**কোথায় লাগে:**  
- Object-এ নতুন কোনো property আসা বন্ধ করতে চাইলে

**উদাহরণ:**
```javascript
const item = { title: "Book" };
Object.preventExtensions(item);

item.price = 300;   // কাজ করবে না
item.title = "Pen"; // কাজ করবে
console.log(item);  // { title: "Pen" }
```

---

### 10. `Object.is()`

**কী কাজ করে:**  
দুইটা value একই কিনা চেক করে (`===` এর চেয়েও stricter)।

**কীভাবে কাজ করে:**  
- `NaN === NaN` → `false`, কিন্তু `Object.is(NaN, NaN)` → `true`
- `+0 === -0` → `true`, কিন্তু `Object.is(+0, -0)` → `false`

**কোথায় লাগে:**  
- `NaN` চেক করতে
- Exact strict equality লাগলে

**উদাহরণ:**
```javascript
console.log(Object.is(25, 25));     // true
console.log(Object.is(NaN, NaN));   // true
console.log(Object.is(+0, -0));     // false
```

---
### 11. `Object.hasOwn()` (Modern - ES2022)

**কী কাজ করে:**  
কোনো property object-এর নিজস্ব (own) property কিনা চেক করে।

**কীভাবে কাজ করে:**  
`hasOwnProperty()`-এর modern ও safer version (এটি `Object.create(null)` দিয়ে তৈরি object-এও কাজ করে)।

**কোথায় লাগে:**  
- `hasOwnProperty()`-এর বদলে নিরাপদভাবে own property চেক করতে

**উদাহরণ:**
```javascript
const obj = { name: "Nila" };

console.log(Object.hasOwn(obj, "name"));     // true
console.log(Object.hasOwn(obj, "toString")); // false
```

---

### 12. `Object.getOwnPropertyNames()`

**কী কাজ করে:**  
Object-এর সব own property-এর নাম return করে (non-enumerable সহ)।

**কীভাবে কাজ করে:**  
`Object.keys()` শুধু enumerable property নেয়, কিন্তু এটি enumerable ও non-enumerable দুটোই নেয়।

**উদাহরণ:**
```javascript
const user = { name: "Sakib" };
Object.defineProperty(user, "secret", { value: 123, enumerable: false });

console.log(Object.keys(user));                // ["name"]
console.log(Object.getOwnPropertyNames(user)); // ["name", "secret"]
```

---

### 13. `Object.getPrototypeOf()` & `Object.setPrototypeOf()`

**কী কাজ করে:**  
- `Object.getPrototypeOf(obj)` → কোনো object-এর prototype দেখায়।
- `Object.setPrototypeOf(obj, proto)` → কোনো object-এর prototype change করে।

**উদাহরণ:**
```javascript
const proto = { role: "Admin" };
const user = Object.create(proto);

console.log(Object.getPrototypeOf(user) === proto); // true
```

> **সতর্কতা:** `Object.setPrototypeOf()` performance খারাপ করতে পারে। তাই নতুন object বানানোর সময় `Object.create()` ব্যবহার করা ভালো।

---

### 14. `Object.defineProperty()`

**কী কাজ করে:**  
একটা property-কে খুব নিয়ন্ত্রিতভাবে define করে (`writable`, `enumerable`, `configurable` ফ্ল্যাগসহ)।

**কোথায় লাগে:**  
- Library / Framework বানানোর সময়
- Read-only বা hidden property তৈরি করতে

**উদাহরণ:**
```javascript
const obj = {};

Object.defineProperty(obj, "id", {
  value: 101,
  writable: false,
  enumerable: true,
  configurable: false
});

obj.id = 202; // পরিবর্তন হবে না
console.log(obj.id); // 101
```
---
## Prototype Methods (`Object.prototype`)

### `hasOwnProperty()`
```javascript
const obj = { name: "Sakib" };
console.log(obj.hasOwnProperty("name")); // true
```
> **Note:** Modern code-এ `obj.hasOwnProperty()`-এর পরিবর্তে `Object.hasOwn(obj, "name")` ব্যবহার করা ভালো।

### `toString()`
Object-কে string-এ convert করে। Custom output দেখানোর জন্য এটি সাধারণত override করা হয়।

### `valueOf()`
Object-এর primitive value return করে।

---

## Quick Summary Table

| Method | কাজ | Mutable? |
| :--- | :--- | :--- |
| **`Object.keys()`** | Keys-এর array return করে | No |
| **`Object.values()`** | Values-এর array return করে | No |
| **`Object.entries()`** | `[key, value]` pair-এর array return করে | No |
| **`Object.fromEntries()`** | Entries array → Object তৈরি করে | No |
| **`Object.assign()`** | Object merge বা shallow copy করে | Yes (target-কে modify করে) |
| **`Object.create()`** | নির্দিষ্ট prototype দিয়ে নতুন object তৈরি করে | No |
| **`Object.freeze()`** | Object সম্পূর্ণ lock করে (add, delete, update বন্ধ) | No (Immutable করে) |
| **`Object.seal()`** | Add এবং delete বন্ধ করে, কিন্তু update করা যায় | Partial |
| **`Object.is()`** | দুইটি value-এর strict equality চেক করে | No |
| **`Object.hasOwn()`** | Own property আছে কিনা চেক করে | No |

---

## Practice Section (Extra)

1. একটা object নাও। `Object.keys()`, `Object.values()`, এবং `Object.entries()` দিয়ে আলাদা আলাদা print করো।
2. দুইটা object merge করে নতুন object বানাও `Object.assign()` বা spread operator (`{ ...obj1, ...obj2 }`) ব্যবহার করে।
3. একটা object freeze করে দেখাও যে এর property change হচ্ছে না।
4. `Object.entries()` + `Object.fromEntries()` ব্যবহার করে একটা object-এর সব numeric value-কে double করে নতুন object বানাও।
5. `Object.create(null)` দিয়ে একটা pure object বানাও এবং দেখাও যে এতে `toString` method নেই।

# JavaScript Objects

## Table of Contents
- [01. What is an Object?](#01-what-is-an-object)
- [02. Why Do We Use Objects?](#02-why-do-we-use-objects)
- [03. How Does an Object Work?](#03-how-does-an-object-work)
- [04. Object Syntax](#04-object-syntax)
- [05. Basic Object Examples](#05-basic-object-examples)
- [06. Object Properties and Values](#06-object-properties-and-values)
- [07. Accessing Object Properties](#07-accessing-object-properties)
- [08. Adding, Updating and Deleting Properties](#08-adding-updating-and-deleting-properties)
- [09. Object Methods](#09-object-methods)
- [10. Real-world Examples](#10-real-world-examples)
- [11. Output Explanation](#11-output-explanation)
- [12. Object vs Array](#12-object-vs-array)
- [13. Common Mistakes](#13-common-mistakes)
- [14. Interview Questions](#14-interview-questions)
- [15. Practice Problems](#15-practice-problems)
- [16. Summary](#16-summary)

---

## 01. What is an Object?

**English Explanation:**  
An object is a collection of related data and functionality stored as **key-value pairs**. In JavaScript, objects are used to represent real-world entities such as users, students, products, cars, and many more. Each key in an object is called a **property name**, and the value associated with that key is called a **property value**.

**সহজ বাংলা Explanation:**  
Object হলো JavaScript-এর একটি data structure, যেখানে related data এবং functionality একসাথে রাখা যায়। Object-এর মধ্যে data রাখা হয় **key-value pair** আকারে। যেমন, একজন student-এর:
* Name
* Age
* Department
* University

এই তথ্যগুলো একটি object-এর মধ্যে রাখা যায়।

**Example:**
```javascript
const student = {
  name: "Sakib",
  age: 22,
  department: "CSE",
  university: "BUBT"
};

console.log(student);
```

**Expected Output:**
```text
{
  name: "Sakib",
  age: 22,
  department: "CSE",
  university: "BUBT"
}
```

**Explanation:**  
এখানে:
* `student` হলো object variable
* `name` হলো property (key) এবং `"Sakib"` হলো property value
* `age` হলো property (key) এবং `22` হলো property value

Object-এর মধ্যে একাধিক related information রাখা হয়েছে।

---

## 02. Why Do We Use Objects?

**English Explanation:**  
We use objects to organize related data and functionality in a structured way. Objects help us:
1. Store related information together
2. Represent real-world entities
3. Organize complex data
4. Access data using meaningful property names
5. Create reusable and maintainable code
6. Work with API data efficiently

**সহজ বাংলা Explanation:**  
একাধিক related information আলাদা আলাদা variable-এ না রেখে একটি object-এর মধ্যে রাখা যায়। এতে data organized থাকে এবং সহজে access করা যায়।

### Example Without Object
```javascript
const studentName = "Sakib";
const studentAge = 22;
const studentDepartment = "CSE";
const studentUniversity = "BUBT";

console.log(studentName);
console.log(studentAge);
console.log(studentDepartment);
console.log(studentUniversity);
```

### Example With Object
```javascript
const student = {
  name: "Sakib",
  age: 22,
  department: "CSE",
  university: "BUBT"
};

console.log(student);
```

**Expected Output:**
```text
{

  name: "Sakib",
  age: 22,
  department: "CSE",
  university: "BUBT"
}
```
> **Key Point:** Object ব্যবহার করলে related data একটি meaningful structure-এর মধ্যে রাখা যায়।

---

## 03. How Does an Object Work?

**English Explanation:**  
A JavaScript object stores data using key-value pairs. Each property has:
* A **key** (property name)
* A **value** (property value)

The key is used to identify and access the value.

**সহজ বাংলা Explanation:**  
Object-এর মধ্যে প্রতিটি data একটি key এবং value দিয়ে তৈরি হয়। Key ব্যবহার করে আমরা নির্দিষ্ট value access করতে পারি।

**Example:**
```javascript
const person = {
  name: "Sakib",
  age: 22,
  city: "Dhaka"
};

console.log(person.name);
console.log(person.age);
console.log(person.city);
```

**Expected Output:**
```text
Sakib
22
Dhaka
```

### Object Structure
```text
Object: person

Key          Value
----------------------
name         "Sakib"
age          22
city         "Dhaka"
```

### Important Concept
Object-এর property name সাধারণত `string` বা `symbol` হয়। Property value যেকোনো JavaScript data type হতে পারে, যেমন:
* String
* Number
* Boolean
* Array
* Object
* Function
* Null
* Undefined

---

## 04. Object Syntax

### Basic Syntax
```javascript
const objectName = {
  key1: value1,
  key2: value2,
  key3: value3
};
```

### Syntax Explanation

| Part | Explanation |
| :--- | :--- |
| **`const`** | Variable declare করার keyword |
| **`objectName`** | Object-এর নাম |
| **`{ }`** | Object তৈরি করার curly braces |
| **`key`** | Property name |
| **`value`** | Property value |
| **`:`** | Key এবং value আলাদা করে |
| **`,`** | Properties আলাদা করে |

### Example
```javascript
const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2024
};

console.log(car);
```

**Expected Output:**
```text
{
  brand: "Toyota",
  model: "Corolla",
  year: 2024
}
```

> **Important Note:** Object তৈরি করার সময় curly braces `{}` ব্যবহার করা হয়। Array-এর ক্ষেত্রে square brackets `[]` ব্যবহার করা হয়।

---

## 05. Basic Object Examples

### Example 1: Simple Object
```javascript
const person = {
  name: "Sakib",
  age: 22,
  city: "Dhaka"
};

console.log(person);
```

**Expected Output:**
```text
{
  name: "Sakib",
  age: 22,
  city: "Dhaka"
}
```

### Example 2: Access Object Properties
```javascript
const student = {
  name: "Sakib",
  age: 22,
  department: "CSE"
};

console.log(student.name);
console.log(student.age);
console.log(student.department);
```

**Expected Output:**
```text
Sakib
22
CSE
```

**Explanation:**  
Object-এর property access করার জন্য dot notation ব্যবহার করা হয়েছে। `student.name` দিয়ে `student` object-এর `name` property access করা হয়েছে।

### Example 3: Update Object Property
```javascript
const student = {
  name: "Sakib",
  age: 22
};

student.age = 23;

console.log(student);
```

**Expected Output:**
```text
{
  name: "Sakib",
  age: 23
}
```

**Explanation:**  
Object-এর `age` property-এর value পরিবর্তন করে `23` করা হয়েছে।

---

## 06. Object Properties and Values

**English Explanation:**  
An object property is a named piece of data stored inside an object. A property consists of a key and its associated value.

**সহজ বাংলা Explanation:**  
Object-এর মধ্যে যে data রাখা হয়, তাকে property বলা হয়। প্রতিটি property-এর একটি key এবং একটি value থাকে।

**Example:**
```javascript
const product = {
  name: "Laptop",
  price: 65000,
  brand: "Acer",
  available: true
};

console.log(product.name);
console.log(product.price);
console.log(product.brand);
console.log(product.available);
```

**Expected Output:**
```text
Laptop
65000
Acer
true
```

### Property Types
```javascript
const user = {
  name: "Sakib",
  age: 22,
  isStudent: true,
  skills: ["HTML", "CSS", "JavaScript"],
  address: {
    city: "Dhaka",
    country: "Bangladesh"
  }
};
```

এখানে object-এর মধ্যে `string`, `number`, `boolean`, `array` এবং nested `object` রাখা হয়েছে।

---

## 07. Accessing Object Properties

JavaScript-এ object property access করার প্রধান দুটি উপায় রয়েছে।
### 1. Dot Notation

**Syntax:**
```javascript
objectName.propertyName;
```

**Example:**
```javascript
const user = {
  name: "Sakib",
  age: 22
};

console.log(user.name);
console.log(user.age);
```

**Expected Output:**
```text
Sakib
22
```

**Explanation:**  
Dot notation ব্যবহার করে property name সরাসরি লেখা হয়।

### 2. Bracket Notation

**Syntax:**
```javascript
objectName["propertyName"];
```

**Example:**
```javascript
const user = {
  name: "Sakib",
  age: 22
};

console.log(user["name"]);
console.log(user["age"]);
```

**Expected Output:**
```text
Sakib
22
```

**Explanation:**  
Bracket notation-এর মধ্যে property name string হিসেবে লেখা হয়।

### 3. Dynamic Property Access
```javascript
const user = {
  name: "Sakib",
  age: 22
};

const property = "name";

console.log(user[property]);
```

**Expected Output:**
```text
Sakib
```

> **Important Note:** Dynamic property access-এর জন্য bracket notation ব্যবহার করতে হয়। `user[property]` এখানে `user["name"]` access করে। কিন্তু `user.property` লিখলে সেটি `"property"` নামের key খুঁজবে।

---

## 08. Adding, Updating and Deleting Properties

### 1. Adding Properties
Object-এর মধ্যে নতুন property যোগ করা যায়।

```javascript
const user = {
  name: "Sakib"
};

user.age = 22;

console.log(user);
```

**Expected Output:**
```text
{
  name: "Sakib",
  age: 22
}
```

### 2. Updating Properties
```javascript
const user = {
  name: "Sakib",
  age: 22
};

user.age = 23;

console.log(user.age);
```

**Expected Output:**
```text
23
```

### 3. Deleting Properties
```javascript
const user = {
  name: "Sakib",
  age: 22,
  city: "Dhaka"
};

delete user.city;

console.log(user);
```

**Expected Output:**
```text
{
  name: "Sakib",
  age: 22
}
```

**Explanation:**  
`delete` operator ব্যবহার করে object-এর property remove করা যায়।

---

## 09. Object Methods

**English Explanation:**  
A method is a function stored as a property of an object.

**সহজ বাংলা Explanation:**  
Object-এর মধ্যে function রাখা হলে সেটিকে method বলা হয়। Method ব্যবহার করে object-এর data নিয়ে কাজ করা যায়।

**Example:**
```javascript
const person = {
  name: "Sakib",

  greet: function () {
    console.log("Hello!");
  }
};

person.greet();
```

**Expected Output:**
```text
Hello!
```

### Modern Method Syntax
```javascript
const person = {
  name: "Sakib",

  greet() {
    console.log("Hello " + this.name);
  }
};

person.greet();
```

**Expected Output:**
```text
Hello Sakib
```

**Explanation:**  
এখানে `greet()` হলো object method। `this.name` ব্যবহার করে একই object-এর `name` property access করা হয়েছে।

---

## 10. Real-world Examples

### Example 1: Student Information
```javascript
const student = {
  name: "Sakib",
  age: 22,
  department: "CSE",
  university: "BUBT",
  isActive: true
};

console.log(student.name);
console.log(student.department);
```

**Expected Output:**
```text
Sakib
CSE
```

> **Real-life Use Case:** University management system-এ student-এর information store করতে object ব্যবহার করা যায়।

### Example 2: Product Information
```javascript
const product = {
  name: "Keyboard",
  price: 2500,
  brand: "Fantech",
  inStock: true
};

console.log(product.name);
console.log(product.price);
```

**Expected Output:**
```text
Keyboard
2500
```

> **Real-life Use Case:** E-commerce website-এ product details store করতে object ব্যবহার করা হয়।

### Example 3: User Profile
```javascript
const user = {
  username: "sakib",
  email: "sakib@example.com",
  role: "Frontend Developer",
  skills: ["HTML", "CSS", "JavaScript"]
};

console.log(user.username);
console.log(user.skills);
```

**Expected Output:**
```text
sakib
[ 'HTML', 'CSS', 'JavaScript' ]
```

> **Real-life Use Case:** User profile, dashboard এবং authentication system-এ object ব্যবহার করা হয়।

### Example 4: API Response
```javascript
const response = {
  status: 200,
  message: "Success",
  data: {
    name: "Sakib",
    age: 22
  }
};

console.log(response.data.name);
```

**Expected Output:**
```text
Sakib
```

> **Real-life Use Case:** API থেকে পাওয়া JSON data সাধারণত JavaScript object-এর মতো structure-এ থাকে।

---

## 11. Output Explanation

**Example:**
```javascript
const product = {
  name: "Laptop",
  price: 50000
};

product.price = 45000;

console.log(product.name);
console.log(product.price);
```

### Step-by-step Execution
* **Step 1: Object Declaration** — `product` নামের একটি object তৈরি হয়েছে (`name: "Laptop"`, `price: 50000`)।
* **Step 2: Update Property** — `product.price = 45000;` এর মাধ্যমে `price` property-এর value আপডেট হয়েছে।
* **Step 3: Access Property** — `console.log(product.name);` এর output হলো `Laptop`।
* **Step 4: Access Updated Value** — `console.log(product.price);` এর output হলো `45000`।

**Final Output:**
```text
Laptop
45000
```

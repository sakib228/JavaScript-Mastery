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

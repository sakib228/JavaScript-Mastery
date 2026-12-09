# Advanced JavaScript — 30+ Practice Problems with Solutions

Based on: **Advanced JavaScript — Complete Learning Notes**

**Language:** English problem statements + সহজ বাংলা explanations  
**Level:** Beginner-to-Intermediate practice for the topics in the notes  
**How to practice:** আগে problem নিজে solve করার চেষ্টা করো। তারপর solution দেখে মিলিয়ে নাও।

---

# Part 1: ES6+ Features (Problems 1–10)

## Problem 1 — `let` and `const`
**Task:** `score` নামে একটি variable `let` দিয়ে তৈরি করো। প্রথমে ৫০ রাখো, পরে ৮০ করো। এরপর `student` নামে একটি `const` object তৈরি করো, যার `name` হবে `"Sakib"`। object-এর name পরিবর্তন করে `"Rahim"` করো।

**Solution**
```javascript
let score = 50;
score = 80;

const student = {
    name: "Sakib"
};

student.name = "Rahim";

console.log(score);
console.log(student.name);
```
**Output**
```text
80
Rahim
```
**ব্যাখ্যা:** `let` variable reassign করা যায়। `const` object reassign করা যায় না, কিন্তু তার property পরিবর্তন করা যায়।

## Problem 2 — Arrow Function
**Task:** Arrow function ব্যবহার করে দুইটি সংখ্যার যোগফল, square এবং একটি array-এর প্রতিটি সংখ্যার double বের করো।

**Solution**
```javascript
const add = (a, b) => a + b;
const square = number => number * number;

const numbers = [2, 4, 6];
const doubled = numbers.map(number => number * 2);

console.log(add(10, 20));
console.log(square(5));
console.log(doubled);
```
**Output**
```text
30
25
[4, 8, 12]
```
**ব্যাখ্যা:** Arrow function ছোট syntax দেয়। `map()` array-এর প্রতিটি element নিয়ে নতুন array তৈরি করে।

## Problem 3 — Template Literals
**Task:** `name`, `course` এবং `marks` variable ব্যবহার করে নিচের মতো message তৈরি করো: `Sakib is learning JavaScript and scored 85 marks.`

**Solution**
```javascript
const name = "Sakib";
const course = "JavaScript";
const marks = 85;

const message = `${name} is learning ${course} and scored ${marks} marks.`;

console.log(message);
```
**Output**
```text
Sakib is learning JavaScript and scored 85 marks.
```
**ব্যাখ্যা:** Backtick এবং `${}` ব্যবহার করে string-এর মধ্যে variable বা expression বসানো যায়।

## Problem 4 — Destructuring
**Task:** `student` object থেকে `name`, `department` এবং nested `city` destructure করে print করো।

**Solution**
```javascript
const student = {
    name: "Sakib",
    department: "CSE",
    address: {
        city: "Dhaka"
    }
};

const {
    name,
    department,
    address: { city }
} = student;

console.log(name);
console.log(department);
console.log(city);
```
**Output**
```text
Sakib
CSE
Dhaka
```
**ব্যাখ্যা:** Object destructuring দিয়ে property সরাসরি variable-এ নেওয়া যায়। Nested property-ও destructure করা যায়।

## Problem 5 — Spread Operator
**Task:** দুইটি array merge করো। তারপর original array পরিবর্তন না করে নতুন array তৈরি করে শেষে `50` যোগ করো।

**Solution**
```javascript
const first = [10, 20];
const second = [30, 40];

const merged = [...first, ...second];
const updated = [...merged, 50];

console.log(merged);
console.log(updated);
console.log(first);
```
**Output**
```text
[10, 20, 30, 40]
[10, 20, 30, 40, 50]
[10, 20]
```
**ব্যাখ্যা:** Spread operator array-এর element ছড়িয়ে দেয়। এখানে নতুন array তৈরি হয়েছে, তাই original `first` পরিবর্তিত হয়নি।

## Problem 6 — Rest Operator
**Task:** Rest parameter ব্যবহার করে যেকোনো সংখ্যক argument-এর যোগফল বের করার `sum()` function তৈরি করো।

**Solution**
```javascript
function sum(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

console.log(sum(10, 20));
console.log(sum(5, 10, 15, 20));
```
**Output**
```text
30
50
```
**ব্যাখ্যা:** `...numbers` সব argument-কে একটি array-তে collect করে। `reduce()` সব value যোগ করে।

## Problem 7 — Default Parameters
**Task:** `greet()` function তৈরি করো। কোনো name না দিলে `"Guest"` দেখাবে। `calculatePrice()` function-এ default discount ১০% রাখো।

**Solution**
```javascript
function greet(name = "Guest") {
    return `Hello, ${name}!`;
}

function calculatePrice(price, discount = 10) {
    return price - (price * discount / 100);
}

console.log(greet("Sakib"));
console.log(greet());
console.log(calculatePrice(1000));
console.log(calculatePrice(1000, 20));
```
**Output**
```text
Hello, Sakib!
Hello, Guest!
900
800
```
**ব্যাখ্যা:** Argument missing বা `undefined` হলে default parameter ব্যবহৃত হয়। `null` দিলে default value ব্যবহৃত হয় না।

## Problem 8 — Optional Chaining
**Task:** `user` object থেকে `address.city` এবং `contact.phone` safely access করো। কোনো property না থাকলে error যেন না হয়।

**Solution**
```javascript
const user = {
    name: "Sakib",
    address: {
        city: "Dhaka"
    }
};

console.log(user.address?.city);
console.log(user.contact?.phone);
```
**Output**
```text
Dhaka
undefined
```
**ব্যাখ্যা:** `?.`-এর আগের value `null` বা `undefined` হলে error না দিয়ে `undefined` দেয়।

## Problem 9 — Nullish Coalescing
**Task:** `username`-এর value `null`, `score`-এর value `0` এবং `nickname`-এর value empty string। `??` দিয়ে default value সেট করো এবং `||`-এর সঙ্গে পার্থক্য দেখাও।

**Solution**
```javascript
const username = null;
const score = 0;
const nickname = "";

console.log(username ?? "Guest");
console.log(score ?? 100);
console.log(score || 100);
console.log(nickname ?? "No nickname");
console.log(nickname || "No nickname");
```
**Output**
```text
Guest
0
100

No nickname
```
**ব্যাখ্যা:** `??` শুধু `null` ও `undefined` হলে fallback নেয়। `||` সব falsy value—যেমন `0` ও `""`—হলেও fallback নেয়।

## Problem 10 — Ternary Operator
**Task:** Ternary operator দিয়ে number positive, negative নাকি zero তা নির্ণয় করো।

**Solution**
```javascript
const checkNumber = number =>
    number > 0 ? "Positive" :
    number < 0 ? "Negative" :
    "Zero";

console.log(checkNumber(10));
console.log(checkNumber(-5));
console.log(checkNumber(0));
```
**Output**
```text
Positive
Negative
Zero
```
**ব্যাখ্যা:** Ternary হলো ছোট `if...else` expression। একাধিক condition থাকলে nested ternary পড়তে কঠিন হতে পারে।

---

# Part 2: JavaScript Core Concepts (Problems 11–20)

## Problem 11 — Primitive vs Non-Primitive
**Task:** নিচের code-এর output predict করো এবং ব্যাখ্যা করো কেন `a` ও `user1`-এর result আলাদা।

**Solution**
```javascript
let a = 10;
let b = a;
b = 20;

const user1 = { name: "Sakib" };
const user2 = user1;
user2.name = "Rahim";

console.log(a);
console.log(b);
console.log(user1.name);
console.log(user2.name);
```
**Output**
```text
10
20
Rahim
Rahim
```
**ব্যাখ্যা:** Primitive assignment-এ value copy হয়। Object assignment-এ reference value copy হয়; দুই variable একই object-কে refer করে।

## Problem 12 — Pass by Value
**Task:** `changeNumber()` function-এর ভেতরে number পরিবর্তন করলেও বাইরের variable কেন পরিবর্তন হয় না, তা code দিয়ে দেখাও।

**Solution**
```javascript
let number = 10;

function changeNumber(value) {
    value = 99;
}

changeNumber(number);
console.log(number);
```
**Output**
```text
10
```
**ব্যাখ্যা:** Function parameter-এ primitive value-এর copy যায়। তাই local `value` বদলালেও বাইরের `number` বদলায় না।

## Problem 13 — Scope
**Task:** Global, function এবং block scope-এর উদাহরণ তৈরি করো। কোন variable কোথা থেকে access করা যায় তা দেখাও।

**Solution**
```javascript
const globalName = "JavaScript";

function showScope() {
    const functionName = "Core Concepts";

    if (true) {
        let blockName = "Block Scope";
        console.log(globalName);
        console.log(functionName);
        console.log(blockName);
    }

    console.log(functionName);
    // console.log(blockName); // ReferenceError
}

showScope();
console.log(globalName);
```
**Output**
```text
JavaScript
Core Concepts
Block Scope
Core Concepts
JavaScript
```
**ব্যাখ্যা:** Global variable সর্বত্র accessible। Function-এর ভেতরের variable function-এর বাইরে পাওয়া যায় না। `let` ও `const` block-scoped।

## Problem 14 — Hoisting
**Task:** `var` declaration hoisting-এর আচরণ দেখাও। এরপর `let` দিয়ে একই কাজ করলে কী হয় তা comment আকারে ব্যাখ্যা করো।

**Solution**
```javascript
console.log(score);
var score = 50;

// নিচের code uncomment করলে ReferenceError হবে:
// console.log(mark);
// let mark = 80;
```
**Output**
```text
undefined
```
**ব্যাখ্যা:** `var` declaration hoist হয় এবং শুরুতে `undefined` থাকে। `let`-ও hoist হয়, কিন্তু initialization-এর আগে TDZ-তে থাকে; access করলে ReferenceError হয়।

## Problem 15 — Temporal Dead Zone (TDZ)
**Task:** নিচের code-এ error কেন হয় তা ব্যাখ্যা করো এবং সঠিকভাবে লিখো।

**Incorrect**
```javascript
// console.log(city);
// let city = "Dhaka";
```

**Correct Solution**
```javascript
let city = "Dhaka";
console.log(city);
```
**Output**
```text
Dhaka
```
**ব্যাখ্যা:** `let` declaration-এর আগে থেকে initialization পর্যন্ত অংশকে Temporal Dead Zone বলে। এই সময় variable access করা যায় না।

## Problem 16 — Closure
**Task:** `createCounter()` function তৈরি করো, যেটি প্রতিবার call করলে count ১ করে বাড়াবে। বাইরের code যেন সরাসরি count পরিবর্তন করতে না পারে।

**Solution**
```javascript
function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());
```
**Output**
```text
1
2
3
```
**ব্যাখ্যা:** Inner function তার outer function-এর `count` variable মনে রাখে। এটিই closure।

## Problem 17 — `this` Keyword
**Task:** Object method-এর ভেতরে `this` ব্যবহার করে object-এর name print করো।

**Solution**
```javascript
const user = {
    name: "Sakib",
    greet() {
        return `Hello, ${this.name}`;
    }
};

console.log(user.greet());
```
**Output**
```text
Hello, Sakib
```
**ব্যাখ্যা:** এখানে method-টি `user.greet()` হিসেবে call হয়েছে। তাই method-এর `this` হলো `user` object।

## Problem 18 — Prototype and Inheritance
**Task:** `Person` constructor তৈরি করো। `Student` যেন `Person` থেকে name পায় এবং নিজের department property রাখে।

**Solution**
```javascript
function Person(name) {
    this.name = name;
}

Person.prototype.introduce = function () {
    return `My name is ${this.name}`;
};

function Student(name, department) {
    Person.call(this, name);
    this.department = department;
}

Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

const student = new Student("Sakib", "CSE");

console.log(student.introduce());
console.log(student.department);
```
**Output**
```text
My name is Sakib
CSE
```
**ব্যাখ্যা:** `Object.create()` দিয়ে `Student.prototype`-কে `Person.prototype`-এর সঙ্গে link করা হয়েছে। ফলে Student inherited method ব্যবহার করতে পারে।

## Problem 19 — Event Loop
**Task:** নিচের code-এর output order predict করো। তারপর explanation পড়ো।

**Solution**
```javascript
console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");
```
**Output**
```text
Start
End
Promise
Timeout
```
**ব্যাখ্যা:** Synchronous code আগে চলে। Promise callback microtask queue-তে যায়; `setTimeout` callback task/macrotask queue-তে যায়। Microtask আগে process হয়।

## Problem 20 — Equality, Truthy/Falsy, NaN
**Task:** নিচের expression-গুলোর output বের করো।

**Solution**
```javascript
console.log(5 == "5");
console.log(5 === "5");
console.log(null == undefined);
console.log(Boolean(""));
console.log(Boolean([]));
console.log(Number.isNaN(NaN));
```
**Output**
```text
true
false
true
false
true
true
```
**ব্যাখ্যা:** `==` type coercion করতে পারে, `===` type ও value দুটোই check করে। Empty array truthy। `Number.isNaN()` দিয়ে NaN check করা যায়।

---

# Part 3: Additional Advanced JavaScript Topics (Problems 21–30)

## Problem 21 — Higher-Order Function
**Task:** এমন `calculate()` function তৈরি করো, যা দুইটি number এবং একটি operation function নেবে। যোগ ও গুণ—দুই operation চালাও।

**Solution**
```javascript
function calculate(a, b, operation) {
    return operation(a, b);
}

const add = (x, y) => x + y;
const multiply = (x, y) => x * y;

console.log(calculate(5, 3, add));
console.log(calculate(5, 3, multiply));
```
**Output**
```text
8
15
```
**ব্যাখ্যা:** অন্য function-কে argument হিসেবে নেওয়া function হলো higher-order function।

## Problem 22 — Callback Function
**Task:** `processUser()` function তৈরি করো, যা name এবং callback নেবে। প্রথমে greeting print করবে, তারপর callback call করবে।

**Solution**
```javascript
function processUser(name, callback) {
    console.log(`Hello ${name}`);
    callback();
}

function finish() {
    console.log("User processed");
}

processUser("Sakib", finish);
```
**Output**
```text
Hello Sakib
User processed
```
**ব্যাখ্যা:** Callback হলো function argument হিসেবে পাঠানো function। Callback synchronous-ও হতে পারে, asynchronous-ও হতে পারে।

## Problem 23 — Pure Function
**Task:** একটি pure `discountPrice()` function লেখো, যা price এবং discount নিয়ে নতুন price return করবে; বাইরের variable পরিবর্তন করবে না।

**Solution**
```javascript
function discountPrice(price, discount) {
    return price - (price * discount / 100);
}

console.log(discountPrice(1000, 10));
console.log(discountPrice(1000, 10));
```
**Output**
```text
900
900
```
**ব্যাখ্যা:** একই input-এ একই output আসে এবং function বাইরের state পরিবর্তন করে না—তাই এটি pure function।

## Problem 24 — Recursion
**Task:** Recursion ব্যবহার করে ১ থেকে `n` পর্যন্ত সংখ্যার যোগফল বের করো।

**Solution**
```javascript
function sumTo(n) {
    if (n <= 0) {
        return 0;
    }

    return n + sumTo(n - 1);
}

console.log(sumTo(5));
```
**Output**
```text
15
```
**ব্যাখ্যা:** Base case হলো `n <= 0`। প্রতিবার function ছোট input নিয়ে নিজেকে call করে।

## Problem 25 — IIFE
**Task:** IIFE ব্যবহার করে এমন একটি code লেখো, যা সঙ্গে সঙ্গে `"IIFE executed"` print করবে।

**Solution**
```javascript
(function () {
    console.log("IIFE executed");
})();
```
**Output**
```text
IIFE executed
```
**ব্যাখ্যা:** IIFE হলো Immediately Invoked Function Expression—function তৈরি হওয়ার পরই execute হয়।

## Problem 26 — `call()`, `apply()`, `bind()`
**Task:** একটি `introduce()` function তৈরি করো। `call()` ও `apply()` দিয়ে সঙ্গে সঙ্গে চালাও এবং `bind()` দিয়ে নতুন function তৈরি করো।

**Solution**
```javascript
function introduce(city, country) {
    return `${this.name} lives in ${city}, ${country}`;
}

const user = {
    name: "Sakib"
};

console.log(introduce.call(user, "Dhaka", "Bangladesh"));
console.log(introduce.apply(user, ["Dhaka", "Bangladesh"]));

const boundIntroduce = introduce.bind(user, "Dhaka", "Bangladesh");
console.log(boundIntroduce());
```
**Output**
```text
Sakib lives in Dhaka, Bangladesh
Sakib lives in Dhaka, Bangladesh
Sakib lives in Dhaka, Bangladesh
```
**ব্যাখ্যা:** `call()` arguments আলাদা নেয়, `apply()` array নেয়, আর `bind()` নতুন function return করে।

## Problem 27 — Classes and Static Methods
**Task:** `Rectangle` class তৈরি করো। Constructor-এ width ও height নেবে। `getArea()` instance method এবং `description()` static method তৈরি করো।

**Solution**
```javascript
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }

    static description() {
        return "A rectangle has width and height.";
    }
}

const rectangle = new Rectangle(5, 4);

console.log(rectangle.getArea());
console.log(Rectangle.description());
```
**Output**
```text
20
A rectangle has width and height.
```
**ব্যাখ্যা:** Instance method object দিয়ে call হয়। Static method class-এর মাধ্যমে call হয়।

## Problem 28 — Getters and Setters
**Task:** `Temperature` class তৈরি করো। Celsius store করবে এবং getter দিয়ে Fahrenheit return করবে।

**Solution**
```javascript
class Temperature {
    constructor(celsius) {
        this.celsius = celsius;
    }

    get fahrenheit() {
        return (this.celsius * 9 / 5) + 32;
    }

    set value(newCelsius) {
        this.celsius = newCelsius;
    }
}

const temp = new Temperature(0);
console.log(temp.fahrenheit);

temp.value = 100;
console.log(temp.fahrenheit);
```
**Output**
```text
32
212
```
**ব্যাখ্যা:** Getter property-এর মতো value read করতে দেয়। Setter property-এর মতো value update করতে দেয়।

## Problem 29 — Map and Set
**Task:** একটি array থেকে duplicate বাদ দিয়ে unique values বের করো। তারপর `Map`-এ দুইজন student-এর marks রাখো।

**Solution**
```javascript
const numbers = [1, 2, 2, 3, 3, 4];
const uniqueNumbers = [...new Set(numbers)];

const marks = new Map();
marks.set("Sakib", 85);
marks.set("Rahim", 90);

console.log(uniqueNumbers);
console.log(marks.get("Sakib"));
console.log(marks.size);
```
**Output**
```text
[1, 2, 3, 4]
85
2
```
**ব্যাখ্যা:** `Set` unique value রাখে। `Map` key-value pair রাখে এবং বিভিন্ন ধরনের key ব্যবহার করতে পারে।

## Problem 30 — Promise and Error Handling
**Task:** Promise তৈরি করো। number positive হলে resolve করবে, না হলে reject করবে। `then()` ও `catch()` দিয়ে result handle করো।

**Solution**
```javascript
function checkNumber(number) {
    return new Promise((resolve, reject) => {
        if (number > 0) {
            resolve("Positive number");
        } else {
            reject(new Error("Number must be positive"));
        }
    });
}

checkNumber(5)
    .then(result => console.log(result))
    .catch(error => console.log(error.message));

checkNumber(-2)
    .then(result => console.log(result))
    .catch(error => console.log(error.message));
```
**Output**
```text
Positive number
Number must be positive
```
**ব্যাখ্যা:** Promise সফল হলে `resolve`, ব্যর্থ হলে `reject` হয়। `then()` success এবং `catch()` error handle করে।

---

# Bonus Practice (Problems 31–35)

## Problem 31 — `map()`, `filter()`, `reduce()`
**Task:** একটি number array থেকে সব number double করো, even number filter করো এবং সব number-এর sum বের করো।

**Solution**
```javascript
const numbers = [1, 2, 3, 4, 5, 6];

const doubled = numbers.map(number => number * 2);
const evens = numbers.filter(number => number % 2 === 0);
const total = numbers.reduce((sum, number) => sum + number, 0);

console.log(doubled);
console.log(evens);
console.log(total);
```
**Output**
```text
[2, 4, 6, 8, 10, 12]
[2, 4, 6]
21
```
**ব্যাখ্যা:** `map()` transform করে, `filter()` condition অনুযায়ী বেছে নেয়, `reduce()` একটি final value তৈরি করে।

## Problem 32 — Generator
**Task:** Generator function তৈরি করো, যা ধারাবাহিকভাবে ১, ২, ৩ yield করবে।

**Solution**
```javascript
function* numberGenerator() {
    yield 1;
    yield 2;
    yield 3;
}

const generator = numberGenerator();

console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
```
**Output**
```text
{ value: 1, done: false }
{ value: 2, done: false }
{ value: 3, done: false }
{ value: undefined, done: true }
```
**ব্যাখ্যা:** Generator-এর `yield` execution থামিয়ে value দেয়। পরের `next()` call-এ আবার চলতে থাকে।

## Problem 33 — Regular Expression
**Task:** একটি string-এ valid-looking email pattern আছে কি না basic regex দিয়ে check করো।

**Solution**
```javascript
function isEmail(value) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value);
}

console.log(isEmail("student@example.com"));
console.log(isEmail("wrong-email"));
```
**Output**
```text
true
false
```
**ব্যাখ্যা:** Regex string pattern match করে। এটি basic validation; production email verification-এর বিকল্প নয়।

## Problem 34 — Object Freeze and Seal
**Task:** `Object.freeze()` ও `Object.seal()`-এর পার্থক্য পরীক্ষা করো।

**Solution**
```javascript
const frozenUser = { name: "Sakib" };
Object.freeze(frozenUser);

frozenUser.name = "Rahim";
frozenUser.age = 22;

const sealedUser = { name: "Rahim" };
Object.seal(sealedUser);

sealedUser.name = "Sakib";
sealedUser.age = 22;

console.log(frozenUser);
console.log(sealedUser);
```
**Output** *(non-strict mode-এ)*
```text
{ name: "Sakib" }
{ name: "Sakib" }
```
**ব্যাখ্যা:** `freeze()` existing property change এবং নতুন property add—দুটিই আটকায়। `seal()` নতুন property add বা property delete আটকায়, কিন্তু existing writable property change হতে পারে। Strict mode-এ নিষিদ্ধ assignment error দিতে পারে।

## Problem 35 — JSON Serialization
**Task:** একটি object-কে JSON string-এ convert করো, তারপর আবার JavaScript object-এ ফিরিয়ে আনো।

**Solution**
```javascript
const student = {
    name: "Sakib",
    department: "CSE",
    semester: 4
};

const jsonData = JSON.stringify(student);
const parsedData = JSON.parse(jsonData);

console.log(jsonData);
console.log(parsedData.name);
console.log(parsedData.department);
```
**Output**
```text
{"name":"Sakib","department":"CSE","semester":4}
Sakib
CSE
```
**ব্যাখ্যা:** `JSON.stringify()` object-কে JSON string করে। `JSON.parse()` JSON string-কে JavaScript value-তে convert করে।

---

# Self-Assessment Checklist

প্রতিটি topic practice করার পর tick দাও:

- [ ] let, const, scope এবং hoisting বুঝি
- [ ] Arrow function ও template literal লিখতে পারি
- [ ] Destructuring, spread ও rest ব্যবহার করতে পারি
- [ ] Optional chaining ও nullish coalescing বুঝি
- [ ] Primitive এবং object reference-এর পার্থক্য বুঝি
- [ ] Closure ও `this` ব্যাখ্যা করতে পারি
- [ ] Prototype ও inheritance-এর basic code লিখতে পারি
- [ ] Event loop-এর output order predict করতে পারি
- [ ] Callback, higher-order ও pure function লিখতে পারি
- [ ] Recursion ও IIFE ব্যবহার করতে পারি
- [ ] call, apply, bind-এর পার্থক্য বুঝি
- [ ] Class, static method, getter ও setter লিখতে পারি
- [ ] Map, Set, Promise ও error handling ব্যবহার করতে পারি
- [ ] map, filter, reduce দিয়ে array problem solve করতে পারি
- [ ] Generator, Regex ও JSON-এর basic কাজ করতে পারি

**Practice advice:** প্রতিটি solution না দেখে অন্তত একবার নিজে লিখবে। তারপর input পরিবর্তন করে code পরীক্ষা করবে। Browser Console বা VS Code-এর Node.js terminal-এ JavaScript code চালাতে পারো.

# JavaScript ES6+ Challenges & Solutions (16 Problems)

---

### 1. Arrow Function Conversion
**Problem:** Convert a standard function that squares a number into a concise ES6 arrow function.
```javascript
const square = n => n * n;
console.log(square(6)); // 36
```

### 2. Template Literals
**Problem:** Create a formatted string with variables using template literals.
```javascript
const product = "Laptop";
const price = 75000;
console.log(`The ${product} costs ${price} BDT.`);
```

### 3. Object Destructuring with Renaming
**Problem:** Extract `name` as `userName` and `age` from an object.
```javascript
const user = { name: "Nadia", age: 24, country: "BD" };
const { name: userName, age } = user;
console.log(userName, age); // "Nadia" 24
```

### 4. Array Destructuring & Variable Swap
**Problem:** Swap two variables `a` and `b` in a single line using destructuring.
```javascript
let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b); // 2 1
```

### 5. Spread Operator for Arrays
**Problem:** Combine two arrays and add an element in between without mutating the originals.
```javascript
const arr1 = [1, 2];
const arr2 = [4, 5];
const combined = [...arr1, 3, ...arr2];
console.log(combined); // [1, 2, 3, 4, 5]
```

### 6. Rest Operator in Object Destructuring
**Problem:** Extract `id` from an object and collect the remaining properties into a new object `details`.
```javascript
const item = { id: 101, name: "Phone", brand: "X" };
const { id, ...details } = item;
console.log(id, details); // 101 { name: "Phone", brand: "X" }
```

### 7. Optional Chaining (`?.`)
**Problem:** Safely access a deeply nested property `user.address.zip` without throwing an error if `address` is undefined.
```javascript
const user = { name: "Karim" };
console.log(user?.address?.zip ?? "No zip code"); // "No zip code"
```

### 8. Nullish Coalescing Operator (`??`)
**Problem:** Use `??` so `0` is treated as a valid value while `null` or `undefined` falls back to a default.
```javascript
const count = 0;
console.log(count ?? 10); // 0
console.log(null ?? 10);  // 10
```

### 9. Remove Duplicates with `Set`
**Problem:** Remove duplicate values from an array in one line using `Set` and spread syntax.
```javascript
const nums = [1, 2, 2, 3, 4, 4, 5];
const unique = [...new Set(nums)];
console.log(unique); // [1, 2, 3, 4, 5]
```

### 10. Key-Value Storage with `Map`
**Problem:** Use a `Map` to store user roles and retrieve a user's role.
```javascript
const roles = new Map();
roles.set("admin", "Full Access");
roles.set("editor", "Write Access");
console.log(roles.get("admin")); // "Full Access"
```

### 11. `map` and `filter` Chaining
**Problem:** From an array of numbers, keep only the even numbers and double them.
```javascript
const nums = [1, 2, 3, 4, 5, 6];
const result = nums.filter(n => n % 2 === 0).map(n => n * 2);
console.log(result); // [4, 8, 12]
```

### 12. `find` and `some` / `every`
**Problem:** Check if all students passed (`score >= 40`) and find the first student with a score above 90.
```javascript
const students = [
  { name: "A", score: 50 },
  { name: "B", score: 95 },
  { name: "C", score: 70 }
];
const allPassed = students.every(s => s.score >= 40);
const topper = students.find(s => s.score > 90);
console.log(allPassed, topper.name); // true "B"
```

### 13. ES6 Classes & Inheritance
**Problem:** Create an `Animal` class and a `Dog` subclass that overrides the `speak()` method.
```javascript
class Animal {
  constructor(name) { this.name = name; }
  speak() { return `${this.name} makes a sound.`; }
}
class Dog extends Animal {
  speak() { return `${this.name} barks.`; }
}
const dog = new Dog("Rex");
console.log(dog.speak()); // "Rex barks."
```

### 14. Creating a Promise
**Problem:** Write a function `delay(ms)` that returns a Promise resolving after `ms` milliseconds.
```javascript
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
delay(1000).then(() => console.log("1 second passed!"));
```

### 15. `async` / `await` with `try...catch`
**Problem:** Write an async function to simulate fetching data safely with error handling.
```javascript
async function fetchData() {
  try {
    const data = await Promise.resolve({ status: "ok" });
    console.log(data);
  } catch (err) {
    console.error("Error:", err);
  }
}
fetchData();
```

### 16. Dynamic Property Names (Computed Property Keys)
**Problem:** Create an object where the key name is determined dynamically by a variable.
```javascript
const key = "score";
const value = 99;
const player = { name: "Hasan", [key]: value };
console.log(player); // { name: "Hasan", score: 99 }
```
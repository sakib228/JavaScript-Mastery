# JavaScript Objects Problems & Solutions (16 Problems)

---

### 1. Create and Access Object Properties
**Problem:** Create an object `person` with `name`, `age`, and `city`. Print a sentence introducing the person.
```javascript
const person = { name: "Rafiq", age: 25, city: "Dhaka" };
console.log(`${person.name} is ${person.age} years old and lives in ${person.city}.`);
```

### 2. Add and Delete Properties
**Problem:** Add a `job` property to an object and delete its `age` property.
```javascript
const user = { name: "Sadia", age: 22 };
user.job = "Developer";
delete user.age;
console.log(user); // { name: "Sadia", job: "Developer" }
```

### 3. Check if a Property Exists
**Problem:** Write a function `hasProperty(obj, key)` that returns `true` if `key` exists as an own property of `obj`.
```javascript
function hasProperty(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}
console.log(hasProperty({ a: 1 }, "a")); // true
console.log(hasProperty({ a: 1 }, "b")); // false
```

### 4. Count Object Properties
**Problem:** Write a function `countKeys(obj)` that returns the total number of keys in an object.
```javascript
function countKeys(obj) {
  return Object.keys(obj).length;
}
console.log(countKeys({ a: 1, b: 2, c: 3 })); // 3
```

### 5. Sum All Numeric Values in an Object
**Problem:** Given an object of salaries `{ A: 100, B: 200, C: 150 }`, write a function to find the total sum.
```javascript
function sumValues(obj) {
  return Object.values(obj).reduce((sum, val) => sum + val, 0);
}
console.log(sumValues({ A: 100, B: 200, C: 150 })); // 450
```

### 6. Object Method with `this`
**Problem:** Create a `calculator` object with `a`, `b`, and methods `sum()` and `mul()`.
```javascript
const calculator = {
  a: 10,
  b: 5,
  sum() { return this.a + this.b; },
  mul() { return this.a * this.b; }
};
console.log(calculator.sum()); // 15
console.log(calculator.mul()); // 50
```

### 7. Merge Two Objects
**Problem:** Write a function `mergeObjects(obj1, obj2)` that returns a new merged object without modifying the originals.
```javascript
function mergeObjects(obj1, obj2) {
  return { ...obj1, ...obj2 };
}
console.log(mergeObjects({ a: 1, b: 2 }, { b: 3, c: 4 })); // { a: 1, b: 3, c: 4 }
```

### 8. Swap Keys and Values (Invert Object)
**Problem:** Write a function `invertObject(obj)` that swaps the keys and values of an object.
```javascript
function invertObject(obj) {
  const inverted = {};
  for (const [key, value] of Object.entries(obj)) {
    inverted[value] = key;
  }
  return inverted;
}
console.log(invertObject({ a: "1", b: "2" })); // { "1": "a", "2": "b" }
```

### 9. Check if an Object is Empty
**Problem:** Write a function `isEmpty(obj)` that returns `true` if the object has no properties.
```javascript
function isEmpty(obj) {
  return Object.keys(obj).length === 0;
}
console.log(isEmpty({}));        // true
console.log(isEmpty({ a: 1 }));  // false
```

### 10. Clone an Object (Deep Copy)
**Problem:** Create a deep copy of a nested object so modifying the clone does not affect the original.
```javascript
const original = { name: "Ali", details: { city: "Chittagong" } };
const deepClone = structuredClone(original);
deepClone.details.city = "Sylhet";
console.log(original.details.city); // "Chittagong"
```

### 11. Convert Array of Pairs to Object
**Problem:** Convert `[['a', 1], ['b', 2]]` into `{ a: 1, b: 2 }`.
```javascript
const pairs = [['a', 1], ['b', 2]];
const obj = Object.fromEntries(pairs);
console.log(obj); // { a: 1, b: 2 }
```

### 12. Frequency Counter Using an Object
**Problem:** Given an array of strings, count how many times each string appears.
```javascript
function countFrequency(arr) {
  const freq = {};
  for (const item of arr) {
    freq[item] = (freq[item] || 0) + 1;
  }
  return freq;
}
console.log(countFrequency(["apple", "banana", "apple"])); // { apple: 2, banana: 1 }
```

### 13. Find the Highest Paid Employee
**Problem:** Given an object `{ name: salary }`, return the name of the person with the highest salary.
```javascript
function topEarner(salaries) {
  let maxName = null;
  let maxSalary = -Infinity;
  for (const [name, salary] of Object.entries(salaries)) {
    if (salary > maxSalary) {
      maxSalary = salary;
      maxName = name;
    }
  }
  return maxName;
}
console.log(topEarner({ John: 100, Pete: 300, Mary: 250 })); // "Pete"
```

### 14. Group Array of Objects by Property
**Problem:** Group an array of user objects by their `role` property.
```javascript
const users = [
  { name: "A", role: "admin" },
  { name: "B", role: "user" },
  { name: "C", role: "admin" }
];
const grouped = users.reduce((acc, user) => {
  (acc[user.role] = acc[user.role] || []).push(user);
  return acc;
}, {});
console.log(grouped);
```

### 15. Freeze an Object
**Problem:** Make an object immutable so its properties cannot be changed, added, or deleted.
```javascript
const config = { theme: "dark" };
Object.freeze(config);
config.theme = "light"; // Ignored in non-strict mode, throws TypeError in strict mode
console.log(config.theme); // "dark"
```

### 16. Filter Object Properties
**Problem:** Write a function `filterObject(obj, predicate)` that returns a new object containing only entries that pass the predicate function.
```javascript
function filterObject(obj, predicate) {
  return Object.fromEntries(
    Object.entries(obj).filter(([key, val]) => predicate(key, val))
  );
}
const scores = { math: 85, english: 45, science: 90 };
console.log(filterObject(scores, (k, v) => v >= 50)); // { math: 85, science: 90 }
```
# JavaScript Array Methods

প্রতিটি method-এর জন্য আলাদা note এবং practical example দেওয়া হলো।  
কী কাজ করে, কীভাবে কাজ করে এবং practice করার মতো example সহ।

---

## 1. forEach()

**কী কাজ করে:**  
Array-এর প্রতিটি element-এর উপর একবার করে একটি function চালায়। কোনো নতুন array return করে না। মূলত side-effect (console.log, DOM update ইত্যাদি) এর জন্য ব্যবহার হয়।

**কীভাবে কাজ করে:**  
`array.forEach(callback(element, index, array))`  
- `element` → বর্তমান element  
- `index` → element-এর index (optional)  
- `array` → মূল array (optional)

**Example:**

```js
const numbers = [10, 20, 30, 40];

numbers.forEach((num, index) => {
  console.log(`Index ${index}: ${num}`);
});

// Output:
// Index 0: 10
// Index 1: 20
// Index 2: 30
// Index 3: 40
```

---

## 2. map()

**কী কাজ করে:**  
প্রতিটি element-এর উপর function চালিয়ে **নতুন একটি array** তৈরি করে। Original array অপরিবর্তিত থাকে।

**কীভাবে কাজ করে:**  
`array.map(callback(element, index, array))`  
Callback-এর return value নতুন array-এর element হয়।

**Example:**

```js
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10]
console.log(numbers); // [1, 2, 3, 4, 5] (original অপরিবর্তিত)
```

---

## 3. filter()

**কী কাজ করে:**  
শর্ত পূরণ করা elementগুলো নিয়ে **নতুন array** তৈরি করে।

**কীভাবে কাজ করে:**  
`array.filter(callback(element, index, array))`  
Callback `true` return করলে সেই element নতুন array-এ যায়।

**Example:**

```js
const ages = [12, 18, 25, 16, 30, 14];

const adults = ages.filter(age => age >= 18);
console.log(adults); // [18, 25, 30]
```

---

## 4. find()

**কী কাজ করে:**  
শর্ত পূরণ করা **প্রথম element** return করে। না পেলে `undefined` return করে।

**কীভাবে কাজ করে:**  
`array.find(callback(element, index, array))`  
প্রথম `true` পাওয়া মাত্রই সেই element return করে এবং থেমে যায়।

**Example:**

```js
const users = [
  { id: 1, name: "Rahim" },
  { id: 2, name: "Karim" },
  { id: 3, name: "Salam" }
];

const user = users.find(u => u.id === 2);
console.log(user); // { id: 2, name: "Karim" }
```

---

## 5. findIndex()

**কী কাজ করে:**  
শর্ত পূরণ করা **প্রথম element-এর index** return করে। না পেলে `-1` return করে।

**কীভাবে কাজ করে:**  
`array.findIndex(callback(element, index, array))`

**Example:**

```js
const numbers = [5, 12, 8, 130, 44];

const index = numbers.findIndex(num => num > 13);
console.log(index); // 3 (130-এর index)
```

---

## 6. reduce()

**কী কাজ করে:**  
Array-এর সব element একসাথে process করে **একটি single value** তৈরি করে (sum, product, object ইত্যাদি)।

**কীভাবে কাজ করে:**  
`array.reduce(callback(accumulator, currentValue, index, array), initialValue)`  
- `accumulator` → আগের ফলাফল  
- `currentValue` → বর্তমান element

**Example:**

```js
const numbers = [1, 2, 3, 4, 5];

const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum); // 15

// Object তৈরি করার উদাহরণ
const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];
const count = fruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});
console.log(count); // { apple: 3, banana: 2, orange: 1 }
```

---

## 7. some()

**কী কাজ করে:**  
অন্তত **একটি** element শর্ত পূরণ করলে `true`, নাহলে `false` return করে।

**কীভাবে কাজ করে:**  
`array.some(callback(element, index, array))`  
একটি `true` পেলেই থেমে যায়।

**Example:**

```js
const numbers = [1, 3, 5, 7, 8];

const hasEven = numbers.some(num => num % 2 === 0);
console.log(hasEven); // true (কারণ 8 আছে)
```

---

## 8. every()

**কী কাজ করে:**  
**সব** element শর্ত পূরণ করলে `true`, একটিও না করলে `false` return করে।

**কীভাবে কাজ করে:**  
`array.every(callback(element, index, array))`

**Example:**

```js
const numbers = [2, 4, 6, 8];

const allEven = numbers.every(num => num % 2 === 0);
console.log(allEven); // true
```

---

## 9. includes()

**কী কাজ করে:**  
Array-এ নির্দিষ্ট value আছে কিনা চেক করে। `true` বা `false` return করে।

**কীভাবে কাজ করে:**  
`array.includes(searchElement, fromIndex)`  
`fromIndex` optional (কোন index থেকে খুঁজবে)।

**Example:**

```js
const fruits = ["apple", "banana", "mango"];

console.log(fruits.includes("banana")); // true
console.log(fruits.includes("orange")); // false
console.log(fruits.includes("apple", 1)); // false (index 1 থেকে খুঁজছে)
```

---

## 10. indexOf()

**কী কাজ করে:**  
নির্দিষ্ট value-এর **প্রথম index** return করে। না পেলে `-1`।

**কীভাবে কাজ করে:**  
`array.indexOf(searchElement, fromIndex)`

**Example:**

```js
const numbers = [10, 20, 30, 20, 40];

console.log(numbers.indexOf(20));     // 1
console.log(numbers.indexOf(20, 2));  // 3 (index 2 থেকে খুঁজেছে)
console.log(numbers.indexOf(50));     // -1
```

---

## 11. slice()

**কী কাজ করে:**  
Array-এর একটি অংশ **কপি** করে নতুন array তৈরি করে। Original array অপরিবর্তিত থাকে।

**কীভাবে কাজ করে:**  
`array.slice(start, end)`  
- `start` → শুরু index (inclusive)  
- `end` → শেষ index (exclusive)  
Negative index ব্যবহার করা যায়।

**Example:**

```js
const fruits = ["apple", "banana", "mango", "orange", "grape"];

console.log(fruits.slice(1, 3));     // ["banana", "mango"]
console.log(fruits.slice(2));        // ["mango", "orange", "grape"]
console.log(fruits.slice(-2));       // ["orange", "grape"]
console.log(fruits);                 // original অপরিবর্তিত
```

---

## 12. splice()

**কী কাজ করে:**  
Array-এর নির্দিষ্ট জায়গায় element **যোগ/মুছে/প্রতিস্থাপন** করে। Original array **পরিবর্তন** হয়। মুছে ফেলা elementগুলো return করে।

**কীভাবে কাজ করে:**  
`array.splice(start, deleteCount, item1, item2, ...)`  
- `start` → কোন index থেকে শুরু  
- `deleteCount` → কতগুলো মুছবে  
- পরের arguments → যোগ করার element

**Example:**

```js
const fruits = ["apple", "banana", "mango", "orange"];

// 1 index থেকে 2টা মুছে ফেলো
const removed = fruits.splice(1, 2);
console.log(removed); // ["banana", "mango"]
console.log(fruits);  // ["apple", "orange"]

// নতুন element যোগ করা
fruits.splice(1, 0, "grape", "kiwi");
console.log(fruits);  // ["apple", "grape", "kiwi", "orange"]
```

---

## 13. push()

**কী কাজ করে:**  
Array-এর **শেষে** এক বা একাধিক element যোগ করে। নতুন length return করে।

**কীভাবে কাজ করে:**  
`array.push(item1, item2, ...)`

**Example:**

```js
const numbers = [1, 2, 3];

const newLength = numbers.push(4, 5);
console.log(numbers);    // [1, 2, 3, 4, 5]
console.log(newLength);  // 5
```

---

## 14. pop()

**কী কাজ করে:**  
Array-এর **শেষ element** মুছে ফেলে এবং সেই element return করে।

**কীভাবে কাজ করে:**  
`array.pop()`

**Example:**

```js
const fruits = ["apple", "banana", "mango"];

const last = fruits.pop();
console.log(last);    // "mango"
console.log(fruits);  // ["apple", "banana"]
```

---

## 15. shift()

**কী কাজ করে:**  
Array-এর **প্রথম element** মুছে ফেলে এবং সেই element return করে।

**কীভাবে কাজ করে:**  
`array.shift()`

**Example:**

```js
const fruits = ["apple", "banana", "mango"];

const first = fruits.shift();
console.log(first);   // "apple"
console.log(fruits);  // ["banana", "mango"]
```

---

## 16. unshift()

**কী কাজ করে:**  
Array-এর **শুরুতে** এক বা একাধিক element যোগ করে। নতুন length return করে।

**কীভাবে কাজ করে:**  
`array.unshift(item1, item2, ...)`

**Example:**

```js
const numbers = [3, 4, 5];

const newLength = numbers.unshift(1, 2);
console.log(numbers);    // [1, 2, 3, 4, 5]
console.log(newLength);  // 5
```

---

## 17. sort()

**কী কাজ করে:**  
Array-এর elementগুলোকে **sort** করে। Default এ string হিসেবে sort করে। Original array পরিবর্তন হয়।

**কীভাবে কাজ করে:**  
`array.sort(compareFunction)`  
Compare function না দিলে dictionary order অনুসারে sort হয়।

**Example:**

```js
const numbers = [40, 1, 5, 200, 10];

// Default (string sort) - ভুল ফল দেয়
console.log(numbers.sort()); // [1, 10, 200, 40, 5]

// সঠিক number sort
numbers.sort((a, b) => a - b);
console.log(numbers); // [1, 5, 10, 40, 200]

// Descending
numbers.sort((a, b) => b - a);
console.log(numbers); // [200, 40, 10, 5, 1]
```

---

## 18. reverse()

**কী কাজ করে:**  
Array-এর elementগুলোর **ক্রম উল্টে** দেয়। Original array পরিবর্তন হয়।

**কীভাবে কাজ করে:**  
`array.reverse()`

**Example:**

```js
const numbers = [1, 2, 3, 4, 5];

numbers.reverse();
console.log(numbers); // [5, 4, 3, 2, 1]
```

---

## 19. concat()

**কী কাজ করে:**  
দুই বা ততোধিক array **যোগ** করে নতুন array তৈরি করে। Original array অপরিবর্তিত থাকে।

**কীভাবে কাজ করে:**  
`array.concat(array2, array3, ...)` বা `array.concat(value1, value2, ...)`

**Example:**

```js
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const arr3 = [7, 8];

const combined = arr1.concat(arr2, arr3);
console.log(combined); // [1, 2, 3, 4, 5, 6, 7, 8]
console.log(arr1);     // [1, 2, 3] (original অপরিবর্তিত)
```

---

## 20. flat()

**কী কাজ করে:**  
Nested array-কে **এক level বা নির্দিষ্ট depth পর্যন্ত** flatten করে নতুন array তৈরি করে।

**কীভাবে কাজ করে:**  
`array.flat(depth)`  
- `depth` → কত level flatten করবে (default 1)  
- `Infinity` দিলে সব nested level flatten হয়।

**Example:**

```js
const nested = [1, [2, 3], [4, [5, 6]]];

console.log(nested.flat());        // [1, 2, 3, 4, [5, 6]]
console.log(nested.flat(2));       // [1, 2, 3, 4, 5, 6]
console.log(nested.flat(Infinity)); // [1, 2, 3, 4, 5, 6]
```

---

## Bonus Tips

| Method       | Original Array পরিবর্তন করে? | Return করে                  |
|--------------|-------------------------------|-----------------------------|
| forEach      | না                            | undefined                   |
| map          | না                            | নতুন array                  |
| filter       | না                            | নতুন array                  |
| find         | না                            | element বা undefined        |
| findIndex    | না                            | index বা -1                 |
| reduce       | না                            | single value                |
| some / every | না                            | true / false                |
| includes     | না                            | true / false                |
| indexOf      | না                            | index বা -1                 |
| slice        | না                            | নতুন array                  |
| splice       | **হ্যাঁ**                     | removed elements array      |
| push / unshift | **হ্যাঁ**                   | নতুন length                 |
| pop / shift  | **হ্যাঁ**                     | removed element             |
| sort / reverse | **হ্যাঁ**                   | same array (mutated)        |
| concat       | না                            | নতুন array                  |
| flat         | না                            | নতুন array                  |

---

**Practice Suggestion:**  
প্রতিটি method নিজে নিজে try করো। Browser console বা VS Code-এ run করে দেখো।  
বিশেষ করে `map`, `filter`, `reduce`, `splice` ভালোভাবে practice করলে advanced level-এ অনেক কাজে লাগবে।

শুভকামনা! 🚀

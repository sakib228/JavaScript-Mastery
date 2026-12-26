# JavaScript Functions Problems & Solutions (16 Problems)

---

### 1. Basic Addition Function
**Problem:** Write a function `add(a, b)` that returns the sum of two numbers.
```javascript
function add(a, b) {
  return a + b;
}
console.log(add(5, 3)); // 8
```

### 2. Check Even or Odd
**Problem:** Write a function `isEven(num)` that returns `true` if a number is even, and `false` otherwise.
```javascript
function isEven(num) {
  return num % 2 === 0;
}
console.log(isEven(4)); // true
console.log(isEven(7)); // false
```

### 3. Find Maximum of Three Numbers
**Problem:** Write a function `findMax(a, b, c)` that returns the largest of three numbers.
```javascript
function findMax(a, b, c) {
  return Math.max(a, b, c);
}
console.log(findMax(10, 25, 15)); // 25
```

### 4. Reverse a String
**Problem:** Write a function `reverseString(str)` that takes a string and returns it reversed.
```javascript
function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log(reverseString("hello")); // "olleh"
```

### 5. Count Vowels in a String
**Problem:** Write a function `countVowels(str)` that returns the number of vowels (`a, e, i, o, u`) in a given string.
```javascript
function countVowels(str) {
  const matches = str.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}
console.log(countVowels("JavaScript")); // 3
```

### 6. Factorial of a Number (Recursion)
**Problem:** Write a recursive function `factorial(n)` that returns the factorial of `n`.
```javascript
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(5)); // 120
```

### 7. Default Parameters Greeting
**Problem:** Write a function `greet(name)` that greets the user. If no name is provided, it should default to `"Guest"`.
```javascript
function greet(name = "Guest") {
  return `Hello, ${name}!`;
}
console.log(greet("Tariq")); // "Hello, Tariq!"
console.log(greet());        // "Hello, Guest!"
```

### 8. Check Palindrome
**Problem:** Write a function `isPalindrome(str)` that checks if a string reads the same forwards and backwards (case-insensitive).
```javascript
function isPalindrome(str) {
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === clean.split('').reverse().join('');
}
console.log(isPalindrome("Racecar")); // true
```

### 9. Sum of an Array
**Problem:** Write a function `sumArray(arr)` that returns the sum of all numbers in an array.
```javascript
function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}
console.log(sumArray([1, 2, 3, 4])); // 10
```

### 10. Celsius to Fahrenheit Converter
**Problem:** Write a function `celsiusToFahrenheit(c)` to convert temperature from Celsius to Fahrenheit. Formula: $F = C \times \frac{9}{5} + 32$.
```javascript
function celsiusToFahrenheit(c) {
  return (c * 9) / 5 + 32;
}
console.log(celsiusToFahrenheit(0));   // 32
console.log(celsiusToFahrenheit(100)); // 212
```

### 11. Rest Parameters Sum
**Problem:** Write a function `sumAll(...numbers)` that accepts any number of arguments and returns their sum.
```javascript
function sumAll(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log(sumAll(1, 2, 3, 4, 5)); // 15
```

### 12. Higher-Order Function (Callback)
**Problem:** Write a function `applyOperation(a, b, callback)` that executes the `callback` function on `a` and `b`.
```javascript
function applyOperation(a, b, callback) {
  return callback(a, b);
}
const multiply = (x, y) => x * y;
console.log(applyOperation(4, 5, multiply)); // 20
```

### 13. Function Returning a Function (Closure / Multiplier)
**Problem:** Write a function `createMultiplier(factor)` that returns a new function which multiplies any given number by `factor`.
```javascript
function createMultiplier(factor) {
  return function (num) {
    return num * factor;
  };
}
const double = createMultiplier(2);
console.log(double(7)); // 14
```

### 14. Capitalize First Letter of Each Word
**Problem:** Write a function `titleCase(str)` that capitalizes the first letter of every word in a sentence.
```javascript
function titleCase(str) {
  return str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
console.log(titleCase("hello world from dhaka")); // "Hello World From Dhaka"
```

### 15. Check Prime Number
**Problem:** Write a function `isPrime(num)` that returns `true` if a number is prime, otherwise `false`.
```javascript
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log(isPrime(11)); // true
console.log(isPrime(12)); // false
```

### 16. Memoization Wrapper
**Problem:** Write a function `memoize(fn)` that caches the results of expensive function calls based on their arguments.
```javascript
function memoize(fn) {
  const cache = {};
  return function (arg) {
    if (arg in cache) {
      return cache[arg];
    }
    const result = fn(arg);
    cache[arg] = result;
    return result;
  };
}
const square = memoize(n => n * n);
console.log(square(5)); // 25 (computed)
console.log(square(5)); // 25 (from cache)
```
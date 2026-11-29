Basic Level : 
--------------
// Problem 1: Create an Array -
const fruits = ["Apple", "Banana", "Mango"];
console.log(fruits);
// Output: [ 'Apple', 'Banana', 'Mango' ]

--------------------------------------------
// Problem 2: Access Array Elements -
const colors = ["Red", "Green", "Blue"];

console.log(colors[0]); // Red
console.log(colors[1]); // Green
console.log(colors[2]); // Blue

--------------------------------------------
// Problem 3: Find Array Length -
const nums = [10, 20, 30, 40, 50];
console.log(nums.length);
// Output: 5
// Problem 4: Update an Array
JavaScript
const fruits = ["Apple", "Banana", "Mango"];
fruits[1] = "Orange";
console.log(fruits);
// Output: [ 'Apple', 'Orange', 'Mango' ]

--------------------------------------------
Intermediate Level 
// Problem 5: Add an Element -

const numbers = [10, 20, 30];
numbers.push(40);
console.log(numbers);
// Output: [ 10, 20, 30, 40 ]

--------------------------------------------
// Problem 6: Remove the Last Element -
const fruits = ["Apple", "Banana", "Mango"];
fruits.pop();
console.log(fruits);
// Output: [ 'Apple', 'Banana' ]

--------------------------------------------
// Problem 7: Print Array Elements -
const numbers = [10, 20, 30, 40, 50];

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}
// Output:
// 10
// 20
// 30
// 40
// 50

--------------------------------------------
// Problem 8: Find the Last Element - 
const fruits = ["Apple", "Banana", "Mango"];
console.log(fruits[fruits.length - 1]);
// Output: Mango
--------------------------------------------
Challenge Problems
--------------------------------------------
// Problem 9: Calculate Total Marks -
const marks = [80, 75, 90, 85, 70];
let total = 0;

for (let i = 0; i < marks.length; i++) {
  total += marks[i];
}

console.log(total);
// Output: 400

--------------------------------------------
// Problem 10: Find the Largest Number - 
JavaScript
const numbers = [10, 45, 20, 80, 35];
let largest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }
}

console.log(largest);
// Output: 80

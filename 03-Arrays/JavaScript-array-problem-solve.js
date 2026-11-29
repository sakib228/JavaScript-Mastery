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
Problem 5: Add to the Beginning (unshift)
/* Question: Given const tasks = ["Code", "Test"];
add "Plan" to the beginning of the array and print it.
Expected Output: [ 'Plan', 'Code', 'Test' ] */
solve :
const tasks = ["Code", "Test"];
tasks.unshift("Plan");
console.log(tasks);

--------------------------------------------
Problem 6: Remove the First Element (shift)
/* Question: Given const queue = ["First", "Second", "Third"];,
remove the first element and print the updated array.
Expected Output: [ 'Second', 'Third' ] */
solve :
const queue = ["First", "Second", "Third"];
queue.shift();
console.log(queue);

--------------------------------------------
Problem 7: Check If an Item Exists (includes)
/*Question: Given const roles = ["admin", "editor", "viewer"];,
check if "editor" is in the array and print the boolean result.
Expected Output: true */
solve :
const roles = ["admin", "editor", "viewer"];
console.log(roles.includes("editor"));

--------------------------------------------
Problem 8: Join Array into a String (join)
/* Question: Given const words = ["JavaScript", "is", "fun"];,
combine them into a single sentence separated by spaces.
Expected Output: JavaScript is fun */
solve :
const words = ["JavaScript", "is", "fun"];
console.log(words.join(" "));

--------------------------------------------
Problem 9: Find Index of an Element (indexOf)
/*Question: Given const cities = ["Dhaka", "Chittagong", "Sylhet", "Khulna"];,
find and print the index of "Sylhet".
Expected Output: 2 */
solve :
const cities = ["Dhaka", "Chittagong", "Sylhet", "Khulna"];
console.log(cities.indexOf("Sylhet"));

--------------------------------------------
Intermediate Level 
// Problem 10: Add an Element -

const numbers = [10, 20, 30];
numbers.push(40);
console.log(numbers);
// Output: [ 10, 20, 30, 40 ]

--------------------------------------------
// Problem 11: Remove the Last Element -
const fruits = ["Apple", "Banana", "Mango"];
fruits.pop();
console.log(fruits);
// Output: [ 'Apple', 'Banana' ]

--------------------------------------------
// Problem 13: Print Array Elements -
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
// Problem 14: Find the Last Element - 
const fruits = ["Apple", "Banana", "Mango"];
console.log(fruits[fruits.length - 1]);
// Output: Mango


--------------------------------------------
Challenge Problems
--------------------------------------------
// Problem 15: Calculate Total Marks -
const marks = [80, 75, 90, 85, 70];
let total = 0;

for (let i = 0; i < marks.length; i++) {
  total += marks[i];
}

console.log(total);
// Output: 400

--------------------------------------------
// Problem 16: Find the Largest Number - 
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

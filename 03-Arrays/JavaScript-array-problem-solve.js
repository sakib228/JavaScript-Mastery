# Basic Level : 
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
## Intermediate Level 
--------------------------------------------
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

--------------------------------------------v
Problem 15: Filter Even Numbers
/*Question: Given const nums = [12, 7, 19, 24, 30, 5];,
create a new array containing only the even numbers using a loop.
Expected Output: [ 12, 24, 30 ] */
solve :
const nums = [12, 7, 19, 24, 30, 5];
const evens = [];

for (let i = 0; i < nums.length; i++) {
  if (nums[i] % 2 === 0) {
    evens.push(nums[i]);
  }
}

console.log(evens);

--------------------------------------------
Problem 16: Count Occurrences of a Value
/* Question: Given const votes = ["yes", "no", "yes", "yes", "no", "yes"];,
count how many times "yes" appears.
Expected Output: 4 */
solve :
const votes = ["yes", "no", "yes", "yes", "no", "yes"];
let yesCount = 0;

for (let i = 0; i < votes.length; i++) {
  if (votes[i] === "yes") {
    yesCount++;
  }
}

console.log(yesCount);

--------------------------------------------
Problem 17: Reverse an Array Manually
/* Question: Given const letters = ["A", "B", "C", "D"];,
create a new reversed array using a loop (without .reverse()).
Expected Output: [ 'D', 'C', 'B', 'A' ] */
solve :
const letters = ["A", "B", "C", "D"];
const reversed = [];

for (let i = letters.length - 1; i >= 0; i--) {
  reversed.push(letters[i]);
}

console.log(reversed);

--------------------------------------------
Problem 18: Find the Smallest Number
/* Question: Given const scores = [42, 18, 95, 7, 63];,
find the smallest number using a loop.
Expected Output: 7 */
solve :
const scores = [42, 18, 95, 7, 63];
let smallest = scores[0];

for (let i = 1; i < scores.length; i++) {
  if (scores[i] < smallest) {
    smallest = scores[i];
  }
}

console.log(smallest);

--------------------------------------------
Problem 19: Double Every Element
/* Question: Given const prices = [100, 250, 400];,
create a new array where every price is doubled.
Expected Output: [ 200, 500, 800 ] */
solve :
const prices = [100, 250, 400];
const doubled = [];

for (let i = 0; i < prices.length; i++) {
  doubled.push(prices[i] * 2);
}

console.log(doubled);

--------------------------------------------
### Challenge Problems :-
--------------------------------------------
// Problem 20: Calculate Total Marks -
const marks = [80, 75, 90, 85, 70];
let total = 0;

for (let i = 0; i < marks.length; i++) {
  total += marks[i];
}

console.log(total);
// Output: 400

--------------------------------------------
// Problem 21: Find the Largest Number - 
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

--------------------------------------------
Problem 22: Remove Duplicate Values
/* Question: Given const items = [1, 2, 2, 3, 4, 4, 5, 1];,
return a new array with all duplicates removed.
Expected Output: [ 1, 2, 3, 4, 5 ] */
solve :
const items = [1, 2, 2, 3, 4, 4, 5, 1];
const unique = [];

for (let i = 0; i < items.length; i++) {
  if (!unique.includes(items[i])) {
    unique.push(items[i]);
  }
}

console.log(unique);

--------------------------------------------
Problem 23: Find the Second Largest Number
/* Question: Given const numbers = [15, 42, 8, 99, 67, 99];,
find the second largest distinct number.
Expected Output: 67 */
solve :
const numbers = [15, 42, 8, 99, 67, 99];
let largest = -Infinity;
let secondLargest = -Infinity;

for (let i = 0; i < numbers.length; i++) {
  const num = numbers[i];
  if (num > largest) {
    secondLargest = largest;
    largest = num;
  } else if (num > secondLargest && num < largest) {
    secondLargest = num;
  }
}

console.log(secondLargest);

--------------------------------------------
Problem 24: Frequency Counter Object
/* Question: Given const fruits = ["apple", "banana", "apple", "mango", "banana", "apple"];,
count the frequency of each fruit in an object.
Expected Output: { apple: 3, banana: 2, mango: 1 } */
solve :
const fruits = ["apple", "banana", "apple", "mango", "banana", "apple"];
const count = {};

for (let i = 0; i < fruits.length; i++) {
  const fruit = fruits[i];
  count[fruit] = (count[fruit] || 0) + 1;
}

console.log(count);

--------------------------------------------
Problem 25: Find Pairs That Sum to a Target
/* Question: Given const arr = [2, 4, 3, 5, 7, 8, 9]; and target = 10,
print all pairs of numbers that add up to 10.
Expected Output:
Plaintext
[ 2, 8 ]
[ 3, 7 ] */
solve :
const arr = [2, 4, 3, 5, 7, 8, 9];
const target = 10;

for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] + arr[j] === target) {
      console.log([arr[i], arr[j]]);
    }
  }
}

--------------------------------------------
Problem 26: Move All Zeros to the End
/* Question: Given const nums = [0, 1, 0, 3, 12];,
move all 0s to the end while keeping the relative order of non-zero elements.
Expected Output: [ 1, 3, 12, 0, 0 ] */

solve :
const nums = [0, 1, 0, 3, 12];
const nonZeros = [];
let zeroCount = 0;

for (let i = 0; i < nums.length; i++) {
  if (nums[i] === 0) {
    zeroCount++;
  } else {
    nonZeros.push(nums[i]);
  }
}

for (let i = 0; i < zeroCount; i++) {
  nonZeros.push(0);
}

console.log(nonZeros);

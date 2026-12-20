🧠 JavaScript Problem Solving

Category 01 — Basic Logic & Category 02 — Number Problems

Level: Beginner → Intermediate
Language: JavaScript
Goal: Build Logical Thinking, Problem Solving & Coding Skills

📚 Table of Contents

01. Basic Logic Problems

01. Print Numbers 1 to 10

02. Sum of Numbers

03. Even or Odd

04. Find the Largest Number

05. Swap Two Variables

06. Reverse a String

07. Check Palindrome

08. Count Vowels

09. Factorial

10. Fibonacci Series

11. Find Maximum in an Array

12. Remove Duplicate Values

02. Number Problems

13. Positive, Negative or Zero

14. Check Prime Number

15. Print Prime Numbers

16. Reverse a Number

17. Sum of Digits

18. Count Digits

19. Armstrong Number

20. Find GCD

21. Find LCM

22. Check Perfect Number

23. Decimal to Binary

24. Find Power Without Math.pow

03. Revision Checklist

01. Basic Logic Problems

Problem 01: Print Numbers 1 to 10

Problem

Print numbers from 1 to 10 using a loop.

Solution

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

Output

1
2
3
4
5
6
7
8
9
10

Explanation

i = 1 থেকে loop শুরু।

i <= 10 পর্যন্ত চলবে।

প্রতিবার i++ দিয়ে ১ বাড়বে।

Problem 02: Sum of Numbers

Problem

Calculate the sum of numbers from 1 to 10.

Solution

let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;
}

console.log(sum);

Output

55

Explanation

sum = 0
sum = 0 + 1 = 1
sum = 1 + 2 = 3
sum = 3 + 3 = 6
...
sum = 55

Problem 03: Even or Odd

Problem

Check whether a number is even or odd.

Solution

const number = 7;

if (number % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

Output

Odd

Explanation

% হলো Modulus Operator। এটি ভাগশেষ return করে।

8 % 2 === 0; // true
7 % 2 === 0; // false

Problem 04: Find the Largest Number

Problem

Find the largest among three numbers.

Solution

const a = 25;
const b = 70;
const c = 45;

if (a >= b && a >= c) {
    console.log(a);
} else if (b >= a && b >= c) {
    console.log(b);
} else {
    console.log(c);
}

Output

70

Explanation

&& মানে AND operator।

দুইটি condition true হলে overall condition true।

যে number সবগুলোর চেয়ে বড়, সেটি print হবে।

Problem 05: Swap Two Variables

Problem

Swap the values of two variables.

Solution 1: Using a Temporary Variable

let a = 10;
let b = 20;

let temp = a;

a = b;
b = temp;

console.log(a);
console.log(b);

Output

20
10

Solution 2: Using Array Destructuring

let a = 10;
let b = 20;

[a, b] = [b, a];

console.log(a, b);

Output

20 10

Problem 06: Reverse a String

Problem

Reverse a string without using a built-in reverse method.

Solution

const text = "hello";
let reversed = "";

for (let i = text.length - 1; i >= 0; i--) {
    reversed += text[i];
}

console.log(reversed);

Output

olleh

Explanation

String-এর শেষ index থেকে প্রথম index পর্যন্ত loop চালানো হয়েছে।

Problem 07: Check Palindrome

Problem

Check whether a string reads the same forward and backward.

Solution

const text = "madam";

let reversed = "";

for (let i = text.length - 1; i >= 0; i--) {
    reversed += text[i];
}

if (text === reversed) {
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}

Output

Palindrome

Examples

madam → Palindrome
level → Palindrome
hello → Not Palindrome

Problem 08: Count Vowels

Problem

Count vowels in a string.

Solution

const text = "javascript";
let count = 0;

for (let i = 0; i < text.length; i++) {
    const char = text[i].toLowerCase();

    if (
        char === "a" ||
        char === "e" ||
        char === "i" ||
        char === "o" ||
        char === "u"
    ) {
        count++;
    }
}

console.log(count);

Output

3

Explanation

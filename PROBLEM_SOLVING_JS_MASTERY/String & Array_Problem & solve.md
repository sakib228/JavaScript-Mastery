# 🚀 JavaScript Problem Solving Notes

## 📑 Table of Contents

### 01. String Problems
- [01.01 Reverse a String](#0101-reverse-a-string)
- [01.02 Check Palindrome](#0102-check-palindrome)
- [01.03 Count Vowels](#0103-count-vowels)
- [01.04 Count Consonants](#0104-count-consonants)
- [01.05 Character Frequency](#0105-character-frequency)
- [01.06 Remove All Spaces](#0106-remove-all-spaces)
- [01.07 Capitalize Each Word](#0107-capitalize-each-word)
- [01.08 Find First Non-Repeating Character](#0108-find-first-non-repeating-character)
- [01.09 Find Duplicate Characters](#0109-find-duplicate-characters)
- [01.10 Check Anagram](#0110-check-anagram)
- [01.11 Find Longest Word](#0111-find-longest-word)
- [01.12 Count Words](#0112-count-words)
- [01.13 Replace Spaces with Hyphens](#0113-replace-spaces-with-hyphens)
- [01.14 Convert to Title Case](#0114-convert-to-title-case)
- [01.15 Count Occurrences of a Substring](#0115-count-occurrences-of-a-substring)

### 02. Array Problems
- [02.01 Sum of Array Elements](#0201-sum-of-array-elements)
- [02.02 Find Maximum and Minimum](#0202-find-maximum-and-minimum)
- [02.03 Reverse an Array](#0203-reverse-an-array)
- [02.04 Remove Duplicate Elements](#0204-remove-duplicate-elements)
- [02.05 Count Element Frequency](#0205-count-element-frequency)
- [02.06 Find Second Largest Number](#0206-find-second-largest-number)
- [02.07 Flatten a One-Level Nested Array](#0207-flatten-a-one-level-nested-array)
- [02.08 Rotate Array to the Right](#0208-rotate-array-to-the-right)
- [02.09 Split Array into Chunks](#0209-split-array-into-chunks)
- [02.10 Find Common Elements](#0210-find-common-elements)
- [02.11 Find Missing Number](#0211-find-missing-number)
- [02.12 Move Zeros to the End](#0212-move-zeros-to-the-end)
- [02.13 Find Pair with Target Sum](#0213-find-pair-with-target-sum)
- [02.14 Sort Array Without sort()](#0214-sort-array-without-sort)
- [02.15 Merge Two Sorted Arrays](#0215-merge-two-sorted-arrays)

---

## 01. String Problems

### 01.01 Reverse a String

**Problem:** Write a function that reverses a string without using `reverse()`.

#### Example
- **Input:** `"JavaScript"`
- **Output:** `"tpircSavaJ"`

#### Solution
```javascript
function reverseString(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
}

console.log(reverseString("JavaScript"));
```

#### Expected Output
```text
tpircSavaJ
```

#### Explanation
- `str.length - 1` হলো string-এর শেষ index।
- Loop শেষ character থেকে শুরু করে প্রথম character পর্যন্ত চলে।
- প্রতিটি character `reversed` string-এর সঙ্গে যোগ হয়।

[⬆ Back to Top](#-table-of-contents)

---

### 01.02 Check Palindrome

**Problem:** Check whether a string reads the same forward and backward.

#### Example
- **Input:** `"madam"`
- **Output:** `true`

#### Solution
```javascript
function isPalindrome(str) {
    const reversed = str.split("").reverse().join("");

    return str === reversed;
}

console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));
```

#### Expected Output
```text
true
false
```

#### Explanation
- `split("")` string-কে array-তে convert করে।
- `reverse()` array উল্টে দেয়।
- `join("")` array-কে string বানায়।
- Original ও reversed string compare করা হয়।

> **Challenge:** Case এবং space ignore করে palindrome check করো।

[⬆ Back to Top](#-table-of-contents)

---

### 01.03 Count Vowels

**Problem:** Count the number of vowels in a string.  
**Vowels:** `a`, `e`, `i`, `o`, `u`

#### Example
- **Input:** `"JavaScript"`
- **Output:** `3`

#### Solution
```javascript
function countVowels(str) {
    let count = 0;

    const vowels = "aeiou";

    for (let char of str.toLowerCase()) {
        if (vowels.includes(char)) {
            count++;
        }
    }

    return count;
}

console.log(countVowels("JavaScript"));
```

#### Expected Output
```text
3
```

#### Explanation
- `JavaScript`-এর `a` ও `i` vowel। তবে এখানে `JavaScript`-এ `a` দুবার এবং `i` একবার আছে, মোট ৩টি।

[⬆ Back to Top](#-table-of-contents)

---

### 01.04 Count Consonants

**Problem:** Count consonants in a string. Ignore spaces, digits and symbols.

#### Example
- **Input:** `"JavaScript 123"`
- **Output:** `7`

#### Solution
```javascript
function countConsonants(str) {
    let count = 0;

    for (let char of str.toLowerCase()) {
        if (char >= "a" && char <= "z") {
            if (!"aeiou".includes(char)) {
                count++;
            }
        }
    }

    return count;
}

console.log(countConsonants("JavaScript 123"));
```

#### Expected Output
```text
7
```

#### Explanation
- শুধু alphabet character count হবে। Vowel, space ও number বাদ যাবে।

[⬆ Back to Top](#-table-of-contents)

---

### 01.05 Character Frequency

**Problem:** Count how many times each character appears in a string.

#### Example
- **Input:** `"banana"`
- **Output:**
```text
b: 1
a: 3
n: 2
```

#### Solution
```javascript
function characterFrequency(str) {
    const frequency = {};

    for (let char of str) {
        if (frequency[char]) {
            frequency[char]++;
        } else {
            frequency[char] = 1;
        }
    }

    return frequency;
}

console.log(characterFrequency("banana"));
```

#### Expected Output
```javascript
{
    b: 1,
    a: 3,
    n: 2
}
```

#### Explanation
- `frequency` object character count store করে।
- Character আগে থাকলে count বাড়ে। না থাকলে count `1` দিয়ে শুরু হয়।

[⬆ Back to Top](#-table-of-contents)

---

### 01.06 Remove All Spaces

**Problem:** Remove all whitespace characters from a string.

#### Example
- **Input:** `"JavaScript is Fun"`
- **Output:** `"JavaScriptisFun"`

#### Solution
```javascript
function removeSpaces(str) {
    return str.replace(/\s/g, "");
}

console.log(removeSpaces("JavaScript is Fun"));
```

#### Expected Output
```text
JavaScriptisFun
```

#### Explanation
- `/\s/g` সব whitespace match করে।
- `g` flag পুরো string-এ match খোঁজে।
- `replace()` whitespace-গুলো empty string দিয়ে replace করে।

[⬆ Back to Top](#-table-of-contents)

---

### 01.07 Capitalize Each Word

**Problem:** Capitalize the first letter of each word.

#### Example
- **Input:** `"javascript is awesome"`
- **Output:** `"Javascript Is Awesome"`

#### Solution
```javascript
function capitalizeWords(str) {
    return str
        .split(" ")
        .map(function (word) {
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");
}

console.log(capitalizeWords("javascript is awesome"));
```

#### Expected Output
```text
Javascript Is Awesome
```

[⬆ Back to Top](#-table-of-contents)

---

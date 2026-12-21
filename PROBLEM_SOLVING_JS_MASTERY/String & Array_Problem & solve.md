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
#### Explanation
- `split(" ")` words-এ ভাগ করে।
- `map()` প্রতিটি word transform করে।
- `charAt(0)` প্রথম character নেয়। `toUpperCase()` প্রথম character capital করে।
- `slice(1)` বাকি অংশ নেয়। `join(" ")` words-গুলো আবার join করে।

[⬆ Back to Top](#-table-of-contents)

---

### 01.08 Find First Non-Repeating Character

**Problem:** Find the first character that appears only once.

#### Example
- **Input:** `"aabbcdde"`
- **Output:** `"c"`

#### Solution
```javascript
function firstNonRepeating(str) {
    for (let char of str) {
        if (str.indexOf(char) === str.lastIndexOf(char)) {
            return char;
        }
    }

    return null;
}

console.log(firstNonRepeating("aabbcdde"));
```

#### Expected Output
```text
c
```

#### Explanation
- `indexOf()` প্রথম occurrence-এর index দেয়। `lastIndexOf()` শেষ occurrence-এর index দেয়।
- দুটো index একই হলে character একবারই আছে।

[⬆ Back to Top](#-table-of-contents)

---

### 01.09 Find Duplicate Characters

**Problem:** Find all characters that appear more than once.

#### Example
- **Input:** `"programming"`
- **Output:** `["r", "g", "m"]`

#### Solution
```javascript
function findDuplicates(str) {
    const frequency = {};
    const duplicates = [];

    for (let char of str) {
        frequency[char] = (frequency[char] || 0) + 1;
    }

    for (let char in frequency) {
        if (frequency[char] > 1) {
            duplicates.push(char);
        }
    }

    return duplicates;
}

console.log(findDuplicates("programming"));
```

#### Expected Output
```javascript
["r", "g", "m"]
```

#### Explanation
- প্রথম loop character frequency তৈরি করে। দ্বিতীয় loop count 1-এর বেশি হলে duplicate character result array-তে যোগ করে।

[⬆ Back to Top](#-table-of-contents)

---

### 01.10 Check Anagram

**Problem:** Check whether two strings contain the same characters in a different order.

#### Example
- **Input:** `"listen"`, `"silent"`
- **Output:** `true`

#### Solution
```javascript
function isAnagram(str1, str2) {
    const first = str1.toLowerCase().split("").sort().join("");
    const second = str2.toLowerCase().split("").sort().join("");

    return first === second;
}

console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));
```

#### Expected Output
```text
true
false
```

#### Explanation
- দুটি string lowercase করে character sort করা হয়। Sorted string একই হলে anagram।

> **Challenge:** Space ও punctuation ignore করে anagram check করো।

[⬆ Back to Top](#-table-of-contents)

---

### 01.11 Find Longest Word

**Problem:** Find the longest word in a sentence.

#### Example
- **Input:** `"I am learning JavaScript programming"`
- **Output:** `"programming"`

#### Solution
```javascript
function longestWord(sentence) {
    const words = sentence.split(" ");

    let longest = "";

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }

    return longest;
}

console.log(longestWord("I am learning JavaScript programming"));
```

#### Expected Output
```text
programming
```

#### Explanation
- প্রতিটি word-এর length compare করা হয়। সবচেয়ে বড় word `longest` variable-এ রাখা হয়।

[⬆ Back to Top](#-table-of-contents)

---

### 01.12 Count Words

**Problem:** Count the words in a sentence. Ignore extra spaces at the beginning and end.

#### Example
- **Input:** `"  I love JavaScript  "`
- **Output:** `3`

#### Solution
```javascript
function countWords(sentence) {
    const words = sentence.trim().split(/\s+/);

    if (sentence.trim() === "") {
        return 0;
    }

    return words.length;
}

console.log(countWords("  I love JavaScript  "));
console.log(countWords("     "));
```

#### Expected Output
```text
3
0
```

#### Explanation
- `trim()` শুরু ও শেষের whitespace সরায়।
- `/\s+/` এক বা একাধিক whitespace দিয়ে split করে। Empty string হলে `0` return করা হয়।

[⬆ Back to Top](#-table-of-contents)

---

### 01.13 Replace Spaces with Hyphens

**Problem:** Replace all spaces in a string with hyphens.

#### Example
- **Input:** `"javascript problem solving"`
- **Output:** `"javascript-problem-solving"`

#### Solution
```javascript
function replaceSpaces(str) {
    return str.trim().replace(/\s+/g, "-");
}

console.log(replaceSpaces("javascript problem solving"));
```

#### Expected Output
```text
javascript-problem-solving
```

#### Explanation
- `trim()` শুরু ও শেষের extra space সরায় এবং `/\s+/` দিয়ে একাধিক space-কে `-` দিয়ে replace করা হয়।

[⬆ Back to Top](#-table-of-contents)

---
#### Explanation
- `replace()` regex ব্যবহার করে এক বা একাধিক whitespace-কে `-` দিয়ে replace করে।

[⬆ Back to Top](#-table-of-contents)

---

### 01.14 Convert to Title Case

**Problem:** Convert a sentence into title case, where each word starts with an uppercase letter and remaining letters are lowercase.

#### Example
- **Input:** `"jAVAscript IS AWESOME"`
- **Output:** `"Javascript Is Awesome"`

#### Solution
```javascript
function titleCase(str) {
    return str
        .toLowerCase()
        .split(/\s+/)
        .map(function (word) {
            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");
}

console.log(titleCase("jAVAscript IS AWESOME"));
```

#### Expected Output
```text
Javascript Is Awesome
```

#### Explanation
- প্রথমে পুরো string lowercase হয়। তারপর প্রতিটি word-এর first character uppercase করা হয়।

[⬆ Back to Top](#-table-of-contents)

---

### 01.15 Count Occurrences of a Substring

**Problem:** Count how many times a substring appears in a string, including overlapping occurrences.

#### Example
- **Input:** `"banana"`, `"ana"`
- **Output:** `2`

#### Solution
```javascript
function countSubstring(str, sub) {
    if (sub === "") {
        return 0;
    }

    let count = 0;

    for (let i = 0; i <= str.length - sub.length; i++) {
        if (str.slice(i, i + sub.length) === sub) {
            count++;
        }
    }

    return count;
}

console.log(countSubstring("banana", "ana"));
```

#### Expected Output
```text
2
```

#### Explanation
- `banana`-এর মধ্যে `ana` দুটি জায়গায় পাওয়া যায়:
  - Index `1`
  - Index `3` থেকে `5`
- এই solution overlapping match-ও count করে।

[⬆ Back to Top](#-table-of-contents)

---

## 02. Array Problems

### 02.01 Sum of Array Elements

**Problem:** Calculate the sum of all numbers in an array.

#### Example
- **Input:** `[10, 20, 30, 40]`
- **Output:** `100`

#### Solution
```javascript
function arraySum(arr) {
    let sum = 0;

    for (let num of arr) {
        sum += num;
    }

    return sum;
}

console.log(arraySum([10, 20, 30, 40]));
```

#### Expected Output
```text
100
```

#### Alternative Solution
```javascript
const sum = [10, 20, 30, 40].reduce(function (total, num) {
    return total + num;
}, 0);

console.log(sum);
```

[⬆ Back to Top](#-table-of-contents)

---

### 02.02 Find Maximum and Minimum

**Problem:** Find the largest and smallest number in an array.

#### Example
- **Input:** `[12, 5, 30, 8, 2]`
- **Output:**
```text
Maximum: 30
Minimum: 2
```

#### Solution
```javascript
function findMaxMin(arr) {
    let max = arr[0];
    let min = arr[0];

    for (let num of arr) {
        if (num > max) {
            max = num;
        }

        if (num < min) {
            min = num;
        }
    }

    return { max, min };
}

console.log(findMaxMin([12, 5, 30, 8, 2]));
```

#### Expected Output
```javascript
{
    max: 30,
    min: 2
}
```

#### Explanation
- শুরুতে `max` এবং `min` উভয়কেই প্রথম element (`arr[0]`) ধরা হয়। এরপর loop চালিয়ে বড় সংখ্যা পেলে `max` এবং ছোট সংখ্যা পেলে `min` আপডেট করা হয়।

[⬆ Back to Top](#-table-of-contents)

---
#### Explanation
- প্রথম element-কে initial `max` এবং `min` ধরা হয়। এরপর প্রতিটি number compare করে update করা হয়।

> **Note:** Empty array হলে এই solution-এর জন্য আলাদা validation প্রয়োজন।

[⬆ Back to Top](#-table-of-contents)

---

### 02.03 Reverse an Array

**Problem:** Reverse an array without using `reverse()`.

#### Example
- **Input:** `[1, 2, 3, 4, 5]`
- **Output:** `[5, 4, 3, 2, 1]`

#### Solution
```javascript
function reverseArray(arr) {
    const reversed = [];

    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }

    return reversed;
}

console.log(reverseArray([1, 2, 3, 4, 5]));
```

#### Expected Output
```javascript
[5, 4, 3, 2, 1]
```

#### Explanation
- শেষ index থেকে শুরু করে প্রথম index পর্যন্ত element নতুন array-তে `push` করা হয়।

[⬆ Back to Top](#-table-of-contents)

---

### 02.04 Remove Duplicate Elements

**Problem:** Remove duplicate values from an array.

#### Example
- **Input:** `[1, 2, 2, 3, 4, 4, 5]`
- **Output:** `[1, 2, 3, 4, 5]`

#### Solution
```javascript
function removeDuplicates(arr) {
    return [...new Set(arr)];
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
```

#### Expected Output
```javascript
[1, 2, 3, 4, 5]
```

#### Explanation
- `Set` unique value রাখে।
- Duplicate value store করে না।
- Spread operator (`...`) `Set`-এর values array-তে নিয়ে আসে।

[⬆ Back to Top](#-table-of-contents)

---

### 02.05 Count Element Frequency

**Problem:** Count how many times each element appears in an array.

#### Example
- **Input:** `["apple", "banana", "apple", "orange", "banana", "apple"]`
- **Output:**
```text
apple: 3
banana: 2
orange: 1
```

#### Solution
```javascript
function arrayFrequency(arr) {
    const frequency = {};

    for (let item of arr) {
        frequency[item] = (frequency[item] || 0) + 1;
    }

    return frequency;
}

console.log(arrayFrequency([
    "apple",
    "banana",
    "apple",
    "orange",
    "banana",
    "apple"
]));
```

#### Expected Output
```javascript
{
    apple: 3,
    banana: 2,
    orange: 1
}
```

#### Explanation
- প্রতিটি item-এর count object-এর মধ্যে store হয়।

[⬆ Back to Top](#-table-of-contents)

---

### 02.06 Find Second Largest Number

**Problem:** Find the second largest distinct number in an array without sorting.

#### Example
- **Input:** `[10, 20, 5, 20, 8]`
- **Output:** `10`

#### Solution
```javascript
function secondLargest(arr) {
    let largest = -Infinity;
    let second = -Infinity;

    for (let num of arr) {
        if (num > largest) {
            second = largest;
            largest = num;
        } else if (num > second && num < largest) {
            second = num;
        }
    }

    return second === -Infinity ? null : second;
}

console.log(secondLargest([10, 20, 5, 20, 8]));
```

#### Expected Output
```text
10
```

#### Explanation
- Loop চালিয়ে `largest` ও `second` ট্র্যাক করা হয়। নতুন সংখ্যা `largest`-এর চেয়ে বড় হলে পুরনো `largest` হয় `second`; আর duplicate সংখ্যা (`num === largest`) এড়াতে `num < largest` শর্ত রাখা হয়।

[⬆ Back to Top](#-table-of-contents)

---
### 02.07 Flatten a One-Level Nested Array

#### Expected Output
```text
[1, 2, 3, 4, 5, 6]
```

#### Explanation
- `flat()` defaultভাবে এক level-এর nested array flatten করে।

#### Without `flat()`
```javascript
function flattenArray(arr) {
    const result = [];

    for (let item of arr) {
        if (Array.isArray(item)) {
            for (let value of item) {
                result.push(value);
            }
        } else {
            result.push(item);
        }
    }

    return result;
}

console.log(flattenArray([1, [2, 3], 4, [5, 6]]));
```

[⬆ Back to Top](#-table-of-contents)

---

### 02.08 Rotate Array to the Right

**Problem:** Rotate an array to the right by `k` positions.

#### Example
- **Input:** `[1, 2, 3, 4, 5]`, `k = 2`
- **Output:** `[4, 5, 1, 2, 3]`

#### Solution
```javascript
function rotateRight(arr, k) {
    if (arr.length === 0) {
        return [];
    }

    k = k % arr.length;

    return arr.slice(-k).concat(arr.slice(0, arr.length - k));
}

console.log(rotateRight([1, 2, 3, 4, 5], 2));
```

#### Expected Output
```text
[4, 5, 1, 2, 3]
```

#### Explanation
- `k % arr.length` rotation count সীমার মধ্যে রাখে।
- `slice(-k)` শেষের `k` elements নেয়। `slice(0, arr.length - k)` বাকি elements নেয়।
- `concat()` দুই অংশ join করে।

[⬆ Back to Top](#-table-of-contents)

---

### 02.09 Split Array into Chunks

**Problem:** Split an array into smaller arrays of a given size.

#### Example
- **Input:** `[1, 2, 3, 4, 5, 6, 7]`, `size = 3`
- **Output:**
```javascript
[
    [1, 2, 3],
    [4, 5, 6],
    [7]
]
```

#### Solution
```javascript
function chunkArray(arr, size) {
    if (size <= 0) {
        return [];
    }

    const result = [];

    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }

    return result;
}

console.log(chunkArray([1, 2, 3, 4, 5, 6, 7], 3));
```

#### Expected Output
```javascript
[
    [1, 2, 3],
    [4, 5, 6],
    [7]
]
```

#### Explanation
- Loop প্রতিবার `size` পরিমাণ index skip করে। `slice()` ওই অংশের array তৈরি করে।

[⬆ Back to Top](#-table-of-contents)

---
### 02.10 Find Common Elements

**Problem:** Find common elements between two arrays without duplicates.

#### Example
- **Input:**
  - `[1, 2, 3, 4]`
  - `[3, 4, 5, 6]`
- **Output:** `[3, 4]`

#### Solution
```javascript
function commonElements(arr1, arr2) {
    const set2 = new Set(arr2);

    return [...new Set(arr1)].filter(function (item) {
        return set2.has(item);
    });
}

console.log(commonElements([1, 2, 3, 4], [3, 4, 5, 6]));
```

#### Expected Output
```text
[3, 4]
```

#### Explanation
- দ্বিতীয় array-এর values `Set`-এ রাখা হয়। প্রথম array-এর unique values নেওয়া হয় এবং `filter()` common value-গুলো রাখে।
- `has()` দ্রুত membership check করতে সাহায্য করে।

[⬆ Back to Top](#-table-of-contents)

---

### 02.11 Find Missing Number

**Problem:** An array contains numbers from 1 to `n`, but one number is missing. Find the missing number.

#### Example
- **Input:** `[1, 2, 3, 5]`
- **Output:** `4`

#### Solution
```javascript
function findMissingNumber(arr, n) {
    const expectedSum = (n * (n + 1)) / 2;

    const actualSum = arr.reduce(function (sum, num) {
        return sum + num;
    }, 0);

    return expectedSum - actualSum;
}

console.log(findMissingNumber([1, 2, 3, 5], 5));
```

#### Expected Output
```text
4
```

#### Explanation
- `1` থেকে `n` পর্যন্ত sum-এর formula: `n * (n + 1) / 2`।
- Expected sum থেকে array-এর actual sum বাদ দিলে missing number পাওয়া যায়।

> **Condition:** Array-তে `1` থেকে `n`-এর মধ্যে একটি number missing থাকবে এবং duplicate থাকবে না।

[⬆ Back to Top](#-table-of-contents)

---

### 02.12 Move Zeros to the End

**Problem:** Move all zeros to the end while preserving the order of non-zero elements.

#### Example
- **Input:** `[0, 1, 0, 3, 12]`
- **Output:** `[1, 3, 12, 0, 0]`

#### Solution
```javascript
function moveZeros(arr) {
    const nonZeros = arr.filter(function (num) {
        return num !== 0;
    });

    const zeroCount = arr.length - nonZeros.length;

    return nonZeros.concat(Array(zeroCount).fill(0));
}

console.log(moveZeros([0, 1, 0, 3, 12]));
```

#### Expected Output
```text
[1, 3, 12, 0, 0]
```

#### Explanation
- `filter()` non-zero values নেয়।
- Zero-এর count বের করা হয়। `Array().fill(0)` দিয়ে zeros তৈরি হয়।
- `concat()` non-zero ও zero join করে।

[⬆ Back to Top](#-table-of-contents)

---

### 02.13 Find Pair with Target Sum

**Problem:** Find two numbers whose sum equals a target value.

#### Example
- **Input:** `[2, 7, 11, 15]`, `target = 9`
- **Output:** `[2, 7]`

#### Solution
```javascript
function findPair(arr, target) {
    const seen = new Set();

    for (let num of arr) {
        const needed = target - num;

        if (seen.has(needed)) {
            return [needed, num];
        }

        seen.add(num);
    }

    return null;
}

console.log(findPair([2, 7, 11, 15], 9));
```

#### Expected Output
```text
[2, 7]
```

#### Explanation
- প্রতিটি element-এর জন্য `target - num` (`needed`) হিসাব করা হয়। `needed` আগে `seen` সেটে থাকলে pair return করা হয়; নাহলে বর্তমান সংখ্যা `seen`-এ যোগ হয়।

[⬆ Back to Top](#-table-of-contents)

---
### 02.14 Sort Array Without `sort()`

#### Solution (Bubble Sort)
```javascript
        if (result[j] > result[j + 1]) {
            const temp = result[j];

            result[j] = result[j + 1];
            result[j + 1] = temp;
        }
    }

    return result;
}

console.log(bubbleSort([5, 2, 8, 1, 3]));
```

#### Expected Output
```text
[1, 2, 3, 5, 8]
```

#### Explanation
- পাশের দুটি element compare করা হয়। বড় number ছোট number-এর আগে থাকলে swap করা হয়।
- প্রতিটি pass-এ সবচেয়ে বড় number শেষের দিকে চলে যায়।

> **Important:** Bubble Sort-এর worst-case time complexity হলো `O(n²)`. এটি learning-এর জন্য ভালো, কিন্তু বড় array sort করার জন্য efficient নয়।

[⬆ Back to Top](#-table-of-contents)

---

### 02.15 Merge Two Sorted Arrays

**Problem:** Merge two sorted arrays into one sorted array without using `sort()`.

#### Example
- **Input:**
  - `[1, 3, 5]`
  - `[2, 4, 6]`
- **Output:** `[1, 2, 3, 4, 5, 6]`

#### Solution
```javascript
function mergeSortedArrays(arr1, arr2) {
    const result = [];

    let i = 0;
    let j = 0;

    while (i < arr1.length && j < arr2.length) {
        if (arr1[i] < arr2[j]) {
            result.push(arr1[i]);
            i++;
        } else {
            result.push(arr2[j]);
            j++;
        }
    }

    while (i < arr1.length) {
        result.push(arr1[i]);
        i++;
    }

    while (j < arr2.length) {
        result.push(arr2[j]);
        j++;
    }

    return result;
}

console.log(mergeSortedArrays([1, 3, 5], [2, 4, 6]));
```

#### Expected Output
```text
[1, 2, 3, 4, 5, 6]
```

#### Explanation
- `i` প্রথম array-এর index track করে।
- `j` দ্বিতীয় array-এর index track করে। দুই array-এর current value compare করে ছোট value `result`-এ push হয়।
- কোনো array শেষ হয়ে গেলে অন্য array-এর remaining values push হয়।

#### Time Complexity
- `O(n + m)` — এখানে `n` এবং `m` হলো দুই array-এর length।

[⬆ Back to Top](#-table-of-contents)

---

## 03. Problem Solving Tips

### String Problems-এর জন্য
- `split()`
- `join()`
- `slice()`
- `substring()`
- `includes()`
- `indexOf()`
- `lastIndexOf()`
- `replace()`
- `trim()`
- `toLowerCase()`
- `toUpperCase()`
- `map()`
- `filter()`
- `Set`
- Regular Expressions

### Array Problems-এর জন্য
- `for`
- `for...of`
- `map()`
- `filter()`
- `find()`
- `reduce()`
- `forEach()`
- `slice()`
- `splice()`
- `concat()`
- `sort()`
- `flat()`
- `Set`
- `Object`
- `push()`
- `pop()`
- `shift()`
- `unshift()`

[⬆ Back to Top](#-table-of-contents)

---

## 04. Revision Checklist

### String
- [ ] Reverse String
- [ ] Palindrome
- [ ] Count Vowels
- [ ] Count Consonants
- [ ] Character Frequency
- [ ] Remove Spaces
- [ ] Capitalize Words
- [ ] First Non-Repeating Character
- [ ] Duplicate Characters
- [ ] Anagram
- [ ] Longest Word
- [ ] Count Words
- [ ] Replace Spaces
- [ ] Title Case
- [ ] Count Substring Occurrences

### Array
- [ ] Sum of Elements
- [ ] Maximum and Minimum
- [ ] Reverse Array
- [ ] Remove Duplicates
- [ ] Element Frequency
- [ ] Second Largest
- [ ] Flatten Array
- [ ] Rotate Array
- [ ] Chunk Array
- [ ] Common Elements
- [ ] Missing Number
- [ ] Move Zeros
- [ ] Pair Sum
- [ ] Bubble Sort
- [ ] Merge Sorted Arrays

[⬆ Back to Top](#-table-of-contents)

---

<h2 align="center">🚀 30 Problems Completed!</h2>
<p align="center">
  <b>Practice First • Understand the Logic • Write Code Yourself • Keep Building</b>
</p>

| Navigation | Topic |
|---|---|
| **Previous** | JavaScript Fundamentals & Operators |
| **Next** | Advanced Problem Solving & Mini Projects |

[⬅ Back to JavaScript Mastery](../README.md)

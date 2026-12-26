# JavaScript Nested Loop Problems & Solutions (16 Problems)

---

### 1. Square Star Pattern
**Problem:** Print a $4 \times 4$ square of asterisks (`*`).
```javascript
for (let i = 0; i < 4; i++) {
  let row = "";
  for (let j = 0; j < 4; j++) {
    row += "* ";
  }
  console.log(row);
}
```

### 2. Right-Angled Triangle Pattern
**Problem:** Print a right-angled triangle of stars with 5 rows.
```javascript
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += "* ";
  }
  console.log(row);
}
```

### 3. Inverted Right-Angled Triangle
**Problem:** Print an inverted right-angled triangle starting with 5 stars.
```javascript
for (let i = 5; i >= 1; i--) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += "* ";
  }
  console.log(row);
}
```

### 4. Number Triangle Pattern
**Problem:** Print:
```
1
1 2
1 2 3
1 2 3 4
```
```javascript
for (let i = 1; i <= 4; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += j + " ";
  }
  console.log(row);
}
```

### 5. Multiplication Table (1 to 5)
**Problem:** Print the multiplication tables from 1 to 5 (up to 5 each).
```javascript
for (let i = 1; i <= 5; i++) {
  let row = "";
  for (let j = 1; j <= 5; j++) {
    row += `${i * j}\t`;
  }
  console.log(row);
}
```

### 6. Pyramid Star Pattern
**Problem:** Print a centered pyramid of 4 rows.
```javascript
const rows = 4;
for (let i = 1; i <= rows; i++) {
  let line = "";
  for (let s = 1; s <= rows - i; s++) line += " ";
  for (let k = 1; k <= 2 * i - 1; k++) line += "*";
  console.log(line);
}
```

### 7. Sum of a 2D Array (Matrix)
**Problem:** Calculate the sum of all numbers inside a 2D array.
```javascript
const matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
let sum = 0;
for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    sum += matrix[i][j];
  }
}
console.log(sum); // 45
```

### 8. Find Maximum in a 2D Array
**Problem:** Find the largest number inside a 2D array.
```javascript
const matrix = [[12, 45, 7], [88, 23, 19]];
let max = -Infinity;
for (let i = 0; i < matrix.length; i++) {
  for (let j = 0; j < matrix[i].length; j++) {
    if (matrix[i][j] > max) max = matrix[i][j];
  }
}
console.log(max); // 88
```

### 9. Flatten a 2D Array Manually
**Problem:** Convert `[[1, 2], [3, 4], [5]]` into `[1, 2, 3, 4, 5]` using nested loops.
```javascript
const nested = [[1, 2], [3, 4], [5]];
const flat = [];
for (let i = 0; i < nested.length; i++) {
  for (let j = 0; j < nested[i].length; j++) {
    flat.push(nested[i][j]);
  }
}
console.log(flat); // [1, 2, 3, 4, 5]
```

### 10. Find Common Elements Between Two Arrays
**Problem:** Using nested loops, find elements present in both `arr1` and `arr2`.
```javascript
const arr1 = [1, 2, 3, 4];
const arr2 = [3, 4, 5, 6];
const common = [];
for (let i = 0; i < arr1.length; i++) {
  for (let j = 0; j < arr2.length; j++) {
    if (arr1[i] === arr2[j]) {
      common.push(arr1[i]);
    }
  }
}
console.log(common); // [3, 4]
```

### 11. Two Sum (Find All Pairs Equal to Target)
**Problem:** Find all pairs in an array whose sum equals `target`.
```javascript
const nums = [2, 4, 3, 5, 7, 8, 9];
const target = 7;
for (let i = 0; i < nums.length; i++) {
  for (let j = i + 1; j < nums.length; j++) {
    if (nums[i] + nums[j] === target) {
      console.log(`(${nums[i]}, ${nums[j]})`);
    }
  }
}
// Output: (2, 5) and (4, 3)
```

### 12. Checkerboard Pattern
**Problem:** Print an $4 \times 4$ alternating `#` and `O` grid.
```javascript
for (let i = 0; i < 4; i++) {
  let row = "";
  for (let j = 0; j < 4; j++) {
    row += (i + j) % 2 === 0 ? "# " : "O ";
  }
  console.log(row);
}
```

### 13. Hollow Square Pattern
**Problem:** Print a $5 \times 5$ hollow square of `*`.
```javascript
const size = 5;
for (let i = 0; i < size; i++) {
  let row = "";
  for (let j = 0; j < size; j++) {
    if (i === 0 || i === size - 1 || j === 0 || j === size - 1) {
      row += "* ";
    } else {
      row += "  ";
    }
  }
  console.log(row);
}
```

### 14. Transpose a Matrix
**Problem:** Swap the rows and columns of a 2D matrix.
```javascript
const matrix = [[1, 2, 3], [4, 5, 6]];
const transposed = [];
for (let j = 0; j < matrix[0].length; j++) {
  const newRow = [];
  for (let i = 0; i < matrix.length; i++) {
    newRow.push(matrix[i][j]);
  }
  transposed.push(newRow);
}
console.log(transposed); // [[1, 4], [2, 5], [3, 6]]
```

### 15. Find Duplicate Elements in an Array
**Problem:** Find duplicate numbers in an array using nested loops.
```javascript
const arr = [1, 2, 3, 2, 4, 5, 1];
const duplicates = [];
for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
      duplicates.push(arr[i]);
    }
  }
}
console.log(duplicates); // [1, 2]
```

### 16. Bubble Sort Algorithm
**Problem:** Sort an array in ascending order using nested loops (Bubble Sort).
```javascript
const arr = [5, 3, 8, 4, 2];
for (let i = 0; i < arr.length - 1; i++) {
  for (let j = 0; j < arr.length - 1 - i; j++) {
    if (arr[j] > arr[j + 1]) {
      [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
    }
  }
}
console.log(arr); // [2, 3, 4, 5, 8]
```
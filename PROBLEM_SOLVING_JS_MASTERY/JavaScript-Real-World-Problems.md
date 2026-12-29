<div align="center">

# 💻 JavaScript Real-World Problems
**50 Coding Problems with Solutions — Part 1 (Problems 01–19)**

<p>
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript ES6+">
  <img src="https://img.shields.io/badge/Level-Beginner%20to%20Intermediate-00A98F?style=for-the-badge" alt="Beginner to Intermediate">
  <img src="https://img.shields.io/badge/Part%201-Problems%2001--19-6C63FF?style=for-the-badge" alt="Part 1">
</p>

<p>
  <b>Logic Building · Data Handling · Business Logic · Application Development</b>
</p>

</div>

---

## 📚 Table of Contents

- **01. Student Management System** (`01`–`05`)
- **02. Employee Management System** (`06`–`10`)
- **03. E-commerce & Shopping Cart** (`11`–`15`)
- **04. Expense Tracker & Finance** (`16`–`20` — `16`–`19` in this part)
- **05. Todo & Task Management** (`21`–`25`)
- **06. Inventory & Stock Management** (`26`–`30`)
- **07. Search, Filter, Sort & Pagination** (`31`–`35`)
- **08. Form Validation & User Data** (`36`–`40`)
- **09. API & Asynchronous Data Handling** (`41`–`45`)
- **10. Business Logic & Utility Problems** (`46`–`50`)

---

## 01. Student Management System

### Problem 01 — Find Student by ID
**Problem Statement:** একটি student array থেকে নির্দিষ্ট ID-এর student খুঁজে বের করো। Student না পাওয়া গেলে `"Student Not Found"` return করবে।

```js
const students = [
  { id: 1, name: "Sakib", marks: 85 },
  { id: 2, name: "Maruf", marks: 90 },
  { id: 3, name: "Tamim", marks: 75 }
];

function findStudent(students, id) {
  return students.find(student => student.id === id)
    || "Student Not Found";
}

console.log(findStudent(students, 2));
```

- **Expected Output:** `{ id: 2, name: "Maruf", marks: 90 }`
- **Explanation:** `find()` প্রথম matching student return করে। ID না পেলে `"Student Not Found"` return হয়।

---

### Problem 02 — Calculate Average Marks
**Problem Statement:** সব student-এর marks থেকে average বের করো।

```js
const students = [
  { name: "Sakib", marks: 80 },
  { name: "Maruf", marks: 90 },
  { name: "Tamim", marks: 70 }
];

function calculateAverage(students) {
  if (students.length === 0) return 0;

  const total = students.reduce(
    (sum, student) => sum + student.marks,
    0
  );

  return total / students.length;
}

console.log(calculateAverage(students));
```

- **Expected Output:** `80`
- **Explanation:** প্রথমে `reduce()` দিয়ে total marks বের করা হয়। তারপর student সংখ্যা দিয়ে ভাগ করা হয়।

---

### Problem 03 — Find Top Student
**Problem Statement:** সবচেয়ে বেশি marks পাওয়া student বের করো।

```js
function findTopStudent(students) {
  if (students.length === 0) return null;

  return students.reduce((top, student) =>
    student.marks > top.marks ? student : top
  );
}

console.log(findTopStudent(students));
```

- **Expected Output:** `{ name: "Maruf", marks: 90 }`
- **Explanation:** প্রতিটি student-এর marks বর্তমান top student-এর সঙ্গে compare করা হয়।

---

### Problem 04 — Filter Passed Students
**Problem Statement:** যেসব student `40` বা তার বেশি marks পেয়েছে, তাদের filter করো।

```js
function getPassedStudents(students) {
  return students.filter(student => student.marks >= 40);
}

console.log(getPassedStudents([
  { name: "Sakib", marks: 85 },
  { name: "Rafi", marks: 35 },
  { name: "Maruf", marks: 65 }
]));
```

- **Expected Output:**
```json
[
  { "name": "Sakib", "marks": 85 },
  { "name": "Maruf", "marks": 65 }
]
```
- **Explanation:** `filter()` pass করা student-দের নিয়ে নতুন array তৈরি করে।

---

### Problem 05 — Generate Student Result
**Problem Statement:** Student-এর marks অনুযায়ী grade ও pass/fail result তৈরি করো।

**Rules:**
- `80` বা বেশি: `A+`
- `70` বা বেশি: `A`
- `60` বা বেশি: `B`
- `50` বা বেশি: `C`
- `40` বা বেশি: `D`
- `40`-এর কম: `F`

```js
function generateResult(student) {
  let grade;

  if (student.marks >= 80) grade = "A+";
  else if (student.marks >= 70) grade = "A";
  else if (student.marks >= 60) grade = "B";
  else if (student.marks >= 50) grade = "C";
  else if (student.marks >= 40) grade = "D";
  else grade = "F";

  return {
    ...student,
    grade,
    status: student.marks >= 40 ? "Passed" : "Failed"
  };
}

console.log(generateResult({ name: "Sakib", marks: 85 }));
```

- **Expected Output:**
```json
{
  "name": "Sakib",
  "marks": 85,
  "grade": "A+",
  "status": "Passed"
}
```
- **Explanation:** Object spread দিয়ে original student information রাখা হয়েছে। এরপর `grade` ও `status` যোগ করা হয়েছে।

---

## 02. Employee Management System

### Problem 06 — Calculate Total Salary
**Problem Statement:** সব employee-এর salary যোগ করে monthly salary expense বের করো।

```js
function calculateTotalSalary(employees) {
  return employees.reduce(
    (total, employee) => total + employee.salary,
    0
  );
}

const employees = [
  { name: "Sakib", salary: 30000 },
  { name: "Maruf", salary: 40000 },
  { name: "Tamim", salary: 35000 }
];

console.log(calculateTotalSalary(employees));
```

- **Expected Output:** `105000`
- **Explanation:** প্রতিটি employee-এর salary accumulator-এর সঙ্গে যোগ করা হয়।

---

### Problem 07 — Find Employee by Department
**Problem Statement:** নির্দিষ্ট department-এর employee-দের বের করো।

```js
function getEmployeesByDepartment(employees, department) {
  return employees.filter(
    employee => employee.department === department
  );
}

console.log(getEmployeesByDepartment([
  { name: "Sakib", department: "IT" },
  { name: "Maruf", department: "HR" },
  { name: "Tamim", department: "IT" }
], "IT"));
```

- **Expected Output:**
```json
[
  { "name": "Sakib", "department": "IT" },
  { "name": "Tamim", "department": "IT" }
]
```
- **Explanation:** `filter()` department match করা employee-দের return করে।

---

### Problem 08 — Find Highest Paid Employee
**Problem Statement:** সবচেয়ে বেশি salary পাওয়া employee বের করো।

```js
function findHighestPaidEmployee(employees) {
  if (employees.length === 0) return null;

  return employees.reduce((highest, employee) =>
    employee.salary > highest.salary ? employee : highest
  );
}

console.log(findHighestPaidEmployee([
  { name: "Sakib", salary: 30000 },
  { name: "Maruf", salary: 50000 },
  { name: "Tamim", salary: 40000 }
]));
```

- **Expected Output:** `{ name: "Maruf", salary: 50000 }`
- **Explanation:** `reduce()` ব্যবহার করে highest salary পাওয়া employee-কে ধরে রাখা হয়।

---

### Problem 09 — Increase Employee Salary
**Problem Statement:** সব employee-এর salary `10%` increase করে নতুন employee array তৈরি করো।

```js
function increaseSalary(employees, percentage) {
  return employees.map(employee => ({
    ...employee,
    salary: employee.salary * (1 + percentage / 100)
  }));
}

console.log(increaseSalary([
  { name: "Sakib", salary: 30000 },
  { name: "Maruf", salary: 40000 }
], 10));
```

- **Expected Output:**
```json
[
  { "name": "Sakib", "salary": 33000 },
  { "name": "Maruf", "salary": 44000 }
]
```
- **Explanation:** `map()` দিয়ে নতুন object তৈরি করা হয়। Original employee data পরিবর্তন হয় না।

---

### Problem 10 — Group Employees by Department
**Problem Statement:** Employee-দের department অনুযায়ী group করো।

```js
function groupEmployees(employees) {
  return employees.reduce((groups, employee) => {
    const department = employee.department;

    if (!groups[department]) {
      groups[department] = [];
    }

    groups[department].push(employee);

    return groups;
  }, {});
}

console.log(groupEmployees([
  { name: "Sakib", department: "IT" },
  { name: "Maruf", department: "HR" },
  { name: "Tamim", department: "IT" }
]));
```

- **Expected Output:**
```json
{
  "IT": [
    { "name": "Sakib", "department": "IT" },
    { "name": "Tamim", "department": "IT" }
  ],
  "HR": [
    { "name": "Maruf", "department": "HR" }
  ]
}
```
- **Explanation:** Department অনুযায়ী object-এর key তৈরি হয়। Employee-দের সেই key-এর array-তে রাখা হয়।

---

## 03. E-commerce & Shopping Cart

### Problem 11 — Calculate Cart Total
**Problem Statement:** Shopping cart-এর প্রতিটি product-এর `price` ও `quantity` ব্যবহার করে total price বের করো।

```js
function calculateCartTotal(cart) {
  return cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

const cart = [
  { name: "Laptop", price: 800, quantity: 1 },
  { name: "Mouse", price: 20, quantity: 2 }
];

console.log(calculateCartTotal(cart));
```

- **Expected Output:** `840`
- **Explanation:** প্রতিটি item-এর subtotal হলো `price × quantity`। সব subtotal যোগ করলে cart total পাওয়া যায়।

---

### Problem 12 — Apply Discount
**Problem Statement:** Total purchase `1000` বা বেশি হলে `10%` discount apply করো।

```js
function applyDiscount(total) {
  if (total >= 1000) {
    return total * 0.9;
  }

  return total;
}

console.log(applyDiscount(1500));
console.log(applyDiscount(800));
```

- **Expected Output:** `1350`, `800`
- **Explanation:** `1000` বা তার বেশি হলে total-এর `90%` payment করতে হয়।

---

### Problem 13 — Add Product to Cart
**Problem Statement:** Cart-এ নতুন product add করো। একই ID-এর product থাকলে quantity বাড়াও।

```js
function addToCart(cart, newProduct) {
  const existing = cart.find(item => item.id === newProduct.id);

  if (existing) {
    return cart.map(item =>
      item.id === newProduct.id
        ? { ...item, quantity: item.quantity + newProduct.quantity }
        : item
    );
  }

  return [...cart, newProduct];
}

const cart = [
  { id: 1, name: "Mouse", quantity: 1 }
];

console.log(addToCart(cart, {
  id: 1,
  name: "Mouse",
  quantity: 2
}));
```

- **Expected Output:** `[{ id: 1, name: "Mouse", quantity: 3 }]`
- **Explanation:** Product আগে থাকলে quantity বাড়ানো হয়। না থাকলে নতুন product cart-এ যোগ হয়।

---

### Problem 14 — Remove Product from Cart
**Problem Statement:** Cart থেকে নির্দিষ্ট product ID remove করো।

```js
function removeFromCart(cart, productId) {
  return cart.filter(item => item.id !== productId);
}

console.log(removeFromCart([
  { id: 1, name: "Laptop" },
  { id: 2, name: "Mouse" },
  { id: 3, name: "Keyboard" }
], 2));
```

- **Expected Output:** `[{ id: 1, name: "Laptop" }, { id: 3, name: "Keyboard" }]`
- **Explanation:** `filter()` target ID ছাড়া বাকি item-গুলো return করে।

---

### Problem 15 — Calculate Shipping Cost
**Problem Statement:** Order total অনুযায়ী shipping cost বের করো।

**Rules:**
- `1000` বা বেশি: Free Shipping (`0`)
- `500` থেকে `999`: `60` টাকা
- `500`-এর কম: `100` টাকা

```js
function calculateShipping(total) {
  if (total >= 1000) return 0;
  if (total >= 500) return 60;

  return 100;
}

console.log(calculateShipping(1200));
console.log(calculateShipping(700));
console.log(calculateShipping(300));
```

- **Expected Output:** `0`, `60`, `100`
- **Explanation:** Order amount অনুযায়ী shipping charge return করা হচ্ছে।

---

## 04. Expense Tracker & Finance

### Problem 16 — Calculate Total Expenses
**Problem Statement:** সব expense-এর amount যোগ করো।

```js
function calculateExpenses(expenses) {
  return expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );
}

console.log(calculateExpenses([
  { title: "Food", amount: 500 },
  { title: "Transport", amount: 200 },
  { title: "Internet", amount: 1000 }
]));
```

- **Expected Output:** `1700`
- **Explanation:** `reduce()` দিয়ে expense amount-গুলো যোগ করা হয়।

---

### Problem 17 — Calculate Remaining Balance
**Problem Statement:** Monthly income থেকে total expense বাদ দিয়ে remaining balance বের করো।

```js
function calculateBalance(income, expenses) {
  const totalExpense = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  return income - totalExpense;
}

console.log(calculateBalance(30000, [
  { amount: 5000 },
  { amount: 3000 },
  { amount: 2000 }
]));
```

- **Expected Output:** `20000`
- **Explanation:** Balance হলো income থেকে expense বাদ দেওয়ার পর অবশিষ্ট টাকা।

---

### Problem 18 — Find Highest Expense
**Problem Statement:** Expense list থেকে সবচেয়ে বেশি amount-এর expense বের করো।

```js
function findHighestExpense(expenses) {
  if (expenses.length === 0) return null;

  return expenses.reduce((highest, expense) =>
    expense.amount > highest.amount ? expense : highest
  );
}

console.log(findHighestExpense([
  { title: "Food", amount: 500 },
  { title: "Rent", amount: 10000 },
  { title: "Transport", amount: 300 }
]));
```

- **Expected Output:** `{ title: "Rent", amount: 10000 }`
- **Explanation:** প্রতিটি expense-এর amount compare করে maximum expense বের করা হয়।

---

### Problem 19 — Group Expenses by Category
**Problem Statement:** Expense-গুলো category অনুযায়ী group করে total amount বের করো।

```js
function groupExpenses(expenses) {
  return expenses.reduce((result, expense) => {
    const category = expense.category;

    result[category] = (result[category] || 0) + expense.amount;

    return result;
  }, {});
}

console.log(groupExpenses([
  { category: "Food", amount: 500 },
  { category: "Transport", amount: 200 },
  { category: "Food", amount: 300 }
]));
```

- **Expected Output:** `{ Food: 800, Transport: 200 }`
- **Explanation:** একই category-এর expense একত্রে যোগ করা হয়।
# 💻 JavaScript Real-World Problems — Part 2 (Problems 20–32)

---

## 04. Expense Tracker & Finance (Continued)

### Problem 20 — Monthly Budget Status
**Problem Statement:** Budget ও total expense compare করে status return করো।

**Rules:**
- Expense budget-এর কম হলে `"Within Budget"`
- Expense budget-এর সমান হলে `"Budget Used"`
- Expense budget-এর বেশি হলে `"Over Budget"`

```js
function getBudgetStatus(budget, expenses) {
  if (expenses < budget) return "Within Budget";
  if (expenses === budget) return "Budget Used";

  return "Over Budget";
}

console.log(getBudgetStatus(10000, 8000));
console.log(getBudgetStatus(10000, 10000));
console.log(getBudgetStatus(10000, 12000));
```

- **Expected Output:** `Within Budget`, `Budget Used`, `Over Budget`
- **Explanation:** Expense ও budget compare করে status নির্ধারণ করা হয়।

---

## 05. Todo & Task Management

### Problem 21 — Add a New Task
**Problem Statement:** Existing task array-তে নতুন task add করো।

```js
function addTask(tasks, title) {
  const newTask = {
    id: Date.now(),
    title,
    completed: false
  };

  return [...tasks, newTask];
}

console.log(addTask([], "Learn JavaScript"));
```

- **Expected Output:** `[{ id: 1730000000000, title: "Learn JavaScript", completed: false }]`
- **Explanation:** `Date.now()` একটি timestamp দেয়, যা simple example-এ ID হিসেবে ব্যবহার করা হয়েছে। Real application-এ UUID বা backend-generated ID বেশি নির্ভরযোগ্য।

---

### Problem 22 — Mark Task as Completed
**Problem Statement:** নির্দিষ্ট task ID-এর completed status true করো।

```js
function completeTask(tasks, taskId) {
  return tasks.map(task =>
    task.id === taskId
      ? { ...task, completed: true }
      : task
  );
}

console.log(completeTask([
  { id: 1, title: "Study", completed: false },
  { id: 2, title: "Practice", completed: false }
], 1));
```

- **Expected Output:** `[{ id: 1, title: "Study", completed: true }, { id: 2, title: "Practice", completed: false }]`
- **Explanation:** Matching task-এর জন্য নতুন object তৈরি করে `completed` `true` করা হয়।

---

### Problem 23 — Delete a Task
**Problem Statement:** Task list থেকে নির্দিষ্ট ID-এর task remove করো।

```js
function deleteTask(tasks, taskId) {
  return tasks.filter(task => task.id !== taskId);
}

console.log(deleteTask([
  { id: 1, title: "Study" },
  { id: 2, title: "Practice" }
], 1));
```

- **Expected Output:** `[{ id: 2, title: "Practice" }]`
- **Explanation:** `filter()` target task বাদ দিয়ে নতুন array return করে।

---

### Problem 24 — Filter Pending Tasks
**Problem Statement:** যেসব task এখনও complete হয়নি, সেগুলো বের করো।

```js
function getPendingTasks(tasks) {
  return tasks.filter(task => !task.completed);
}

console.log(getPendingTasks([
  { id: 1, title: "Study", completed: true },
  { id: 2, title: "Practice", completed: false },
  { id: 3, title: "Revision", completed: false }
]));
```

- **Expected Output:** `[{ id: 2, title: "Practice", completed: false }, { id: 3, title: "Revision", completed: false }]`
- **Explanation:** `!task.completed` condition true হলে pending task হিসেবে return হয়।

---

### Problem 25 — Calculate Task Completion Rate
**Problem Statement:** Task-এর কত percentage complete হয়েছে তা বের করো।

```js
function completionRate(tasks) {
  if (tasks.length === 0) return 0;

  const completed = tasks.filter(task => task.completed).length;

  return (completed / tasks.length) * 100;
}

console.log(completionRate([
  { completed: true },
  { completed: true },
  { completed: false },
  { completed: false }
]));
```

- **Expected Output:** `50`
- **Explanation:** Completed task সংখ্যা total task সংখ্যা দিয়ে ভাগ করে `100` গুণ করা হয়।

---

## 06. Inventory & Stock Management

### Problem 26 — Check Product Availability
**Problem Statement:** নির্দিষ্ট product-এর stock আছে কি না check করো।

```js
function isAvailable(products, productId) {
  const product = products.find(item => item.id === productId);

  return product !== undefined && product.stock > 0;
}

console.log(isAvailable([
  { id: 1, name: "Laptop", stock: 5 },
  { id: 2, name: "Mouse", stock: 0 }
], 1));
```

- **Expected Output:** `true`
- **Explanation:** Product পাওয়া গেলে এবং stock positive হলে `true` return হয়।

---

### Problem 27 — Update Product Stock
**Problem Statement:** কোনো product বিক্রি হলে তার stock quantity কমাও।

```js
function sellProduct(products, productId, quantity) {
  return products.map(product => {
    if (product.id !== productId) return product;

    if (product.stock < quantity) {
      throw new Error("Insufficient Stock");
    }

    return {
      ...product,
      stock: product.stock - quantity
    };
  });
}

console.log(sellProduct([
  { id: 1, name: "Laptop", stock: 10 }
], 1, 3));
```

- **Expected Output:** `[{ id: 1, name: "Laptop", stock: 7 }]`
- **Explanation:** Product ID match হলে stock থেকে sold quantity বাদ দেওয়া হয়।

---

### Problem 28 — Find Low Stock Products
**Problem Statement:** যেসব product-এর stock `5` বা তার কম, সেগুলো বের করো।

```js
function getLowStockProducts(products) {
  return products.filter(product => product.stock <= 5);
}

console.log(getLowStockProducts([
  { name: "Laptop", stock: 10 },
  { name: "Mouse", stock: 3 },
  { name: "Keyboard", stock: 5 }
]));
```

- **Expected Output:** `[{ name: "Mouse", stock: 3 }, { name: "Keyboard", stock: 5 }]`
- **Explanation:** `filter()` low stock condition match করা product return করে।

---

### Problem 29 — Calculate Inventory Value
**Problem Statement:** Inventory-এর সব product-এর `price × stock` করে total value বের করো।

```js
function calculateInventoryValue(products) {
  return products.reduce((total, product) => {
    return total + product.price * product.stock;
  }, 0);
}

console.log(calculateInventoryValue([
  { name: "Laptop", price: 800, stock: 5 },
  { name: "Mouse", price: 20, stock: 10 }
]));
```

- **Expected Output:** `4200`
- **Explanation:** Laptop value = `800 × 5 = 4000`, Mouse value = `20 × 10 = 200`, Total inventory value = `4200`।

---

### Problem 30 — Restock Product
**Problem Statement:** নির্দিষ্ট product-এর stock-এ নতুন quantity যোগ করো।

```js
function restockProduct(products, productId, quantity) {
  return products.map(product =>
    product.id === productId
      ? { ...product, stock: product.stock + quantity }
      : product
  );
}

console.log(restockProduct([
  { id: 1, name: "Laptop", stock: 5 }
], 1, 10));
```

- **Expected Output:** `[{ id: 1, name: "Laptop", stock: 15 }]`
- **Explanation:** Product ID match হলে নতুন stock হবে old stock + restock quantity।

---

## 07. Search, Filter, Sort & Pagination

### Problem 31 — Search Products by Name
**Problem Statement:** Product name-এর মধ্যে search keyword থাকলে product return করো। Case-insensitive search হবে।

```js
function searchProducts(products, keyword) {
  const search = keyword.toLowerCase();

  return products.filter(product =>
    product.name.toLowerCase().includes(search)
  );
}

console.log(searchProducts([
  { name: "Laptop" },
  { name: "Gaming Mouse" },
  { name: "Keyboard" }
], "mouse"));
```

- **Expected Output:** `[{ name: "Gaming Mouse" }]`
- **Explanation:** `toLowerCase()` case difference বাদ দেয়। `includes()` keyword match করে।

---

### Problem 32 — Filter Products by Price
**Problem Statement:** Minimum ও maximum price-এর মধ্যে থাকা product বের করো।

```js
function filterByPrice(products, min, max) {
  return products.filter(product =>
    product.price >= min && product.price <= max
  );
}

console.log(filterByPrice([
  { name: "Mouse", price: 20 },
  { name: "Keyboard", price: 50 },
  { name: "Laptop", price: 800 }
], 20, 100));
```

- **Expected Output:** `[{ name: "Mouse", price: 20 }, { name: "Keyboard", price: 50 }]`
- **Explanation:** `filter()` `min` থেকে `max` range-এর মধ্যে থাকা product return করে।
# 💻 JavaScript Real-World Problems — Part 3 (Problems 33–42)

---

## 07. Search, Filter, Sort & Pagination (Continued)

### Problem 33 — Sort Users by Name
**Problem Statement:** User list-কে `name` অনুযায়ী alphabetical order-এ sort করো (original array mutate না করে)।

```js
function sortUsersByName(users) {
  return [...users].sort((a, b) => a.name.localeCompare(b.name));
}

console.log(sortUsersByName([
  { name: "Tamim" },
  { name: "Sakib" },
  { name: "Maruf" }
]));
```

- **Expected Output:** `[{ name: "Maruf" }, { name: "Sakib" }, { name: "Tamim" }]`
- **Explanation:** `localeCompare()` string sorting করতে সাহায্য করে। `[...users]` copy নেওয়ায় original array mutate হয় না।

---

### Problem 34 — Remove Duplicate Emails
**Problem Statement:** User list থেকে duplicate email remove করো। Email comparison case-insensitive হবে।

```js
function removeDuplicateEmails(users) {
  const seen = new Set();

  return users.filter(user => {
    const email = user.email.toLowerCase();

    if (seen.has(email)) {
      return false;
    }

    seen.add(email);
    return true;
  });
}

console.log(removeDuplicateEmails([
  { name: "Sakib", email: "sakib@example.com" },
  { name: "Maruf", email: "maruf@example.com" },
  { name: "Another Sakib", email: "SAKIB@example.com" }
]));
```

- **Expected Output:** `[{ name: "Sakib", email: "sakib@example.com" }, { name: "Maruf", email: "maruf@example.com" }]`
- **Explanation:** `Set`-এ normalized email রাখা হয়। Email আগে পাওয়া গেলে user বাদ দেওয়া হয়।

---

### Problem 35 — Implement Pagination
**Problem Statement:** Array থেকে নির্দিষ্ট page-এর data বের করো।

- **Formula:** `Start Index = (Page Number - 1) × Items Per Page`

```js
function paginate(items, page, limit) {
  const start = (page - 1) * limit;

  return items.slice(start, start + limit);
}

console.log(paginate([
  "A", "B", "C", "D", "E", "F"
], 2, 3));
```

- **Expected Output:** `["D", "E", "F"]`
- **Explanation:** Page `2` এবং limit `3` হলে index `3` থেকে পরের `3`টি item নেওয়া হয়।

---

## 08. Form Validation & User Data

### Problem 36 — Validate Email
**Problem Statement:** একটি basic email format valid কি না check করো।

```js
function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return pattern.test(email);
}

console.log(isValidEmail("sakib@example.com"));
console.log(isValidEmail("invalid-email"));
```

- **Expected Output:** `true`, `false`
- **Explanation:** Regex দিয়ে basic email pattern check করা হচ্ছে।
- **Note:** এটি simple client-side format validation, পূর্ণ email verification নয়।

---

### Problem 37 — Validate Password Strength
**Problem Statement:** Password strong কি না check করো।

**Rules:**
- Minimum `8` characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number

```js
function isStrongPassword(password) {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password)
  );
}

console.log(isStrongPassword("JavaScript123"));
console.log(isStrongPassword("hello123"));
```

- **Expected Output:** `true`, `false`
- **Explanation:** প্রতিটি requirement আলাদা regex দিয়ে check করা হয়।
- **Important:** এটি demo validation। Production security-এর জন্য server-side validation, password hashing ও আরও নিরাপদ authentication ব্যবস্থা প্রয়োজন।

---

### Problem 38 — Check Required Fields
**Problem Statement:** Form object-এর required field-গুলো empty কি না check করো।

```js
function validateRequiredFields(formData, requiredFields) {
  return requiredFields.every(field => {
    const value = formData[field];

    return value !== undefined &&
      value !== null &&
      String(value).trim() !== "";
  });
}

const formData = {
  name: "Sakib",
  email: "sakib@example.com",
  phone: ""
};

console.log(validateRequiredFields(formData, [
  "name",
  "email",
  "phone"
]));
```

- **Expected Output:** `false`
- **Explanation:** `every()` সব required field valid হলে `true` return করে।

---

### Problem 39 — Validate Phone Number
**Problem Statement:** একটি 11-digit Bangladesh mobile number-এর basic format check করো।

```js
function isValidPhone(phone) {
  return /^01[3-9]\d{8}$/.test(phone);
}

console.log(isValidPhone("01712345678"));
console.log(isValidPhone("12345"));
```

- **Expected Output:** `true`, `false`
- **Explanation:** Regex দিয়ে `01` দিয়ে শুরু এবং নির্দিষ্ট format-এর 11-digit number check করা হয়।
- **Note:** Number format valid হওয়া মানেই number active বা user-এর own number প্রমাণিত নয়।

---

### Problem 40 — Normalize User Data
**Problem Statement:** User form data clean করে normalized object তৈরি করো।

```js
function normalizeUser(user) {
  return {
    name: user.name.trim(),
    email: user.email.trim().toLowerCase()
  };
}

console.log(normalizeUser({
  name: "  sakib hossain  ",
  email: " SAKIB@EXAMPLE.COM "
}));
```

- **Expected Output:** `{ name: "sakib hossain", email: "sakib@example.com" }`
- **Explanation:** `trim()` extra spaces remove করে। `toLowerCase()` email-কে lowercase format-এ convert করে।

---

## 09. API & Asynchronous Data Handling

### Problem 41 — Fetch Users from API
**Problem Statement:** API থেকে user list fetch করে return করো।

```js
async function fetchUsers() {
  const response = await fetch(
    "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}

fetchUsers()
  .then(users => console.log(users))
  .catch(error => console.log(error.message));
```

- **Expected Output:** Users array from JSONPlaceholder API (or `"Failed to fetch users"` on HTTP error)
- **Explanation:** API request-এর response check করা হয়। Successful হলে JSON data return হয়।

---

### Problem 42 — Fetch Data with Error Handling
**Problem Statement:** API request-এর network error এবং HTTP error handle করো।

```js
async function getPosts() {
  try {
    const response = await fetch(
      "[https://jsonplaceholder.typicode.com/posts](https://jsonplaceholder.typicode.com/posts)"
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Request failed:", error.message);
    throw error;
  }
}

getPosts()
  .then(posts => console.log(posts.length))
  .catch(() => console.log("Unable to load posts"));
```

- **Expected Output:** Posts count (e.g., `100`), or `"Unable to load posts"` on failure
- **Explanation:** `try...catch` error handle করে। Error log করার পর rethrow করা হয়েছে, যাতে caller-ও failure বুঝতে পারে।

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
## 📚 Table of Contents (Quick Jump)

- [01. Student Management System](#01-student-management-system)
  - [Problem 01 — Find Student by ID](#problem-01--find-student-by-id)
  - [Problem 02 — Calculate Average Marks](#problem-02--calculate-average-marks)
  - [Problem 03 — Find Top Student](#problem-03--find-top-student)
  - [Problem 04 — Filter Passed Students](#problem-04--filter-passed-students)
  - [Problem 05 — Generate Student Result](#problem-05--generate-student-result)
- [02. Employee Management System](#02-employee-management-system)
  - [Problem 06 — Calculate Total Salary](#problem-06--calculate-total-salary)
  - [Problem 07 — Find Employee by Department](#problem-07--find-employee-by-department)
  - [Problem 08 — Find Highest Paid Employee](#problem-08--find-highest-paid-employee)
  - [Problem 09 — Increase Employee Salary](#problem-09--increase-employee-salary)
  - [Problem 10 — Group Employees by Department](#problem-10--group-employees-by-department)
- [03. E-commerce & Shopping Cart](#03-e-commerce--shopping-cart)
  - [Problem 11 — Calculate Cart Total](#problem-11--calculate-cart-total)
  - [Problem 12 — Apply Discount](#problem-12--apply-discount)
  - [Problem 13 — Add Product to Cart](#problem-13--add-product-to-cart)
  - [Problem 14 — Remove Product from Cart](#problem-14--remove-product-from-cart)
  - [Problem 15 — Calculate Shipping Cost](#problem-15--calculate-shipping-cost)
- [04. Expense Tracker & Finance](#04-expense-tracker--finance)
  - [Problem 16 — Calculate Total Expenses](#problem-16--calculate-total-expenses)
  - [Problem 17 — Calculate Remaining Balance](#problem-17--calculate-remaining-balance)
  - [Problem 18 — Find Highest Expense](#problem-18--find-highest-expense)
  - [Problem 19 — Group Expenses by Category](#problem-19--group-expenses-by-category)
  - [Problem 20 — Monthly Budget Status](#problem-20--monthly-budget-status)
- [05. Todo & Task Management](#05-todo--task-management)
  - [Problem 21 — Add a New Task](#problem-21--add-a-new-task)
  - [Problem 22 — Mark Task as Completed](#problem-22--mark-task-as-completed)
  - [Problem 23 — Delete a Task](#problem-23--delete-a-task)
  - [Problem-24 — Filter Pending Tasks](#problem-24--filter-pending-tasks)
  - [Problem 25 — Calculate Task Completion Rate](#problem-25--calculate-task-completion-rate)
- [06. Inventory & Stock Management](#06-inventory--stock-management)
  - [Problem 26 — Check Product Availability](#problem-26--check-product-availability)
  - [Problem 27 — Update Product Stock](#problem-27--update-product-stock)
  - [Problem 28 — Find Low Stock Products](#problem-28--find-low-stock-products)
  - [Problem 29 — Calculate Inventory Value](#problem-29--calculate-inventory-value)
  - [Problem 30 — Restock Product](#problem-30--restock-product)
- [07. Search, Filter, Sort & Pagination](#07-search-filter-sort--pagination)
  - [Problem 31 — Search Products by Name](#problem-31--search-products-by-name)
  - [Problem 32 — Filter Products by Price](#problem-32--filter-products-by-price)
  - [Problem 33 — Sort Users by Name](#problem-33--sort-users-by-name)
  - [Problem 34 — Remove Duplicate Emails](#problem-34--remove-duplicate-emails)
  - [Problem 35 — Implement Pagination](#problem-35--implement-pagination)
- [08. Form Validation & User Data](#08-form-validation--user-data)
  - [Problem 36 — Validate Email](#problem-36--validate-email)
  - [Problem 37 — Validate Password Strength](#problem-37--validate-password-strength)
  - [Problem 38 — Check Required Fields](#problem-38--check-required-fields)
  - [Problem 39 — Validate Phone Number](#problem-39--validate-phone-number)
  - [Problem 40 — Normalize User Data](#problem-40--normalize-user-data)
- [09. API & Asynchronous Data Handling](#09-api--asynchronous-data-handling)
  - [Problem 41 — Fetch Users from API](#problem-41--fetch-users-from-api)
  - [Problem 42 — Fetch Data with Error Handling](#problem-42--fetch-data-with-error-handling)
  - [Problem 43 — Fetch Multiple APIs in Parallel](#problem-43--fetch-multiple-apis-in-parallel)
  - [Problem 44 — Transform API Response](#problem-44--transform-api-response)
  - [Problem 45 — Search API with Debouncing](#problem-45--search-api-with-debouncing)
- [10. Business Logic & Utility Problems](#10-business-logic--utility-problems)
  - [Problem 46 — Generate Unique ID](#problem-46--generate-unique-id)
  - [Problem 47 — Calculate Age](#problem-47--calculate-age)
  - [Problem 48 — Format Currency](#problem-48--format-currency)
  - [Problem 49 — Calculate Order Status](#problem-49--calculate-order-status)
  - [Problem 50 — Generate Dashboard Summary](#problem-50--generate-dashboard-summary)
- [Bonus — 10 Additional Real-World Challenges](#bonus--10-additional-real-world-challenges)
- [Final Practice Checklist](#final-practice-checklist)
- [Learning Strategy](#learning-strategy)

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
# 💻 JavaScript Real-World Problems — Part 4 (Problems 43–50 + Bonus & Checklist)

---

## 09. API & Asynchronous Data Handling (Continued)

### Problem 43 — Fetch Multiple APIs in Parallel
**Problem Statement:** Users এবং Posts API একই সময়ে fetch করে combined data return করো।

```js
async function fetchDashboard() {
  const [usersResponse, postsResponse] = await Promise.all([
    fetch("[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"),
    fetch("[https://jsonplaceholder.typicode.com/posts](https://jsonplaceholder.typicode.com/posts)")
  ]);

  if (!usersResponse.ok || !postsResponse.ok) {
    throw new Error("Dashboard API failed");
  }

  const [users, posts] = await Promise.all([
    usersResponse.json(),
    postsResponse.json()
  ]);

  return {
    totalUsers: users.length,
    totalPosts: posts.length
  };
}

fetchDashboard()
  .then(data => console.log(data))
  .catch(error => console.log(error.message));
```

- **Expected Output:** `{ totalUsers: 10, totalPosts: 100 }`
- **Explanation:** দুটি request parallel-এ করা হয়। এরপর response data থেকে summary তৈরি করা হয়।

---

### Problem 44 — Transform API Response
**Problem Statement:** API থেকে user data fetch করে শুধু `id`, `name` এবং `email` নিয়ে নতুন array তৈরি করো।

```js
async function getFormattedUsers() {
  const response = await fetch(
    "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"
  );

  if (!response.ok) {
    throw new Error("Failed to load users");
  }

  const users = await response.json();

  return users.map(user => ({
    id: user.id,
    name: user.name,
    email: user.email
  }));
}

getFormattedUsers()
  .then(users => console.log(users))
  .catch(error => console.log(error.message));
```

- **Expected Output:** Array of `{ id, name, email }` objects
- **Explanation:** API response-এর প্রয়োজনীয় property-গুলো নিয়ে frontend-friendly data তৈরি করা হচ্ছে।

---

### Problem 45 — Search API with Debouncing
**Problem Statement:** User search input-এ typing বন্ধ করার `500ms` পরে API call করো।

```js
let timer;

function debounceSearch(query, callback) {
  clearTimeout(timer);

  timer = setTimeout(() => {
    callback(query);
  }, 500);
}

async function searchPosts(query) {
  if (!query.trim()) return [];

  const response = await fetch(
    `[https://jsonplaceholder.typicode.com/posts?q=$](https://jsonplaceholder.typicode.com/posts?q=$){encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error("Search failed");
  }

  return response.json();
}

debounceSearch("javascript", async query => {
  try {
    const posts = await searchPosts(query);
    console.log(posts);
  } catch (error) {
    console.log(error.message);
  }
});
```

- **Expected Output:** Matching posts array after `500ms` pause
- **Explanation:** Debouncing API call frequency কমায়। User `500ms` typing বন্ধ করলে callback execute হয়।

---

## 10. Business Logic & Utility Problems

### Problem 46 — Generate Unique ID
**Problem Statement:** একটি simple unique ID generator তৈরি করো।

```js
function generateId() {
  return crypto.randomUUID();
}

console.log(generateId());
```

- **Expected Output:** A randomly generated UUID
- **Explanation:** `crypto.randomUUID()` একটি UUID তৈরি করে। এটি browser ও supported modern JavaScript runtime-এ পাওয়া যায়।
- **Important:** ID uniqueness গুরুত্বপূর্ণ হলে backend/database-এও uniqueness enforce করা উচিত।

---

### Problem 47 — Calculate Age
**Problem Statement:** Birth date থেকে current age বের করো।

```js
function calculateAge(birthDate) {
  const today = new Date();
  const birth = new Date(birthDate);

  let age = today.getFullYear() - birth.getFullYear();

  const birthdayNotReached =
    today.getMonth() < birth.getMonth() ||
    (
      today.getMonth() === birth.getMonth() &&
      today.getDate() < birth.getDate()
    );

  if (birthdayNotReached) {
    age--;
  }

  return age;
}

console.log(calculateAge("2004-05-10"));
```

- **Expected Output:** Age depends on the current date
- **Explanation:** Current year থেকে birth year বাদ দেওয়া হয়। এই বছরে birthday এখনও না এলে age `1` কমানো হয়।

---

### Problem 48 — Format Currency
**Problem Statement:** Number-কে Bangladesh Taka currency format-এ convert করো।

```js
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT"
  }).format(amount);
}

console.log(formatCurrency(1500));
```

- **Expected Output:** `৳1,500.00`
- **Explanation:** `Intl.NumberFormat()` locale অনুযায়ী number এবং currency format করে। Output environment অনুযায়ী সামান্য format difference হতে পারে।

---

### Problem 49 — Calculate Order Status
**Problem Statement:** Order-এর payment ও delivery information অনুযায়ী status return করো।

**Rules:**
- Payment না হলে: `"Payment Pending"`
- Paid কিন্তু shipped না হলে: `"Processing"`
- Shipped কিন্তু delivered না হলে: `"In Transit"`
- Delivered হলে: `"Delivered"`

```js
function getOrderStatus(order) {
  if (!order.paid) return "Payment Pending";
  if (order.delivered) return "Delivered";
  if (order.shipped) return "In Transit";

  return "Processing";
}

console.log(getOrderStatus({
  paid: true,
  shipped: true,
  delivered: false
}));
```

- **Expected Output:** `"In Transit"`
- **Explanation:** Condition-এর priority অনুযায়ী order status return করা হয়।

---

### Problem 50 — Generate Dashboard Summary
**Problem Statement:** একটি task array থেকে dashboard-এর জন্য `total`, `completed`, `pending` এবং `completionRate` বের করো।

```js
const tasks = [
  { id: 1, title: "Study", completed: true },
  { id: 2, title: "Practice", completed: false },
  { id: 3, title: "Revision", completed: true },
  { id: 4, title: "Project", completed: false }
];

function generateDashboardSummary(tasks) {
  const total = tasks.length;

  const completed = tasks.filter(
    task => task.completed
  ).length;

  const pending = total - completed;

  const completionRate = total === 0
    ? 0
    : (completed / total) * 100;

  return {
    total,
    completed,
    pending,
    completionRate
  };
}

console.log(generateDashboardSummary(tasks));
```

- **Expected Output:** `{ total: 4, completed: 2, pending: 2, completionRate: 50 }`
- **Explanation:** `total` দিয়ে সব task count করা হয়, `filter()` completed task count করে, `pending` হলো `total - completed`, এবং `completionRate` percentage হিসেবে calculate হয়। এই logic Todo App বা Student Productivity Dashboard-এর summary card-এ ব্যবহার করা যায়।

---

## 🎁 Bonus — 10 Additional Real-World Challenges

নিচের 10টি problem নিজে solve করার চেষ্টা করো। এগুলো মূল 50টি problem-এর বাইরে extra practice:

| No. | Problem | Main Concept |
| :---: | :--- | :--- |
| `51` | Implement a Cart Quantity Increment/Decrement | Array, Object, Conditions |
| `52` | Find Duplicate Products by Name | Set, Filter |
| `53` | Generate Invoice from Cart | Reduce, Object |
| `54` | Calculate Tax and Final Price | Arithmetic, Business Logic |
| `55` | Find Users Who Have Not Logged In | Date, Filter |
| `56` | Convert API Data into Dropdown Options | Map, Data Transformation |
| `57` | Implement Search with Multiple Filters | Filter, Conditions |
| `58` | Create a Notification Counter | Array, Reduce |
| `59` | Track Daily Study Time | Object, Reduce |
| `60` | Create a Simple Leaderboard | Sort, Array of Objects |

---

## ✅ Final Practice Checklist

### JavaScript Fundamentals
- [ ] Functions
- [ ] Conditions
- [ ] Loops
- [ ] Arrays
- [ ] Objects
- [ ] String Methods
- [ ] Recursion

### Array Problem Solving
- [ ] `map()`
- [ ] `filter()`
- [ ] `reduce()`
- [ ] `find()`
- [ ] `some()`
- [ ] `every()`
- [ ] `sort()`
- [ ] `flatMap()`
- [ ] `Set`

### Real-World Development
- [ ] Student Management Logic
- [ ] Employee Management Logic
- [ ] Shopping Cart Logic
- [ ] Expense Tracker Logic
- [ ] Todo Application Logic
- [ ] Inventory Management Logic
- [ ] Form Validation
- [ ] API Integration
- [ ] Async/Await
- [ ] Error Handling
- [ ] Data Transformation
- [ ] Dashboard Summary

---

## 🧠 Learning Strategy

প্রতিটি problem solve করার সময় এই steps follow করো:

1. **Problem Statement** ভালোভাবে পড়ো — Input ও Expected Output বুঝে নাও।
2. নিজে logic তৈরি করো।
3. প্রথমে সাধারণ `for` loop দিয়ে solve করার চেষ্টা করো; এরপর প্রয়োজন অনুযায়ী `map()`, `filter()`, `reduce()` ব্যবহার করো।
4. **Edge Case** check করো।
5. Code clean ও reusable করার চেষ্টা করো।
6. Solution না দেখে আবার problem solve করো।

> **Goal:** শুধু solution মুখস্থ করা নয়, বরং real-world application-এর logic নিজে তৈরি করতে শেখা।

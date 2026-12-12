<h1 align="center">🌐 DOM & Browser JavaScript</h1>
<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-DOM-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Phase-04-blue?style=for-the-badge" alt="Phase 04">
  <img src="https://img.shields.io/badge/Level-Beginner%20to%20Intermediate-green?style=for-the-badge" alt="Level">
</p>
<p align="center">
  <b>Learn how JavaScript interacts with HTML elements and controls webpage content.</b>
</p>

---

## 📚 Table of Contents

1. [Introduction to DOM](#01-introduction-to-dom)
   - [01.01 What is DOM?](#0101-what-is-dom)
   - [01.02 DOM Tree](#0102-dom-tree)
   - [01.03 How DOM Works](#0103-how-dom-works)
2. [Selecting HTML Elements](#02-selecting-html-elements)
   - [getElementById()](#getelementbyid)
   - [getElementsByClassName()](#getelementsbyclassname)
   - [getElementsByTagName()](#getelementsbytagname)
   - [querySelector()](#queryselector)
   - [querySelectorAll()](#queryselectorall)
3. [Reading and Updating Content](#03-reading-and-updating-content)
   - [innerText](#innertext)
   - [textContent](#textcontent)
   - [innerHTML](#innerhtml)
   - [value](#value)
4. [Working with HTML Attributes](#04-working-with-html-attributes)
   - [getAttribute()](#getattribute)
   - [setAttribute()](#setattribute)
5. [Working with CSS Classes](#05-working-with-css-classes)
   - [classList](#classlist)
   - [add()](#add)
   - [remove()](#remove)
   - [toggle()](#toggle)
   - [contains()](#contains)
6. [Creating and Removing Elements](#06-creating-and-removing-elements)
   - [createElement()](#createelement)
   - [appendChild()](#appendchild)
   - [remove()](#remove-1)
7. [Parent and Child Elements](#07-parent-and-child-elements)
   - [parentElement](#parentelement)
   - [children](#children)
   - [firstElementChild](#firstelementchild)
   - [lastElementChild](#lastelementchild)
   - [nextElementSibling](#nextelementsibling)
   - [previousElementSibling](#previouselementsibling)
8. [HTMLCollection vs NodeList](#08-htmlcollection-vs-nodelist)
9. [Complete DOM Practice Project](#09-complete-dom-practice-project)
10. [Common DOM Mistakes](#10-common-dom-mistakes)
11. [Interview Questions](#11-interview-questions)
12. [Practice Problems](#12-practice-problems)
13. [Revision Checklist](#13-revision-checklist)

---

## 01. Introduction to DOM

### 01.01 What is DOM?

#### English Explanation
**DOM** stands for **Document Object Model**. The DOM is a programming interface that represents an HTML document as a tree of objects.

**JavaScript uses the DOM to:**
- Select HTML elements.
- Change text and HTML content.
- Change CSS styles.
- Add or remove HTML elements.
- Change HTML attributes.
- Respond to user interactions.

#### সহজ বাংলা Explanation
DOM হলো HTML document-এর একটি object-based representation। Browser যখন HTML file load করে, তখন HTML code-কে একটি tree structure-এ convert করে। এই structure-কে **DOM Tree** বলা হয়। JavaScript এই DOM-এর সাহায্যে HTML elements access এবং modify করতে পারে।

#### Example
**HTML:**
```html
<h1 id="title">Hello World</h1>
```

**JavaScript:**
```javascript
const heading = document.getElementById("title");

heading.innerText = "Hello JavaScript!";
```

#### Expected Output
```text
Hello JavaScript!
```

#### Why Do We Use DOM?

| Purpose | Example |
| :--- | :--- |
| **Change Content** | Update heading text |
| **Change Style** | Change background color |
| **Add Elements** | Create a new paragraph |
| **Remove Elements** | Delete a list item |
| **Handle Forms** | Get input field value |
| **Interactive UI** | Show/hide menus |

---

### 01.02 DOM Tree

#### English Explanation
A **DOM Tree** is a hierarchical structure of HTML elements. Every HTML element becomes a node in the DOM Tree.

#### সহজ বাংলা Explanation
DOM Tree হলো HTML elements-এর parent-child relationship দিয়ে তৈরি একটি tree structure।

**যেমন:**

**HTML:**
```html
<!DOCTYPE html>
<html>
<head>
    <title>DOM Example</title>
</head>
<body>
    <h1>Hello DOM</h1>
    <p>Learning JavaScript</p>
</body>
</html>
```

**DOM Tree:**
```text
Document
   |
   └── html
       |
       ├── head
       |    |
       |    └── title
       |
       └── body
            |
            ├── h1
            |
            └── p
```

#### Important DOM Node Types

| Node Type | Description |
| :--- | :--- |
| **Document Node** | Represents the entire document |
| **Element Node** | Represents HTML elements |
| **Text Node** | Represents text inside elements |
| **Attribute Node** | Represents HTML attributes |
| **Comment Node** | Represents HTML comments |

#### Important Terms
- **Parent:** An element that contains another element.
- **Child:** An element inside another element.
- **Sibling:** Elements that share the same parent.
- **Descendant:** Any element nested inside another element.

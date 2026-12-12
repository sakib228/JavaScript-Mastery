<h1 align="center">🌐 DOM & Browser JavaScript</h1>
<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-DOM-yellow?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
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
---

### 01.03 How DOM Works

#### Step-by-Step Process
1. Browser loads the HTML document.
2. Browser parses HTML.
3. Browser creates the DOM Tree.
4. JavaScript accesses the DOM using `document`.
5. JavaScript modifies elements.
6. Browser updates the displayed page when necessary.

#### Example
```html
<h1 id="heading">Old Text</h1>

<script>
    const heading = document.getElementById("heading");

    heading.innerText = "New Text";
</script>
```

#### Output
```text
New Text
```

> **Important:** JavaScript DOM manipulation works in the browser environment. It is not automatically available in a normal Node.js environment.

---

## 02. Selecting HTML Elements

JavaScript provides different methods to select HTML elements.

### getElementById()

#### English Explanation
`getElementById()` selects an HTML element using its unique ID.

#### সহজ বাংলা Explanation
HTML element-এর ID দিয়ে কোনো element খুঁজে বের করতে `getElementById()` ব্যবহার করা হয়।

#### Syntax
```javascript
document.getElementById("elementId");
```

#### HTML
```html
<h1 id="title">Hello World</h1>
```

#### JavaScript
```javascript
const heading = document.getElementById("title");

console.log(heading);
console.log(heading.innerText);
```

#### Expected Output
```text
<h1 id="title">Hello World</h1>
Hello World
```

#### Important Points
- ID সাধারণত একটি page-এ unique হওয়া উচিত। Element না পেলে `null` return করে।
- এটি একটি single element return করে।

#### Real-Life Use Case
একটি website-এর main heading পরিবর্তন করা।

---

### getElementsByClassName()

#### English Explanation
`getElementsByClassName()` selects all elements that have a specific class name. It returns a live `HTMLCollection`.

#### সহজ বাংলা Explanation
একই class থাকা একাধিক HTML element select করতে এই method ব্যবহার করা হয়।

#### Syntax
```javascript
document.getElementsByClassName("className");
```

#### HTML
```html
<p class="text">First Paragraph</p>
<p class="text">Second Paragraph</p>
<p class="text">Third Paragraph</p>
```

#### JavaScript
```javascript
const paragraphs = document.getElementsByClassName("text");

console.log(paragraphs);
console.log(paragraphs[0].innerText);
console.log(paragraphs[1].innerText);
```

#### Expected Output
```text
HTMLCollection(3)
First Paragraph
Second Paragraph
```

#### Loop Example
```javascript
const paragraphs = document.getElementsByClassName("text");

for (let i = 0; i < paragraphs.length; i++) {
    console.log(paragraphs[i].innerText);
}
```

#### Expected Output
```text
First Paragraph
Second Paragraph
Third Paragraph
```

#### Important Points
- Returns an `HTMLCollection`.
- It is a live collection.
- Index starts from `0`.
- Directly supports `for` loop.
- Does not directly support `forEach()`.

---

### getElementsByTagName()

#### English Explanation
`getElementsByTagName()` selects all elements with a specific HTML tag name. It returns a live `HTMLCollection`.

#### সহজ বাংলা Explanation
HTML tag-এর নাম ব্যবহার করে একই ধরনের সব element select করা যায়।

#### Syntax
```javascript
document.getElementsByTagName("tagName");
```

#### HTML
```html
<h2>Heading One</h2>
<h2>Heading Two</h2>
<p>Paragraph One</p>
<p>Paragraph Two</p>
```

#### JavaScript
```javascript
const headings = document.getElementsByTagName("h2");

console.log(headings.length);
console.log(headings[0].innerText);
console.log(headings[1].innerText);
```

#### Expected Output
```text
2
Heading One
Heading Two
```

#### Loop Example
```javascript
const paragraphs = document.getElementsByTagName("p");

for (let i = 0; i < paragraphs.length; i++) {
    console.log(paragraphs[i].innerText);
}
```

---

### querySelector()

#### English Explanation
`querySelector()` selects the first element that matches a CSS selector.

#### সহজ বাংলা Explanation
CSS selector ব্যবহার করে HTML element select করার জন্য `querySelector()` ব্যবহার করা হয়। এটি matching elements-এর মধ্যে শুধু প্রথম element return করে।

#### Syntax
```javascript
document.querySelector("CSS Selector");
```

#### HTML
```html
<h1 id="title">Main Heading</h1>

<p class="description">First Paragraph</p>
<p class="description">Second Paragraph</p>
```

#### JavaScript
```javascript
const heading = document.querySelector("#title");

const paragraph = document.querySelector(".description");

console.log(heading.innerText);
console.log(paragraph.innerText);
```

#### Expected Output
```text
Main Heading
First Paragraph
```

#### Different CSS Selectors

| Selector | Meaning |
| :--- | :--- |
| `#title` | Select by ID |
| `.box` | Select by Class |
| `p` | Select by Tag |
| `div p` | Select `p` inside `div` |
| `div > p` | Select direct child `p` |
| `input[type="text"]` | Select text input |

#### Important Points
- Returns only the first matching element.
- Returns `null` if no matching element exists.
- Uses CSS selector syntax.
- Very flexible for selecting elements.

---

### querySelectorAll()

#### English Explanation
`querySelectorAll()` selects all elements that match a CSS selector. It returns a static `NodeList`.

#### সহজ বাংলা Explanation
একই CSS selector-এর সব matching element select করতে `querySelectorAll()` ব্যবহার করা হয়।

#### Syntax
```javascript
document.querySelectorAll("CSS Selector");
```

#### HTML
```html
<p class="text">First</p>
<p class="text">Second</p>
<p class="text">Third</p>
```

#### JavaScript
```javascript
const paragraphs = document.querySelectorAll(".text");

console.log(paragraphs);
console.log(paragraphs.length);
```

#### Expected Output
```text
NodeList(3)
3
```

#### `forEach()` Example
```javascript
const paragraphs = document.querySelectorAll(".text");

paragraphs.forEach((paragraph) => {
    console.log(paragraph.innerText);
});
```

#### Expected Output
```text
First
Second
Third
```
#### Important Points
- Returns a `NodeList`.
- It is static.
- Supports `forEach()`.
- Returns an empty `NodeList` if no elements match.

---

### Element Selection Methods Comparison

| Method | Returns | Live / Static | Multiple Elements |
| :--- | :--- | :--- | :--- |
| `getElementById()` | `Element` / `null` | Single element | No |
| `getElementsByClassName()` | `HTMLCollection` | Live | Yes |
| `getElementsByTagName()` | `HTMLCollection` | Live | Yes |
| `querySelector()` | `Element` / `null` | Single element | No |
| `querySelectorAll()` | `NodeList` | Static | Yes |

### Which One Should You Use?
For most modern DOM selection tasks:
- Use `getElementById()` for a unique ID.
- Use `querySelector()` for one element.
- Use `querySelectorAll()` for multiple matching elements.

---

## 03. Reading and Updating Content

### innerText

#### English Explanation
`innerText` gets or sets the rendered text content of an element.

#### সহজ বাংলা Explanation
কোনো HTML element-এর visible text পড়তে বা পরিবর্তন করতে `innerText` ব্যবহার করা হয়।

#### Syntax
```javascript
element.innerText;
element.innerText = "New Text";
```

#### HTML
```html
<h1 id="heading">Hello World</h1>
```

#### JavaScript
```javascript
const heading = document.getElementById("heading");

console.log(heading.innerText);

heading.innerText = "Welcome to JavaScript";
```

#### Expected Output
```text
Hello World
```

**After updating:**
```text
Welcome to JavaScript
```

#### Important Points
- Works with rendered text.
- Hidden text is generally excluded when reading.
- Setting `innerText` replaces the element's existing content.

---

### textContent

#### English Explanation
`textContent` gets or sets the text content of an element and its descendants. It includes text from hidden elements.

#### সহজ বাংলা Explanation
কোনো element-এর ভেতরে থাকা সব text content পড়তে বা পরিবর্তন করতে `textContent` ব্যবহার করা হয়।

#### Syntax
```javascript
element.textContent;
element.textContent = "New Text";
```

#### HTML
```html
<div id="content">
    <p>Hello JavaScript</p>
    <p style="display: none;">Hidden Text</p>
</div>
```

#### JavaScript
```javascript
const content = document.getElementById("content");

console.log(content.textContent);
```

#### Expected Output
```text
Hello JavaScript
Hidden Text
```

#### Important Points
- Includes hidden text.
- Does not return rendered text only.
- Generally faster than `innerText`.
- Does not parse HTML when setting content.

---

### `innerText` vs `textContent`

| `innerText` | `textContent` |
| :--- | :--- |
| Returns rendered text | Returns all descendant text |
| Considers CSS visibility | Does not consider CSS visibility |
| May trigger layout calculations | Generally avoids layout calculations |
| Useful for visible text | Useful for raw text content |

#### Example
```html
<div id="box">
    <p>Visible Text</p>
    <p style="display: none;">Hidden Text</p>
</div>
```

```javascript
const box = document.getElementById("box");

console.log(box.innerText);
console.log(box.textContent);
```

#### Expected Conceptual Output
```text
Visible Text
```

```text
Visible Text
Hidden Text
```

> **Note:** The exact whitespace and line breaks depend on the HTML structure and browser.
---

### value

#### English Explanation
The `value` property gets or sets the current value of form elements such as `input`, `textarea`, and `select`.

#### সহজ বাংলা Explanation
Input field বা form থেকে user যা লিখেছে তা পাওয়ার জন্য `value` ব্যবহার করা হয়।

#### HTML
```html
<input type="text" id="username" value="Sakib">

<button id="btn">Get Value</button>
```

#### JavaScript
```javascript
const input = document.getElementById("username");

console.log(input.value);

input.value = "JavaScript Learner";

console.log(input.value);
```

#### Expected Output
```text
Sakib
JavaScript Learner
```

#### Real-Life Example
```html
<input type="text" id="name" placeholder="Enter your name">

<button id="submit">Submit</button>

<p id="result"></p>
```

```javascript
const nameInput = document.getElementById("name");
const button = document.getElementById("submit");
const result = document.getElementById("result");

button.addEventListener("click", function () {
    result.textContent = nameInput.value;
});
```

#### Expected Behavior
- **User input:** `Sakib`
- **Displayed result:** `Sakib`

#### Important Points
- `value` is commonly used with form controls.
- `innerText` is used for rendered text content.
- `textContent` is used for text content.
- `innerHTML` is used for HTML markup.

---

### Content Properties Comparison

| Property | Main Purpose |
| :--- | :--- |
| `innerText` | Get/set rendered text |
| `textContent` | Get/set text content |
| `innerHTML` | Get/set HTML markup |
| `value` | Get/set form control value |

---

## 04. Working with HTML Attributes

### getAttribute()

#### English Explanation
`getAttribute()` returns the value of a specified HTML attribute.

#### সহজ বাংলা Explanation
কোনো HTML element-এর attribute-এর value বের করতে `getAttribute()` ব্যবহার করা হয়।

#### Syntax
```javascript
element.getAttribute("attributeName");
```

#### HTML
```html
<a id="link" href="[https://example.com](https://example.com)">Visit Website</a>
```

#### JavaScript
```javascript
const link = document.getElementById("link");

console.log(link.getAttribute("href"));
console.log(link.getAttribute("id"));
```

#### Expected Output
```text
[https://example.com](https://example.com)
link
```

#### Important Points
- Returns the attribute value as a string.
- Returns `null` if the attribute does not exist.
- Reads the attribute specified in HTML.

---

### setAttribute()

#### English Explanation
`setAttribute()` adds a new attribute or changes the value of an existing attribute.

#### সহজ বাংলা Explanation
কোনো HTML element-এর attribute তৈরি করতে বা আগের attribute-এর value পরিবর্তন করতে `setAttribute()` ব্যবহার করা হয়।

#### Syntax
```javascript
element.setAttribute("attributeName", "value");
```

#### HTML
```html
<img id="image" src="old-image.jpg" alt="Old Image">
```

#### JavaScript
```javascript
const image = document.getElementById("image");

image.setAttribute("src", "new-image.jpg");

image.setAttribute("alt", "New Image");
```
#### Expected Result
```html
<img id="image" src="new-image.jpg" alt="New Image">
```

#### Adding a New Attribute
```javascript
const heading = document.querySelector("h1");

heading.setAttribute("title", "Main Heading");
```

#### Important Points
- Creates an attribute if it does not exist.
- Updates the attribute if it already exists.
- Attribute values are generally strings.

---

## 05. Working with CSS Classes

### classList

#### English Explanation
`classList` provides methods to add, remove, toggle, and check CSS classes on an HTML element.

#### সহজ বাংলা Explanation
JavaScript দিয়ে কোনো HTML element-এর CSS class manage করার জন্য `classList` ব্যবহার করা হয়।

#### HTML
```html
<div id="box" class="container"></div>
```

#### JavaScript
```javascript
const box = document.getElementById("box");

console.log(box.classList);
```

---

### add()

Adds one or more CSS classes to an element.

#### Syntax
```javascript
element.classList.add("className");
```

#### Example
```html
<div id="box"></div>
```

```javascript
const box = document.getElementById("box");

box.classList.add("active");

console.log(box.className);
```

#### Output
```text
active
```

**Multiple classes:**
```javascript
box.classList.add("active", "highlight", "visible");
```

---

### remove()

Removes one or more CSS classes from an element.

#### Syntax
```javascript
element.classList.remove("className");
```

#### Example
```html
<div id="box" class="active highlight"></div>
```

```javascript
const box = document.getElementById("box");

box.classList.remove("highlight");

console.log(box.className);
```

#### Output
```text
active
```

---

### toggle()

Adds a class if it does not exist, or removes it if it already exists.

#### Syntax
```javascript
element.classList.toggle("className");
```

#### Example
```html
<button id="btn">Toggle</button>

<div id="box">Hello World</div>
```

```css
.active {
    background-color: yellow;
}
```

```javascript
const button = document.getElementById("btn");
const box = document.getElementById("box");

button.addEventListener("click", function () {
    box.classList.toggle("active");
});
```

#### Expected Behavior
- **First click:** Adds `active`.
- **Second click:** Removes `active`.
- **Third click:** Adds `active` again.

---

### contains()

Checks whether an element has a specific class.

#### Syntax
```javascript
element.classList.contains("className");
```

#### Example
```html
<div id="box" class="active"></div>
```

```javascript
const box = document.getElementById("box");

console.log(box.classList.contains("active"));
console.log(box.classList.contains("hidden"));
```

#### Expected Output
```text
true
false
```

---

### `classList` Methods Summary

| Method | Purpose |
| :--- | :--- |
| `add()` | Add class |
| `remove()` | Remove class |
| `toggle()` | Add/remove class |
| `contains()` | Check class |
| `replace()` | Replace one class with another |

#### Real-Life Use Cases
- Dark mode toggle.
- Mobile navigation menu.
- Active navigation link.
- Show/hide content.
- Form validation styling.

---

## 06. Creating and Removing Elements

### createElement()

#### English Explanation
`document.createElement()` creates a new HTML element.

#### সহজ বাংলা Explanation
JavaScript দিয়ে নতুন HTML element তৈরি করতে `createElement()` ব্যবহার করা হয়।

#### Syntax
```javascript
document.createElement("tagName");
```

#### Example
```javascript
const paragraph = document.createElement("p");

paragraph.textContent = "Hello JavaScript";

console.log(paragraph);
```

#### Expected Output
```html
<p>Hello JavaScript</p>
```

> **Important:** Creating an element does not automatically display it on the webpage. You need to insert it into the DOM.

---

### appendChild()

#### English Explanation
`appendChild()` inserts a node as the last child of a parent element.

#### সহজ বাংলা Explanation
নতুন তৈরি করা element-কে কোনো parent element-এর ভেতরে শেষ child হিসেবে যুক্ত করতে `appendChild()` ব্যবহার করা হয়।

#### Syntax
```javascript
parentElement.appendChild(childElement);
```

#### HTML
```html
<div id="container"></div>
```

#### JavaScript
```javascript
const container = document.getElementById("container");

const paragraph = document.createElement("p");

paragraph.textContent = "This is a new paragraph";

container.appendChild(paragraph);
```

#### Expected DOM
```html
<div id="container">
    <p>This is a new paragraph</p>
</div>
```

#### Adding Multiple Elements
**HTML:**
```html
<ul id="list"></ul>
```

**JavaScript:**
```javascript
const list = document.getElementById("list");

const item1 = document.createElement("li");
const item2 = document.createElement("li");

item1.textContent = "HTML";
item2.textContent = "JavaScript";

list.appendChild(item1);
list.appendChild(item2);
```

#### Expected DOM
```html
<ul id="list">
    <li>HTML</li>
    <li>JavaScript</li>
</ul>
```

#### Important Points
- Adds a node at the end.
- Moves an existing node if it is already in another location.
- Returns the appended node.
- Accepts a `Node`, not a plain string.

#### Alternative: `append()`
```javascript
container.append("Hello", paragraph);
```
`append()` can insert strings and multiple nodes, whereas `appendChild()` accepts a single `Node`.

---

### remove()

#### English Explanation
`remove()` removes an element from the DOM.

#### সহজ বাংলা Explanation
কোনো HTML element webpage থেকে সরিয়ে ফেলতে `remove()` ব্যবহার করা হয়।

#### Syntax
```javascript
element.remove();
```

#### HTML
```html
<p id="message">Hello World</p>
```

#### JavaScript
```javascript
const message = document.getElementById("message");

message.remove();
```

#### Expected Result
The paragraph is removed from the webpage.

#### Removing an Element with a Button
**HTML:**
```html
<p id="text">Remove Me</p>

<button id="removeBtn">Remove</button>
```

**JavaScript:**
```javascript
const text = document.getElementById("text");
const removeBtn = document.getElementById("removeBtn");

removeBtn.addEventListener("click", function () {
    text.remove();
});
```

#### Alternative: `removeChild()`
```javascript
const parent = document.getElementById("container");
const child = document.getElementById("child");

parent.removeChild(child);
```

#### Difference: `remove()` vs `removeChild()`

| `remove()` | `removeChild()` |
| :--- | :--- |
| Called on the element itself | Called on the parent |
| No argument needed | Requires the child node |
| Simple syntax | Useful when working through a known parent |
---

## 07. Parent and Child Elements

DOM elements have relationships with each other. Understanding these relationships helps us navigate the DOM Tree.

### Example HTML
```html
<div id="parent">
    <h2 id="heading">Hello DOM</h2>

    <ul id="list">
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
    </ul>
</div>
```

### DOM Structure
```text
div#parent
   |
   ├── h2#heading
   |
   └── ul#list
        |
        ├── li
        ├── li
        └── li
```

---

### `parentElement`

Returns the parent element of the selected element.

```javascript
const heading = document.getElementById("heading");

console.log(heading.parentElement);
```

#### Output
```html
<div id="parent">...</div>
```

---

### `children`

Returns the child elements of an element as a live `HTMLCollection`.

```javascript
const parent = document.getElementById("parent");

console.log(parent.children);
console.log(parent.children.length);
```

#### Output
```text
HTMLCollection(2)
2
```

---

### `firstElementChild`

Returns the first child element.

```javascript
const list = document.getElementById("list");

console.log(list.firstElementChild);
```

#### Output
```html
<li>HTML</li>
```

---

### `lastElementChild`

Returns the last child element.

```javascript
const list = document.getElementById("list");

console.log(list.lastElementChild);
```

#### Output
```html
<li>JavaScript</li>
```

---

### `nextElementSibling`

Returns the next sibling element.

```javascript
const firstItem = document.querySelector("#list li");

console.log(firstItem.nextElementSibling);
```

#### Output
```html
<li>CSS</li>
```

---

### `previousElementSibling`

Returns the previous sibling element.

```javascript
const secondItem = document.querySelectorAll("#list li")[1];

console.log(secondItem.previousElementSibling);
```

#### Output
```html
<li>HTML</li>
```

---

### DOM Navigation Methods Summary

| Property | Purpose |
| :--- | :--- |
| `parentElement` | Get parent element |
| `children` | Get child elements |
| `firstElementChild` | Get first child element |
| `lastElementChild` | Get last child element |
| `nextElementSibling` | Get next sibling element |
| `previousElementSibling` | Get previous sibling element |

### Element vs Node Navigation

| Element Property | Node Property |
| :--- | :--- |
| `parentElement` | `parentNode` |
| `children` | `childNodes` |
| `firstElementChild` | `firstChild` |
| `lastElementChild` | `lastChild` |
| `nextElementSibling` | `nextSibling` |
| `previousElementSibling` | `previousSibling` |

> **Remember:** Node-based properties may return text nodes, including whitespace between HTML elements. Element-based properties return only HTML elements.

---

## 08. HTMLCollection vs NodeList

Both `HTMLCollection` and `NodeList` are collection-like objects used to represent groups of DOM nodes. However, they have important differences.

### `HTMLCollection`

#### English Explanation
`HTMLCollection` is a live collection of HTML elements. When matching elements are added or removed from the DOM, the collection automatically updates.

#### Example
**HTML:**
```html
<div class="box">Box 1</div>
<div class="box">Box 2</div>
```

**JavaScript:**
```javascript
const boxes = document.getElementsByClassName("box");

console.log(boxes.length);

const newBox = document.createElement("div");
newBox.className = "box";

document.body.appendChild(newBox);

console.log(boxes.length);
```

#### Expected Output
```text
2
3
```

The collection updates automatically.

---

### `NodeList`

#### English Explanation
`NodeList` is a collection of nodes. A `NodeList` returned by `querySelectorAll()` is static. It does not automatically update when the DOM changes. However, not every `NodeList` is static. For example, `childNodes` returns a live `NodeList`.

#### Example
**HTML:**
```html
<div class="box">Box 1</div>
<div class="box">Box 2</div>
```

**JavaScript:**
```javascript
const boxes = document.querySelectorAll(".box");

console.log(boxes.length);

const newBox = document.createElement("div");
newBox.className = "box";

document.body.appendChild(newBox);

console.log(boxes.length);
```

#### Expected Output
```text
2
2
```

The `NodeList` returned by `querySelectorAll()` does not update automatically.

---

### `HTMLCollection` vs `NodeList` Comparison

| Feature | `HTMLCollection` | `NodeList` |
| :--- | :--- | :--- |
| **Contains** | HTML Elements | DOM Nodes |
| **Live or Static** | Usually Live | Can be Live or Static |
| `getElementsByClassName()` | Yes | No |
| `getElementsByTagName()` | Yes | No |
| `querySelectorAll()` | No | Yes |
| `childNodes` | No | Yes |
| `children` | Yes | No |
| `forEach()` | Not directly available | Available on modern `NodeList` |
| **Index Access** | Yes | Yes |
| `length` | Yes | Yes |

### Converting `HTMLCollection` into Array
```javascript
const boxes = document.getElementsByClassName("box");

const boxArray = Array.from(boxes);

boxArray.forEach((box) => {
    console.log(box);
});
```

### Converting `NodeList` into Array
```javascript
const boxes = document.querySelectorAll(".box");

const boxArray = [...boxes];

boxArray.forEach((box) => {
    console.log(box);
});
```

> **Interview Tip:**
> **Question:** Is every `NodeList` static?
> **Answer:** No. A `NodeList` can be live or static. The `NodeList` returned by `querySelectorAll()` is static, while `childNodes` returns a live `NodeList`.

---

## 09. Complete DOM Practice Project

### Project: Dynamic To-Do List

#### Project Features
- Add new tasks.
- Display tasks dynamically.
- Remove tasks.
- Use `createElement()`.
- Use `appendChild()`.
- Use `remove()`.
- Read input using `value`.
- Select elements using DOM methods.

#### HTML
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DOM To-Do List</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            padding: 30px;
        }

        .task {
            display: flex;
            gap: 10px;
            margin-top: 10px;
        }

        .delete-btn {
            background-color: crimson;
            color: white;
            border: none;
            padding: 5px 10px;
            cursor: pointer;
        }
    </style>
</head>
<body>

    <h1>My To-Do List</h1>

    <input type="text" id="taskInput" placeholder="Enter a task">

    <button id="addBtn">Add Task</button>

    <ul id="taskList"></ul>

    <script src="script.js"></script>
</body>
</html>
```

#### JavaScript
```javascript
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    const li = document.createElement("li");
    li.classList.add("task");

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    // Remove task
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    // Add elements to DOM
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
});
```

#### How This Project Works

| Code | Purpose |
| :--- | :--- |
| `getElementById()` | Select HTML elements |
| `value` | Get input value |
| `trim()` | Remove extra whitespace |
| `createElement()` | Create new elements |
| `classList.add()` | Add CSS classes |
| `textContent` | Insert safe text |
| `appendChild()` | Insert elements into DOM |
| `addEventListener()` | Handle button clicks |
| `remove()` | Delete a task |
| `value = ""` | Clear the input |

#### Expected Behavior
1. User enters a task.
2. User clicks **Add Task**.
3. A new task appears in the list.
4. User clicks **Delete**.
5. The selected task disappears.
---

## 10. Common DOM Mistakes

| Mistake | Problem | Solution |
| :--- | :--- | :--- |
| Wrong ID | Element returns `null` | Check the HTML ID |
| Wrong selector | Element not selected | Check CSS selector syntax |
| Script runs too early | Element is not available yet | Use `defer` or wait for `DOMContentLoaded` |
| Using `innerHTML` with untrusted input | Security risk | Use `textContent` |
| Using `innerText` for input | Does not get input value | Use `value` |
| Using `querySelector()` for all elements | Only selects first match | Use `querySelectorAll()` |
| Forgetting array-like indexing | Incorrect element access | Use `[index]` |
| Calling `forEach()` on `HTMLCollection` | Method not available | Convert it to an array |
| Forgetting `appendChild()` | New element is not displayed | Insert it into the DOM |
| Using wrong parent | `removeChild()` may fail | Check the parent-child relationship |

### Important: Script Loading
If your JavaScript runs before the HTML elements are parsed, DOM selection may return `null`.

**Recommended:**
```html
<script src="script.js" defer></script>
```

**Another option:**
```javascript
document.addEventListener("DOMContentLoaded", function () {
    const heading = document.getElementById("title");

    console.log(heading);
});
```

---

## 11. Interview Questions

### Beginner Level

**Q1. What is DOM?**
- **Answer:** DOM stands for Document Object Model. It represents an HTML document as a tree of objects that JavaScript can access and manipulate.

**Q2. What is DOM Tree?**
- **Answer:** DOM Tree is a hierarchical structure of HTML elements and other nodes.

**Q3. How can you select an element by ID?**
- **Answer:**
```javascript
document.getElementById("title");
```

**Q4. What is the difference between `querySelector()` and `querySelectorAll()`?**
- **Answer:** `querySelector()` returns the first matching element, while `querySelectorAll()` returns all matching elements in a static `NodeList`.

**Q5. What does `createElement()` do?**
- **Answer:** It creates a new HTML element.

### Intermediate Level

**Q6. What is the difference between `innerText` and `textContent`?**
- **Answer:** `innerText` represents rendered text, while `textContent` includes all descendant text, including hidden text.

**Q7. What is the difference between `innerHTML` and `textContent`?**
- **Answer:** `innerHTML` reads or writes HTML markup, while `textContent` reads or writes plain text.

**Q8. What is `classList`?**
- **Answer:** `classList` provides methods to manage CSS classes on an HTML element.

**Q9. What is the difference between `HTMLCollection` and `NodeList`?**
- **Answer:** `HTMLCollection` is a live collection of elements. `NodeList` can be live or static, depending on the method that returns it.

**Q10. What is the difference between `appendChild()` and `remove()`?**
- **Answer:** `appendChild()` inserts a node into a parent element, while `remove()` removes an element from the DOM.

### Advanced Understanding

**Q11. Does `getElementsByClassName()` return a live collection?**
- **Answer:** Yes, it returns a live `HTMLCollection`.

**Q12. Does `querySelectorAll()` return a live `NodeList`?**
- **Answer:** No, it returns a static `NodeList`.

**Q13. What happens when an element is not found using `getElementById()`?**
- **Answer:** It returns `null`.

**Q14. Why should we avoid inserting untrusted input using `innerHTML`?**
- **Answer:** It can create Cross-Site Scripting (XSS) vulnerabilities.

**Q15. What is the difference between `children` and `childNodes`?**
- **Answer:** `children` returns only child elements, while `childNodes` returns all child nodes, including text and comment nodes.

---

## 12. Practice Problems

Try solving these problems yourself before checking any solution.

### Beginner Practice
1. Select an HTML heading using `getElementById()` and print its text.
2. Select all paragraphs using `getElementsByTagName()`.
3. Select all elements with a class named `box`.
4. Select the first paragraph using `querySelector()`.
5. Select all buttons using `querySelectorAll()`.

### Intermediate Practice
1. Change a heading using `innerText`.
2. Read an input field using `value`.
3. Change an image's `src` using `setAttribute()`.
4. Get an anchor's `href` using `getAttribute()`.
5. Add and remove a CSS class using `classList`.
6. Toggle a `dark-mode` class using `classList.toggle()`.
7. Create a new paragraph using `createElement()`.
8. Add a new list item using `appendChild()`.
9. Remove an HTML element using `remove()`.
10. Find the parent of a selected element.

### Advanced Practice
1. Find the first and last child of a parent element.
2. Find the next and previous sibling of an element.
3. Compare `innerText` and `textContent` using hidden HTML elements.
4. Demonstrate the difference between a live `HTMLCollection` and a static `NodeList`.
5. Build a dynamic list where users can add and remove items.

### Mini Project Challenges

| Project | DOM Concepts |
| :--- | :--- |
| **Counter App** | `innerText`, `addEventListener()` |
| **Color Changer** | `style`, `classList` |
| **To-Do List** | `createElement()`, `appendChild()`, `remove()` |
| **Image Gallery** | `getAttribute()`, `setAttribute()` |
| **Dark Mode** | `classList.toggle()` |
| **Dynamic Student List** | `value`, `createElement()`, `appendChild()` |

---

## 13. Revision Checklist

Before moving to the next phase, make sure you understand these topics:

- [ ] What is DOM?
- [ ] DOM Tree
- [ ] How DOM works
- [ ] `getElementById()`
- [ ] `getElementsByClassName()`
- [ ] `getElementsByTagName()`
- [ ] `querySelector()`
- [ ] `querySelectorAll()`
- [ ] `innerText`
- [ ] `textContent`
- [ ] `innerHTML`
- [ ] `value`
- [ ] `getAttribute()`
- [ ] `setAttribute()`
- [ ] `classList`
- [ ] `add()`
- [ ] `remove()`
- [ ] `toggle()`
- [ ] `contains()`
- [ ] `createElement()`
- [ ] `appendChild()`
- [ ] `remove()`
- [ ] Parent and Child Elements
- [ ] DOM Navigation
- [ ] `HTMLCollection` vs `NodeList`
- [ ] Complete DOM Practice Project

---

<h2 align="center">🎯 Phase 04 Completed!</h2>
<p align="center">
  <b>You can now select, read, update, create, and remove HTML elements using JavaScript.</b>
</p>
<p align="center">
  Keep Practicing • Keep Building • Keep Pushing to GitHub 🚀
</p>

- **Previous Phase:** Phase 03 — JavaScript Strings & ES6+
- **Next Phase:** Phase 05 — DOM Events & Event Handling
- [⬅ Back to JavaScript Mastery](../README.md)

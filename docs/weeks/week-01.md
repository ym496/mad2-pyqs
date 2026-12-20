# Week 1

*Introduction to JS · JS Syntax (Data Types, Variables, Operators, DOM, Coercion, Objects, Arrays) · `let`, `var`, `const` · Hoisting · Closures*

<ExamFilter />

---

## Q1 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Which of the following statements about JavaScript scope is/are correct in the browser?

- **A.** `var` is function-scoped
- **B.** `let` and `const` are block-scoped
- **C.** Variables declared with `let` are hoisted and initialized with `undefined`
- **D.** `const` variables can be declared without initialization
- **E.** Global variables are always attached to window (as a property)

::: details Answer
`A`, `B`
:::

---

## Q2 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Consider the following JavaScript code:

```js
function addItemToCart(item) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
}

function getCartItems() {
    return localStorage.getItem('cart') || [];
}

addItemToCart({ id: 1, name: 'Laptop' }.name);

console.log(getCartItems());
```

The above code is initially loaded in the browser, and then the browser is refreshed two times. What will be the final output printed in the console?

- **A.** `[]`
- **B.** `['Laptop', 'Laptop', 'Laptop']`
- **C.** `[{ id: 1, name: 'Laptop' }]`
- **D.** `[undefined]`

::: details Answer
`B` — `['Laptop', 'Laptop', 'Laptop']`
:::

---

## Q3 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Consider the following JavaScript code snippet:

```js
let x = 2;
function op(x) {
  x *= 3;
  x += 4;
  x -= 1;
}
op();
op();
console.log(x);
```

What is the final value of `x`, logged on the console?

::: details Answer
`2`
:::

---

## Q4 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Consider the below Javascript function:

```js
function outer() {
    let count = 0;
    return function inner() {
        return count++;
    };
}

const c1 = outer();
const c2 = outer();

console.log(c1())
console.log(c1())
console.log(c2())
```

What will be the output of the above program ?

- **A.** `1 2 1`
- **B.** `0 0 0`
- **C.** `1 2 3`
- **D.** `0 1 0`

::: details Answer
`D` — `0 1 0`
:::

---

## Q5 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Consider the following JavaScript code:

```js
function createCounter(start) {
  let count = start;

  return function (step) {
    if (typeof step === "number") {
      count += step;
      return count;
    }

    return (function () {
      let temp = count;

      return function (reset = false) {
        if (reset) {
          count = start;
        } else {
          count++;
        }
        return temp + count;
      };
    })();
  };
}

const counter = createCounter(3);

let a = counter(2);
let d = counter()(true);

a + d;
```

What would be the end result at the end of execution of the code?

- **A.** `5`
- **B.** `13`
- **C.** `8`
- **D.** `11`

::: details Answer
`B` — `13`
:::

---

## Q6 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Consider running the following in Browser console:

```js
console.log(typeof setTimeout)
console.log(typeof document)
```

Which of the following statements are correct?

- **A.** The first line prints `"function"` .
- **B.** The second line prints `"undefined"` .
- **C.** `document.querySelector()` will work in Browser by default because V8 provides the DOM.
- **D.** Different runtimes (browser, Node.js, etc.) can provide different APIs even if they use the same JavaScript engine.

::: details Answer
`A`, `D`
:::

---

## Q7 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Consider the following JavaScript code snippet.

```js
let var1 = 20;
var var2 = 30;
const val = 10;

{
    let var1 = 40;
    console.log(var1 + val);
}

console.log(var1 + val);

{
    var var2 = 50;
    console.log(var2 + val);
}

console.log(var2 + val);
```

What will be the output of the above code on the browsers’ console?

- **A.** `50 50   60   40`
- **B.** `50 50   60   60`
- **C.** `50 30   60 60`
- **D.** `50 30   60   40`

::: details Answer
`C` — `50 30   60 60`
:::

---

## Q8 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Consider the following JavaScript code snippet.

```js
console.log(z);
var a = "alpha";
console.log(a);
let b = "beta";
console.log(b);
d();
console.log(c);
const c = "charlie";
function d(){
  console.log("delta")
}
var z = function(){
  console.log("zeta")
}
```

What will be the output of the above code on the browsers’ console in correct order?

- **A.** `undefined alpha   beta   delta   Reference Error`
- **B.** `zeta undefined   beta   delta   Reference Error`
- **C.** `undefined Reference Error beta   charlie   undefined`
- **D.** `zeta Reference Error   beta   charlie   undefined`

::: details Answer
`A` — `undefined alpha   beta   delta   Reference Error`
:::

---

## Q9 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Consider the following JavaScript code snippet.

```js
let myArr = ["January", "March", "April", "August", "September", "October"]

let modArr = myArr.map((m) => m.slice(2)).
                 filter((m) => m.length < 5).
                 sort();
console.log(modArr[1]);
```

What will be the output of the above code on the browsers’ console?

- **A.** `['gust', 'rch', 'ril']`
- **B.** `['rch', 'ril', 'gust']`
- **C.** `ril`
- **D.** `rch`

::: details Answer
`D` — `rch`
:::

---

## Q10 <Badge type="info" text="Quiz 1 · 15 Nov 2026" />

Consider the following JavaScript code:

```js
function greet(name) {
    return "Hello " + name;
}

var f = greet();
var f = greet;

f = function(name) {
    return "Hi " + name;
};

console.log(greet("Raj"));
console.log(f("Raj"));
```

What will be the output?

- **A.** `Hi Raj Hi Raj`
- **B.** `Hello Raj Hi Raj`
- **C.** `Hello Raj Hello Raj`
- **D.** `Error: Identifier 'f' has already been declared`

::: details Answer
`B` — `Hello Raj Hi Raj`
:::

---

## Q11 <Badge type="info" text="Quiz 1 · 15 Nov 2026" />

A food-delivery application uses JavaScript to process orders, communicate with the server, and organize application data. Match the JavaScript functionality in Column A with the most appropriate use case in Column B.

| Column A — JavaScript Functionality | Column B — Use Case |
| --- | --- |
| **A.** `map()` | **1.** Store a unique collection of coupon codes so that duplicate codes are automatically avoided. |
| **B.** `filter()` | **2.** Convert an order object into a JSON string before sending it to the server. |
| **C.** `Set` | **3.** Create a new array containing only the names of all restaurants from an array of restaurant objects. |
| **D.** `JSON.stringify()` | **4.** Create a new array containing only restaurants that are currently open. |
| **E.** `Promise` / asynchronous operation | **5.** Wait for a server response without blocking other user interactions in the application. |

Choose the correct matching:

- **A.** `A–3, B–4, C–1, D–2, E–5`
- **B.** `A–4, B–3, C–2, D–1, E–5`
- **C.** `A–3, B–1, C–5, D–2, E–4`
- **D.** `A–2, B–4, C–1, D–3, E–5`

::: details Answer
`A` — `A–3, B–4, C–1, D–2, E–5`
:::

---

## Q12 <Badge type="info" text="Quiz 1 · 15 Nov 2026" />

Consider the following JavaScript code.

```js
console.log(a);
console.log(typeof greet);
console.log(typeof hello);

try {
    console.log(b);
} catch (e) {
    console.log(e.name);
}

try {
    console.log(typeof c);
} catch (e) {
    console.log(e.name);
}

var a = 1;
let b = 2;
const c = 3;
function greet() {}
var hello = function () {};
```

Which of the following statements is/are true?

- **A.** `console.log(a)` prints `undefined`
- **B.** `typeof greet` gives `"function"`
- **C.** `typeof hello` gives `"function"`
- **D.** `console.log(b)` prints `undefined`
- **E.** `typeof c` results in `ReferenceError`

::: details Answer
`A`, `B`, `E`
:::

---

## Q13 <Badge type="info" text="Quiz 1 · 15 Nov 2026" />

Consider the following JavaScript code:

```js
let result = "";
for (let i = 1; i <= 2; i++) {
    for (var j = 1; j <= 2; j++) {
        result += i + j;
    }
}
console.log(result, j);
```

What will be logged on to the browser's console for the above code snippet?

- **A.** `2334 2`
- **B.** `2334 3`
- **C.** `11122122 3`
- **D.** `ReferenceError`

::: details Answer
`B` — `2334 3`
:::

---

## Q14 <Badge type="info" text="Quiz 1 · 15 Nov 2026" />

What is the value of `result` after running the following javascript code on the browser?

```js
const students = [
    { name: "Asha", marks: 82, passed: true },
    { name: "Ravi", marks: 45, passed: false },
    { name: "Meera", marks: 67, passed: true },
    { name: "Kabir", marks: 91, passed: false },
    { name: "Nisha", marks: 74, passed: true }
];
const result = students
    .filter(s => s.passed && s.marks < 80)
    .map(s => s.marks);
```

- **A.** `[67, 74]`
- **B.** `67`
- **C.** `["Meera", "Nisha"]`
- **D.** `“Meera”`

::: details Answer
`A` — `[67, 74]`
:::

---

## Q15 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Consider the following HTML:

```html
<button id="btn1" data-action="delete" data-id="42">Delete</button>
```

And JavaScript code:

```js
const btn = document.getElementById('btn1');
const id = btn.dataset.id;
const action = btn.getAttribute('data-action');
```

What are the values of `id` and `action` respectively?

- **A.** `id = 42 (number), action = "delete" (string)`
- **B.** `id = 42 (string), action = "delete" (string)`
- **C.** `id = undefined, action = undefined`
- **D.** `id = 42 (number), action = undefined`

::: details Answer
`B` — `id = 42 (string), action = "delete" (string)`
:::

---

## Q16 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

A developer opens the Node.js REPL and runs the following line:

```js
const heading = document.querySelector("h1")
```

Why does this fail?

- **A.** Node.js cannot execute JavaScript from the terminal.
- **B.** The Node.js runtime does not provide browser DOM APIs like `document`
- **C.** `document.querySelector()` works only after using `setTimeout()`
- **D.** V8 can execute only arithmetic expressions, not DOM code.

::: details Answer
`B` — The Node.js runtime does not provide browser DOM APIs like `document`
:::

---

## Q17 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

Suppose the following HTML exists:

```html
<div class="card" data-price="499">
  <span id="title">Vue Book</span>
</div>
```

Which of the following statements are correct?

- **A.** `document.querySelector(".card").dataset.price` returns `"499"` .
- **B.** `Number(document.querySelector(".card").dataset.price)` converts the value to numeric `499` .
- **C.** `document.getElementById("title").innerText` can read the visible text `"Vue Book"` .
- **D.** `document.querySelectorAll(".card")` returns a single element, not a collection.

::: details Answer
`A`, `B`, `C`
:::

---

## Q18 <Badge type="info" text="End Term · 18 Dec 2025" />

Consider the following JavaScript snippet.

```js
let arr = [1, 2, 3];
let result = arr.map(x => x * 2).filter(x => x > 4);
console.log(result);
```

What will be printed on the browser's console?

- **A.** `[2, 4, 6]`
- **B.** `[6]`
- **C.** `[4, 6]`
- **D.** `[1, 2, 3]`

::: details Answer
`B` — `[6]`
:::

---

## Q19 <Badge type="info" text="End Term · 18 Dec 2025" />

A JavaScript object is created and then assigned to another variable. Modifications are made through both variables. What will be the final state of the original object?

```js
let originalConfig = { apiUrl: 'https://api.example.com', timeout: 5000 };
let configCopy = originalConfig;
configCopy.timeout = 10000;
configCopy = { apiUrl: 'https://api2.example.com', timeout: 3000 };
console.log(originalConfig.timeout);
```

- **A.** `5000`
- **B.** `3000`
- **C.** `10000`
- **D.** `undefined`

::: details Answer
`C` — `10000`
:::

---

## Q20 <Badge type="info" text="End Term · 06 May 2026" />

Consider the below JavaScript program.

```js
let arr = [1, 2, 3];
let sum = arr.reduce((acc, val, idx, array) => acc + val, 0);
console.log(sum);
```

What will be the output of the above program?

- **A.** `0`
- **B.** `3`
- **C.** `6`
- **D.** `9`
- **E.** `12`

::: details Answer
`C` — `6`
:::

---

## Q21 <Badge type="info" text="End Term · 06 May 2026" />

You are building a cricket analytics app. The file `battingStats.js` contains the following exports:

```js
export const strikeRate = (runs, balls) => {
  return (runs / balls) * 100;
};

export const playerName = "Virat Kohli";
```

In another file `app.js`, which of the following import statements will correctly import both `strikeRate` and `playerName` ? (Assume both files are in the same directory)

- **A.** `import strikeRate, playerName from "./battingStats.js";`
- **B.** `import { strikeRate, playerName } from "./battingStats.js";`
- **C.** `import * as stats from "./battingStats.js";`
- **D.** `require("./battingStats.js");`

::: details Answer
`B` — `import { strikeRate, playerName } from "./battingStats.js";`
:::

---

## Q22 <Badge type="info" text="End Term · 06 May 2026" />

What will be the output of the following JavaScript code?

```js
console.log(typeof NaN);
console.log(typeof null);
console.log(NaN == null);
console.log(NaN === null);
```

- **A.** `number, object, false, false`
- **B.** `NaN, null, true, true`
- **C.** `number, object, true, false`
- **D.** `NaN, null, false, false`

::: details Answer
`A` — `number, object, false, false`
:::

---

## Q23 <Badge type="info" text="End Term · 13 Sep 2026" />

Consider the following JavaScript code:

```js
function outerFunc() {
    const val1 = 10;
    var val2 = 20;

    function innerFunc() {
        var val2 = 30;
        console.log(val1)
        console.log(val2)
    }
    innerFunc()
    console.log(val1)
    console.log(val2)
}
outerFunc()
```

What will be output on the browser’s console?

- **A.**
  ```text
  10 20
  10 30
  ```
- **B.**
  ```text
  10 20
  10 20
  ```
- **C.**
  ```text
  10 30
  10 20
  ```
- **D.** `None of these.`

::: details Answer
`C` — `10 30` / `10 20`
:::

---

## Q24 <Badge type="info" text="Quiz 1 · 26 Oct 2025" />

Consider the following JavaScript code:

```js
let employees = [
  { name: "Rahul", age: 28 },
  { name: "Priya", age: 24 },
  { name: "Amit", age: 32 }
];
employees.sort((a, b) => a.age - b.age);
console.log(employees.map(e => e.name).join(" - "));
```

What will be printed on the console?

- **A.** `Rahul - Priya - Amit`
- **B.** `Priya - Rahul - Amit`
- **C.** `Amit - Rahul - Priya`
- **D.** `Priya - Amit - Rahul`

::: details Answer
`B` — `Priya - Rahul - Amit`
:::

---

## Q25 <Badge type="info" text="Quiz 1 · 26 Oct 2025" />

Consider the following JavaScript code snippet.

```js
const users = [
  { name: "Amit", age: 25 },
  { name: "Bhavna", age: 20 },
  { name: "Chirag", age: 30 },
];

const names = users
  .filter((u) => u.age >= 25)
  .map((u) => u.name.toUpperCase())
  .sort();

console.log(JSON.stringify(names));
```

What is logged on the console?

- **A.** `['Amit', 'Chirag']`
- **B.** `['CHIRAG', 'AMIT']`
- **C.** `['AMIT', 'CHIRAG']`
- **D.** `['AMIT', 'Bhavna', 'CHIRAG']`

::: details Answer
`C` — `['AMIT', 'CHIRAG']`
:::

---

## Q26 <Badge type="info" text="Quiz 1 · 26 Oct 2025" />

Consider the following JavaScript code snippet.

```js
let subject = "Dog";

function camera() {
  let subject = "Deer";
  function click() {
    console.log(`clicked picture of ${subject}`);
  }
  subject = "Cat";
  return click;
}

let cameraPicture = camera();
cameraPicture();
```

What is logged to the console?

- **A.** `clicked picture of Dog`
- **B.** `clicked picture of Deer`
- **C.** `clicked picture of Cat`
- **D.** `clicked picture of undefined`

::: details Answer
`C` — `clicked picture of Cat`
:::

---

## Q27 <Badge type="info" text="Quiz 1 · 26 Oct 2025" />

Consider this nested loop written in JavaScript:

```js
let result = "";
for (let i = 0; i < 2; i++) {
  for (var j = 0; j < 2; j++) {
    result += i + j;
  }
}
console.log(result);
```

Which of the following statements is/are true?

- **A.** The output is `"0011"`.
- **B.** The inner loop runs 2 times for each outer loop iteration.
- **C.** The output is `"0123"`
- **D.** The values are concatenated into a **string**, not added as numbers.

::: details Answer
`B, D`
:::

---

## Q28 <Badge type="info" text="Quiz 1 · 26 Oct 2025" />

Consider the following HTML and JavaScript code.

HTML file:

```html
<button id="btn">Click Me</button>

<script>
  const btn = document.getElementById('btn');
  btn.addEventListener('click', () => console.log('A'));
  btn.onclick = () => console.log('B');
  btn.addEventListener('click', () => console.log('C'));
  btn.click();
</script>
```

Among the following console log statements, which ones will be logged when the code executes?

*(Select **all** that apply, irrespective of the order.)*

- **A.** `A`
- **B.** `B`
- **C.** `C`
- **D.** None

::: details Answer
`A, B, C`
:::

---

## Q29 <Badge type="info" text="Quiz 1 · 26 Oct 2025" />

Consider the following JavaScript code snippet:

```js
const products = [
  { name: 'Laptop', price: 1200, category: 'Electronics', inStock: true },
  { name: 'Book', price: 25, category: 'Education', inStock: false },
  { name: 'Phone', price: 800, category: 'Electronics', inStock: true },
  { name: 'Pen', price: 5, category: 'Stationery', inStock: true },
  { name: 'Tablet', price: 600, category: 'Electronics', inStock: false }
];

const result = products
  .filter(item => item.category === 'Electronics' && item.inStock)
  .map(item => ({ ...item, discountedPrice: item.price * 0.9 }))
  .filter(item => item.discountedPrice > 500);

console.log(result.length);
console.log(result[0].name);
```

What will be the output of the above code on the browser's console?

- **A.**
  ```text
  3
  Laptop
  ```
- **B.**
  ```text
  2
  Laptop
  ```
- **C.**
  ```text
  1
  Phone
  ```
- **D.**
  ```text
  2
  Phone
  ```

::: details Answer
`B` — `2` / `Laptop`
:::

---

## Q30 <Badge type="info" text="Quiz 1 · 13 Jul 2025" />

What will be the output of this code?

```js
function createFunctions() {
  var funcs = [];
  for (var i = 0; i < 3; i++) {
    funcs.push(function() {
      return i;
    });
  }
  return funcs;
}

const functions = createFunctions();
console.log(functions[0](), functions[1](), functions[2]());
```

- **A.** `0, 1, 2`
- **B.** `1, 2, 3`
- **C.** `undefined, undefined, undefined`
- **D.** `3, 3, 3`

::: details Answer
`D` — `3, 3, 3`
:::

---

## Q31 <Badge type="info" text="Quiz 1 · 13 Jul 2025" />

Consider the following JavaScript code:

```js
const products = [
  { id: 101, name: "laptop", price: 800 },
  { id: 102, name: "mouse", price: 25 },
  { id: 103, name: "keyboard", price: 60 },
  { id: 104, name: "monitor", price: 300 }
];

const priorities = { "102": 1, "104": 2, "101": 3, "103": 4 };

products
  .filter((product) => product.price > 50)
  .map((product) => {
    return { ...product, priority: priorities[product.id] }
  })
  .sort((a, b) => a.priority - b.priority)
  .forEach((product) => {
    console.log(product.name);
  });
```

What will be the output of the code?

- **A.**
  ```text
  laptop
  keyboard
  monitor
  ```
- **B.**
  ```text
  monitor
  laptop
  keyboard
  ```
- **C.**
  ```text
  mouse
  monitor
  laptop
  keyboard
  ```
- **D.**
  ```text
  laptop
  mouse
  keyboard
  monitor
  ```
- **E.** The code will throw an error

::: details Answer
`B`
:::

---

## Q32 <Badge type="info" text="Quiz 1 · 13 Jul 2025" />

Consider the following JavaScript program:

```js
function createMultiplier(base) {
  let multiplier = base;

  function updateMultiplier(newValue) {
    multiplier = newValue;
    return multiplier;
  }

  function multiply(num) {
    return num * multiplier;
  }

  return {
    update: updateMultiplier,
    calculate: multiply,
    getMultiplier: function() { return multiplier; }
  };
}

const math1 = createMultiplier(3);
const math2 = createMultiplier(5);

console.log(math1.calculate(4));
console.log(math2.calculate(2));
console.log(math1.update(7));
console.log(math1.calculate(4));
console.log(math2.getMultiplier());
console.log(math1.getMultiplier());
```

What will be the output of the above program?

- **A.** `12, 10, 7, 12, 5, 7`
- **B.** `12, 10, 7, 28, 5, 7`
- **C.** `12, 10, 3, 28, 5, 3`
- **D.** `15, 10, 7, 28, 7, 7`
- **E.** `12, 10, 7, 21, 5, 7`

::: details Answer
`B` — `12, 10, 7, 28, 5, 7`
:::

---

## Q33 <Badge type="info" text="Quiz 1 · 23 Feb 2025" />

Consider the below JavaScript program.

```js
let x = 5;
(function () {
  console.log(x);
  let x = 10;
})();
```

What will be the output of the above program?

- **A.** `5`
- **B.** `10`
- **C.** `undefined`
- **D.** `Reference Error`
- **E.** `null`

::: details Answer
`D` — `Reference Error`
:::

---

## Q34 <Badge type="info" text="Quiz 1 · 23 Feb 2025" />

What is the output of this code?

```js
console.log(myVar);
console.log(myFunc());

var myVar = "hello";
function myFunc() {
  return "world";
}
```

- **A.** `hello, world`
- **B.** `undefined, world`
- **C.** `ReferenceError`
- **D.** `undefined, undefined`

::: details Answer
`B` — `undefined, world`
:::

---

## Q35 <Badge type="info" text="Quiz 1 · 23 Feb 2025" />

Which of the following statements is true about the `let`, `const`, and `var` keywords in JavaScript?

- **A.** `var` is block-scoped, while `let` and `const` are function-scoped.
- **B.** `const` variables must always be initialized at the time of declaration.
- **C.** Variables declared with `let` and `const` are hoisted and initialized with `undefined`.
- **D.** `let`, `const`, and `var` have identical scoping rules.

::: details Answer
`B` — `const` variables must always be initialized at the time of declaration.
:::

---

## Q36 <Badge type="info" text="Quiz 1 · 23 Feb 2025" />

Consider the below JavaScript program.

```js
function outer() {
  let count = 0;
  return function inner() {
    return ++count;
  };
}

const counter1 = outer();
const counter2 = outer();

console.log(counter1());
console.log(counter1());
console.log(counter2());
```

What will be the output of the above program?

- **A.** `1 2 3`
- **B.** `1 1 1`
- **C.** `1 2 1`
- **D.** `0 1 0`
- **E.** `0 1 1`

::: details Answer
`C` — `1 2 1`
:::

---

## Q37 <Badge type="info" text="Quiz 1 · 23 Feb 2025" />

Consider the 4 JavaScript code snippets given below.

Code Snippet 1:

```js
let x = 10;
const y;
```

Code Snippet 2:

```js
let { a: b } = undefined;
```

Code Snippet 3:

```js
const arr = [1, 2];
arr = [3, 4];
```

Code Snippet 4:

```js
const a = 10, b = 20;
(() => { return a + b; })();
```

Which of the above JavaScript code snippet(s) will throw an error?

- **A.** 1 and 2
- **B.** 1, 2 and 3
- **C.** 2, 3 and 4
- **D.** All 4

::: details Answer
`B` — 1, 2 and 3
:::

---

## Q38 <Badge type="info" text="Quiz 2 · 16 Mar 2025" />

Consider the below JavaScript program.

```js
function testScope() {
  if (true) {
    var x = 10;
    let y = 20;
  }
  console.log(x);
  console.log(y);
}
testScope();
```

What will be the output of the above program?

- **A.**
  ```text
  10
  undefined
  ```
- **B.**
  ```text
  undefined
  10
  ```
- **C.**
  ```text
  10
  Error
  ```
- **D.** `Error`

::: details Answer
`C` — `10` / `Error`
:::

---

## Q39 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Consider the following JavaScript code.

```js
const library = {
  name: "Central Library",
  books: [
    { title: "Book A", author: "Author A" },
    { title: "Book B", author: "Author B" },
    { title: "Book C", author: "Author C" },
  ],
  location: "IIT Madras",
};

let propertyList = "";
let bookDetails = "";

for (let key in library) {
  if (key === "books") {
    for (let book of library[key]) {
      bookDetails += `${book.title} by ${book.author}, `;
    }
  } else {
    propertyList += key + " ";
  }
}

console.log(propertyList);
console.log(bookDetails);
```

What will be the output of the above code snippet on the console of the browser?

- **A.**
  ```text
  name books location
  Book A by Author A, Book B by Author B, Book C by Author C,
  ```
- **B.**
  ```text
  Central Library IIT Madras
  Book A by Author A, Book B by Author B, Book C by Author C,
  ```
- **C.**
  ```text
  name location
  Book A by Author A, Book B by Author B, Book C by Author C,
  ```
- **D.**
  ```text
  Central IIT
  Book A by Author A, Book B by Author B, Book C by Author C,
  ```

::: details Answer
`C`
:::

---

## Q40 <Badge type="info" text="End Term · 31 Aug 2025" />

What will this JavaScript code output?

```js
function createCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}

const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1());
console.log(counter1());
console.log(counter2());
```

- **A.** `1` / `2` / `3`
- **B.** `1` / `2` / `1`
- **C.** `1` / `1` / `1`
- **D.** `undefined` / `undefined` / `undefined`

::: details Answer
`B` — `1` / `2` / `1`
:::

---

## Q41 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the below JavaScript program.

```js
let arr = [1, 2, 3];
let sum = arr.reduce((acc, val, idx, array) => acc + array[idx + 1], 0);
console.log(sum);
```

What will be the output of the above program?

- **A.** `6`
- **B.** `NaN`
- **C.** `undefined`
- **D.** `0`
- **E.** `NULL`

::: details Answer
`B` — `NaN`
:::

---

## Q42 <Badge type="info" text="End Term · 13 Apr 2025" />

What will be logged to the console when the following JavaScript code runs?

```js
const alpha = [3, 5, 7, 9, 11, 13, 15, 17];
const beta = alpha.map(x => x ** 3);
const gamma = beta.filter(y => (y % 7 === 6) || (y % 5 === 4));
const delta = gamma.slice(0, 3);
console.log(delta);
```

- **A.** `[27, 125, 343, 729, 1331]`
- **B.** `[125, 343, 729]`
- **C.** `[27, 125, 343]`
- **D.** `None of these`

::: details Answer
`B` — `[125, 343, 729]`
:::

---

## Q43 <Badge type="info" text="End Term · 22 Dec 2024" />

Which of the following statements is true about closures in JavaScript?

- **A.** A closure can access variables from its outer function even after the outer function has returned.
- **B.** A closure can be created when a function is defined inside another function.
- **C.** Closures are useful for data encapsulation and controlling access to private data.
- **D.** All of these.

::: details Answer
`D` — All of these.
:::

---

## Q44 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the following Script embedded in an HTML document.

```js
let x = [100, 'x', num => num + 1];

for (const i = 0; i<x.length; i++) {
  console.log(i, x[i], typeof(x[i]))
}
```

Which of the following statement is correct, if the HTML document is rendered using a browser?

- **A.** It will display the indices, values and types of all the items of the array.
- **B.** It will throw error on the console for the very first iteration.
- **C.** It will display the index, value and type of the value for the first item of array and then will throw error for the next value.
- **D.** None of these.

::: details Answer
`C`
:::

---

## Q45 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the following JavaScript code.

```js
function add(x) {
  return function (y) {
    return x + y;
  };
}

const addFive = add(5);
console.log(addFive(10));
```

What will be the output of the code snippet?

- **A.** `5`
- **B.** `10`
- **C.** `15`
- **D.** `20`

::: details Answer
`C` — `15`
:::

---

## Q46 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the below HTML document.

```html
<!DOCTYPE html>
<html>
<body>
  <div>
    <div id="grandparent">GrandParent
      <div id="parent">Parent
        <div id="child"> Child</div>
      </div>
    </div>
  </div>
  <script>
    const grandParent = document.getElementById("grandparent");
    const parent = document.getElementById("parent");
    const child = document.getElementById("child");

    grandParent.addEventListener("click", (e) => {
      console.log("GrandParent");
    }, { capture: true });

    parent.addEventListener("click", (e) => {
      console.log("Parent");
    }, { capture: true });

    child.addEventListener("click", (e) => {
      console.log("Child");
    }, { capture: true });
  </script>
</body>
</html>
```

What will be logged on the console, if the user opens the rendered web page in a browser and clicks the text `"Child"`?

- **A.** `Child` / `Parent` / `GrandParent`
- **B.** `Child`
- **C.** `GrandParent` / `Parent` / `Child`
- **D.** None of these

::: details Answer
`C` — `GrandParent` / `Parent` / `Child`
:::

---

## Q47 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the following Script embedded in an HTML document.

```js
let bsCourses = {
  subject:'MAD II',
  stream:'Programming'
}

let esCourses = bsCourses;
let msCourses = {};

for (let course in bsCourses){
  msCourses[key] = bsCourses[key];
}

esCourses.subject = 'Embedded C'
msCourses.stream = 'Electronics'

console.log(msCourses)
```

What will be the output on console, if the HTML document is rendered using a browser?

- **A.**
  ```js
  {
    subject:'MAD II',
    stream:'Programming'
  }
  ```
- **B.**
  ```js
  {
    subject:'Embedded C',
    stream:'Electronics'
  }
  ```
- **C.**
  ```js
  {
    subject:'MAD II',
    stream:'Electronics'
  }
  ```
- **D.**
  ```js
  {
    subject:'Embedded C',
    stream:'Programming'
  }
  ```

::: details Answer
`C` *(assuming `key` is `course`)*
:::

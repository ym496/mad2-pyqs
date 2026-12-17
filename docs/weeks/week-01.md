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

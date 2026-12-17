# Week 3

*Vue Framework · CDN vs CLI · Vue 2 vs Vue 3 · Implementation*

<ExamFilter />

---

## Q1 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Consider the following Vue application with markup `index.html` and javascript file `app.js`.

`index.html`:

```html
<div id="app">
    <h4>total payable amount is {{totalPayableAmount}}</h4>
</div>
<script src = "app.js"> </script>
```

`app.js`:

```js
const app = new Vue({
  el: '#app',
  data: {
    principal: 0,
    annualInterestRate: 0,
    duration: 0,
    totalPayableAmount: 0,
  },
  computed: {
    simpleInterest() {
      return (this.principal * this.annualInterestRate * this.duration) / 100
    },
  },
})

appData = [
  [2000, 10, 2],
  [3000, 20, 3],
  [5000, 30, 4],
]
let handler = setInterval(() => {
  data = appData.pop()
  app.principal = data[0]
  app.annualInterestRate = data[1]
  app.duration = data[2]
  app.totalPayableAmount += app.simpleInterest
}, 1000)
```

What will be rendered by the browser after 4 seconds?

- **A.** `total payable amount is 6000`
- **B.** `total payable amount is 8200`
- **C.** `total payable amount is 1800`
- **D.** `total payable amount is 7800`

::: details Answer
`B` — `total payable amount is 8200`
:::

---

## Q2 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Which of the following best describes UI State (Ephemeral State) in frontend applications?

- **A.** It includes all data stored permanently in the database and is shared across users
- **B.** It represents the complete system data such as users, products, and transactions
- **C.** It refers to short-lived interface elements like loading indicators or selected tabs
- **D.** It handles complex application logic and long-term session management

::: details Answer
`C` — It refers to short-lived interface elements like loading indicators or selected tabs
:::

---

## Q3 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Which of the following are advantages of component-based frontend frameworks like Vue.js?

- **A.** Code reusability
- **B.** Better maintainability
- **C.** Automatic SQL query optimization
- **D.** Easier UI management

::: details Answer
`A`, `B`, `D`
:::

---

## Q4 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Which of the following Vue directives are correctly matched with their purpose?

- **A.** `v-show → fetching api`
- **B.** `v-for → Iteration over lists`
- **C.** `v-bind → Conditional rendering`
- **D.** `v-model → Event handling only`

::: details Answer
`B` — `v-for → Iteration over lists`
:::

---

## Q5 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Identify the issue in the following Vue.js code:

```html
<div id="app">
  <p>{{ message }}</p>
  <button @click="changeMessage">Click</button>
</div>

<script>
new Vue({
  el: '#app',
  data: {
    message: "Hello"
  },
  methods: {
    changeMessage: () => {
      this.message = "Updated"
    }
  }
})
</script>
```

Why does the `message` value not update correctly when the button is clicked?

- **A.** `v-on` should be used instead of `@click`
- **B.** Arrow functions do not bind their own `this`
- **C.** `data` should be a function in all Vue instances
- **D.** Vue.js does not support external methods

::: details Answer
`B` — Arrow functions do not bind their own `this`
:::

---

## Q6 <Badge type="info" text="Quiz 1 · 15 Nov 2026" />

Consider the following Vue 2 application with markup `index.html` and JavaScript file `app.js`.

`index.html`:

```html
<div id="app">
    <ul>
        <li **Directive**="x in **Data**">
            {{ x.name }}
        </li>
    </ul>
</div>
```

`app.js`:

```js
const tools = [
    { name: 'ChatGPT', category: 'AI Assistant', available: true },
    { name: 'Claude', category: 'AI Assistant', available: false },
    { name: 'Gemini', category: 'AI Assistant', available: true }
]

const app = new Vue({
    el: '#app',

    data: {
        tools: tools
    },

    computed: {
        availableTools() {
            return this.tools.filter(tool => tool.available)
        }
    }
})
```

If the application displays only the names of AI tools that are currently available, which of the following possible values for the `Directive` and `Data` can be used in the above code?

- **A.** Directive: `v-if` Data: `tools`
- **B.** Directive: `v-for` Data: `tools.filter(tool => tool.available)`
- **C.** Directive: `v-for` Data: `availableTools`
- **D.** Directive: `v-if` Data: `availableTools`

::: details Answer
`B`, `C`
:::

---

## Q7 <Badge type="info" text="Quiz 1 · 15 Nov 2026" />

Consider the following Vue.js (version 2) code:

```html
<div id="app">
  <button @click="qty++">Add</button>
  <button @click="price = 20">Change Price</button>
  <p>Total: {{ total }}</p>
  <p>Changes: {{ changes }}</p>
</div>

<script>
new Vue({
  el: "#app",
  data: {
    price: 10,
    qty: 1,
    changes: 0
  },
  computed: {
    total() {
      return this.price * this.qty;
    }
  },
  watch: {
    qty() {
      this.changes++;
    }
  }
});
</script>
```

The user clicks `Add` once, and then clicks `Change Price` once. Which of the following statements is/are true?

- **A.** `total` displays `40`
- **B.** `changes` displays `1`
- **C.** The `qty` watcher runs when `Change Price` is clicked
- **D.** `total` is recomputed when `Change Price` is clicked
- **E.** `this.total()` returns the current total

::: details Answer
`A`, `B`, `D`
:::

---

## Q8 <Badge type="info" text="Quiz 1 · 15 Nov 2026" />

Consider this code for the following sub-questions:

```html
<div id="app">
    <p>Items in cart: {{ itemCount }}</p>
    <p>Cart message: {{ cartMessage }}</p>
</div>

<script>
let app = new Vue({
    el: "#app",

    /* code here */

});

setTimeout(() => {
    app.items.push("Keyboard");
}, 1000);
</script>
```

### Q8.1

Replace `/* code here */` with the following code:

```js
data: {
    items: ["Laptop", "Mouse"],
    cartMessage: "Cart is empty"
},

computed: {
    itemCount() {
        return this.items.length;
    },

    cartMessage() {
        return this.items.length === 0
            ? "Cart is empty"
            : "Items are available";
    }
}
```

What will be displayed after 1 second?

- **A.** `Items in cart: 2 Cart message: Cart is empty`
- **B.** `Items in cart: 3 Cart message: Items are available`
- **C.** `Items in cart: 3 Cart message: Cart is empty`
- **D.** `Items in cart: 2 Cart message: Items are available`

::: details Answer
`C` — `Items in cart: 3 Cart message: Cart is empty`
:::

### Q8.2

Now, instead of the code used in the previous sub-question, replace `/* code here */` with:

```js
data: {
    items: ["Laptop", "Mouse"],
    itemCount: 2,
    cartMessage: "Cart is empty"
},

watch: {
    items: {
        handler(newItems) {
            this.itemCount = newItems.length;
            this.cartMessage = newItems.length > 0
                ? "Items are available"
                : "Cart is empty";
        },
        deep: true
    }
}
```

What will be displayed after 1 second?

- **A.** `Items in cart: 2 Cart message: Cart is empty`
- **B.** `Items in cart: 3 Cart message: Items are available`
- **C.** `Items in cart: 3 Cart message: Cart is empty`
- **D.** `Items in cart: 2 Cart message: Items are available`

::: details Answer
`B` — `Items in cart: 3 Cart message: Items are available`
:::

---

## Q9 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Consider the following HTML `index.html` and JavaScript `app.js` for a Vue application:

File: `index.html`

```html
<div id="app">
  <p v-if="isVisible">Hello</p>
  <p v-show="isVisible">World</p>
  <button @click="toggle">Toggle</button>
</div>
```

File: `app.js`

```js
new Vue({
  el: "#app",
  data: {
    isVisible: false
  },
  methods: {
    toggle() {
      this.isVisible = !this.isVisible;
    }
  }
});
```

Which of the following statements is/are TRUE?

- **A.** On initial page load, neither “Hello” nor “World” is visible in the browser.
- **B.** On initial page load, the element using `v-show` exists in the DOM but is hidden.
- **C.** After clicking the Toggle button once, both “Hello” and “World” become visible.
- **D.** The `v-if` directive hides elements using CSS.
- **E.** The `v-show` directive removes elements from the DOM when the condition is false.

::: details Answer
`A`, `B`, `C`
:::

---

## Q10 <Badge type="info" text="End Term · 18 Dec 2025" />

A developer creates a Vue component using both `v-if` and `v-show` directives on different elements with initially false conditions. Later, the conditions are changed to true. What is the key difference in how these two directives handle the DOM?

- **A.** `v-if` removes the element from DOM when false, `v-show` only changes CSS display property
- **B.** `v-show` removes the element from DOM when false, `v-if` only changes CSS display property
- **C.** Both `v-if` and `v-show` re-mount the element and re-run lifecycle hooks
- **D.** Both directives are identical in their functionality; they just have different naming conventions

::: details Answer
`A`
:::

---

## Q11 <Badge type="info" text="End Term · 18 Dec 2025" />

Consider the Vue application. Based on the above data, answer the given subquestions.

```html
<div id="app">
  <p>{{ expensive }}</p>
  <button @click="calculate">Calculate</button>
</div>

<script>
new Vue({
  el: "#app",
  data: {
    a: 1,
    b: 2,
    time: 0,
  },
  computed: {
    expensive() {
      console.log("computed run");
      let s = 0;
      for (let i = 0; i < 10000000; i++) s += i;
      return s + this.a + this.b;
    },
  },
  methods: {
    calculate() {
      this.time = Date.now();
    },
  },
});
</script>
```

### Q11.1

What happens when the user clicks the calculate button?

- **A.** `expensive()` runs again because the DOM updates
- **B.** `expensive()` does NOT run again because its dependencies did not change
- **C.** Vue recomputes all computed properties on any state change
- **D.** Nothing is displayed

::: details Answer
`B`
:::

### Q11.2

Under which condition will the computed property `expensive()` re-run?

- **A.** When `this.time` changes
- **B.** The user clicks anywhere on the DOM
- **C.** Either `this.a` or `this.b` changes
- **D.** When `Date.now()` changes

::: details Answer
`C`
:::

### Q11.3

What are the benefits of computed caching in Vue?

- **A.** Reduced CPU usage
- **B.** Faster rendering
- **C.** Avoids unnecessary recomputation
- **D.** Makes all computations asynchronous

::: details Answer
`A`, `B`, `C`
:::

---

## Q12 <Badge type="info" text="End Term · 06 May 2026" />

Match the Vue directive in `Directive` with its correct functionality in `Description` using Vue.js.

| Directive | Description |
| --- | --- |
| **1.** `v-if` | **A.** Two-way data binding between input and data |
| **2.** `v-for` | **B.** Conditionally renders elements in the DOM |
| **3.** `v-bind` | **C.** Binds HTML attributes dynamically |
| **4.** `v-model` | **D.** Renders a list of items |

- **A.** `1–A, 2–D, 3–C, 4–B`
- **B.** `1–D, 2–B, 3–C, 4–A`
- **C.** `1–B, 2–C, 3–D, 4–A`
- **D.** `1–B, 2–D, 3–C, 4–A`

::: details Answer
`D` — `1–B, 2–D, 3–C, 4–A`
:::

---

## Q13 <Badge type="info" text="End Term · 06 May 2026" />

Consider the following Vue.js application. Based on the above data, answer the given subquestions.

```html
<div id="app">
  <p>{{ bigNumber }}</p>
  <button @click="calculate">Calculate</button>
</div>

<script>
new Vue({
  el: "#app",
  data: {
    a: 1,
    b: 2,
    time: 0,
  },
  computed: {
    bigNumber() {
      console.log("computed run");
      let s = 0;
      for (let i = 0; i < 10000000; i++) s += i;
      return s + this.a + this.b;
    },
  },
  methods: {
    calculate() {
      this.time = Date.now();
    },
  },
});
</script>
```

### Q13.1

How many times will `"computed run"` be logged in the console during the initial render?

- **A.** `0`
- **B.** `1`
- **C.** Multiple times due to the loop
- **D.** Depends on user interaction

::: details Answer
`B` — `1`
:::

### Q13.2

If the `calculate()` method is modified as follows:

```js
calculate() {
  this.a = this.a + 1;
}
```

What will happen when the button is clicked?

- **A.** `bigNumber()` will not run again
- **B.** `bigNumber()` will run again because a dependency changed
- **C.** Only time will update
- **D.** Vue will throw an error

::: details Answer
`B` — `bigNumber()` will run again because a dependency changed
:::

### Q13.3

Why is `bigNumber()` defined as a computed property instead of a method?

- **A.** Computed properties are always faster than methods
- **B.** Methods cannot access data properties
- **C.** Computed properties are cached based on their dependencies
- **D.** Computed properties run only once

::: details Answer
`C` — Computed properties are cached based on their dependencies
:::

---

## Q14 <Badge type="info" text="End Term · 13 Sep 2026" />

Match each Vue directive with its correct description:

| Directive | Description |
| --- | --- |
| **1.** `v-if` | **A.** Two-way binding between input and data |
| **2.** `v-for` | **B.** Conditionally renders DOM elements |
| **3.** `v-bind` | **C.** Binds HTML attributes dynamically |
| **4.** `v-model` | **D.** Renders a list of items |

- **A.** `1–A, 2–D, 3–C, 4–B`
- **B.** `1–D, 2–B, 3–C, 4–A`
- **C.** `1–B, 2–D, 3–C, 4–A`
- **D.** `1–B, 2–C, 3–D, 4–A`

::: details Answer
`C` — `1–B, 2–D, 3–C, 4–A`
:::

---

## Q15 <Badge type="info" text="End Term · 13 Sep 2026" />

Read the following Vue 2 component code carefully (using the Options API via CDN) and answer the given sub questions.

```html
<div id="app">
  <p>{{ price }}</p>
  <p>{{ discountedPrice }}</p>
</div>

<script>
new Vue({
  el: "#app",
  data: {
    price: 100,
    discount: 10,
    logCount: 0
  },
  computed: {
    discountedPrice() {
      console.log("computing...");
      return this.price - this.discount;
    }
  },
  watch: {
    price(newVal, oldVal) {
      this.logCount++;
      console.log(`${oldVal} -> ${newVal}`);
    }
  }
});
</script>
```

### Q15.1

If `discountedPrice` is accessed three times in a row in the template without price or discount changing in between, how many times does `"computing..."` get logged?

- **A.** `0`
- **B.** `1`
- **C.** `2`
- **D.** `3`

::: details Answer
`B` — `1`
:::

### Q15.2

If `price` is changed twice in two separate updates (100 to 120, then 120 to 150 on a later tick), what is the value of `logCount` afterward?

- **A.** `0`
- **B.** `1`
- **C.** `2`
- **D.** `3`

::: details Answer
`C` — `2`
:::

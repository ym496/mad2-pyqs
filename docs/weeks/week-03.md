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

---

## Q16 <Badge type="info" text="Quiz 1 · 26 Oct 2025" />

Which of the following Vue 2 template syntaxes are valid?

- **A.** <code v-pre>{{ message }}</code> for interpolation
- **B.** `v-bind:title="msg"` for binding attributes
- **C.** `v-on:@click="doSomething"` for click event binding
- **D.** `<input v-model="inputValue"></input>` for two-way binding

::: details Answer
`A, B, D`
:::

---

## Q17 <Badge type="info" text="Quiz 1 · 26 Oct 2025" />

Which of the following statements about Vue 2 templates are correct?

- **A.** `v-if` removes elements from DOM when false
- **B.** `v-show` toggle initiates re-render of the Vue component
- **C.** `v-bind` can bind attributes and class dynamically
- **D.** Vue 2 templates must use double curly braces for all text interpolation

::: details Answer
`A, C`
:::

---

## Q18 <Badge type="info" text="Quiz 1 · 26 Oct 2025" />

Match the following Vue 2 directives in Column A with their correct functionality in Column B:

| Column A | Column B |
| --- | --- |
| 1. `v-bind` | A. Creates two-way data binding between form inputs and Vue data properties |
| 2. `v-model` | B. Conditionally shows or hides elements using CSS `display` property |
| 3. `v-on` | C. Binds HTML attributes or component properties to Vue data expressions |
| 4. `v-show` | D. Attaches event listeners to DOM elements for handling user interactions |
| 5. `v-cloak` | E. Prevents the flash of un-compiled template content before Vue initializes |

- **A.** 1-C, 2-D, 3-A, 4-E, 5-B
- **B.** 1-A, 2-C, 3-B, 4-D, 5-E
- **C.** 1-C, 2-A, 3-D, 4-B, 5-E
- **D.** 1-E, 2-A, 3-D, 4-C, 5-B

::: details Answer
`C` — 1-C, 2-A, 3-D, 4-B, 5-E
:::

---

## Q19 <Badge type="info" text="Quiz 1 · 26 Oct 2025" />

Consider the following HTML, with the correct Vue 2 CDN links included:

```html
<body>
  <div id="app">
    <p>Coffee</p>
    <button @click="orderCoffee">Order</button>
    <p>Total Cost: {{totalCost}}</p>
    <p>Order Count: {{orderCount}}</p>
  </div>
  <script>
    new Vue({
      el: '#app',
      data() {
        return {
          totalCost: '0',
          unitPrice: 25,
          orderCount: 0
        }
      },
      methods: {
        orderCoffee() {
          this.totalCost += this.unitPrice;
          this.orderCount++;
        }
      }
    })
  </script>
</body>
```

What will be displayed for "Total Cost" and "Order Count" when the Order button is clicked three times?

- **A.** `Total Cost: 75, Order Count: 3`
- **B.** `Total Cost: 02525, Order Count: 3`
- **C.** `Total Cost: 252525, Order Count: 3`
- **D.** `Total Cost: 0252525, Order Count: 3`

::: details Answer
`D` — `Total Cost: 0252525, Order Count: 3`
:::

---

## Q20 <Badge type="info" text="Quiz 1 · 26 Oct 2025" />

Consider the following HTML and JavaScript, assume Vue 2 CDN link to be already included.

`index.html`:

```html
<div id="app">
  <p v-for="n in numbers">{{ n }}</p>
</div>
<script src="app.js" />
```

`app.js`:

```js
var app = new Vue({
  el: "#app",
  data: { numbers: [1, 2, 3] },
});

app.data.numbers.push(4);
```

How many `<p>` elements will be rendered?

::: details Answer
`3`
:::

---

## Q21 <Badge type="info" text="Quiz 1 · 13 Jul 2025" />

In Vue 2, what happens when you update a data property?

- **A.** DOM is immediately updated without virtual DOM
- **B.** The page reloads
- **C.** The virtual DOM detects changes and updates efficiently
- **D.** A full component re-renders from scratch

::: details Answer
`C` — The virtual DOM detects changes and updates efficiently
:::

---

## Q22 <Badge type="info" text="Quiz 1 · 13 Jul 2025" />

Consider the following HTML, with the correct Vue 2 CDN links included:

HTML code:

```html
<div id="app">
  <h3>Shopping Cart</h3>
  <p>Items: {{itemCount}}</p>
  <p>Total Cost: ${{totalCost}}</p>
  <button @click="addItem">Add Item ($15)</button>
  <button @click="removeItem">Remove Item</button>
  <p>Status: {{status}}</p>
</div>
```

script:

```js
const app = new Vue({
  el: '#app',
  data() {
    return {
      itemCount: 0,
      itemPrice: 15,
      totalCost: 0
    }
  },
  computed: {
    status() {
      if (this.itemCount === 0) {
        return 'Empty Cart';
      } else if (this.itemCount < 3) {
        return 'Few Items';
      } else {
        return 'Full Cart';
      }
    }
  },
  methods: {
    addItem() {
      this.itemCount++;
      this.totalCost += this.itemPrice;
    },
    removeItem() {
      if (this.itemCount > 0) {
        this.itemCount--;
        this.totalCost -= this.itemPrice;
      }
    }
  }
})
```

If the user clicks the "Add Item" button 3 times, then clicks the "Remove Item" button 1 time, what will be displayed for Items, Total Cost, and Status?

- **A.** `Items: 2, Total Cost: $30, Status: Few Items`
- **B.** `Items: 2, Total Cost: $45, Status: Few Items`
- **C.** `Items: 3, Total Cost: $30, Status: Full Cart`
- **D.** `Items: 2, Total Cost: $30, Status: Full Cart`
- **E.** `Items: 1, Total Cost: $15, Status: Few Items`

::: details Answer
`A` — `Items: 2, Total Cost: $30, Status: Few Items`
:::

---

## Q23 <Badge type="info" text="Quiz 1 · 13 Jul 2025" />

In Vue 2, which of the following will NOT trigger reactivity?

```js
data() {
  return {
    items: [1, 2, 3],
    obj: { a: 1 }
  }
}
```

- **A.** `this.items.push(4)`
- **B.** `this.items[0] = 10`
- **C.** `this.items = [10, 2, 3]`
- **D.** `this.obj.a = 2`

::: details Answer
`B` — `this.items[0] = 10`
:::

---

## Q24 <Badge type="info" text="Quiz 1 · 13 Jul 2025" />

Which computed property implementation is INCORRECT?

- **A.**
  ```js
  computed: {
    fullName() {
      return this.firstName + ' ' + this.lastName;
    }
  }
  ```
- **B.**
  ```js
  computed: {
    fullName: {
      get() { return this.firstName + ' ' + this.lastName; },
      set(value) {
        const names = value.split(' ');
        this.firstName = names[0];
        this.lastName = names[1];
      }
    }
  }
  ```
- **C.**
  ```js
  computed: {
    async fullName() {
      return await this.fetchFullName();
    }
  }
  ```
- **D.**
  ```js
  computed: {
    fullName: function() {
      return this.firstName + ' ' + this.lastName;
    }
  }
  ```

::: details Answer
`C`
:::

---

## Q25 <Badge type="info" text="Quiz 1 · 13 Jul 2025" />

You're building a basic Vue app using **Vue 2 via CDN** to show a user's login form.

You want to:
- Show a welcome message once the user enters a name and clicks "Login".
- Bind the input using `v-model`.

But this code is yet to be tested, you have to test this code and push it to production.

```html
<body>

<div id="app">
  <input v-model="username">
  <button @click="loggedIn = true">Login</button>

  <p v-if="loggedIn">
    Welcome, {{ username }}!
  </p>
</div>

<script>
  new Vue({
    el: '#app',
    data: {
      username: '',
      loggedIn: false
    }
  });
</script>

</body>
</html>
```

### Q25.1

Which line of code should be changed to make this code work properly?

- **A.** `<input v-model="username">` should be replaced with `<input v-bind="username">`
- **B.** `@click="loggedIn = true"` should be replaced with `v-on:click="login()"`
- **C.** `v-if="loggedIn"` should be replaced with `v-show="loggedIn"`
- **D.** The code works correctly; no change is required.

::: details Answer
`D` — The code works correctly; no change is required.
:::

### Q25.2

If you wanted to make this app more maintainable by moving logic to `methods`, which line would you replace?

- **A.** Replace `@click="loggedIn = true"` with `@click="login"` and define a method
- **B.** Replace `<input v-model="username">` with `v-on:input="updateUsername"`
- **C.** Replace `v-if="loggedIn"` with `v-else="loggedIn"`
- **D.** This code is best, no changes required.

::: details Answer
`A` — Replace `@click="loggedIn = true"` with `@click="login"` and define a method
:::

---

## Q26 <Badge type="info" text="Quiz 1 · 13 Jul 2025" />

Consider the following HTML with relevant Vue 2 CDN link attached and answer the given subquestions.

HTML file:

```html
<div id="app">
  <div :class="[baseClass, { highlighted: isHighlighted,
    'btn-primary': isPrimary, 'btn-disabled': !isEnabled }]">
    {{ buttonText }}
  </div>
  <button @click="toggleState">Toggle State</button>
</div>
```

script:

```js
const app = new Vue({
  el: '#app',
  data: {
    buttonText: 'Click Me',
    baseClass: 'btn',
    isHighlighted: false,
    isPrimary: true,
    isEnabled: true
  },
  methods: {
    toggleState() {
      this.isHighlighted = !this.isHighlighted;
      this.isPrimary = !this.isPrimary;
      this.isEnabled = !this.isEnabled;
    }
  }
})
```

### Q26.1

What classes will be applied to the `<div>` initially (before any button clicks)?

- **A.** `btn, highlighted, btn-primary`
- **B.** `btn, btn-primary`
- **C.** `baseClass, btn-primary`
- **D.** `btn, highlighted, btn-primary, btn-disabled`

::: details Answer
`B` — `btn, btn-primary`
:::

### Q26.2

What classes will be applied to the `<div>` after clicking the "Toggle State" button once?

- **A.** `btn, highlighted`
- **B.** `btn, btn-disabled`
- **C.** `btn, highlighted, btn-disabled`
- **D.** `baseClass, highlighted, btn-disabled`

::: details Answer
`C` — `btn, highlighted, btn-disabled`
:::

---

## Q27 <Badge type="info" text="Quiz 1 · 23 Feb 2025" />

Which of the following statements is true regarding `v-if` and `v-show` directives in VueJS?

- **A.** The `v-if` directive adds/removes elements from the DOM, while `v-show` only toggles visibility using CSS.
- **B.** The `v-show` directive adds/removes elements from the DOM, while `v-if` only toggles visibility using CSS.
- **C.** Both the `v-if` and `v-show` directives add/remove elements from the DOM.
- **D.** Both the `v-if` and `v-show` directives toggle visibility using CSS.

::: details Answer
`A`
:::

---

## Q28 <Badge type="info" text="Quiz 1 · 23 Feb 2025" />

Consider the below VueJS application.

```html
<div id="app">
  <p>{{ counter }}</p>
  <button @click="updateCounter">Click Me</button>
</div>

<script>
new Vue({
  el: '#app',
  data: {
    counter: 1,
  },
  methods: {
    updateCounter() {
      this.counter *= 2;
    },
  },
});
</script>
```

What will the `<p>` tag display when the button with the text "Click Me" is clicked three times?

- **A.** `1`
- **B.** `4`
- **C.** `8`
- **D.** `16`

::: details Answer
`C` — `8`
:::

---

## Q29 <Badge type="info" text="Quiz 1 · 23 Feb 2025" />

Consider the following HTML with relevant Vue CDN link attached.

```html
<div id="app">
  <div :class="{ active: isActive, 'text-danger': hasError }">
    {{ message }}
  </div>
</div>

<script>
  new Vue({
    el: '#app',
    data: {
      message: 'Hello!',
      isActive: true,
      hasError: false
    }
  })
</script>
```

Given the Vue.js application above, which classes will be applied to the `div` containing the message?

- **A.** Only `'active'`
- **B.** `'text-danger'` and `'active'`
- **C.** No classes
- **D.** Only `'text-danger'`

::: details Answer
`A` — Only `'active'`
:::

---

## Q30 <Badge type="info" text="Quiz 1 · 23 Feb 2025" />

Consider the following Vue2 app and the index file given below.

`index.html`:

```html
<body>
  <div id="app">
    <h4>{{ state }}</h4>
  </div>
  <script
    src="https://cdn.jsdelivr.net/npm/vue@2.7.16/dist/vue.js">
  </script>
  <script src="./script.js"></script>
</body>
</html>
```

`script.js`:

```js
const app = new Vue({
  el: '#app',
  data: {
    terminal: ['3','2','1'],
    curr_status: ["arrived", "departed", "delayed"]
  },
  computed: {
    state: () => {
      return `The flight 103 has ${this.curr_status[1]} from terminal ${this.terminal[2]}.`
    }
  }
})
```

What will be the output on the browser?

- **A.** `The flight 103 has departed from terminal 1.`
- **B.** `The flight 103 has arrived from terminal 2.`
- **C.** `The flight 103 has delayed from terminal 3.`
- **D.** `The flight 103 has from terminal.`
- **E.** `ReferenceError`

::: details Answer
`E` — `ReferenceError`
:::

---

## Q31 <Badge type="info" text="Quiz 1 · 23 Feb 2025" />

Consider the following HTML with relevant Vue CDN link attached.

```html
<div id="app1">
  {{ messageA }}
</div>
<div id="app2">
  {{ messageB }}
</div>

<script>
const vm1 = new Vue({
  el: '#app1',
  data: {
    messageA: 'Hello from App 1'
  }
})

const vm2 = new Vue({
  el: '#app2',
  data: {
    messageB: 'Hello from App 2'
  }
})

vm1.messageA = 'Updated App 1';
</script>
```

After the code execution above, what will be displayed on the page?

- **A.** `"Updated App 1"` and `"Hello from App 2"`
- **B.** `"Hello from App 1"` and `"Hello from App 2"`
- **C.** `"Updated App 1"` and blank second div
- **D.** Both divs will be blank

::: details Answer
`A` — `"Updated App 1"` and `"Hello from App 2"`
:::

---

## Q32 <Badge type="info" text="Quiz 1 · 23 Feb 2025" />

Consider the following HTML with relevant Vue CDN attached.

```html
<div id="app">
  <input v-model.number="price" type="number">
  <input v-model.number="quantity" type="number">
  <p>Total: {{ total }}</p>
  <p>Last Updated By: {{ lastUpdatedBy }}</p>
</div>

<script>
new Vue({
  el: '#app',
  data: {
    price: 10,
    quantity: 1,
    total: 10,
    lastUpdatedBy: 'initial'
  },
  watch: {
    price: {
      handler(newVal) {
        this.total = newVal * this.quantity;
        this.lastUpdatedBy = 'price';
      }
    },
    quantity: {
      handler(newVal) {
        this.total = this.price * newVal;
        this.lastUpdatedBy = 'quantity';
      }
    }
  }
})
</script>
```

If the user changes the `price` to `20` and then immediately changes the `quantity` to `2`, what will be the final values of `total` and `lastUpdatedBy`?

- **A.** `total: 20, lastUpdatedBy: "price"`
- **B.** `total: 40, lastUpdatedBy: "quantity"`
- **C.** `total: 20, lastUpdatedBy: "quantity"`
- **D.** `total: 40, lastUpdatedBy: "price"`

::: details Answer
`B` — `total: 40, lastUpdatedBy: "quantity"`
:::

---

## Q33 <Badge type="info" text="Quiz 2 · 16 Mar 2025" />

In Vue.js reactivity system, when is a computed property re-evaluated?

- **A.** On every component render
- **B.** When one of its reactive dependencies changes
- **C.** At fixed time intervals
- **D.** Only when explicitly called

::: details Answer
`B` — When one of its reactive dependencies changes
:::

---

## Q34 <Badge type="info" text="Quiz 2 · 16 Mar 2025" />

If a user clicks rapidly twice (within 500ms), what will the `likes` count be?

```html
<div id="app">
  <button @click="addLike">Like</button>
  <div>{{likes}}</div>
</div>
<script>
  new Vue({
    el: '#app',
    data: () => ({
      likes: 0,
      lastClick: 0
    }),
    methods: {
      addLike() {
        if (Date.now() - this.lastClick < 500) {
          this.likes += 2;
        } else {
          this.likes += 1;
        }
        this.lastClick = Date.now();
      }
    }
  })
</script>
```

- **A.** `1`
- **B.** `2`
- **C.** `3`
- **D.** `4`

::: details Answer
`C` — `3`
:::

---

## Q35 <Badge type="info" text="Quiz 2 · 01 Dec 2024" />

Consider the below Vue component.

```html
<template>
  <div>
    <p>{{ message }}</p>
    <button @click="updateMessage">Change Message</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      message: 'Hello'
    };
  },
  methods: {
    updateMessage() {
      this.message = this.message === 'Hello' ? 'World' : 'Hello';
    }
  }
};
</script>
```

What will be displayed in the `<p>` element, after the button with text "Change Message" is clicked?

- **A.** `Empty`
- **B.** `Error`
- **C.** `undefined`
- **D.** `World`
- **E.** `Hello`

::: details Answer
`D` — `World`
:::

---

## Q36 <Badge type="info" text="Quiz 2 · 01 Dec 2024" />

Which of the following is/are the use cases of watchers in Vue.js?

- **A.** To watch a reactive property and perform actions when it changes.
- **B.** To cache values based on reactive dependencies.
- **C.** To perform side effects when a specific data property changes.
- **D.** To create reactive data within the component.

::: details Answer
`A, C`
:::

---

## Q37 <Badge type="info" text="Quiz 2 · 01 Dec 2024" />

Which of the following statement(s) accurately describe the relationship between system state and application state?

- **A.** System state often includes user-specific data that changes frequently.
- **B.** Application state can depend on system state, but not the other way around.
- **C.** System state is more general and global, while application state is user-specific.
- **D.** Changes in system state often require a complete page reload to take effect.

::: details Answer
`B, C`
:::

---

## Q38 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Consider the following HTML snippet that uses Vue 2 using CDN in the `script.js` file

Filename: `index.html`

```html
<div id="app">
  <p>Counter: {{ counter }}</p>
  <p>Computed Value: {{ computedValue }}</p>
</div>
```

Filename: `script.js`

```js
new Vue({
  el: "#app",
  data: {
    counter: 0,
  },
  computed: {
    computedValue() {
      return this.counter * 2;
    },
  },
  watch: {
    counter(newVal, oldVal) {
      console.log(`Counter changed from ${oldVal} to ${newVal}`);
    },
  },
  mounted() {
    setInterval(() => {
      this.counter++;
    }, 1000);
  },
});
```

What will be displayed in the console?

- **A.** `Counter changed from 0 to 2, Counter changed from 2 to 4, Counter changed from 4 to 6, …`
- **B.** `Counter changed from 0 to 1, Counter changed from 1 to 2, Counter changed from 2 to 3, ...`
- **C.** `Counter changed from 1 to 3, Counter changed from 3 to 6, Counter changed from 6 to 12, ...`
- **D.** `error message`

::: details Answer
`B`
:::

---

## Q39 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Consider the below Vue class binding and select the most appropriate option(s).

```html
<div v-bind:class="[isClassA ? classA : '', classB]"></div>
```

- **A.** The classes, namely `"classA"` and `"classB"` will always be applied to the `div` element.
- **B.** The class, namely `"classB"` will always be applied to the `div` element.
- **C.** The class, namely `"classA"` will only be applied to the `div` element, if the variable `"isClassA"` evaluates to `true`.
- **D.** The class, namely `"classB"` will only be applied to the `div` element, if no variable with name `"isClassA"` exists.

::: details Answer
`B, C`
:::

---

## Q40 <Badge type="info" text="End Term · 31 Aug 2025" />

What does "reactivity" mean in the context of frontend frameworks like Vue.js?

- **A.** The component will reload when data changes
- **B.** All function calls become asynchronous
- **C.** It disables direct access to state
- **D.** The DOM updates automatically when the underlying reactive data changes

::: details Answer
`D` — The DOM updates automatically when the underlying reactive data changes
:::

---

## Q41 <Badge type="info" text="End Term · 31 Aug 2025" />

Consider this HTML and Vue setup:

`index.html`:

```html
<div id="app1">{{ message }}</div>
<div id="app2">{{ message }}</div>
<script src="app.js" />
```

`app.js`:

```js
new Vue({
  el: '#app1',
  data: { message: 'Hello from App 1' }
});

new Vue({
  el: '#app2',
  data: { message: 'Hello from App 2' }
});
```

What will be rendered on the browser?

- **A.** App 1 only shows data
- **B.** Both show `"Hello from App 2"`
- **C.** Both show `"Hello from App 1"`
- **D.** Each renders its own message independently

::: details Answer
`D` — Each renders its own message independently
:::

---

## Q42 <Badge type="info" text="End Term · 31 Aug 2025" />

Consider the below Vue class binding and select the most appropriate option(s):

```html
<div v-bind:class="{ active: isActive, 'text-bold': hasBoldText, disabled: !isEnabled }"></div>
```

- **A.** The class `"active"` will only be applied to the `div` element if the variable `"isActive"` evaluates to `true`.
- **B.** The class `"disabled"` will be applied to the `div` element when the variable `"isEnabled"` evaluates to `false`.
- **C.** The class `"text-bold"` will always be applied to the `div` element regardless of the `"hasBoldText"` variable value.
- **D.** All three classes (`"active"`, `"text-bold"`, `"disabled"`) will always be applied to the `div` element.
- **E.** If `"isEnabled"` is `undefined`, the `"disabled"` class will not be applied to the `div` element.
- **F.** The class `"text-bold"` will only be applied if the variable `"hasBoldText"` exists and evaluates to a truthy value.

::: details Answer
`A, B, F`
:::

---

## Q43 <Badge type="info" text="End Term · 31 Aug 2025" />

Given the following component setup, answer the given subquestions.

Scenario:
1. The component is loaded.
2. User clicks "Mark Complete" for the task named Build Project.
3. User clicks "Show Completed" button again.

Component: `Task.vue`

```html
<template>
  <div>
    <button @click="toggleShowCompleted">
      {{ showCompleted ? 'Hide' : 'Show' }} Completed
    </button>

    <ul>
      <li v-for="task in filteredTasks" :key="task.id">
        <span>{{ task.name }} - {{ task.status }}</span>
        <button @click="markComplete(task.id)">Mark Complete</button>
      </li>
    </ul>

    <p>Total Completed: {{ completedCount }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      showCompleted: false,
      tasks: [
        { id: 1, name: 'Learn Vue', status: 'incomplete' },
        { id: 2, name: 'Build Project', status: 'incomplete' },
        { id: 3, name: 'Test App', status: 'complete' }
      ]
    };
  },
  computed: {
    filteredTasks() {
      if (this.showCompleted) return this.tasks;
      return this.tasks.filter(function (task) {
        return task.status !== 'complete';
      });
    },
    completedCount() {
      return this.tasks.reduce(function (acc, task) {
        return acc + (task.status === 'complete' ? 1 : 0);
      }, 0);
    }
  },
  methods: {
    markComplete(id) {
      const task = this.tasks.find(function (t) {
        return t.id === id;
      });
      if (task && task.status === 'incomplete') {
        task.status = 'complete';
      }
    },
    toggleShowCompleted() {
      this.showCompleted = !this.showCompleted;
    }
  }
};
</script>
```

### Q43.1

After step 2 (Mark Complete is clicked on Build Project), what tasks are shown?

- **A.** Learn Vue
- **B.** Learn Vue, Build Project, Test App
- **C.** Test App only
- **D.** None

::: details Answer
`A` — Learn Vue
:::

### Q43.2

After step 3 (Show Completed is clicked), how many completed tasks are reported in the UI?

- **A.** `1`
- **B.** `2`
- **C.** `3`
- **D.** `0`

::: details Answer
`B` — `2`
:::

### Q43.3

Which of the following are true about this component's behavior?

- **A.** The `filteredTasks` logic won't work properly if we used arrow functions for the `filter` method.
- **B.** Using non-arrow functions in computed properties allows correct `this` access to Vue instance.
- **C.** `filteredTasks` and `completedCount` will both update reactively when a task's status is changed.
- **D.** The `@click="markComplete(task.id)"` usage correctly preserves reactivity.

::: details Answer
`C, D`
:::

---

## Q44 <Badge type="info" text="End Term · 31 Aug 2025" />

Consider this Vue.js component code:

```js
const TodoApp = {
  template: `
    <div>
      <input v-model="newTodo" @keyup.enter="addTodo" />
      <ul>
        <li v-for="todo in todos" :key="todo.id">{{ todo.text }}</li>
      </ul>
    </div>
  `,
  data() {
    return {
      newTodo: '',
      todos: []
    }
  },
  methods: {
    addTodo() {
      if (this.newTodo) {
        this.todos.push({ id: Date.now(), text: this.newTodo });
        this.newTodo = '';
      }
    }
  }
}
```

What happens when a user types `"Learn Vue"` into the input field and presses Enter?

*Note: The `@keyup.enter` directive calls `addTodo()` when the Enter key is pressed.*

- **A.** An error occurs because the `todos` array is empty
- **B.** The input is cleared, and `Learn Vue` appears in the list
- **C.** Only the input is cleared, no todo is added
- **D.** The page refreshes

::: details Answer
`B` — The input is cleared, and `Learn Vue` appears in the list
:::

---

## Q45 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the following Vue apps in `script.js` and the `index.html` file. What will be rendered on the browser?

`script.js`

```js
const app1 = new Vue({
  el: '#app1',
  data: {
    value1: "VueJS",
    value2: "Frontend"
  }
})
const app2 = new Vue({
  el: '#app2',
  data: {
    value3: "JavaScript"
  }
})
```

`index.html`

```html
<div id="app2">
  {{value1}}
  <div id="app1">
    {{value2}}
  </div>
  {{value3}}
</div>
<script src="./script.js"></script>
```

- **A.** `Frontend`
- **B.** `VueJSFrontend`
- **C.** `VueJSJavaScript`
- **D.** `FrontendJavaScript`

::: details Answer
`D` — `FrontendJavaScript`
:::

---

## Q46 <Badge type="info" text="End Term · 13 Apr 2025" />

Which of the following is/are the correct usage of `v-for` directive in VueJS?

- **A.** `item in array`
- **B.** `(item, index) of array`
- **C.** `(item, index) as array`
- **D.** `(item, index) in array`
- **E.** `Item of array`

::: details Answer
`A, D`
:::

---

## Q47 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the below Vue app.

```js
new Vue({
  el: '#app',
  data: {
    user: {
      name: 'Abhi',
      age: 30
    }
  },
  watch: {
    user: {
      handler(newValue, oldValue) {
        console.log('User object changed:', newValue);
      },
      deep: true
    }
  }
});
```

What will happen if the following code is executed?

`app.user.name = "Dev"`

- **A.** The watcher will not be triggered because `"name"` is a nested property of `"user"` object.
- **B.** The watcher will be triggered and log `"User object changed: { name: 'Dev', age: 30 }"`. *(Note: paper option text wrote `'Bob'`)*
- **C.** The watcher will be triggered, but it will only log the new `"name"` value, i.e., `"Dev"`, and not the entire `user` object.
- **D.** The watcher will throw an error because deep watching is not supported on nested objects.

::: details Answer
`B`
:::

---

## Q48 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the below Vue component.

```html
<template>
  <div>
    <p v-if="isVisible">This paragraph is visible</p>
    <p v-else>This paragraph is hidden</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isVisible: true
    };
  }
};
</script>
```

What will happen when `"this.isVisible = false"` is executed?

- **A.** The paragraph with the text `"This paragraph is visible"` will be displayed.
- **B.** The paragraph with the text `"This paragraph is hidden"` will be displayed.
- **C.** Both paragraphs will be displayed because of the `v-if` and `v-else` bindings.
- **D.** No change will happen since `v-if` and `v-else` do not update the DOM.

::: details Answer
`B`
:::

---

## Q49 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the following two HTML documents and the Vue app created in `script.js` file and select the correct option(s).

`index1.html`

```html
<body>
  <div id="app">
    <h1 v-if="result">Hello am I visible?</h1>
  </div>
  <script src="./script.js"></script>
</body>
```

`index2.html`

```html
<body>
  <div id="app">
    <h1 v-show="final">Hello am I visible?</h1>
  </div>
  <script src="./script.js"></script>
</body>
```

`script.js`

```js
var app = new Vue({
  el: '#app',
  data: {
    result: false,
    final: false
  }
})
```

- **A.** When the directive `v-if` is falsy, it removes the entire element from the DOM.
- **B.** The raw HTML created with `index1.html` and `index2.html` will be exactly the same when the values of both `"result"` and `"final"` are set to `true`.
- **C.** The raw HTML created with `index1.html` and `index2.html` will be exactly the same for the current state of data.
- **D.** When the directive `v-show` is falsy, it removes the entire element from the DOM.

::: details Answer
`A, B`
:::

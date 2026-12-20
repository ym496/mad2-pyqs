# Week 4

*Components · Data in Components · Data sharing within Components · Slots · Props · Lifecycle hooks with components · Promise · `async`/`await`*

<ExamFilter />

---

## Q1 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Consider the following Vue app with html and javascript file given below:

File: `index.html`

```html
<div id="app">
  <my-comp>
    <h3>Exploring Vue Js</h3>

    <slot v-slot:last>
      <h3>Learning App Dev 2</h3>
    </slot>
  </my-comp>
</div>
```

File: `script.js`

```js
const MyComp = {
  name: 'my-comp',
  props: ['tech'],
  template: `
    <div class="container">
      <slot name="complete">
        <h3>Learned DBMS</h3>
      </slot>

      <slot>
        Exploring Frontend
      </slot>

      <slot name="last"></slot>
    </div>
  `
};

const app = new Vue({
  el: '#app',
  components: {
    MyComp
  }
});
```

What will be rendered on the browser for the code setup given above ?

- **A.** Rendered output:
  ```text
  Learned DBMS
  Exploring Backend
  ```
- **B.** Rendered output:
  ```text
  Learned DBMS
  Exploring Vue Js
  This is Last Course
  ```
- **C.** Rendered output:
  ```text
  Learned DBMS
  Exploring Vue Js
  ```
- **D.** `None of these.`

::: details Answer
`C` — `Learned DBMS` / `Exploring Vue Js`
:::

---

## Q2 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Consider the following HTML and Vue component code carefully and answer the sub-questions below.

File: `index.html`

```html
<div id="app">
  <p id="text">{{ message }}</p>
</div>
```

File: `script.js`

```js
new Vue({
  el: "#app",
  data: {
    message: "Start"
  },
  beforeMount() {
    this.message = this.message + " A";
    console.log("beforeMount message:", this.message);
  },
  mounted() {
    const el = document.getElementById("text");
    if (el) {
      el.innerText = el.innerText + " DOM";
      console.log("DOM text after manipulation:", el.innerText);
    }
  }
});
```

### Q2.1

When the `beforeMount()` lifecycle hook is invoked, which of the following statements becomes TRUE?

- **A.** The `<p id="text">` element exists in the DOM but still contains <code v-pre>{{ message }}</code>
- **B.** The DOM content already reflects the updated value `"Start A"`
- **C.** The `mounted()` hook has already executed
- **D.** The DOM does not exist at all

::: details Answer
`A` — The `<p id="text">` element exists in the DOM but still contains <code v-pre>{{ message }}</code>
:::

### Q2.2

What will be the final text content displayed in the browser inside the `<p>` element after the component is fully mounted and all statements in the `mounted()` hook have executed?

- **A.** `Start A`
- **B.** `Start A B`
- **C.** `Start A B DOM`
- **D.** `Start A DOM`

::: details Answer
`D` — `Start A DOM`
:::

---

## Q3 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

A child component is initially visible using `v-if="show"` . The parent first updates a prop passed to the child, and then sets `show = false` . After the child has already mounted once, which sequence can occur in the child after initial render?

- **A.** `beforeUpdate` -> `updated` -> `beforeDestroy` -> `destroyed`
- **B.** `beforeDestroy` -> `destroyed` -> `beforeUpdate` -> `updated`
- **C.** `created` -> `mounted` -> `beforeUpdate` -> `destroyed`
- **D.** `updated` -> `beforeCreate` -> `destroyed` -> `mounted`

::: details Answer
`A` — `beforeUpdate` -> `updated` -> `beforeDestroy` -> `destroyed`
:::

---

## Q4 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Given the following parent-child setup in Vue 2:

```html
<child-box :message="parentMsg" @reply="handleReply"></child-box>
```

and inside the child:

```js
this.$emit('reply', 'ok')
```

Which statements are correct?

- **A.** `message` flows from parent to child through props.
- **B.** `reply` is a custom event sent from child to parent.
- **C.** The child should directly change `message` to update the parent source of truth.
- **D.** If `parentMsg` changes in the parent, the child can receive the updated prop value.

::: details Answer
`A`, `B`, `D`
:::

---

## Q5 <Badge type="info" text="Quiz 1 · 15 Nov 2026" />

Read the following Vue 2 component code carefully (using the Options API via CDN) and answer the sub-questions below:

```html
<div id="app">
    <p>Total Fees: {{ totalFees }}</p>
    <course-card
        v-for="course in courses"
        :key="course.id"
        :course="course"
        :tax="5"
        @enroll="handleEnroll"
    ></course-card>
</div>

<script>
Vue.component("course-card", {
    props: {
        course: { type: Object, required: true },
        tax: { type: Number, default: 0 }
    },
    template: `
        <div class="course">
            <h4>{{ course.title }}</h4>
            <p>Fee: {{ payable }}</p>
            <button @click="onEnrollClick">Enroll</button>
        </div>
    `,
    computed: {
        payable() {
            return this.course.fee + this.tax;
        }
    },
    methods: {
        onEnrollClick() {
            this.$emit("enroll", {
                id: this.course.id,
                fee: this.payable
            });
        }
    }
});

new Vue({
    el: "#app",
    data: {
        totalFees: 0,
        courses: [
            { id: 1, title: "Python", fee: 80 },
            { id: 2, title: "Java", fee: 150 }
        ]
    },
    methods: {
        handleEnroll(payload) {
            this.totalFees += payload.fee;
        }
    }
});
</script>
```

### Q5.1

Which of the following statements is/are true for the given code?

- **A.** `handleEnroll` receives `{ id: 1, fee: 85 }` when “Python” is enrolled
- **B.** Running `this.tax = 0` inside `onEnrollClick` logs a “mutating a prop” warning in dev mode
- **C.** Running `this.course.fee = 100` inside `onEnrollClick` logs a “mutating a prop” warning in dev mode
- **D.** Removing `:tax="5"` from `<course-card>` makes payable equal to `course.fee`
- **E.** `this.$emit("enroll", ...)` directly updates `totalFees` in the parent

::: details Answer
`A`, `B`, `D`
:::

### Q5.2

The user clicks `Enroll` once for Python and once for Java. What is the value of `totalFees` in the parent?

- **A.** `85`
- **B.** `155`
- **C.** `230`
- **D.** `240`

::: details Answer
`D` — `240`
:::

---

## Q6 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

Consider the following code snippet.

```js
const response = {
  meta: () =>
    Promise.resolve([
      { id: 1, score: 20 },
      { id: 2, score: 40 },
    ]),
  json: () =>
    Promise.resolve([
      { name: "Alpha", score: 40 },
      { name: "Beta", score: 30 },
      { name: "Charlie", score: 50 },
      { name: "Delta" }, // no score
    ]),
};

fetchData();

function fetchData() {
  Promise.resolve(response)
    .then((res) => res.json())
    .then((data) => {
      const total = data
        .map((p) => parseInt(p.score) || 0)
        .filter((score) => score >= 40)
        .reduce((acc, score) => acc + score, 0);
      console.log("Total Score:", total);
    });
}
```

What will be logged to the console?

- **A.** `Total Score: 80`
- **B.** `Total Score: 90`
- **C.** `Total Score: 120`
- **D.** `Total Score: NaN`

::: details Answer
`B` — `Total Score: 90`
:::

---

## Q7 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

Consider the following Vue 2 component defined using the CDN version:

Filename: `index.html`

```html
<div id="app">
  <p>{{ message }}</p>
</div>
```

Filename: `app.js`

```js
new Vue({
    el: '#app',
    data() {
      return {
        message: 'Initial'
      };
    },
    created() {
      console.log('Created Hook');
      this.message = 'Created Hook Called';
      this.fetchData();
    },
    mounted() {
      console.log('Mounted Hook');
    },
    methods: {
      async fetchData() {
        const res = await new Promise(resolve => {
          setTimeout(() => resolve('Data Loaded'), 1000);
        });
        this.message = res;
        console.log('Data updated after fetch');
      }
    }
});
```

What will be the sequence of console logs and final content shown on the web page after 1 second?

- **A.**
  Console:
  ```text
  Mounted Hook

  Created Hook
  Data updated after fetch
  ```
  Page: `Initial`
- **B.**
  Console:
  ```text
  Created Hook
  Mounted Hook
  Data updated after fetch
  ```
  Page: `Data Loaded`
- **C.**
  Console:
  ```text
  Created Hook
  Data updated after fetch
  Mounted Hook
  ```
  Page: `Data Loaded`
- **D.**
  Console:
  ```text
  Mounted Hook
  Data updated after fetch
  Created Hook
  ```
  Page: `Created Hook Called`

::: details Answer
`B` — Console: `Created Hook`, `Mounted Hook`, `Data updated after fetch` · Page: `Data Loaded`
:::

---

## Q8 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

Consider the following JavaScript program:

```js
const promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('The cat sleeps');
  }, 2000);
});

promise1
  .then((result) => {
    console.log(result);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve('Rain falls gently');
      }, 1000);
    });
  })
  .then((result) => {
    console.log(result);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve('Books gather dust');
      }, 1500);
    });
  })
  .then((result) => {
    console.log(result);
    throw new Error('Coffee grows cold');
  })
  .then((result) => {
    console.log('Stars shine bright');
  })
  .catch((error) => {
    console.log("Caught:", error.message);
  });
```

What will be the output of the above program when executed?

- **A.**
  ```text
  The cat sleeps
  Rain falls gently
  Books gather dust
  Stars shine bright
  ```
- **B.**
  ```text
  The cat sleeps
  Rain falls gently
  Books gather dust
  Caught: Coffee grows cold
  ```
- **C.**
  ```text
  The cat sleeps
  Rain falls gently
  Caught: Coffee grows cold
  ```
- **D.** The program will crash without showing any output
- **E.**
  ```text
  The cat sleeps
  Rain falls gently
  Books gather dust
  Caught: Coffee grows cold
  Stars shine bright
  ```

::: details Answer
`B`
:::

---

## Q9 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

Consider the following Vue application with markup `index.html` and JavaScript file `app.js`.

Filename: `index.html`

```html
<div id="app"></div>
<script src="app.js"></script>
```

Filename: `app.js`

```js
new Vue({
    el: '#app',
    template: `<div>
                  Phase: {{phase}}<br>
                  Counter: {{counter}}<br>
                  Items: {{items.length}}
               </div>`,
    data: {
        phase: "",
        counter: 0,
        items: []
    },
    beforeCreate() {
        this.phase += "Init-"
        this.counter += 5
        this.items.push("A")
    },
    created() {
        this.phase += "Ready-"
        this.counter += 3
        this.items.push("B")
    },
    beforeMount() {
        this.phase += "Prep-"
        this.counter -= 2
        this.items.push("C")
    },
    mounted() {
        this.phase += "Live"
        this.counter *= 2
        this.items.push("D")
    },
})
```

What will be displayed in the browser when the application loads?

- **A.**
  ```text
  Phase: Init-Ready-Prep-Live
  Counter: 12
  Items: 4
  ```
- **B.**
  ```text
  Phase: Ready-Prep-Live
  Counter: 2
  Items: 3
  ```
- **C.**
  ```text
  Phase: Prep-Live
  Counter: -4
  Items: 2
  ```
- **D.**
  ```text
  Phase: Live
  Counter: 0
  Items: 1
  ```
- **E.**
  ```text
  Phase: Ready-Prep-Live
  Counter: 12
  Items: 3
  ```

::: details Answer
`B` — `Phase: Ready-Prep-Live` / `Counter: 2` / `Items: 3`
:::

---

## Q10 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

Consider the following Vue application with markup `index.html` and JavaScript file `app.js`.

Filename: `index.html`

```html
<div id="app">
    <data-panel>
        <template #sidebar>
            <span>Navigation Menu</span>
        </template>
        <template #actions>
            <button>Save Changes</button>
            <button>Cancel</button>
        </template>
        <template #default>
            <h3>Main Dashboard</h3>
            <p>Welcome to the control panel</p>
        </template>
        <template #footer>
            <small>Last updated: Today</small>
        </template>
        <div>Extra content outside templates</div>
    </data-panel>
</div>
```

Filename: `app.js`

```js
Vue.component("data-panel", {
    template: `<div class="panel">
                    <header>
                        <slot name="sidebar"></slot>
                    </header>
                    <main>
                        <slot></slot>
                    </main>
                    <section>
                        <slot name="actions"></slot>
                    </section>
                    <footer>
                        <slot name="summary"></slot>
                    </footer>
               </div>`,
})
const app = new Vue({
    el: "#app",
})
```

What will be the visual output displayed in the browser?

- **A.**
  ```text
  Navigation Menu

  Main Dashboard
  Welcome to the control panel
  Extra content outside templates

  Save Changes Cancel

  Last updated: Today
  ```
- **B.**
  ```text
  Navigation Menu

  Main Dashboard
  Welcome to the control panel
  Extra content outside templates

  Save Changes Cancel
  ```
- **C.**
  ```text
  Navigation Menu

  Extra content outside templates

  Save Changes Cancel
  ```
- **D.**
  ```text
  Navigation Menu

  Main Dashboard
  Welcome to the control panel

  Save Changes Cancel
  Last updated: Today
  ```

::: details Answer
`B`
:::

---

## Q11 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

You are given the following HTML and JavaScript code that uses Vue 2 via CDN along with Vue Router. Read the code carefully and answer the given subquestions.

`index.html`:

```html
<div id="app">
    <router-link to="/home">Home</router-link>
    <router-link to="/about">About</router-link>
    <router-view></router-view>
</div>
```

`app.js`:

```js
const Home = {
  template: `
    <div>
      <h2>Home Page</h2>
      <p v-if="loading">Loading data...</p>
      <p v-show="!loading">{{ message }}</p>
      <button @click="fetchData">Fetch</button>
    </div>
  `,
  data() {
    return {
      message: '',
      loading: false
    };
  },
  methods: {
    async fetchData() {
      this.loading = true;
      await this.simulateApiCall().then((res) => {
        this.message = res;
        this.loading = false;
      });
    },
    simulateApiCall() {
      return new Promise((resolve) => {
        setTimeout(() => resolve("Fetched Data from API!"), 1000);
      });
    }
  }
};

const About = {
  template: '<div><h2>About Page</h2></div>'
};

const router = new VueRouter({
  routes: [
    { path: '/home', component: Home },
    { path: '/about', component: About }
  ]
});

new Vue({
  el: '#app',
  router
});
```

### Q11.1

What will be the output when the `"Fetch"` button is clicked on the `/home` route?

- **A.** The page immediately shows `"Fetched Data from API!"` with no delay.
- **B.** The message `"Loading data..."` is shown for ~1 second, then replaced with `"Fetched Data from API!"`.
- **C.** Both `"Loading data..."` and `"Fetched Data from API!"` appear together.
- **D.** Nothing happens because `v-show` and `v-if` cannot work together.

::: details Answer
`B` — The message `"Loading data..."` is shown for ~1 second, then replaced with `"Fetched Data from API!"`.
:::

### Q11.2

Suppose the button is clicked multiple times quickly, the message area flickers unexpectedly. How can you improve the code to ensure proper async behavior and prevent overlapping fetches?

- **A.** Add `v-else` after `v-if` instead of `v-show`.
- **B.** Replace `await this.simulateApiCall().then(...);` with `const res = await this.simulateApiCall(); this.message = res;`
- **C.** Add a check to disable the button while loading; `<button @click="fetchData" :disabled="loading">Fetch</button>`
- **D.** Use `v-html` instead of `v-show` for message rendering.

::: details Answer
`C` — Add a check to disable the button while loading; `<button @click="fetchData" :disabled="loading">Fetch</button>`
:::

---

## Q12 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Consider the following JavaScript code:

```js
function task(value) {
  return new Promise((resolve, reject) => {
    if (value > 5) {
      resolve(value + 2);
    } else {
      reject(value - 2);
    }
  });
}

async function execute() {
  try {
    const a = await task(7);
    const b = await task(a - 4);
    return a + b;
  } catch (err) {
    return err;
  }
}

execute().then(result => console.log(result));
```

What will be printed to the console?

- **A.** `12`
- **B.** `10`
- **C.** `5`
- **D.** `3`

::: details Answer
`D` — `3`
:::

---

## Q13 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

In Vue 2 (CDN), which of the following correctly describes the timing of the `beforeDestroy` and `destroyed` lifecycle hooks?

- **A.** `beforeDestroy` runs after the component has been removed from the DOM, while `destroyed` runs before destruction.
- **B.** `beforeDestroy` runs just before the component is torn down and removed from the DOM, while `destroyed` runs after the component is fully destroyed.
- **C.** `beforeDestroy` runs when the component is first mounted, while `destroyed` runs before the component is removed.
- **D.** both hooks run only after the component is destroyed.

::: details Answer
`B`
:::

---

## Q14 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Consider the following Vue application:

File: `Index.html`

```html
<div id="app">
  <child-comp (Code1)></child-comp>
  <p>{{ message }}</p>
</div>
```

File: `app.js`

```js
Vue.component("child-comp", {
  template: `<button @click="send">Click</button>`,
  methods: {
    send() {
      (Code2)
    }
  }
});

new Vue({
  el: "#app",
  data: {
    message: "Waiting..."
  },
  methods: {
    updateMessage(msg) {
      this.message = msg;
    }
  }
});
```

The application consists of a parent component and a child component. When the button inside the child component is clicked, the parent’s message should update and display `"Hello"` in the browser. Two important lines are missing and marked as `(Code1)` and `(Code2)`. Which of the following options correctly completes the code?

- **A.**
  `(Code1)` `@message="updateMessage('Hello')"`
  `(Code2)` `this.$emit("message")`
- **B.**
  `(Code1)` `@message="updateMessage"`
  `(Code2)` `this.$emit("message", "Hello")`
- **C.**
  `(Code1)` `:message="updateMessage"`
  `(Code2)` `this.emit("message", "Hello")`
- **D.**
  `(Code1)` `@updateMessage="message"`
  `(Code2)` `this.$emit("updateMessage")`

::: details Answer
`A`, `B`
:::

---

## Q15 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

What is the correct output order for the following code?

```js
console.log("A")
setTimeout(() => console.log("B"), 0)
Promise.resolve().then(() => console.log("C"))
console.log("D")
```

- **A.** `A B C D`
- **B.** `C A D B`
- **C.** `A D C B`
- **D.** `A D B C`

::: details Answer
`C` — `A D C B`
:::

---

## Q16 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

Consider the following JavaScript code snippet?

```js
async function fetchData() {
  console.log("1");
  const result = await new Promise((resolve) => {
    setTimeout(() => resolve("done"), 1000);
    console.log("2");
  });

  console.log("3:", result);
}

fetchData();
console.log("4");
```

What will be the output of above code on the browser’s console?

- **A.** `1 → 2 → 3: done → 4`
- **B.** `1 → 4 → 2 → 3: done`
- **C.** `1 → 2 → 4 → 3: done`
- **D.** `1 → 2 → 4 (3 never prints due to unresolved promise)`

::: details Answer
`C` — `1 → 2 → 4 → 3: done`
:::

---

## Q17 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

A Vue 2 component does the following:
- loads initial task data from an API,
- starts a timer after the component appears on the page,
- clears that timer before the component is removed.

Which hook choices are appropriate?

- **A.** `created()` for loading initial data.
- **B.** `mounted()` for starting DOM-related work or timers.
- **C.** `beforeDestroy()` for cleanup.
- **D.** `destroyed()` for declaring reactive `data` .

::: details Answer
`A`, `B`, `C`
:::

---

## Q18 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

Read the following component carefully.

```html
<template>
  <div>
    <p>{{ message }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      message: ""
    };
  },
  beforeCreate() {
    console.log("A:", this.message);
  },
  created() {
    console.log("B:", this.message);
    this.message = "Hello from Vue!";
  },
  mounted() {
    console.log("C:", document.querySelector("p").textContent);
  }
};
</script>
```

What will be logged in the console when this component first loads?

- **A.** `A: "" → B: Hello from Vue! → C: Hello from Vue!`
- **B.** `A: undefined → B: Hello from Vue! → C: Hello from Vue!`
- **C.** `A: undefined → B: "" → C: Hello from Vue!`
- **D.** `A: undefined → B: undefined → C: Hello from Vue!`
- **E.** `A: "" → B: "" → C: Hello from Vue!`

::: details Answer
`C` — `A: undefined → B: "" → C: Hello from Vue!`
:::

---

## Q19 <Badge type="info" text="End Term · 18 Dec 2025" />

Considering the following code snippet, which statements are true about components in Vue?

```js
childComponent.$emit('update', 5)
```

- **A.** Parent can listen with `@update`
- **B.** Parent receives payload via `$event`
- **C.** Child can directly modify parent state
- **D.** `$emit` triggers a DOM event

::: details Answer
`A`, `B`
:::

---

## Q20 <Badge type="info" text="End Term · 18 Dec 2025" />

Consider the following JavaScript code snippet.

```js
Promise.resolve(1)
  .then(v => { throw v + 1 })
  .catch(e => e * 2)
  .then(console.log)
```

What will be printed on the console?

- **A.** `2`
- **B.** `4`
- **C.** `Undefined`
- **D.** `Error`

::: details Answer
`B` — `4`
:::

---

## Q21 <Badge type="info" text="End Term · 18 Dec 2025" />

Consider the following JavaScript code.

```js
const p = Promise.resolve(1)
  .then(v => { console.log("A", v); return v + 1; })
  .then(v => { console.log("B", v); throw "err"; })
  .catch(e => { console.log("C", e); return 10; })
  .then(v => console.log("D", v));

console.log("END");
```

What will be the output?

- **A.**
  ```text
  END
  A 1
  B 2
  C err
  D 10
  ```
- **B.**
  ```text
  A 1
  B 2
  END
  C err
  D 10
  ```
- **C.**
  ```text
  END
  A 1
  C err
  D 10
  ```
- **D.**
  ```text
  END
  A 1
  B 2
  C err
  ```

::: details Answer
`A`
:::

---

## Q22 <Badge type="info" text="End Term · 18 Dec 2025" />

A Promise chain is created as follows. The first Promise resolves with a string, which is then processed through multiple `.then()` handlers. What will be logged to the console?

```js
const processString = (str) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(str.toUpperCase()), 100);
  });
};

Promise.resolve('hello')
  .then(processString)
  .then(result => result + ' WORLD')
  .then(console.log)
  .catch(err => console.log('Error:', err));
```

- **A.** `hello`
- **B.** `hello WORLD`
- **C.** `HELLO WORLD`
- **D.** `An error will be thrown`

::: details Answer
`C` — `HELLO WORLD`
:::

---

## Q23 <Badge type="info" text="End Term · 06 May 2026" />

Consider the below JavaScript program.

```js
const promise = new Promise((resolve, reject) => {
  resolve('Success!');
  reject('Error!');
});
promise.then(console.log).catch(console.log);
```

What will be the output of the above program?

- **A.** `Success!`
- **B.** `Error!`
- **C.** `Success! Error!`
- **D.** `Error! Success!`

::: details Answer
`A` — `Success!`
:::

---

## Q24 <Badge type="info" text="End Term · 06 May 2026" />

Consider the following JavaScript program:

```js
const CAPACITY = 75;
const TOTAL_PEOPLE = 213;

function allocatePeople() {
  return new Promise((resolve, reject) => {
    let slots = [0, 0, 0];
    let remaining = TOTAL_PEOPLE;

    for (let i = 0; i < slots.length; i++) {
      if (remaining >= CAPACITY) {
        slots[i] = CAPACITY;
        remaining -= CAPACITY;
      } else {
        slots[i] = remaining;
        remaining = 0;
      }
    }

    reject(slots);
  });
}

async function startAllocation() {
  try {
    const result = await allocatePeople();
    console.log("Passed " + JSON.stringify(result));
  } catch (error) {
    console.log("Failed " + JSON.stringify(error));
  }
}

startAllocation();
```

What will be printed in the console when the above code is executed?

- **A.** `Passed [75,75,63]`
- **B.** `Failed [0,0,0]`
- **C.** `Failed [75,75,63]`
- **D.** `Passed [0,0,0]`

::: details Answer
`C` — `Failed [75,75,63]`
:::

---

## Q25 <Badge type="info" text="End Term · 06 May 2026" />

Consider the following Vue application with markup `index.html` and JavaScript file `app.js`.

File: `index.html`

```html
<div id="app"></div>
<script src="script.js"></script>
```

File: `script.js`

```js
new Vue({
    el: '#app',
    template: `<div>
                  Status: {{status}}<br>
                  Value: {{value}}
               </div>`,
    data: {
        status: "Initial",
        value: 10,
    },
    beforeCreate() {
        this.status = this.status + " -> Created"
        this.value = this.value + 5
    },
    beforeMount() {
        this.status = this.status + " -> Ready"
        this.value = this.value - 2
    },
    created() {
        this.status = this.status + " -> Mounted"
        this.value = this.value * 2
    },
    mounted() {
        this.status = this.status + " -> Done"
        this.value = this.value / 2
    },
})
```

Suppose the application is running on `http://127.0.0.1:8080`. What will be rendered by the browser?

- **A.** `Status: Initial -> Created -> Ready -> Mounted -> Done Value: 13`
- **B.** `Status: Initial -> Ready -> Mounted -> Done Value: 8`
- **C.** `Status: Initial -> Created -> Mounted -> Ready -> Done Value: 14`
- **D.** `Status: Initial -> Mounted -> Ready -> Done Value: 9`

::: details Answer
`D` — `Status: Initial -> Mounted -> Ready -> Done Value: 9`
:::

---

## Q26 <Badge type="info" text="End Term · 06 May 2026" />

Prerna and Swathy are using a web application built with Vue.js for the BS Degree program. When the page loads, the sidebar content appears instantly. However, when they click on an Assignments link, the main content takes noticeable time to load. A simplified version of the component is shown below:

```js
export default {
  data() {
    return {
      assignments: []
    }
  },
  created() {
    fetch("/api/assignments")
      .then(res => res.json())
      .then(data => {
        this.assignments = data;
      });
  }
}
```

Which of the following statements correctly explain why the Assignments page takes time to load?

- **A.** The sidebar is likely part of a parent component and is already rendered before the API call
- **B.** The Assignments component waits for the API response before displaying data
- **C.** Vue blocks rendering of all components until API calls complete
- **D.** The delay is caused because data is fetched asynchronously after the component is created

::: details Answer
`A`, `B`, `D`
:::

---

## Q27 <Badge type="info" text="End Term · 13 Sep 2026" />

Consider the following JavaScript code:

```js
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
Promise.resolve().then(() => {
  console.log("5");
  setTimeout(() => console.log("6"), 0);
});
```

What is the order of console output?

- **A.** `1, 4, 3, 5, 2, 6`
- **B.** `1, 4, 3, 5, 6, 2`
- **C.** `1, 3, 4, 5, 2, 6`
- **D.** `1, 4, 2, 3, 5, 6`

::: details Answer
`A` — `1, 4, 3, 5, 2, 6`
:::

---

## Q28 <Badge type="info" text="End Term · 13 Sep 2026" />

Consider the following JavaScript code. Based on the above data, answer the given subquestions.

```js
function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data Received")
    }, 1000)
  })
}

async function display() {
  console.log("Start")

  const result = await fetchData()

  console.log(result)
  console.log("End")
}

display()
```

### Q28.1

What will be the output order?

- **A.** `Start End Data Received`
- **B.** `Data Received Start End`
- **C.** `Start Data Received End`
- **D.** `End Start Data Received`

::: details Answer
`C` — `Start Data Received End`
:::

### Q28.2

Which of the following statements are correct?

- **A.** `await` pauses the execution of the `display()` function until the Promise resolves.
- **B.** `fetchData()` immediately returns the resolved string `"Data Received"`.
- **C.** `async` functions cannot return a `Promise` .
- **D.** Removing `await` would cause `result` to store a `Promise` object instead of the resolved value.

::: details Answer
`A`, `D`
:::

---

## Q29 <Badge type="info" text="Quiz 1 · 26 Oct 2025" />

Read the Vue.js code and answer the given subquestions. The parent binds an input with `v-model` and passes the value as a prop to a child component; the child contains a named slot that shows the message in uppercase.

```html
<div id="app">
  <p>{{ message }}</p>
  <input v-model="message" />
  <child-component :title="message">
    <template slot="header">
      <h3>{{ message.toUpperCase() }}</h3>
    </template>
  </child-component>
</div>

<script>
Vue.component('child-component', {
  props: ['title'],
  template: `
    <div>
      <h2>{{ title }}</h2>
      <slot name="header"></slot>
      <p>Child Content</p>
    </div>
  `
});

new Vue({
  el: '#app',
  data: {
    message: 'Hello Vue'
  }
});
</script>
```

### Q29.1

If the user types `"hi"` into the input box, what happens on the page, choose the closest to correct?

- **A.** Only `<p>` updates to `"hi"`, but `<h2>` remains `"Hello Vue"`.
- **B.** Both `<p>` and `<h2>` update and display `"hi"`.
- **C.** Only `<h3>` changes to `"HI"`, but `<p>` and `<h2>` remain unchanged.
- **D.** Nothing updates at all.

::: details Answer
`B` — Both `<p>` and `<h2>` update and display `"hi"`.
:::

### Q29.2

Which Vue.js features are shown in the code?

- **A.** Two-way data binding using `v-model`.
- **B.** Use of a named `slot` inside a child component.
- **C.** Passing values from parent to child using `props`.
- **D.** Use of lifecycle hooks.

::: details Answer
`A, B, C`
:::

---

## Q30 <Badge type="info" text="Quiz 1 · 13 Jul 2025" />

Consider the following Vue.js (Vue 2) code to answer the following question:

```html
<div id="app">
  <my-counter :start="5"></my-counter>
</div>

<script>
Vue.component('my-counter', {
  props: ['start'],
  data: function () {
    return {
      count: this.start
    };
  },
  template: `
    <div>
      <p>{{ count }}</p>
      <button @click="increment">Increment</button>
    </div>
  `,
  methods: {
    increment() {
      this.count++;
    }
  }
});

new Vue({
  el: '#app',
  data: { start: 10 }
});
</script>
```

What will be displayed when the page loads, and what happens when you click the button?

- **A.** The counter starts at `10`, and increments by `1` on each button click.
- **B.** The counter starts at `5`, and increments by `1` on each button click.
- **C.** Nothing is rendered because the Vue component template is invalid when using Vue via CDN.
- **D.** Vue throws a warning about compiling templates in the browser and fails to bind the component.

::: details Answer
`B` — The counter starts at `5`, and increments by `1` on each button click.
:::

---

## Q31 <Badge type="info" text="Quiz 1 · 23 Feb 2025" />

Consider the following Vue App and the HTML document given below.

`index.html`:

```html
<body>
  <div id="app">
    <my-comp>
      <h3>Exploring Vue JS</h3>
      <template v-slot:ongoing>
        <h3>Learning App Dev 2</h3>
      </template>
    </my-comp>
  </div>
  <script src="./script.js"></script>
</body>
```

`script.js`:

```js
const MyComp = {
  name: 'my-comp',
  props: ['tech'],
  template : `<div class="container">
    <slot name="complete"><h3>Learned DBMS</h3></slot>
    <slot name="ongoing"></slot>
    <slot>Exploring Frontend</slot>
  </div>`
}

const app = new Vue({
  el: '#app',
  components: {
    MyComp
  }
})
```

What will be rendered on the browser for code setup given above?

- **A.** `Learning App Dev 2` `Exploring Vue JS`
- **B.** `Learning App Dev 2` `Exploring Frontend`
- **C.** `Learned DBMS` `Learning App Dev 2` `Exploring Frontend`
- **D.** `Learned DBMS` `Learning App Dev 2` `Exploring Vue JS`

::: details Answer
`D` — `Learned DBMS` `Learning App Dev 2` `Exploring Vue JS`
:::

---

## Q32 <Badge type="info" text="Quiz 2 · 16 Mar 2025" />

What is the correct way to implement two-way data binding in a custom component in Vue.js 2?

- **A.** Use `v-bind` directly with a prop
- **B.** Create a computed property with getter and setter
- **C.** Use `v-model` with corresponding prop and emit
- **D.** Modify the prop value directly in the child component

::: details Answer
`C` — Use `v-model` with corresponding prop and emit
:::

---

## Q33 <Badge type="info" text="Quiz 2 · 16 Mar 2025" />

Consider the below JavaScript program.

```js
let count = 0;

async function increment() {
  const incrementCount = () => {
    return new Promise(resolve => {
      setTimeout(() => {
        count++;
        resolve(count);
      }, 100);
    });
  };

  const results = await Promise.all([incrementCount(), incrementCount(), incrementCount()]);
  console.log(results);
}

increment();
console.log("Start");
```

What will be the output of the above program?

- **A.**
  ```text
  [1, 1, 1]
  Start
  ```
- **B.**
  ```text
  Start
  [1, 1, 1]
  ```
- **C.**
  ```text
  [1, 2, 3]
  Start
  ```
- **D.**
  ```text
  Start
  [1, 2, 3]
  ```

::: details Answer
`D` — `Start` / `[1, 2, 3]`
:::

---

## Q34 <Badge type="info" text="Quiz 2 · 16 Mar 2025" />

In the Vue application above, what will be the initial rendered message?

```html
<div id="app">
  <async-component ref="child"></async-component>
  <button @click="updateParent">Update Parent</button>
</div>

<script>
  Vue.component('async-component', {
    template: '<div>{{message}}</div>',
    data() {
      return {
        message: 'Initial'
      }
    },
    mounted() {
      setTimeout(() => {
        this.message = 'Updated in child'
      }, 0)
    }
  })

  new Vue({
    el: '#app',
    mounted() {
      this.$refs.child.message = 'Updated in parent'
    },
    methods: {
      updateParent() {
        this.$refs.child.message = 'Button clicked'
      }
    }
  })
</script>
```

- **A.** `"Initial"`
- **B.** `"Updated in parent"`
- **C.** `"Updated in child"`
- **D.** `"Button clicked"`

::: details Answer
`C` — `"Updated in child"`
:::

---

## Q35 <Badge type="info" text="Quiz 2 · 16 Mar 2025" />

Consider the below JavaScript program.

```js
const promiseChain = new Promise((resolve, reject) => {
  console.log('Step 1');
  resolve(1);
})
.then((value) => {
  console.log('Step 2:', value);
  return value + 1;
})
.then((value) => {
  console.log('Step 3:', value);
  throw new Error('Error in Step 3');
})
.then((value) => {
  console.log('Step 4:', value);
  return value * 2;
})
.catch((err) => {
  console.log('Caught:', err.message);
  return 5;
})
.then((value) => {
  console.log('Step 5:', value);
  return value + 1;
});

console.log('End of Code');
```

What will be the output of the above program?

- **A.** `Step 1` / `Step 2: 1` / `Step 3: 2` / `Caught: Error in Step 3` / `End of Code`
- **B.** `Step 1` / `Step 2: 1` / `Caught: Error in Step 3` / `Step 5: 5` / `End of Code`
- **C.** `Step 1` / `Step 2: 1` / `Step 3: 2` / `End of Code`
- **D.** `Step 1` / `End of Code` / `Step 2: 1` / `Step 3: 2` / `Caught: Error in Step 3` / `Step 5: 5`

::: details Answer
`D`
:::

---

## Q36 <Badge type="info" text="Quiz 2 · 01 Dec 2024" />

Consider the below JavaScript program.

```js
async function asyncFunc() {
  try {
    const result1 = await Promise.resolve('Start');
    console.log(result1);

    const result2 = await new Promise((resolve, reject) => {
      setTimeout(() => reject('Error'), 100);
    });

    console.log(result2);
  } catch (error) {
    console.log('Caught:', error);
  }

  return 'End';
}

asyncFunc().then(result => console.log(result));
```

What will be the output of the program?

- **A.** `Start, Caught: Error, End`
- **B.** `Start, End, Caught: Error`
- **C.** `Caught: Error, Start, End`
- **D.** `Start, Error, End`

::: details Answer
`A` — `Start, Caught: Error, End`
:::

---

## Q37 <Badge type="info" text="Quiz 2 · 01 Dec 2024" />

Consider the following HTML with Vue 2 CDN attached.

```html
<div id="app"></div>

<script>
  new Vue({
    el: '#app',
    data() {
      return {
        message: 'Hello'
      };
    },
    beforeCreate() {
      console.log('Before Create: ' + this.message);
      this.message = 'Before Create';
    },
    mounted() {
      this.message = 'Mounted';
      console.log('Mounted: ' + this.message);
    },
    template: `
      <div>
        <p>{{ message }}</p>
      </div>
    `
  });
</script>
```

What will be printed in the browser console?

- **A.** `Before Create: Before Create` and `Mounted: Hello`
- **B.** `Before Create: undefined` and `Mounted: Hello`
- **C.** `Before Create: Hello` and `Mounted: Mounted`
- **D.** `Before Create: undefined` and `Mounted: Mounted`

::: details Answer
`D` — `Before Create: undefined` and `Mounted: Mounted`
:::

---

## Q38 <Badge type="info" text="Quiz 2 · 01 Dec 2024" />

Consider the JavaScript code below.

```js
console.log('Start');

Promise.resolve().then(() => {
  console.log('Promise');
});

setTimeout(() => {
  console.log('Timeout');
}, 0);

console.log('End');
```

What will be the order of logs in the console?

- **A.** `Start, Timeout, End, Promise`
- **B.** `Start, Promise, End, Timeout`
- **C.** `Start, End, Promise, Timeout`
- **D.** `Start, Promise, Timeout, End`

::: details Answer
`C` — `Start, End, Promise, Timeout`
:::

---

## Q39 <Badge type="info" text="Quiz 2 · 01 Dec 2024" />

Consider the below JavaScript program.

```js
const p1 = new Promise((resolve, reject) => {
  setTimeout(() => resolve('A'), 100);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => reject('B'), 50);
});

const p3 = new Promise((resolve, reject) => {
  setTimeout(() => resolve('C'), 150);
});

Promise.any([p1, p2, p3])
  .then(value => console.log(value))
  .catch(error => console.log(error));
```

What will be the output of the above program?

- **A.** `A`
- **B.** `B`
- **C.** `C`
- **D.** The catch block will execute

::: details Answer
`A`
:::

---

## Q40 <Badge type="info" text="Quiz 2 · 01 Dec 2024" />

Consider the following HTML, which includes Vue 2 and Vue Router 3 CDN links.

```html
<div id="app">
  <player-card>
    <p>Rahul is a versatile player, skilled in defense and attack.</p>
    <template v-slot:extra>
      <p>Position: Captain</p>
      <p>Years on the team: 5</p>
    </template>
  </player-card>
</div>

<script>
  Vue.component('player-card', {
    props: {
      playerName: {
        type: String,
        default: 'Unknown Player'
      }
    },
    template: `
    <div class="card">
      <h2>{{ playerName }}</h2>
      <slot>
        <p>This player is an important part of the team.</p>
      </slot>
      <slot name="extra"></slot>
    </div>
    `
  });

  new Vue({
    el: '#app'
  });
</script>
```

What will be the final-rendered output in the browser?

- **A.**
  ```text
  Rahul
  Rahul is a versatile player, skilled in defense and attack.
  Position: Captain
  Years on the team: 5
  ```
- **B.**
  ```text
  Rahul
  This player is an important part of the team.
  Position: Captain
  Years on the team: 5
  ```
- **C.**
  ```text
  Unknown Player
  Rahul is a versatile player, skilled in defense and attack.
  Position: Captain
  Years on the team: 5
  ```
- **D.**
  ```text
  Rahul
  Position: Captain
  Years on the team: 5
  ```

::: details Answer
`C`
:::

---

## Q41 <Badge type="info" text="Quiz 2 · 01 Dec 2024" />

Which of the following statement(s) is/are true about Vue.js components?

- **A.** Components can be reused throughout the application to create modular and maintainable code.
- **B.** Props are used to pass data from child components to parent components.
- **C.** Components can have their own lifecycle hooks independent of the parent component.
- **D.** Data in components must be a function that returns an object to ensure each instance has its own copy.

::: details Answer
`A, C, D`
:::

---

## Q42 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Consider the following Vue application with markup `"index.html"` and JavaScript file `"app.js"`.

`index.html`:

```html
<div id = "app">
  <my-comp>
    <template #header>
      This is header content
    </template>

    <template #footer>
      This is footer content
    </template>

    <p> This is some content </p>
  </my-comp>
</div>
<script src = "app.js"> </script>
```

`app.js`:

```js
Vue.component("myComp", {
  template : `<div>
                <p>
                  <slot></slot>
                </p>
                <p>
                  <slot name="footer"></slot>
                </p>
              </div>
              `,
})

const app = new Vue({
  el : "#app",
})
```

Suppose you open the `"index.html"` file in a browser. What will be rendered by the browser?

- **A.** `This is header contentThis is footer contentThis is some content`
- **B.** `This is footer contentThis is some content`
- **C.** `This is some content`
- **D.** `This is some contentThis is header content`
- **E.** `This is some contentThis is footer content`

::: details Answer
`E` — `This is some contentThis is footer content`
:::

---

## Q43 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Consider the below JavaScript program.

```js
new Promise((error, pass) => {
  if (5 === "5") error(5)
  else pass(8)
}).
then(d => {
  console.log("Checkpoint 4", d);
  throw new Error(20);
  return d * 5;
})
.then(d => {
  console.log("Checkpoint 2", d);
  return d;
}, d => {
  console.log("Checkpoint 5", d.message);
  return d.message * 2;
}).catch(e => {
  console.log("Checkpoint 3", e.message);
  return e.message * 2;
}).finally(d => {
  console.log("Checkpoint 1", d);
  return d * 5;
}).then(d => {
  console.log("Checkpoint 6", d);
  return d * 5;
})
```

What will be the output of the above program?

- **A.** `Checkpoint 4 5Checkpoint 5 20 Checkpoint 1 undefined Checkpoint 6 40`
- **B.** `Checkpoint 4 5Checkpoint 3 20 Checkpoint 1 undefined Checkpoint 6 NaN`
- **C.** `Checkpoint 5 undefinedCheckpoint 1 undefined Checkpoint 6 NaN`
- **D.** `Checkpoint 5 undefinedCheckpoint 1 16 Checkpoint 6 80`
- **E.** `Checkpoint 5 undefinedCheckpoint 1 undefined Checkpoint 6 16`

::: details Answer
`C`
:::

---

## Q44 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Consider the below JavaScript program, and predict the output, if executed.

```js
async function exam () {
  let x = await new Promise((res, rej) => res(2 || 0));
  console.log("Statement 1");
  let y = await new Promise((res, rej) => res(0 && 2));
  console.log("Statement 2", "gives result as", x + y);
}
exam();
console.log("Statement 3");
```

- **A.** `Statement 3` / `Statement 1` / `Statement 2 gives result as 4`
- **B.** `Statement 3` / `Statement 1` / `Statement 2 gives result as 2`
- **C.** `Statement 3` / `Statement 1` / `Statement 2 gives result as 0`
- **D.** `Statement 1` / `Statement 3` / `Statement 2 gives result as 4`
- **E.** `Statement 1` / `Statement 3` / `Statement 2 gives result as 2`

::: details Answer
`B`
:::

---

## Q45 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Consider the following Vue application with markup `index.html` and JavaScript file `app.js`.

File: `index.html`

```html
<div id="app"></div>
<script src="script.js"></script>
```

File: `script.js`

```js
new Vue({
  el: '#app',
  template: `<div>
               Status: {{message}}<br>
               ETA: {{ETA}}
             </div>`,
  data: {
    message: "",
    ETA: 10,
  },
  beforeCreate() {
    this.message += "Creating, "
    this.ETA -= 1
  },
  created() {
    this.message += "Created, "
    this.ETA -= 1
  },
  beforeMount() {
    this.message += "Mounting, "
    this.ETA -= 1
  },
  mounted() {
    this.message += "Mounted"
    this.ETA -= 1
  },
})
```

Suppose the application is running on `http://127.0.0.1:8080`. What will be rendered by the browser?

- **A.** `Status: Creating, Created, Mounting, Mounted` / `ETA: 6`
- **B.** `Status: Created, Mounting, Mounted` / `ETA: 7`
- **C.** `Status: Mounting, Mounted` / `ETA: 8`
- **D.** `Status: Mounted` / `ETA: 9`

::: details Answer
`B` — `Status: Created, Mounting, Mounted` / `ETA: 7`
:::

---

## Q46 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Consider the following HTML, with Vue 2 CDN attached to it.

Filename: `index.html`

```html
<div id="app">
  <p>{{ message }}</p>
  <button @click="changeMessage">Change Message</button>
  <button @click="changeCount">Change Count</button>
</div>
```

Filename: `script.js`

```html
<script>
  new Vue({
    el: "#app",
    data: {
      message: "Hello, Vue!",
      count: 0,
    },
    methods: {
      changeMessage() {
        this.message = "Hello, Vue.js!";
      },
      changeCount() {
        this.count++;
      },
    },
    beforeUpdate() {
      console.log("beforeUpdate called");
    },
  });
</script>
```

What will be logged to the console when the `Change Count` button is clicked?

- **A.** `'beforeUpdate called'`
- **B.** Nothing will be logged on the console
- **C.** An error will be thrown
- **D.** `'beforeUpdate called'` will be logged, followed by `'count updated'`

::: details Answer
`B` — Nothing will be logged on the console
:::

---

## Q47 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Analyze the given HTML with embedded script.

```html
<body>
  <div id="status"></div>
  <div id="result"></div>
  <script>
    function updateStatus(message) {
      document.getElementById("status").textContent = message;
    }
    function updateResult(message) {
      document.getElementById("result").textContent = message;
    }
    let promise1 = new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve("Data Loaded");
      }, 1000);
    });

    let promise2 = Promise.reject("Network Error");
    promise1
      .then((result) => {
        updateStatus(result);
      })
      .catch((error) => {
        updateResult(error);
      });
    promise2
      .catch((error) => {
        updateStatus(error);
        return Promise.resolve("Retry Successful");
      })
      .then((result) => {
        updateResult(result);
      });
  </script>
</body>
```

What will be the final state of HTML elements, after all the `setTimeout()` have finished executing?

- **A.** `#status` will be `"Data Loaded"`, and `#result` will be `"Data Save Failed"`.
- **B.** `#status` will be `"Network Error"`, and `#result` will be `"Retry Successful"`.
- **C.** `#status` will be `"Data Loaded"`, and `#result` will be `"Retry Successful"`.
- **D.** `#status` will be `"Network Error"`, and `#result` will be `"Data Save Failed"`.

::: details Answer
`C`
:::

---

## Q48 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Consider the following HTML document embedded with Vue CDN and the script file shown below.

Filename: `index.html`

```html
<div id="app">
  <main-comp>
    <nest-comp></nest-comp>
  </main-comp>
</div>
```

Filename: `script.js`

```js
let main_comp = {
  template: `<div style="border: 1px solid black; padding: 5px">This is main Component</div>`
}

let nest_comp = {
  template: `<div style="border: 1px solid black; padding: 5px">This is nested Component</div>`
}

const app = new Vue({
  components: {
    "main-comp": main_comp,
    "nest-comp": nest_comp,
  }
}).$mount('#app')
```

What will be rendered on the browser?

- **A.** Nested box: `This is nested Component` wrapping `This is main Component`
- **B.** Nested box: `This is main Component` wrapping `This is nested Component`
- **C.** Single box: `This is main Component`
- **D.** Single box: `This is nested Component`

::: details Answer
`C` — `This is main Component`
:::

---

## Q49 <Badge type="info" text="End Term · 31 Aug 2025" />

What will be the order of console output when the following JavaScript code is executed?

```js
async function test() {
  console.log("P");
  await Promise.resolve();
  console.log("Q");
}
console.log("R");
test();
console.log("S");
```

- **A.** `R P Q S`
- **B.** `P R S Q`
- **C.** `R S P Q`
- **D.** `R P S Q`

::: details Answer
`D` — `R P S Q`
:::

---

## Q50 <Badge type="info" text="End Term · 31 Aug 2025" />

Consider the following JavaScript program. What will be the output of the program on the browser's console?

```js
new Promise((resolve, reject) => {
  const score = 0.45;
  if (score >= 0.5) {
    resolve(score);
  } else {
    reject(new Error("Score too low"));
  }
})
.then(data => {
  console.log("Stage A:", data);
  return data * 10;
})
.catch(error => {
  console.log("Stage B:", error.message);
  return 3;
})
.then(data => {
  console.log("Stage C:", data);
  if (data < 5) {
    throw new Error("Value below threshold");
  }
  return data + 2;
})
.then(data => {
  console.log("Stage D:", data);
  return data / 2;
})
.catch(error => {
  console.log("Stage E:", error.message);
  if (error.message === "Value below threshold") {
    return "Recovered";
  }
  throw error;
})
.then(data => {
  console.log("Stage F:", data);
  if (data === "Recovered") {
    return 10;
  }
  return data * 4;
})
.finally(() => {
  console.log("Stage G: Cleanup completed");
});
```

- **A.**
  ```text
  Stage A: 0.45
  Stage C: 4.5
  Stage D: 6.5
  Stage F: 26
  Stage G: Cleanup completed
  ```
- **B.**
  ```text
  Stage B: Score too low
  Stage C: 3
  Stage E: Value below threshold
  Stage F: Recovered
  Stage G: Cleanup completed
  ```
- **C.**
  ```text
  Stage A: 0.45
  Stage C: 4.5
  Stage E: Value below threshold
  Stage F: Recovered
  Stage G: Cleanup completed
  ```
- **D.**
  ```text
  Stage B: Score too low
  Stage C: 3
  Stage D: 5
  Stage F: 20
  Stage G: Cleanup completed
  ```

::: details Answer
`B`
:::

---

## Q51 <Badge type="info" text="End Term · 31 Aug 2025" />

Consider the following Vue component structure with nested components and complex slot configurations:

```js
Vue.component('data-provider', {
  template: `
    <div class="provider">
      <slot name="header" :user="currentUser" :loading="isLoading"></slot>
      <slot name="content" :items="filteredItems" :count="itemCount"></slot>
      <slot :fallback="defaultMessage" :error="errorState"></slot>
    </div>
  `,
  data() {
    return {
      currentUser: { name: 'John', role: 'admin' },
      isLoading: false,
      filteredItems: ['item1', 'item2', 'item3'],
      itemCount: 3,
      defaultMessage: 'No data available',
      errorState: null
    }
  }
});

Vue.component('parent-component', {
  template: `
    <data-provider>
      <template v-slot:header="{ user, loading }">
        <h1 v-if="!loading">Welcome {{ user.name }}</h1>
        <span v-else>Loading...</span>
      </template>
      <template v-slot:content="slotProps">
        <ul>
          <li v-for="item in slotProps.items" :key="item">
            {{ item }} ({{ slotProps.count }} total)
          </li>
        </ul>
      </template>
      <template v-slot:default="defaultProps">
        <p>{{ defaultProps.fallback }}</p>
      </template>
    </data-provider>
  `
});
```

Now consider this usage of the `parent-component`:

```html
<div id="app">
  <parent-component></parent-component>
</div>
```

Assuming that the root Vue instance has already been created and mounted to `div#app`. Which of the following statements are CORRECT?

- **A.** The header slot will display `"Welcome John"` when `loading` is `true`
- **B.** The content slot will render 3 list items with `"item1 (3 total)"`, `"item2 (3 total)"`, `"item3 (3 total)"`
- **C.** The default slot will display `"No data available"` from the `fallback` prop
- **D.** If we change `isLoading: true` in `data-provider`, the header will show `"Loading..."`
- **E.** Changing `v-slot:default` to just `v-slot` in `parent-component` would break the functionality

::: details Answer
`B, C, D`
:::

---

## Q52 <Badge type="info" text="End Term · 31 Aug 2025" />

Prashant and Nikita are creating a quiz question paper collaboratively. They are each working on different sections — and complete their tasks in parallel. Meanwhile, Mayur is enjoying a single-player game that finishes when the game loop ends.

To compare productivity:
- If Prashant and Nikita (together) finish faster than Mayur, the winner is `"Team"`.
- If Mayur finishes faster, he wins.
- If both take the same time, Mayur wins by default.

You are simulating this scenario in the browser. Prashant and Nikita are represented using parallel Promises. Mayur is represented using a single Promise. The frontend must calculate who finishes first using asynchronous logic, and display the result.

`app.js`

```js
function simulateTasks() {
  const prashant = new Promise(resolve => setTimeout(() => resolve("Prashant"), 3000));
  const nikita = new Promise(resolve => setTimeout(() => resolve("Nikita"), 2000));
  const mayur = new Promise(resolve => setTimeout(() => resolve("Mayur"), 4000));

  const team = Promise.all([prashant, nikita]).then(() => "Team");

  Promise.race([team, mayur]).then(winner => {
    console.log("Winner is:", winner);
  });
}
```

### Q52.1

If Prashant and Nikita finish together in 3 seconds (since `Promise.all` waits for both), and Mayur finishes in 4 seconds, who wins?

- **A.** `Mayur`
- **B.** `Team`
- **C.** `Nikita`
- **D.** Race condition prevents output

::: details Answer
`B` — `Team`
:::

### Q52.2

The Team takes 5 seconds in total. Mayur takes 2 seconds. According to the logic of `app2.js`, who is the winner?

`app2.js`

```js
async function playGame() {
  const start = Date.now();

  const prashantPromise = new Promise(resolve => setTimeout(resolve, 3000));
  const nikitaPromise = new Promise(resolve => setTimeout(resolve, 2000));
  const mayurPromise = new Promise(resolve => setTimeout(resolve, 2000));

  await Promise.all([prashantPromise, nikitaPromise]);
  const teamTime = Date.now() - start;

  await mayurPromise;
  const mayurTime = Date.now() - start;

  const winner = (teamTime < mayurTime) ? "Team" : "Mayur";
  console.log(`Winner is: ${winner}`);
}
```

- **A.** `Mayur`
- **B.** `Team`
- **C.** `Undefined`
- **D.** Error due to async logic

::: details Answer
`A` — `Mayur`
:::

---

## Q53 <Badge type="info" text="End Term · 13 Apr 2025" />

Which of the following correctly describes the lifecycle of a Vue.js component?

- **A.** `beforeCreate -> created -> beforeMount -> mounted -> beforeUpdate -> updated -> beforeUnmount -> unmounted`
- **B.** `beforeCreate -> created -> beforeMount -> beforeUpdate -> mounted -> updated -> beforeUnmount -> unmounted`
- **C.** `created -> beforeCreate -> beforeMount -> mounted -> updated -> beforeUnmount -> unmounted`
- **D.** `created -> beforeCreate -> beforeMount -> mounted -> beforeUnmount -> updated -> unmounted`

::: details Answer
`A`
:::

---

## Q54 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the below JavaScript program.

```js
const promise = new Promise((resolve, reject) => {
  resolve('Success!');
  reject('Failed!');
});
promise.then(console.log).catch(console.log);
```

What will be the output of the above program?

- **A.** `SuccessFailed`
- **B.** `Success`
- **C.** `Failed`
- **D.** `Error`

::: details Answer
`B` — `Success` *(prints `Success!`)*
:::

---

## Q55 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the following Vue component using slots:

```js
Vue.component("alert-box", {
  template: `
    <div class="alert-box">
      <strong><slot name="title">Default title</slot></strong>
      <slot>Default content</slot>
    </div>
  `,
});
```

How would you use this component to provide custom title and content in the slots?

- **A.**
  ```html
  <alert-box title="Custom Title">Custom content</alert-box>
  ```
- **B.**
  ```html
  <alert-box>
    <slot name="title">Custom Title</slot>Custom content
  </alert-box>
  ```
- **C.**
  ```html
  <alert-box>
    <template v-slot:title>
      Custom Title
    </template>
    Custom content
  </alert-box>
  ```
- **D.**
  ```html
  <alert-box>Custom Title - Custom content</alert-box>
  ```

::: details Answer
`C`
:::

---

## Q56 <Badge type="info" text="End Term · 13 Apr 2025" />

Which of the following is the correct way to use this component with a scoped slot?

```js
Vue.component('user-list', {
  data() {
    return {
      users: [
        { id: 1, name: 'Arbok', role: 'Admin' },
        { id: 2, name: 'Bayleaf', role: 'User' },
        { id: 3, name: 'Charzard', role: 'Moderator' }
      ]
    }
  },
  template: `
    <div>
      <slot name="header"></slot>
      <ul>
        <li v-for="user in users" :key="user.id">
          <slot :user="user">
            {{ user.name }}
          </slot>
        </li>
      </ul>
    </div>
  `
})
```

- **A.**
  ```html
  <user-list v-slot="{ user }">
    <template>{{ user.name }} ({{ user.role }})</template>
  </user-list>
  ```
- **B.**
  ```html
  <user-list>
    <template v-slot:default="{ user }">
      {{ user.name }} ({{ user.role }})
    </template>
  </user-list>
  ```
- **C.**
  ```html
  <user-list>
    <template scope="{ user }">
      {{ user.name }} ({{ user.role }})
    </template>
  </user-list>
  ```
- **D.**
  ```html
  <user-list>
    <template slot-scope="{ user }">
      {{ user.name }} ({{ user.role }})
    </template>
  </user-list>
  ```

::: details Answer
`A` *(per official key)*
:::

---

## Q57 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the following Vue App and the HTML document given below. What will be the output on the browser?

`index.html`

```html
<div id="app">
  <my-comp>
    <slot>Hello Frontend</slot>
    <slot>Hello VueJS</slot>
  </my-comp>
</div>
<script src="script.js"></script>
```

`script.js`

```js
const myComp = {
  template: `
    <div>
      <slot></slot>
      <slot></slot>
    </div>
  `,
}

const app = new Vue({
  components: {
    "my-comp": myComp
  }
}).$mount('#app')
```

- **A.** `Hello Frontend Hello Frontend`
- **B.** `Hello VueJS Hello VueJS`
- **C.** `Hello Frontend Hello Vue JS`
- **D.** `Hello Frontend Hello Vue JS Hello Frontend Hello Vue JS`

::: details Answer
`D`
:::

---

## Q58 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the below JavaScript program.

```js
console.log("Start");

setTimeout(function() {
  console.log("Inside Timeout");
}, 0);

Promise.resolve().then(function() {
  console.log("Inside Promise");
});

console.log("End");
```

What will be the output of the above program?

- **A.** `Start` / `Inside Timeout` / `Inside Promise` / `End`
- **B.** `Start` / `Inside Promise` / `Inside Timeout` / `End`
- **C.** `Start` / `End` / `Inside Timeout` / `Inside Promise`
- **D.** `Start` / `End` / `Inside Promise` / `Inside Timeout`

::: details Answer
`D`
:::

---

## Q59 <Badge type="info" text="End Term · 22 Dec 2024" />

Given this Vue component structure:

```js
Vue.component('child', {
  template: `
    <div>
      <slot name="header" :info="info"></slot>
      <slot :info="info"></slot>
    </div>
  `,
  data() {
    return {
      info: { title: 'Hello', desc: 'World' }
    }
  }
})
```

Which slot usage is correct?

- **A.**
  ```html
  <template v-slot:header="data">{{data.title}}</template>
  ```
- **B.**
  ```html
  <template v-slot:header="{ info }">{{info.title}}</template>
  ```
- **C.**
  ```html
  <template v-slot:header>{{info.title}}</template>
  ```
- **D.**
  ```html
  <template v-slot:header=info>{{info.title}}</template>
  ```

::: details Answer
`B` — <code v-pre>&lt;template v-slot:header="{ info }"&gt;{{info.title}}&lt;/template&gt;</code>
:::

---

## Q60 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the following JavaScript code snippet.

```js
Promise.resolve(1)
  .then(x => x + 1)
  .then(x => Promise.resolve(x + 1))
  .then(x => { throw 'error' })
  .catch(e => e + 4)
  .then(x => console.log(x))
```

What will be the output on the console?

- **A.** `error4`
- **B.** `7`
- **C.** `error`
- **D.** `undefined`

::: details Answer
`A` — `error4`
:::

---

## Q61 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the following JavaScript code snippet.

```js
async function test() {
  console.log("Start");
  const val = await Promise.resolve(5);
  console.log(val);
  return "End";
}

console.log("Begin");
test().then(data => console.log(data));
console.log("Finish");
```

What will be the output sequence?

- **A.** `Begin, Start, 5, End, Finish`
- **B.** `Begin, Finish, Start, 5, End`
- **C.** `Begin, Finish, Start, End, 5`
- **D.** `Begin, Start, Finish, 5, End`

::: details Answer
`D` — `Begin, Start, Finish, 5, End`
:::

---

## Q62 <Badge type="info" text="End Term · 22 Dec 2024" />

Which of the following statements is false when using the `async` and `await` keywords in JavaScript?

- **A.** The `await` keyword can only be used inside an async function.
- **B.** The `await` keyword pauses the execution of the surrounding async function until the promise resolves.
- **C.** The async functions always return a promise, even if the return value is not a promise.
- **D.** The async functions run synchronously, but their await statements execute asynchronously.

::: details Answer
`D`
:::

---

## Q63 <Badge type="info" text="End Term · 22 Dec 2024" />

Which of the following statements about the `beforeDestroy` and `destroyed` lifecycle hooks in Vue is true?

- **A.** The `beforeDestroy` hook is called after the component is removed from the DOM, and the `destroyed` hook is called before the component is destroyed.
- **B.** The `beforeDestroy` hook is called before the component is removed from the DOM, and the `destroyed` hook is called after the component is destroyed.
- **C.** The `beforeDestroy` hook is called when the component is mounted, and the `destroyed` hook is called before the component is destroyed.
- **D.** Both hooks are called after the component is destroyed.

::: details Answer
`B`
:::

---

## Q64 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the following HTML with Vue CDN included:

```html
<div id="app"></div>
  <script>
    Vue.component('my-button', {
      template: `
        <button @click="handleClick">
          <slot></slot>
        </button>
      `,
      methods: {
        handleClick() {
          console.log('Button')
          this.$emit('click')
        }
      }
    })

    new Vue({
      el: '#app',
      template: `
        <my-button @click="parentClick">
          Click me
        </my-button>
      `,
      methods: {
        parentClick() {
          console.log('Parent')
        }
      }
    })
  </script>
```

What will be logged on the console after the button is pressed?

- **A.** `Parent`
- **B.** `Button`
- **C.** `Button` / `Parent`
- **D.** `Parent` / `Button`

::: details Answer
`C` — `Button` / `Parent`
:::

---

## Q65 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the following HTML with appropriate Vue 2 CDN link attached.

```html
<div id="app"></div>
  <script>
    new Vue({
      el: '#app',
      template: `
        <div>
          <p>Likes: {{ displayLikes }}</p>
          <button @click="handleLike">Like</button>
        </div>`,
      data() {
        return {
          post: {
            likes: 5,
            metadata: { lastUpdated: null }
          }
        }
      },
      computed: {
        displayLikes: {
          get() {
            return this.post.likes;
          },
          set(value) {
            this.post.likes = value;
          }
        }
      },
      methods: {
        handleLike() {
          Promise.resolve().then(() => {
            this.displayLikes++;
          });
          this.displayLikes += 1;
          setTimeout(() => {
            this.displayLikes = this.displayLikes + 1;
          }, 0);
        }
      }
    })
  </script>
```

What will be rendered in the `<p>` tag after the `Like` button is pressed once?

- **A.** `Likes: 5`
- **B.** `Likes: 8`
- **C.** `Likes: 6`
- **D.** `Likes: 9`

::: details Answer
`B` — `Likes: 8`
:::

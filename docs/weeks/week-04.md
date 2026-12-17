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

- **A.** The `<p id="text">` element exists in the DOM but still contains `{{ message }}`
- **B.** The DOM content already reflects the updated value `"Start A"`
- **C.** The `mounted()` hook has already executed
- **D.** The DOM does not exist at all

::: details Answer
`A` — The `<p id="text">` element exists in the DOM but still contains `{{ message }}`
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

# Week 7

*Issues with Props and Emit · State Management using Vuex · Single file component — Intro to Vue CLI / Vite*

<ExamFilter />

---

## Q1 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

Which of the following statements are true?

- **A.** JavaScript can directly import and execute `.vue` files without any preprocessing
- **B.** `.vue` files typically contain template, script, and style sections
- **C.** `.vue` files must be compiled (e.g., via Vue CLI or Vite) before they can run in the browser
- **D.** You can load a `.vue` file directly in a `<script>` tag in plain HTML

::: details Answer
`B`, `C`
:::

---

## Q2 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

Consider the following Vue 2 code with Vuex 3 used via CDN, assume the Vuex store is correctly injected into the Vue instance.

Filename: `store.js`

```js
export default store = new Vuex.Store({
  state: {
    score: 10,
  },
  mutations: {
    increaseScore(state) {
      state.score += 5;
    },
  },
  actions: {
    increaseScoreAsync({ commit }) {
      setTimeout(() => {
        commit("increaseScore");
      }, 1000);
    },
  },
});
```

Filename: `score-display.js`

```js
export default Vue.component('score-display', {
  template: `
    <div>
      <p>Current Score: {{ score }}</p>
      <button @click="boostNow">Boost Now</button>
      <button @click="boostLater">Boost After 1s</button>
    </div>
  `,
  computed: {
    score() {
      // CODE 1
    }
  },
  methods: {
    boostNow() {
      // CODE 2
    },
    boostLater() {
      // CODE 3
    }
  }
});
```

Which of the following correctly fills in `CODE 1`, `CODE 2`, and `CODE 3` for the `score` to be displayed and for the `boostNow()` and `boostLater()` methods to work correctly?

- **A.** `CODE 1: return this.$store.state.score;`
- **B.** `CODE 2: this.$store.commit('increaseScore');`
- **C.** `CODE 2: this.increaseScore();`
- **D.** `CODE 3: this.$store.dispatch('increaseScoreAsync');`
- **E.** `CODE 3: this.$store.increaseScoreAsync();`

::: details Answer
`A`, `C`, `D`
:::

---

## Q3 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

Consider the following Vuex store setup for a user management system:

```js
const store = new Vuex.Store({
  state: {
    users: [
      { id: 1, name: 'Alice', status: 'active', role: 'admin' },
      { id: 2, name: 'Bob', status: 'inactive', role: 'user' },
      { id: 3, name: 'Charlie', status: 'active', role: 'user' }
    ]
  },
  getters: {
    activeUsers(state) {
      return state.users.filter(user => user.status === 'active');
    },
    activeUserCount(state, getters) {
      return getters.activeUsers.length;
    },
    adminUsers(state) {
      return state.users.filter(user => user.role === 'admin');
    }
  },
  mutations: {
    updateUserStatus(state, { userId, status }) {
      const user = state.users.find(u => u.id === userId);
      if (user) {
        user.status = status;
      }
    },
    addUser(state, user) {
      state.users.push({ ...user, id: Date.now() });
    }
  },
  actions: {
    toggleUserStatus({ commit, state }, userId) {
      const user = state.users.find(u => u.id === userId);
      if (user) {
        const newStatus = user.status === 'active' ? 'inactive' : 'active';
        commit('updateUserStatus', { userId, status: newStatus });
      }
    },
    async createUser({ commit }, userData) {
      await new Promise(resolve => setTimeout(resolve, 100));
      commit('addUser', userData);
    }
  }
});
```

What will happen when the following sequence of operations is executed?

```js
store.dispatch('toggleUserStatus', 1); // Toggle Alice's status
store.dispatch('createUser', { name: 'David', status: 'active', role: 'user' });
```

- **A.** The `activeUserCount` will become 1 immediately after the first dispatch, and remain 1 after the second dispatch completes.
- **B.** The `activeUserCount` will become 1 after the first dispatch, and become 2 after the second dispatch completes.
- **C.** The `activeUserCount` will remain 2 after the first dispatch, and become 3 after the second dispatch completes.
- **D.** The `activeUserCount` will become 3 immediately after both dispatches, since both operations run synchronously.

::: details Answer
`B`
:::

---

## Q4 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Consider the following Vue.js code.

```js
const store = new Vuex.Store({
  state: { todos: [] },
  mutations: {
    addTodo(state, todo) { state.todos.push(todo) }
  },
  actions: {
    async addTodoAsync({ commit }, todo) {
      commit('addTodo', { text: todo, done: false });
      return 'done';
    }
  }
});

store.dispatch('addTodoAsync', 'Learn Vuex')
  .then(msg => console.log(msg));

console.log(store.state.todos.length);
```

What will be printed on the console first?

- **A.** `0`
- **B.** `done`
- **C.** `1`
- **D.** `Error`

::: details Answer
`C` — `1`
:::

---

## Q5 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Consider the following Vuex store setup for a user management system:

```js
const store = new Vuex.Store({
  state: {
    users: [
      { id: 1, name: 'Alice', status: 'active', role: 'admin' },
      { id: 2, name: 'Bob', status: 'inactive', role: 'user' },
      { id: 3, name: 'Charlie', status: 'active', role: 'user' }
    ]
  },
  getters: {
    activeUsers(state) {
      return state.users.filter(user => user.status === 'active');
    },
    activeUserCount(state, getters) {
      return getters.activeUsers.length;
    },
    adminUsers(state) {
      return state.users.filter(user => user.role === 'admin');
    }
  },
  mutations: {
    updateUserStatus(state, { userId, status }) {
      const user = state.users.find(u => u.id === userId);
      if (user) {
        user.status = status;
      }
    }
  }
});
```

Suppose the following mutation is committed: `store.commit("updateUserStatus", { userId: 2, status: "active" });`. Which of the following statements is TRUE after this mutation is executed?

- **A.** `activeUserCount` will return `3`
- **B.** `adminUsers` will return two users
- **C.** `activeUsers` will include only Alice and Charlie
- **D.** The mutation will not affect any getter output

::: details Answer
`A` — `activeUserCount` will return `3`
:::

---

## Q6 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

Consider the following Vuex store snippets. Which of the following demonstrates the correct usage of a mutation as per its definition?

- **A.**
  ```js
  mutations: {
    ADD_TO_CART(state, product) {
      state.cart.push(product)
    }
  }
  ```
- **B.**
  ```js
  mutations: {
    ADD_TO_CART(state, product) {
      setTimeout(() => {
        state.cart.push(product)
      }, 500)
    }
  }
  ```
- **C.**
  ```js
  mutations: {
    ADD_TO_CART(state, product) {
      fetch('/api/add').then(() => {
        state.cart.push(product)
      })
    }
  }
  ```
- **D.**
  ```js
  mutations: {
    ADD_TO_CART(state, product) {
      Promise.resolve().then(() => {
        state.cart.push(product)
      })
    }
  }
  ```

::: details Answer
`A`
:::

---

## Q7 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

Fill in `Code1`, inside a mutation handler, which can be used to reduce the price of each of the products in the state by a certain discount.

`app.js`:

```js
const store = new Vuex.Store({
  state: {
    discount:10,
    products:[
      {name:'apple',
      price:120
      },
      {
        name:'banana',
        price:60
      }
    ]
  },
  mutations: {
    reducePrice:state=>{
      // Code1

    }
  }
})
```

- **A.** `this.$store.state.products.forEach(product => { product.price -= (state.discount)/100*product.price; })`
- **B.** `state.products.forEach(product => { product.price -= (state.discount)/100*product.price;})`
- **C.** `commit.products.forEach(product => { product.price -= (state.discount)/100*product.price;})`
- **D.** `dispatch.products.forEach(product => { product.price -= (state.discount)/100*product.price;})`

::: details Answer
`B` — `state.products.forEach(product => { product.price -= (state.discount)/100*product.price;})`
:::

---

## Q8 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

Consider the following Vuex store and component code.

`store.js`

```js
const store = new Vuex.Store({
  state: {
    cart: []
  },
  mutations: {
    ADD_TO_CART(state, product) {
      state.cart.push(product)
    }
  },
  actions: {
    addToCart({ commit }, product) {
      setTimeout(() => {
        commit('ADD_TO_CART', product)
      }, 500)
    }
  }
})
```

`Component.vue`

```js
methods: {
  addItem_A(product) {
    this.$store.commit('ADD_TO_CART', product)
  },
  addItem_B(product) {
    this.$store.dispatch('addToCart', product)
  },
  addItem_C(product) {
    this.$store.state.cart.push(product)
  }
}
```

After triggering all three methods ( `addItem_A` , `addItem_B` and `addItem_C` ) one by one, which of the following statements is correct?

- **A.** All three methods will update the cart and all changes will be visible in Vue DevTools mutation history.
- **B.** Only `addItem_A` and `addItem_B` will appear in Vue DevTools mutation history, but `addItem_B` will appear with a delay.
- **C.** Only `addItem_B` will update the cart because mutations cannot be called directly from components.
- **D.** `addItem_C` will throw an error because Vuex prevents direct state modification.

::: details Answer
`B`
:::

---

## Q9 <Badge type="info" text="End Term · 18 Dec 2025" />

Which of the following is true about Vuex state?

- **A.** It should be modified only through mutations
- **B.** It should be modified only through actions
- **C.** It cannot contain nested objects
- **D.** It should be modified by getters

::: details Answer
`A` — It should be modified only through mutations
:::

---

## Q10 <Badge type="info" text="End Term · 06 May 2026" />

Consider the below Vuex store configuration:

```js
const store = new Vuex.Store({
  state: {
    items: ['Angular', 'Vue'],
  },
  mutations: {
    addItem(state, item) {
      state.items.push(item);
    },
  },

  actions: {
    addItemAsync({ commit }, item) {
      setTimeout(() => {
        commit('addItem', item);
      }, 500);
    },
  },
});
```

If the `addItemAsync` action is dispatched with the item `'React'`, what will be the state of `items` after 2 seconds?

- **A.** `['Angular', 'Vue']`
- **B.** `['Angular', 'Vue', 'React']`
- **C.** `['React']`
- **D.** `['Angular']`

::: details Answer
`B` — `['Angular', 'Vue', 'React']`
:::

---

## Q11 <Badge type="info" text="End Term · 06 May 2026" />

A student is going on a trip and wants to check whether all essential items are packed. The application uses Vue 2 and Vuex to manage the list of packed items. The following Vue application is incomplete. Two lines of code are missing and are marked as `Line X` and `Line Y`.

```html
<div id="app">
  <h3>Trip Essentials</h3>

  <ul>
    <li v-for="item in packedItems" :key="item">
      {{ item }}
    </li>
  </ul>

  <button @click="packItem('Passport')">Pack Passport</button>
</div>

<script>
const store = new Vuex.Store({
  state: {
    packed: []
  },
  mutations: {
    ADD_ITEM(state, item) {
      state.packed.push(item);
    }
  }
});

new Vue({
  el: "#app",
  store,
  computed: {
    /* Line X */
  },
  methods: {
    packItem(item) {
      /* Line Y */
    }
  }
});
</script>
```

Which of the following options correctly fills `Line X` and `Line Y` so that the application works as expected?

- **A.**
  ```js
  // Line X
  packedItems() {
    return this.store.state.packed;
  }

  // Line Y
  this.store.commit("ADD_ITEM", item);
  ```
- **B.**
  ```js
  // Line X
  packedItems() {
    return this.$store.state.packed;
  }

  // Line Y
  this.$store.commit("ADD_ITEM", item);
  ```
- **C.**
  ```js
  // Line X
  packedItems() {
    return this.$store.packed;
  }

  // Line Y
  this.commit("ADD_ITEM", item);
  ```
- **D.**
  ```js
  // Line X
  packedItems: this.$store.state.packed

  // Line Y
  this.$store.dispatch("ADD_ITEM", item);
  ```

::: details Answer
`B`
:::

---

## Q12 <Badge type="info" text="End Term · 13 Sep 2026" />

Consider the following Vuex store:

```js
const store = new Vuex.Store({
  state: {
    temperature: 30
  },
  getters: {
    weatherStatus(state) {
      return state.temperature >= 35 ? "Hot" : "Normal"
    }
  }
})
```

The `weatherStatus` getter is used in a Vue component as shown below:

```js
computed: {
  weatherStatus() {
    return this.$store.getters.weatherStatus
  }
}
```

Now suppose the Vuex getter `weatherStatus` is removed, while the temperature state continues to be updated through Vuex mutations. Which of the following implementations correctly recreates `weatherStatus` in the component so that it automatically reacts whenever the Vuex `temperature` changes?

- **A.**
  ```js
  computed: {
    weatherStatus() {
      return this.$store.state.temperature >= 35
        ? "Hot"
        : "Normal"
    }
  }
  ```
- **B.**
  ```js
  watch: {
    weatherStatus() {
      return this.$store.state.temperature >= 35
        ? "Hot"
        : "Normal"
    }
  }
  ```
- **C.**
  ```js
  methods: {
    weatherStatus() {
      this.$store.state.temperature >= 35
        ? "Hot"
        : "Normal"
    }
  }
  ```
- **D.**
  ```js
  watch: {
    weatherStatus() {
      return this.$store.state.temperature >= 35 }
  }
  ```

::: details Answer
`A`
:::

---

## Q13 <Badge type="info" text="End Term · 13 Sep 2026" />

A developer has just created a new Vue 2 project using Vue CLI and the following `package.json` was generated.

`package.json`

```json
{
  "name": "my-vue-app",
  "version": "0.1.0",
  "scripts": {
    "serve": "vue-cli-service serve",
    "build": "vue-cli-service build",
    "lint": "vue-cli-service lint"
  },
  "dependencies": {
    "vue": "^2.6.14"
  },
  "devDependencies": {
    "@vue/cli-service": "^5.0.0",
    "babel-eslint": "^10.1.0"
  }
}
```

The developer wants to view the app in the browser locally for development. They run the following command:

```bash
npm run build
```

Which of the following best describes what happens and what the developer should have run instead?

- **A.** `npm run build` launches the app on `localhost:8080` ; the developer should have run npm start to compile for production instead.
- **B.** `npm run build` and `npm run serve` do the same thing — both launch the app at `localhost:8080`
- **C.** `npm run build` is correct for local development; `npm run serve` is only used for deploying to a server.
- **D.** `npm run build` compiles and bundles the app for production into a `/dist` folder — it does not start a local server. The developer should have run `npm run serve` instead.

::: details Answer
`D`
:::

---

## Q14 <Badge type="info" text="Quiz 2 · 16 Mar 2025" />

Consider the below Vuex setup.

```js
const store = new Vuex.Store({
  state: {
    cart: [
      { id: 1, name: 'Item 1', price: 100 },
      { id: 2, name: 'Item 2', price: 200 }
    ]
  },
  getters: {
    totalPrice(state) {
      return state.cart.reduce((total, item) => total + item.price, 0);
    }
  },
  mutations: {
    addToCart(state, item) {
      state.cart.push(item);
    }
  },
  actions: {
    addItemToCart({ commit }, item) {
      commit('addToCart', item);
    }
  }
});
```

What will happen if the user dispatches the `"addItemToCart"` action to add a new item to the cart?

- **A.** The total price will remain the same until the page is refreshed.
- **B.** The total price will not reflect the new item because the getter is not reactive.
- **C.** The total price will be updated immediately in the Vuex store.
- **D.** A mutation error will occur because the `cart` array is not updated.

::: details Answer
`C` — The total price will be updated immediately in the Vuex store.
:::

---

## Q15 <Badge type="info" text="Quiz 2 · 01 Dec 2024" />

In Vuex, what is the purpose of mutations?

- **A.** To commit asynchronous operations
- **B.** To directly mutate the state
- **C.** To get the state
- **D.** To define computed properties

::: details Answer
`B` — To directly mutate the state
:::

---

## Q16 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Suppose you are organizing a felicitation program for the students with exemplary performance in the BS program. You have the scorecard of all the students. The administration has decided to shortlist the students based on the following 2 criteria:

1. The student must have an `"S"` in their MAD II project
2. The overall CGPA of the student must be greater than `8`

Fill in the `code1` & `code2`, which can be used in Vuex Store to update the `"awardees"` state variable with the objects of those students who satisfy the above-mentioned criteria. The objects to be inserted in the `"awardees"` state variable must only have the student ID and a random token generated in the `"send_task"` action function.

```js
const store = new Vuex.Store({
  state : {
    bs_program : [
      {
        student_id : 'stu1001',
        mad2_grade : 'S',
        cgpa : 8.35
      },
      {
        student_id : 'stu1002',
        mad2_grade : 'A',
        cgpa : 8.78
      },
      {
        student_id : 'stu1003',
        mad2_grade : 'S',
        cgpa : 9.1
      },
      {
        student_id : 'stu1004',
        mad2_grade : 'S',
        cgpa : 7.44
      },
    ],
    awardees : []
  },

  mutations : {
    update_final(state, payload) {
      for (student of state.bs_program)
        // code2
    }
  },
  actions : {
    send_task : function (context) {
      const token = get_token(); // generates a random token
      // code1
    }
  }
})
```

- **A.**
  ```js
  // code1:
  this.$store.commit("update_final", {"min": 8, "token": token});
  // code2:
  if (student.mad2_grade != "S" && student.cgpa > 8) {
    const obj = {};
    obj.student_id = student.student_id;
    obj.token = payload.token
    state.awardees.push(student)
  }
  ```
- **B.**
  ```js
  // code1:
  context.commit("update_final", 8, token);
  // code2:
  if (mad2_grade != "S" && cgpa > 8) {
    awardees.push(company)
  }
  ```
- **C.**
  ```js
  // code1:
  this.$store.commit("update_final", 8, token);
  // code2:
  if (mad2_grade != "S" && cgpa > 8) {
    awardees.push(company)
  }
  ```
- **D.**
  ```js
  // code1:
  context.commit("update_final", {"min": 8, "token": token});
  // code2:
  if (student.mad2_grade != "S" && student.cgpa > 8) {
    const obj = {};
    obj.student_id = student.student_id;
    obj.token = payload.token
    state.awardees.push(student)
  }
  ```

::: details Answer
`D`
:::

---

## Q17 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Which of the following statement(s) is/are incorrect regarding Vuex?

- **A.** A Vuex store provides a single source of truth that can drive the application.
- **B.** It provides a variable named `"this.$vuexstore"` to allow components to access the store data.
- **C.** A component cannot have its own local state, if the application uses Vuex.
- **D.** The mutations and actions are some constructs of a Vuex store.

::: details Answer
`B, C`
:::

---

## Q18 <Badge type="info" text="End Term · 31 Aug 2025" />

Which of the following are true about mutations and actions in Vuex?

- **A.** Actions can be asynchronous
- **B.** Only actions can call APIs through fetch call
- **C.** Mutations should modify state directly
- **D.** Mutations can be asynchronous

::: details Answer
`A, B, C`
:::

---

## Q19 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the below Vuex store configuration:

```js
const store = new Vuex.Store({
  state: {
    items: [],
  },
  mutations: {
    addItem(state, item) {
      state.items.push(item);
    },
  },
  actions: {
    addItemAsync({ commit }, item) {
      setTimeout(() => {
        commit('addItem', item);
      }, 1000);
    },
  },
});
```

If the `addItemAsync` action is dispatched with the item `'Vue.js'`, what will be the state of `items` after 2 seconds?

- **A.** `[]`
- **B.** `[ 'Vue.js', 'Vue.js' ]`
- **C.** `[ 'Vue.js' ]`
- **D.** `[ object ]`

::: details Answer
`B` — `[ 'Vue.js', 'Vue.js' ]` *(per official key)*
:::

---

## Q20 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the below Vuex setup. What is logged to the console immediately after dispatching the action?

```js
const store = new Vuex.Store({
  state: {
    value: 0
  },
  mutations: {
    setValue(state, payload) {
      state.value = payload;
    }
  },
  actions: {
    async updateValue({ commit }) {
      const newValue = await fetchData();
      commit('setValue', newValue);
    }
  }
});

function fetchData() {
  return new Promise(resolve => {
    setTimeout(() => resolve(42), 2000);
  });
}

store.dispatch('updateValue');
console.log(store.state.value);
```

- **A.** `0`
- **B.** `42`
- **C.** Undefined behavior
- **D.** `Error: Action did not resolve`

::: details Answer
`A` — `0`
:::

---

## Q21 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the below Vuex store configuration:

```js
const store = new Vuex.Store({
  state: {
    count: 0,
  },
  mutations: {
    increment(state) {
      state.count++;
    },
  },
});
```

And the below Vue component:

```html
<template>
  <div>
    <button @click="increment">Increment</button>
    <p>Count: {{ count }}</p>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex';

export default {
  computed: {
    mapState(['count']),
  },
  methods: {
    mapMutations(['increment']),
  },
};
</script>
```

What will be displayed in the placeholder `"<code v-pre>{{ count }}</code>"` on the browser after clicking the `"Increment"` button 3 times?

::: details Answer
`3`
:::

---

## Q22 <Badge type="info" text="End Term · 22 Dec 2024" />

What's the issue with this Vuex mutation? Assuming this mutation is part of Vuex store.

```js
mutations: {
  updateUser(state, userData) {
    state.user = userData
    state.lastUpdated = Date.now()
    if (userData.role === 'admin') {
      fetchAdminData().then(data => {
        state.adminData = data
      })
    }
  }
}
```

- **A.** Multiple state changes in one mutation
- **B.** Async operation in mutation
- **C.** Direct state mutation
- **D.** Both Multiple state changes in one mutation and Async operation in mutation

::: details Answer
`B` — Async operation in mutation
:::

---

## Q23 <Badge type="info" text="End Term · 22 Dec 2024" />

Given the following Vuex store setup:

```js
const store = new Vuex.Store({
  state: {
    counter: 0
  },
  mutations: {
    increment(state) {
      state.counter++;
    }
  },
  actions: {
    async incrementAsync({ commit }) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      commit('increment');
    }
  }
});
```

Assuming the store is correctly binded with a Vue app, what will be the correct behavior when the following code is executed?

`this.$store.dispatch('incrementAsync');`

- **A.** The `increment` mutation will be called immediately after the dispatch.
- **B.** The state will be updated after the asynchronous operation completes.
- **C.** The `incrementAsync` action will be executed synchronously, and `increment` will be committed before the promise resolves.
- **D.** The action will be skipped since mutations cannot be called inside actions.

::: details Answer
`B` — The state will be updated after the asynchronous operation completes.
:::

---

## Q24 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the following HTML, which includes Vue 2 and Vuex CDN links.

```html
<div id="app">
  <p v-if="userData">User: {{ userData.name }}</p>
  <p v-else>No user data available</p>
</div>

<script>
  const store = new Vuex.Store({
    state: {
      userData: null
    },
    mutations: {
      setUserData(state, data) {
        state.userData = data;
      }
    },
    actions: {
      fetchUserData({ commit }) {
        return fetch('https://httpstat.us/500')
          .then(response => {
            if (!response.ok) throw new Error('Network error');
            return response.json();
          })
          .then(data => {
            commit('setUserData', data);
          },
            error => {
              commit('setUserData', { name: 'Luke' })
            })
          .catch(() => {
            commit('setUserData', null);
          });
      }
    }
  });

  new Vue({
    el: '#app',
    store,
    created() {
      this.$store.dispatch('fetchUserData');
    },
    computed: {
      userData() {
        return this.$store.state.userData;
      }
    }
  });
</script>
```

What will be rendered on the browser, if the `fetch` request gets back `500` status code?

- **A.** The `userData` in the store is set to the data from the API.
- **B.** `User: null`
- **C.** The error will be logged, Nothing will be displayed
- **D.** `User: Luke`

::: details Answer
`D` — `User: Luke`
:::

# Week 6

*Vue Router · Global and Local Registration of components · Practical Implementation · Web Storage (`localStorage`, `sessionStorage`, `cookies`)*

<ExamFilter />

---

## Q1 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Match the following storage mechanisms used in the browser with their correct characteristics.

| Storage Type | Characteristic |
| --- | --- |
| **1.** Session Storage | **A.** Data automatically encrypts itself without developer intervention. |
| **2.** Token Storage | **B.** Data persists only until the browser/tab is closed. |
| **3.** Cookie Storage | **C.** Often used to store authentication tokens securely on the client side. |
| | **D.** Data persists across sessions, typically stored on the client and sent with every HTTP request. |

Which of the following is the correct matching?

- **A.** `1 → B, 2 → C, 3 → A`
- **B.** `1 → B, 2 → A, 3 → C`
- **C.** `1 → A, 2 → C, 3 → B`
- **D.** `1 → B, 2 → C, 3 → D`

::: details Answer
`D` — `1 → B, 2 → C, 3 → D`
:::

---

## Q2 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

Which of the following statement(s) about Web Storage APIs is/are correct?

- **A.** The `localStorage` object stores data with no expiration date, even after the browser is closed.
- **B.** The `sessionStorage` object keeps data only for the duration of the page session.
- **C.** Both `localStorage` and `sessionStorage` can store data in key-value pair format.
- **D.** Data stored in `sessionStorage` is available across different browser tabs.

::: details Answer
`A`, `B`, `C`
:::

---

## Q3 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

Which of the following statement(s) is/are true regarding Single Page Applications (SPA) and Progressive Web Apps (PWA)?

- **A.** SPAs use client-side routing to dynamically update content without full pagereloads.
- **B.** PWAs can work offline using service workers.
- **C.** SPAs always require a server-side language to handle routing.
- **D.** PWAs can be added to a device’s home screen like native apps.

::: details Answer
`A`, `B`, `D`
:::

---

## Q4 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

The following code is using Vue 2 and Vue router 3 running on `http://127.0.0.1:5500`.

Filename: `index.html`

```html
<body>
  <div id="app"></div>
  <script src="app.js" type="module"></script>
</body>
```

Filename: `router.js`

```js
const Home = { template: "<div>Home Page</div>" };
const Dashboard = {
  template: "<div>Dashboard <router-view></router-view></div>",
};
const Stats = { template: "<p>Stats Component</p>" };
const Settings = { template: "<p>Settings Component</p>" };
const NotFound = { template: "<div>404 Not Found</div>" };

const router = new VueRouter({
  routes: [
    { path: "/", component: Home },
    {
      path: "/dashboard",
      component: Dashboard,
      children: [
        { path: "stats", component: Stats },
        { path: "settings", component: Settings },
      ],
    },
    { path: "*", component: NotFound },
  ],
});
export default router;
```

Filename: `app.js`

```js
import router from "./router.js";

new Vue({
  el: "#app",
  router,
  template: `<div><router-view></router-view></div>`,
});
```

What will be displayed when the user visits `http://127.0.0.1:5500/#/dashboard/stats`?

- **A.** `Dashboard only`
- **B.** `Stats Component only`
- **C.** `DashboardStats Component`
- **D.** `404 Not Found`

::: details Answer
`C` — `DashboardStats Component`
:::

---

## Q5 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

Consider the below application with markup `index.html` and JavaScript file `app.js`.

Filename: `index.html`

```html
<div id="app"></div>
<script src="app.js"></script>
```

Filename: `app.js`

```js
const inventory = {
    101: {product: "Canvas", quantity: 15, warehouse: 3},
    102: {product: "Brushes", quantity: 8, warehouse: 2}
}

const errorPage = {
    template: `<h1>Item not found in inventory!</h1>`
}

const productDetails = {
    template: `<h1>{{item.product}} - {{item.quantity}} units stored in
                   {{item.warehouse}} locations.</h1>`,
    data() {
        return {item: inventory[this.$route.params.productId]}
    },
    watch: {
        '$route'(to, from) {
            this.item = inventory[to.params.productId]
        }
    }
}

const router = new VueRouter({
    mode: 'history',
    routes: [
        { path: '/inventory/:productId', component: productDetails },
        { path: '*', component: errorPage },
    ],
})

new Vue({
    el: '#app',

    template: '<div><router-view /></div>',
    router,
})
```

Suppose the application is running on `"http://localhost:3000"`, select the correct option(s)?

- **A.** For the endpoint, `http://localhost:3000/inventory/101`, The browser will render:
  `Canvas - 15 units stored in 3 locations.`
- **B.** For the endpoint, `http://localhost:3000/#/inventory/102`, The browser will render:
  `Brushes - 8 units stored in 2 locations.`
- **C.** For the endpoint, `http://localhost:3000/inventory`, The browser will render:
  `Item not found in inventory!`
- **D.** For the endpoint, `http://localhost:3000/inventory/103`, The browser will render:
  `Item not found in inventory!`
- **E.** For the endpoint, `http://localhost:3000/products/101`, The browser will render:
  `Item not found in inventory!`

::: details Answer
`A`, `C`, `E`
:::

---

## Q6 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

The following code is using Vue 2 and Vue router 3 running on `http://127.0.0.1:5500`.

Filename: `index.html`

```html
<body>
  <div id="app"></div>
  <script src="app.js" type="module"></script>
</body>
```

Filename: `router.js`

```js
const Home = { template: "<div>Home Page</div>" };
const Dashboard = {
  template: "<div>Dashboard <router-view></router-view></div>",
};
const Stats = { template: "<p>Stats Component</p>" };
const Settings = { template: "<p>Settings Component</p>" };
const NotFound = { template: "<div>404 Not Found</div>" };

const router = new VueRouter({
  routes: [
    { path: "/", component: Home },
    {
      path: "/dashboard",
      component: Dashboard,
      children: [
        { path: "stats", component: Stats },
        { path: "settings", component: Settings },
      ],
    },
    { path: "*", component: NotFound },
  ],
});
export default router;
```

Filename: `app.js`

```js
import router from "./router.js";

new Vue({
  el: "#app",
  router,
  template: `<div><router-view></router-view></div>`,
});
```

What will be displayed when the user visits the following URLs?

1. `http://127.0.0.1:5500/#/dashboard/unknown`
2. `http://127.0.0.1:5500/#/dashboards/stats`

- **A.** `Both will show Dashboard`
- **B.** `1: Dashboard, 2: 404 Not Found`
- **C.** `1: Dashboard, 2: Stats Component`
- **D.** `Both will show 404 Not Found`

::: details Answer
`D` — Both will show 404 Not Found
:::

---

## Q7 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Consider the following Vue.js application with two different route scenarios and a component that uses reactive data binding:

Scenario: An e-commerce application where:
- Product list component displays products filtered by category
- Category changes through router parameters: `/products/:category`
- When a user navigates from `/products/electronics` to `/products/books`, the product list should update

Component Code:

```js
const ProductList = {
  template: `<div>{{ filteredProducts }}</div>`,
  data() {
    return {
      allProducts: [
        { id: 1, name: 'Laptop', category: 'electronics' },
        { id: 2, name: 'Novel', category: 'books' },
        { id: 3, name: 'Phone', category: 'electronics' }
      ],
      displayedProducts: null
    }
  },
  computed: {
    filteredProducts() {
      return this.allProducts.filter(p => p.category === this.$route.params.category);
    }
  },
  watch: {
    '$route.params.category': function(newCategory) {
      this.displayedProducts = this.filteredProducts;
    }
  }
}
```

If the developer changed the template to use `displayedProducts` instead of `filteredProducts`, what would be the most likely issue?

- **A.** Performance would improve because computed properties are slower than data
- **B.** The initial page load would show an empty list, and only after navigation would data appear correctly
- **C.** There would be no difference because both will update at the same time
- **D.** The application would crash because `displayedProducts` is reactive

::: details Answer
`B` — The initial page load would show an empty list, and only after navigation would data appear correctly
:::

---

## Q8 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Which of the following statements best describes a permalink?

- **A.** A temporary URL generated for a single browsing session
- **B.** A stable URL that uniquely identifies a specific resource and is not expected to change
- **C.** A human-readable URL used only for navigation menus
- **D.** A URL that depends on the user’s login session or device

::: details Answer
`B` — A stable URL that uniquely identifies a specific resource and is not expected to change
:::

---

## Q9 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Consider the following markup `index.html` and JavaScript `app.js` for a Vue application.

`app.js`:

```js
const player = {
  template: `<div>
    <h1> Name: {{ name }}</h1>
    <router-view />
  </div>`,
  props: ['name'],
}

const test = {
  template: '<div><h1> Test Runs: {{ runs }} </h1></div>',
  data() {
    return { runs: 5000 }
  },
}

const oneDay = {
  template: '<div><h1> Oneday Runs: {{ runs }} </h1></div>',
  data() {
    return { runs: 10000 }
  },
}

const routes = [
  {
    path: '/player/:name',
    component: player,
    children: [
      { path: '', component: oneDay },
      { path: 'test', component: test },
      { path: 'oneday', component: oneDay },
    ],
    props: true,
  },
  { path: '*', component: test },
]
const router = new VueRouter({
  routes,
  base: '/',
})

const app = new Vue({
  el: '#app',
  router
})
```

`index.html`:

```html
<div id="app">
    <router-view></router-view>
</div>
<script src="app.js"></script>
```

Suppose the application is running on `http://localhost:8080`, and the user visits the URL `http://localhost:8080/#/player/rohit/t20`. What will be rendered by the browser?

- **A.** `Name: Rohit Oneday Runs: 10000`
- **B.** `Test Runs: 5000`
- **C.** `Name: Rohit Test Runs: 5000`
- **D.** `Oneday Runs: 10000`

::: details Answer
`B` — `Test Runs: 5000`
:::

---

## Q10 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Consider the following html `index.html` and JavaScript `app.js` for a Vue application:

File: `index.html`

```html
<div id="app">
    <router-view></router-view>
</div>
<script src="app.js"></script>
```

File: `app.js`

```js
const Waterfall = {
  template: `<p>{{ result }}</p>`,
  data() {
    return {
      districts: [
        { district: "Satara", waterfall: "Vajrai Waterfall" },
        { district: "Shivamogga", waterfall: "Kunchikal Waterfalls" },
        { district: "South Goa", waterfall: "Dudhsagar Falls" },
        { district: "Rewa", waterfall: "Bahuti Falls" }
      ],
      result: ""
    };
  },
  created() {
    const letter = this.$route.params.alpha.toLowerCase();

    for (let i = 0; i < this.districts.length; i++) {
      if (this.districts[i].waterfall[0].toLowerCase() === letter) {
        this.result = this.districts[i].district;
        break;
      }
    }
  }
};

const router = new VueRouter({
  routes: [
    {
      path: "/:alpha",
      component: Waterfall
    }
  ]
});

new Vue({
  el: "#app",
  router
});
```

Suppose the application is running on `http://localhost:8080`, and the user visits the URL `http://localhost:8080/#/b`. What will be rendered by the browser?

- **A.** `Shivamogga`
- **B.** `South Goa`
- **C.** `Rewa`
- **D.** `Satara`

::: details Answer
`C` — `Rewa`
:::

---

## Q11 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Consider a scenario involving `localStorage`, Promise chains, and Vue lifecycle hooks:

Scenario: A user authentication system where:
- On app initialization, the app checks `localStorage` for a stored user token
- If a token exists, it validates the token asynchronously (via a Promise)
- Based on validation, different UI components are rendered
- The user navigates between different views

Code in `mounted()` hook:

```js
mounted() {
  const storedToken = localStorage.getItem('userToken');
  if (storedToken) {
    this.validateToken(storedToken)
      .then(user => {
        this.user = user;
        this.isAuthenticated = true;
      })
      .catch(err => {
        localStorage.removeItem('userToken');
        this.isAuthenticated = false;
      });
  }
}
```

Which of the following statements is/are CORRECT about this implementation?

- **A.** If the page is refreshed while the Promise is pending, the token will be lost because `localStorage` is cleared on refresh
- **B.** If token validation fails, the token is removed from storage, preventing automatic login on future page loads
- **C.** The `isAuthenticated` flag might be `false` even though a `storedToken` exists, until the Promise validation completes
- **D.** `sessionStorage` should be used instead of `localStorage` because user tokens should not persist across browser sessions
- **E.** If the user navigates to a different route while validation is pending, the Promise will still complete and update the user data

::: details Answer
`B`, `C`, `E`
:::

---

## Q12 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

Consider the following javascript code:

```js
function addProduct(product) {
    let products = JSON.parse(localStorage.getItem('products')) || [];
    products.push(product);
    localStorage.setItem('products', JSON.stringify(products));
}

function getProducts() {
    return JSON.parse(localStorage.getItem('products')) || [];
}

addProduct({ id: 3, name: 'Tablet' }.name);
console.log(getProducts());
```

The above code is initially loaded on the browser and then the browser is refreshed two times. What will be the final output?

- **A.** `['Tablet', 'Tablet']`
- **B.** `['Tablet', 'Tablet', 'Tablet']`
- **C.** `[{ id: 3, name: 'Tablet' }]`
- **D.** `[undefined]`

::: details Answer
`B` — `['Tablet', 'Tablet', 'Tablet']`
:::

---

## Q13 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

In a Vue Router app, a developer uses:
- `children` inside a parent route,
- `{ path: '*', component: NotFound }`,
- `this.$router.go(-1)` inside a method.

Which statements are correct?

- **A.** `children` can be used to organize nested routes under a parent route.
- **B.** `*` can act as a fallback for unknown routes.
- **C.** `this.$router.go(-1)` tries to go back one step in browser history.
- **D.** Vue Router removes the need for route components.

::: details Answer
`A`, `B`, `C`
:::

---

## Q14 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

Read the following code carefully and answer the given sub questions:

`file1`: `router/index.js`

```js
const routes = [
  {
    path: "/",
    name: "Home",
    component: HomeComponent
  },
  {
    path: "/profile/:username",
    name: "UserProfile",
    component: ProfileComponent
  },
  {
    path: "/settings",
    name: "Settings",
    component: SettingsComponent
  }
];

const router = new VueRouter({ routes });
```

`file2`: `ProfileComponent.vue`

```html
<template>
  <div>
    <h1>Welcome, {{ username }}</h1>
    <button @click="goToSettings">Go to Settings</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      username: ""
    };
  },
  created() {
    this.username = _______________________________; // Line A
  },
  methods: {
    goToSettings() {
      this.$router.push(___________________________); // Line B
    }
  }
};
</script>
```

### Q14.1

What should be filled in at Line A to correctly read the username from the URL?

- **A.** `this.$router.params.username`
- **B.** `this.$route.params.username`
- **C.** `this.$router.query.username`
- **D.** `this.$route.query.username`

::: details Answer
`B` — `this.$route.params.username`
:::

### Q14.2

What should be filled in at Line B to navigate to the Settings page?

- **A.** `{ path: "Settings" }`
- **B.** `{ path: "SettingsComponent" }`
- **C.** `{ name: "Settings" }`
- **D.** `{ name: "SettingsComponent" }`

::: details Answer
`C` — `{ name: "Settings" }`
:::

---

## Q15 <Badge type="info" text="End Term · 18 Dec 2025" />

Consider the following Vue Router setup and HTML.

```js
const User = {
  template: `
    <div>
      <h2>User {{ $route.params.id }}</h2>
      <router-view></router-view>
    </div>`
};

const Overview = {
  template: `<p>User Overview</p>`
};

const Orders = {
  template: `<p>User Orders</p>`
};

const routes = [
  {
    path: "/user/:id",
    component: User,
    children: [
      { path: "", component: Overview },
      { path: "orders", component: Orders }
    ]
  }
];

const router = new VueRouter({ routes });
```

```html
<!-- html -->
<div id="app">
  <router-view></router-view>
</div>
```

Suppose the webpage is served at `http://127.0.0.1:5000`. A user visits the URL `http://127.0.0.1:5000/#/user/10/orders`. What will be rendered on the browser?

- **A.** `User Orders`
- **B.** `User 10 User Overview`
- **C.** `User 10 User Orders`
- **D.** `Nothing is rendered because sibling routes overwrite the parent route.`

::: details Answer
`C` — `User 10 User Orders`
:::

---

## Q16 <Badge type="info" text="End Term · 18 Dec 2025" />

Consider the following JavaScript code snippet where a web application manages user preferences using `localStorage`. A user opens the application, sets their theme preference to `"dark"`, refreshes the page once, closes the browser tab, and opens a new tab to reload the page. What will be the behavior of the theme preference?

```js
const setTheme = (theme) => {
  localStorage.setItem('theme', theme);
  console.log('Theme set to:', theme);
};

const getTheme = () => {
  return localStorage.getItem('theme') || 'light';
};

setTheme('dark');
console.log(getTheme());
```

- **A.** The theme will be lost because closing the browser tab clears `localStorage`
- **B.** The theme will be preserved as `"dark"` because `localStorage` persists across browser sessions
- **C.** The theme will be undefined because `localStorage` is cleared on refresh
- **D.** The theme will be reset to `"light"` when a new tab is opened

::: details Answer
`B`
:::

---

## Q17 <Badge type="info" text="End Term · 18 Dec 2025" />

A Vue Router application uses lazy-loaded route components. When a user navigates to a route with a dynamic parameter (e.g., `/product/:id`), and the computed property depends on this route parameter, what could be a potential issue if the component is not properly handling asynchronous operations?

- **A.** The component will throw a critical error and crash the application
- **B.** The computed property will return undefined because the component hasn't mounted yet
- **C.** The route parameter will not be accessible in the computed property
- **D.** The component will display data from the previously loaded route

::: details Answer
`D` — The component will display data from the previously loaded route
:::

---

## Q18 <Badge type="info" text="End Term · 18 Dec 2025" />

A developer uses `sessionStorage` to store authentication tokens in a web application. The user logs in, the token is stored, and then they close the browser window completely. When they reopen the browser later, what will happen?

```js
const saveToken = (token) => {
  sessionStorage.setItem('authToken', token);
};

const getToken = () => {
  return sessionStorage.getItem('authToken') || null;
};
```

- **A.** The token will be preserved and available in the new browser session.
- **B.** The token will be cleared because `sessionStorage` is cleared when the browser is closed.
- **C.** The token will be partially available but require re-authentication.
- **D.** The token will move to `localStorage` automatically.

::: details Answer
`B`
:::

---

## Q19 <Badge type="info" text="End Term · 18 Dec 2025" />

Consider the following Vue 2 (CDN) code. Based on the above data, answer the given subquestions.

html code:

```html
<body>
  <div id="app">
    <h2>Vue Router & Watcher Demo</h2>
    <p>Current userId: {{ userId }}</p>
    <router-link to="/user/1">User 1</router-link> |
    <router-link to="/user/2">User 2</router-link>

    <router-view></router-view>
  </div>
</body>
```

script:

```html
<script>
  const User = {
    template: "<div>User component loaded with ID: {{ $route.params.id }}</div>"
  };

  const routes = [
    { path: '/user/:id', component: User }
  ];

  const router = new VueRouter({ routes });

  new Vue({
    el: '#app',
    router,
    data: {
      userId: null
    },
    watch: {
      '$route.params.id': function(newId) {
        this.userId = newId;
      }
    }
  });
</script>
```

### Q19.1

What happens when the user clicks on `"User 2"` after initially opening `"User 1"`?

- **A.** The route changes to `/user/2` but the `userId` in `data` does not update.
- **B.** The watcher updates `userId` to `"2"`, and the `<p>` displays it instantly.
- **C.** The `router-view` still shows User 1 because watchers don’t re-render components.
- **D.** An error occurs because `$route.params.id` cannot be watched.

::: details Answer
`B` — The watcher updates `userId` to `"2"`, and the `<p>` displays it instantly.
:::

### Q19.2

Why is the watcher on `$route.params.id` necessary in this code?

- **A.** Without it, the `userId` in `data` would never change when the route changes.
- **B.** It is required because Vue Router does not automatically update component data.
- **C.** It prevents the component from being destroyed and recreated on every navigation.
- **D.** Both `Without it, the userId in data would never change when the route changes` and `It is required because Vue Router does not automatically update component data` are correct.

::: details Answer
`D`
:::

---

## Q20 <Badge type="info" text="End Term · 18 Dec 2025" />

Consider the following Vue.js application with two different route scenarios and a component that uses reactive data binding:

Scenario: An e-commerce application where:
- Product list component displays products filtered by category
- Category changes through router parameters: `/products/:category`
- When a user navigates from `/products/electronics` to `/products/books`, the product list should update

Component Code:

```js
const ProductList = {
  template: `<div>{{ filteredProducts }}</div>`,
  data() {
    return {
      allProducts: [
        { id: 1, name: 'Laptop', category: 'electronics' },
        { id: 2, name: 'Novel', category: 'books' },
        { id: 3, name: 'Phone', category: 'electronics' }
      ],
      displayedProducts: null
    }
  },
  computed: {
    filteredProducts() {
      return this.allProducts.filter(p => p.category === this.$route.params.category);
    }
  },
  watch: {
    '$route.params.category': function(newCategory) {
      this.displayedProducts = this.filteredProducts;
    }
  }
}
```

Based on the above data, answer the given subquestions.

### Q20.1

What will be rendered when the user first navigates to `/products/electronics`?

- **A.** An empty array because `displayedProducts` is initialized as `null`
- **B.** All three products because the watch handler hasn't been triggered yet
- **C.** Only the Laptop and Phone (both electronics)
- **D.** The data will show an error because the category doesn't exist in the array

::: details Answer
`C` — Only the Laptop and Phone (both electronics)
:::

### Q20.2

When the user navigates from `/products/electronics` to `/products/books`, what will happen and why?

- **A.** The computed property will not update because it's being used in a watch handler
- **B.** The computed property will automatically re-evaluate because the route parameter dependency changed
- **C.** The `displayedProducts` variable will update, but the computed property will display stale data
- **D.** Both the computed property and `displayedProducts` will update to show books

::: details Answer
`B`
:::

---

## Q21 <Badge type="info" text="End Term · 06 May 2026" />

Consider the below Vue app.

```html
<div id="app">
  <router-link to="/about">Go to About</router-link>
  <router-view></router-view>
</div>

<script>
const Home = { template: '<div>Home</div>' };
const About = { template: '<div>About</div>' };

const routes = [
  { path: '/home', component: Home },
  { path: '/about', component: About },
  { path: '*', redirect: '/about' }
];

const router = new VueRouter({ routes });
new Vue({
  el: '#app',
  router
});
</script>
```

What happens when the user navigates to an undefined route like `"/random"`?

- **A.** Browser navigates to `/random` and shows a blank page.
- **B.** Browser navigates to `/random` but renders nothing.
- **C.** Browser redirects to `/about` and displays `"About"`.
- **D.** `Error: No matching route.`

::: details Answer
`C` — Browser redirects to `/about` and displays `"About"`.
:::

---

## Q22 <Badge type="info" text="End Term · 06 May 2026" />

In a Single Page Application (SPA), what are the benefits of client-side routing over server-side routing?

- **A.** Slower navigation between pages
- **B.** Reduced load on the backend server
- **C.** Better SEO performance by default
- **D.** Seamless page transitions without full reloads

::: details Answer
`B`, `C`
:::

---

## Q23 <Badge type="info" text="End Term · 06 May 2026" />

Consider the following Vue 2 application:

```html
<div id="app">
  <h3>Selected ID: {{ currentId }}</h3>

  <router-link to="/item/1">Item 1</router-link> |
  <router-link to="/item/2">Item 2</router-link>

  <router-view></router-view>
</div>

<script>
  const Item = {
    template: `<p>Item ID from route: {{ $route.params.id }}</p>`,
    updated() {
      console.log("updated hook called");
    }
  };

  const router = new VueRouter({
    routes: [
      { path: "/item/:id", component: Item }
    ]
  });

  new Vue({
    el: "#app",
    router,
    data: {
      currentId: null
    },
    watch: {
      "$route.params.id"(newId) {
        this.currentId = newId;
      }
    }
  });
</script>
```

Assume the Vue application is loaded at the url `http://127.0.0.1:5000/#/item/1` . The user then clicks on the Item 2 router link. Based on the above data, answer the given subquestions.

### Q23.1

What happens immediately after clicking `"Item 2"`?

- **A.** The Item component is destroyed and recreated, so `updated()` is never called
- **B.** The route changes, the component is reused, and `updated()` is called
- **C.** The route changes, but neither watcher nor lifecycle hooks run
- **D.** A new Vue instance is created for the route

::: details Answer
`B`
:::

### Q23.2

Why is the `updated()` lifecycle hook triggered in this scenario?

- **A.** Because Vue Router always recreates components on navigation
- **B.** Because lifecycle hooks run on every URL change regardless of reactivity
- **C.** Because router-view forces a full re-render of the component tree
- **D.** Because a watched route parameter updates parent reactive state, triggering a component update

::: details Answer
`D`
:::

---

## Q24 <Badge type="info" text="End Term · 13 Sep 2026" />

Consider the following `index.html` and JavaScript `app.js` for a Vue application:

File: `index.html`

```html
<div id="app">
  <router-view></router-view>
</div>
```

File: `app.js`

```js
const Flights = {
  template: `<h2>{{ result }}</h2>`,

  data() {
    return {
      routes: [
        { city: "Delhi", connectedTo: ["Mumbai", "Pune"] },
        { city: "Indore", connectedTo: ["Bhopal", "Jaipur"] },
        { city: "Raipur", connectedTo: ["Nagpur", "Hyderabad"] },
        { city: "Rewa", connectedTo: ["Delhi", "Indore", "Raipur"] }
      ],
      result: ""
    };
  },

  created() {
    const destination = this.$route.params.city.toLowerCase();

    for (let i = 0; i < this.routes.length; i++) {
      const connections = this.routes[i].connectedTo;

      for (let j = 0; j < connections.length; j++) {
        if (connections[j].toLowerCase() === destination) {
          this.result = this.routes[i].city;
          break;
        }
      }

      if (this.result) {
        break;
      }
    }
  }
};

const router = new VueRouter({
  routes: [
    {
      path: "/:city",
      component: Flights
    }
  ]
});

new Vue({
  el: "#app",
  router
});
```

Suppose the application is running on `http://localhost:8080` , and the user visits the URL: `http://localhost:8080/#/raipur`. What will be rendered by the browser?

- **A.** `Delhi`
- **B.** `Indore`
- **C.** `Raipur`
- **D.** `Rewa`

::: details Answer
`D` — `Rewa`
:::

---

## Q25 <Badge type="info" text="End Term · 13 Sep 2026" />

Which of the following is/are the advantage(s) of client-side storage?

- **A.** Saving web generated documents for offline use.
- **B.** The data can be stored across devices.
- **C.** Storing personalized site preferences.
- **D.** IndexedDB API is a kind of client-side storage which can be used for audio/video files.

::: details Answer
`A`, `C`, `D`
:::

---

## Q26 <Badge type="info" text="End Term · 13 Sep 2026" />

Read the following router and component setup carefully and answer the given sub questions:

Router setup:

```js
const router = new VueRouter({
  mode: "hash",
  routes: [
    { path: "/", component: Home },
    { path: "/product/:id", name: "product", component: ProductDetail },
    { path: "/search", name: "search", component: SearchResults }
  ]
});
```

component's method:

```js
methods: {
  goToProduct() {
    this.$router.push({ name: "product", params: { id: 42 } });
  },
  goToSearch() {
    this.$router.push({
      name: "search",
      query: { keyword: "shoes", page: 2 }
    });
  }
}
```

### Q26.1

What URL does `goToProduct()` navigate the browser to?

- **A.** `/#/product/42`
- **B.** `/#/product?id=42`
- **C.** `/#/product/:id`
- **D.** `/#/42`

::: details Answer
`A` — `/#/product/42`
:::

### Q26.2

What URL does `goToSearch()` navigate the browser to?

- **A.** `/#/search/shoes/2`
- **B.** `/#/search?keyword=shoes&page=2`
- **C.** `/#/search:keyword=shoes:page=2`
- **D.** `/#/search`

::: details Answer
`B` — `/#/search?keyword=shoes&page=2`
:::

### Q26.3

Inside `SearchResults` component, what expression correctly reads the `keyword` value from the URL after navigation?

- **A.** `this.$router.query.keyword`
- **B.** `this.$route.query.keyword`
- **C.** `this.query.keyword`
- **D.** `this.$router.params.keyword`

::: details Answer
`B` — `this.$route.query.keyword`
:::

---

## Q27 <Badge type="info" text="Quiz 2 · 16 Mar 2025" />

Consider the below Vue router setup.

```js
const Product = {
  template: `<div><h1>Product {{ $route.params.id }}</h1></div>`
};

const ProductReviews = {
  template: `<div><h2>Reviews for Product</h2></div>`
};

const routes = [
  {
    path: '/products/:id',
    component: Product,
    children: [
      {
        path: 'reviews',
        component: ProductReviews
      }
    ]
  }
];

const router = new VueRouter({
  routes
});
```

What will be the behavior when the user visits `"/products/123/reviews"`?

- **A.** The `Product` component will be displayed with the id `123`, and the `ProductReviews` component will be displayed as a child route.
- **B.** The `Product` component will not display anything because the `reviews` path is incorrectly nested.
- **C.** Only the `ProductReviews` component will be displayed, and the `Product` component will be ignored.
- **D.** A 404 error will be shown because the `/reviews` route cannot be accessed as a child route.

::: details Answer
`A`
:::

---

## Q28 <Badge type="info" text="Quiz 2 · 16 Mar 2025" />

Consider the below Vue router setup.

Note: Assume that the API `"/api/users/userId"` is operational and returns the user's data including name.

```js
const UserProfile = {
  template: `<div><h2>User Profile</h2><p>{{ user.name }}</p></div>`,
  data() {
    return {
      user: {}
    };
  },
  created() {
    this.fetchUserData();
  },
  methods: {
    async fetchUserData() {
      const userId = this.$route.query.userId;
      const response = await fetch(`/api/users/${userId}`);
      this.user = await response.json();
    }
  }
};

const routes = [
  { path: '/user', component: UserProfile }
];

const router = new VueRouter({
  routes
});
```

What will happen if the user navigates to `"/user?userId=123"`?

- **A.** The component will display the user's name (fetched from API) correctly as expected.
- **B.** The component will show because the API call will never be triggered.
- **C.** The component will always show an empty profile because the `userId` query parameter is not reactive.
- **D.** The component will throw an error because `this.$route.query` is not defined.

::: details Answer
`A`
:::

---

## Q29 <Badge type="info" text="Quiz 2 · 16 Mar 2025" />

What will be the visited pages history when the user navigates between pages and refreshes the page?

```html
<template>
  <div>
    <button @click="goToPage('Home')">Go to Home</button>
    <button @click="goToPage('About')">Go to About</button>
    <button @click="goToPage('Contact')">Go to Contact</button>

    <div v-if="visitedPages.length">
      <h3>Visited Pages:</h3>
      <ul>
        <li v-for="(page, index) in visitedPages" :key="index">{{ page }}</li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      visitedPages: []
    };
  },
  mounted() {
    const storedPages = JSON.parse(sessionStorage.getItem('visitedPages')) || [];
    this.visitedPages = storedPages;
  },
  methods: {
    goToPage(page) {
      this.visitedPages.push(page);
      sessionStorage.setItem('visitedPages', JSON.stringify(this.visitedPages));
      this.$router.push(`/${page.toLowerCase()}`);
    }
  }
};
</script>
```

- **A.** The list of visited pages will reset to empty after the page is refreshed.
- **B.** The list of visited pages will be updated with the current page after every navigation and will not reset even after reload.
- **C.** The navigation history will not be stored in `sessionStorage`.
- **D.** All of these

::: details Answer
`B`
:::

---

## Q30 <Badge type="info" text="Quiz 2 · 16 Mar 2025" />

Consider the below Vue.js application.

```html
<template>
  <div>
    <input v-model="name" placeholder="Enter name">
    <input v-model="email" placeholder="Enter email">
    <button @click="submitForm">Submit</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      name: '',
      email: ''
    };
  },
  mounted() {
    if (localStorage.getItem('formData')) {
      const savedData = JSON.parse(localStorage.getItem('formData'));
      this.name = savedData.name;
      this.email = savedData.email;
    }
  },
  watch: {
    name(newVal) {
      localStorage.setItem('formData', JSON.stringify({ name: newVal, email: localStorage.email }));
    },
    email(newVal) {
      localStorage.setItem('formData', JSON.stringify({ name: localStorage.name, email: newVal }));
    }
  },
  methods: {
    submitForm() {
      localStorage.removeItem('formData');
      this.name = '';
      this.email = '';
    }
  }
};
</script>
```

What will happen if the user submits the form and reloads the page?

- **A.** The form data will persist in the input fields even after submission and page reload.
- **B.** The form data will be cleared after submission, and no data will appear after a page reload.
- **C.** The form data will appear in the inputs after submission and page reload, but only until the user starts typing again.
- **D.** The page will go blank.

::: details Answer
`B`
:::

---

## Q31 <Badge type="info" text="Quiz 2 · 01 Dec 2024" />

Consider the below Vuex implementation.

```js
const store = new Vuex.Store({
  state: {
    token: sessionStorage.getItem('authToken') || null
  },
  mutations: {
    setToken(state, token) {
      state.token = token;
      sessionStorage.setItem('authToken', token);
    },
    clearToken(state) {
      state.token = null;
      sessionStorage.removeItem('authToken');
    }
  },
  actions: {
    login({ commit }, token) {
      commit('setToken', token);
    },
    logout({ commit }) {
      commit('clearToken');
    }
  }
});
```

After the user logs in with a token and refreshes the page, what will happen to the Vuex state and the session storage?

- **A.** The session storage will reset, but the Vuex state will still contain the `"authToken"`.
- **B.** Both the Vuex state and the `sessionStorage` will retain the token after the page refresh.
- **C.** The Vuex state will load the token from `sessionStorage` after the page refresh.
- **D.** The token will be lost from both the Vuex state and `sessionStorage` after the page refresh.

::: details Answer
`C` — The Vuex state will load the token from `sessionStorage` after the page refresh.
:::

---

## Q32 <Badge type="info" text="Quiz 2 · 01 Dec 2024" />

Consider the following HTML, which includes Vue 2 and Vue Router 3 CDN links.

```html
<body>
  <div id="app"></div>
  <script>
    const Home = { template: `<h1>Home</h1>` }
    const NewestComments = { template: `<h3>Newest Comments</h3>` }
    const TopComments = { template: `<h3>Top Comments</h3>` }
    const SearchResults = { template: `<h3>Search Results</h3>` }
    const TopBar = { template: `<h3>Topbar</h3>` }
    const NavBar = { template: `<h3>Navbar</h3>` }
    const VideoDetail = { template: `<div>Video Details <router-view />
                                  </div>` }

    const routes = [
      { path: '/', component: Home },
      {
        path: '/video/:id',
        component: VideoDetail,
        props: true,
        children: [
          { path: 'comments/top', component: TopComments },
          { path: 'comments/newest', component: NewestComments }
        ]
      },
      { path: '/search/:query', component: SearchResults, props: true }
    ];

    new Vue({
      el: '#app',
      template: `<div>
                  <TopBar />
                  <NavBar />
                  <router-view />
                </div>`,
      router: new VueRouter({ routes }),
      components: { TopBar, NavBar }
    })
  </script>
</body>
```

Given this router setup, which of the following will happen when a user navigates to `localhost:5000/#/video/5/comments/newest`, assuming the webpage is hosted on `localhost:5000`?

- **A.** The `TopNavbar` and `Navbar` components will remain visible, and the `NewestComments` component will be displayed inside the `VideoDetail` component.
- **B.** The `Home` component will be visible.
- **C.** The `TopComments` component will be displayed.
- **D.** No component will be shown.

::: details Answer
`A`
:::

---

## Q33 <Badge type="info" text="Quiz 2 · 01 Dec 2024" />

Consider the below Vue component.

```html
<template>
  <div>
    <button @click="setDarkMode">Dark Mode</button>
    <button @click="setLightMode">Light Mode</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      theme: localStorage.getItem('theme') || 'light'
    };
  },
  methods: {
    setDarkMode() {
      this.theme = 'dark';
      localStorage.setItem('theme', 'dark');
    },
    setLightMode() {
      this.theme = 'light';
      localStorage.setItem('theme', 'light');
    }
  }
};
</script>
```

Which of the following statement(s) is/are correct about the behavior of the above component?

- **A.** The theme will persist across page reloads because it is stored in `localStorage`.
- **B.** If the user opens a new tab, the theme will reset to `'light'` in that new tab.
- **C.** The theme will reset to `'light'` every time the page is refreshed.
- **D.** The theme will be shared across all open tabs, as `localStorage` is accessible across tabs of the same origin.

::: details Answer
`A, D`
:::

---

## Q34 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Consider the following application with markup `index.html` and script `app.js`.

`index.html`:

```html
<body>
  <div id="app">
    <router-view></router-view>
  </div>
</body>
```

`app.js`:

```js
const Header = {
  template: `<div>This is header <router-view /> </div>`,
}
const Error = {
  template: '<div> 404 Page not found</div>',
}
const Profile = {
  template: `<div> Welcome to profile page</div>`,
}
const routes = [
  {
    path: '/',
    component: Header,
    children: [
      { path: 'profile', component: Profile },
      { path: '*', component: Error },
    ],
  },
]
const router = new VueRouter({
  routes,
})
new Vue({
  el: '#app',
  router,
})
```

Suppose the application is running on `http://127.0.0.1:8080`. What will be rendered in the browser?

- **A.** `This is header404 Page not found`
- **B.** `404 Page not foundThis is header`
- **C.** `Welcome to profile pageThis is header`
- **D.** `This is headerWelcome to profile page`

::: details Answer
`A` — `This is header404 Page not found`
:::

---

## Q35 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Consider the following Vue application with markup `"index.html"` and JavaScript file `"app.js"`.

`index.html`:

```html
<div id = "app">
  <input v-model = "phrase" @input = "compute_marks">
  <p> {{marks}} </p>
</div>
<script src = "app.js"></script>
```

`app.js`:

```js
new Vue({
  el : "#app",
  data : {
    phrase : "AppDev",
    marks : 50,
  },

  mounted() {
    this.phrase = "Bravo";
    this.marks = 50;

    if (localStorage.marks) {
      this.phrase += "2";
      this.marks = parseInt(localStorage.marks) + 20;
    }
    else {
      this.phrase += "1";
      this.marks += 10;
    }
  },

  methods : {
    compute_marks() {
      localStorage.setItem("phrase", this.phrase);
      localStorage.setItem("marks", this.marks + 10);
    }
  }
})
```

Suppose you open `"index.html"` file in a browser, and type the text `"Hurray"` in the text box shown (after removing the previous text, if any), and hard refresh the page 7 times, without clicking anywhere. What will be the value shown in the text box, and the `"marks"` placeholder, respectively?

Tip: The `"oninput"` event occurs immediately after the value of an element has changed.

- **A.** `Bravo1, 70`
- **B.** `Bravo2, 90`
- **C.** `Bravo1, 60`
- **D.** `Bravo2, 70`
- **E.** `Bravo1, 80`

::: details Answer
`B` — `Bravo2, 90`
:::

---

## Q36 <Badge type="info" text="Quiz 2 · 04 Aug 2024" />

Consider the below Vue component template and script definitions that use Vue router.

Vue component template:

```html
<template>
  <div>
    <h1>{{ pageAction }}</h1>
    <router-link to="/login" v-if="showLogin">Login</router-link>
    <router-link to="/register" v-if="showRegister">Register</router-link>
    <router-view></router-view>
  </div>
</template>
```

Filename: `script.js`

```html
<script>
export default {
  name: 'App',
  data() {
    return {
      pageAction: 'Login or Signup',
      showLogin: true,
      showRegister: false,
    };
  },
  watch: {
    '$route.path'() {
      if (this.$route.path === '/login') {
        this.showRegister = true;
        this.showLogin = false;
        this.pageAction = 'Login Page';
      } else if (this.$route.path === '/register') {
        this.showRegister = false;
        this.showLogin = true;
        this.pageAction = 'Register Page';
      } else {
        this.pageAction = 'Login or Signup';
      }
    },
  },
};
</script>
```

Assuming that the corresponding routes are properly configured, what does this component structure accomplish?

- **A.** As soon as the app is run by a client, it displays a web page with a heading title `"Login or Signup"` and two navigation links to `"Login"` and `"Register"`
- **B.** It dynamically updates the heading title based on the route and conditionally shows navigation links to `"Login"` and `"Register"`
- **C.** It has a bug and will throw a runtime error.
- **D.** The heading title is populated with the value `"Login or Signup"` when the user opens the app for the first time.

::: details Answer
`B, D`
:::

---

## Q37 <Badge type="info" text="End Term · 31 Aug 2025" />

Consider the following JavaScript code running in a browser:

```js
localStorage.setItem('score', '10');
sessionStorage.setItem('multiplier', '3');

for (let i = 0; i < 2; i++) {
  let score = localStorage.getItem('score');
  let multiplier = sessionStorage.getItem('multiplier');

  score = score + 5;
  multiplier = multiplier * 2;

  localStorage.setItem('score', score);
  sessionStorage.setItem('multiplier', multiplier);
}

console.log(localStorage.getItem('score'));
console.log(sessionStorage.getItem('multiplier'));
```

What will be the output in the browser console?

- **A.**
  ```text
  20
  12
  ```
- **B.**
  ```text
  20
  NaN
  ```
- **C.**
  ```text
  NaN
  12
  ```
- **D.** None of these *(actual output: `1055` and `12`)*

::: details Answer
`D` — None of these
:::

---

## Q38 <Badge type="info" text="End Term · 31 Aug 2025" />

Given this Vue Router setup:

```js
const routes = [
  { path: '/user/:id/profile', component: UserProfile },
  { path: '/user/:id', component: User },
  { path: '*', component: NotFound },
  { path: '/user/:id/settings', component: UserSettings },
];
```

What component renders for URL `/user/123/settings`?

- **A.** `UserProfile`
- **B.** `User`
- **C.** `NotFound`
- **D.** `UserSettings`

::: details Answer
`C` — `NotFound`
:::

---

## Q39 <Badge type="info" text="End Term · 31 Aug 2025" />

Consider the following Vue Router configuration in a Vue 2 application:

```js
const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/user/:id',
    name: 'UserProfile',
    component: UserProfile
  },
  {
    path: '/product/:category/:id',
    name: 'ProductDetail',
    component: ProductDetail
  }
];
```

In a Vue component, you have these navigation methods:

```html
<template>
  <div>
    <button @click="goToUser">View User</button>
    <button @click="goToProduct">View Product</button>
    <router-link :to="{ name: 'Home' }">Home</router-link>
  </div>
</template>

<script>
export default {
  methods: {
    goToUser() {
      this.$router.push({ name: 'UserProfile', params: { id: 123 } });
    },
    goToProduct() {
      this.$router.push({ name: 'ProductDetail',
                          params: { category: 'electronics', id: 456}
                        });
    },
    navigateOne() {
      this.$router.push({ name: 'UserProfile', params: { id: 555 },
                          query: { tab: 'settings'}
                        });
    },
    navigateTwo() {
      this.$router.replace({ name: 'Home' });
    },
    goBack() {
      this.$router.go(-1);
    }
  }
}
</script>
```

### Q39.1

What URLs will be generated when the user clicks each navigation element?

- **A.** User button: `/user`, Product button: `/product`, Home link: `/home`
- **B.** User button: `/user/123`, Product button: `/product/electronics/456`, Home link: `/`
- **C.** User button: `/UserProfile/123`, Product button: `/ProductDetail/electronics/456`, Home link: `/Home`
- **D.** User button: `/user?id=123`, Product button: `/product?category=electronics&id=456`, Home link: `/`

::: details Answer
`B`
:::

### Q39.2

Using the same Vue Router configuration from the previous question, Select ALL correct statements about these navigation methods.

- **A.** The `"View User"` link will navigate to `/user/789` and match the `UserProfile` route
- **B.** The `navigateOne()` method will create URL `/user/555?tab=settings`
- **C.** The `$router.replace()` method adds a new entry to the browser history
- **D.** The `$router.go(-1)` method navigates to the previous page in browser history

::: details Answer
`B, D`
:::

---

## Q40 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the below Vue app.

```html
<div id="app">
  <router-link to="/foo">Go to Foo</router-link>
  <router-view></router-view>
</div>
<script>
const Foo = { template: '<div>Foo</div>' };
const Bar = { template: '<div>Bar</div>' };

const routes = [
  { path: '/foo', component: Foo },
  { path: '/bar', component: Bar },
  { path: '/', component: Bar }
];

const router = new VueRouter({ routes });

new Vue({
  el: '#app',
  router
});
</script>
```

What happens when the user clicks `"Go to Foo"`?

- **A.** Browser navigates to `/foo` and displays `"Foo"`.
- **B.** Browser navigates to `/foo` but displays nothing.
- **C.** Error: No matching route.
- **D.** None of these

::: details Answer
`A` — Browser navigates to `/foo` and displays `"Foo"`.
:::

---

## Q41 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the following JavaScript code.

```js
function addItemToCart(item) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(item);
  localStorage.setItem('cart', JSON.stringify(cart));
}

function getCartItems() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

addItemToCart({ id: 1, name: 'Laptop' }.name);
console.log(getCartItems());
```

The above code is initially loaded on the browser and then the browser is refreshed two times. What will be the final output?

- **A.** `[]`
- **B.** `['Laptop', 'Laptop', 'Laptop']`
- **C.** `[{ id: 1, name: 'Laptop' }]`
- **D.** `[undefined]`

::: details Answer
`B` — `['Laptop', 'Laptop', 'Laptop']`
:::

---

## Q42 <Badge type="info" text="End Term · 22 Dec 2024" />

Which of the following statements is FALSE?

- **A.** `Cache-Control: no-store` prevents caching
- **B.** `ETag` helps validate cache freshness
- **C.** Data stored in `sessionStorage` remains available even after the browser is closed and reopened.
- **D.** `localStorage` has larger storage limit than cookies

::: details Answer
`C`
:::

---

## Q43 <Badge type="info" text="End Term · 22 Dec 2024" />

Consider the below Vue router configuration.

```js
const routes = [
  {
    path: '/user/:id',
    component: UserProfile
  }
];

const router = new VueRouter({
  routes
});
```

Which of the following is a valid way to access the `"id"` parameter inside the `UserProfile` component?

- **A.** `this.$route.params.id`
- **B.** `this.$router.params.id`
- **C.** `this.$route.query.id`
- **D.** `this.$route.params['id']`

::: details Answer
`A, D`
:::

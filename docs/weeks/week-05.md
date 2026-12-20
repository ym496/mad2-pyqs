# Week 5

*`fetch` API with Promise and `async`/`await`*

<ExamFilter />

---

## Q1 <Badge type="info" text="Quiz 1 · 15 Nov 2026" />

Consider the following two ES6 modules in a web application.

`api.js`:

```js
export async function fetchUser() {
    const response = await fetch("/user");
    return response.json();
}
```

`app.js`:

```js
import { fetchUser } from "./api.js";

async function showUser() {
    const user = await fetchUser();
    const { name, email } = user;

    console.log(name);
    console.log(email);
}

showUser();
```

Assume the server returns:

```json
{
    "name": "Rahul",
    "email": "rahul@example.com",
    "age": 25
}
```

Which statement(s) correctly describe(s) the execution?

- **A.** `fetchUser()` cannot be imported because asynchronous functions cannot be exported from a module.
- **B.** `await fetchUser()` waits for the user data, and object destructuring extracts `name` and `email` from the returned object; the output is Rahul followed by rahul@example.com.
- **C.** `const { name, email } = user` creates an array containing `name` and `email` , so the output will contain the first two properties of the JSON object.
- **D.** `showUser()` executes `console.log()` before `fetchUser()` finishes because JavaScript does not wait for asynchronous operations.

::: details Answer
`B`
:::

---

## Q2 <Badge type="info" text="Quiz 2 · 03 Aug 2025" />

Suppose a client wants to make a **POST** request using the Fetch API to a public endpoint at `/api/submit`, which includes sending a **data** object as JSON in the request body.

```js
const data = {
  name: "Aditya",
  score: 95,
};

fetch("/api/submit", {
  method: "POST",
  headers: {
    // CODE
  },
  body: JSON.stringify(data),
});
```

Which headers are **necessary** for this request to succeed, (inside `CODE`)?

- **A.** `'Content-Type': 'application/json'`
- **B.** `'Content-Type': 'multipart/form-data'`
- **C.** `'Content-Type': 'application/text'`
- **D.** `'Accept': '*/*'`

::: details Answer
`A` — `'Content-Type': 'application/json'`
:::

---

## Q3 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Match the following web dev concept given below:

| Concept / Issue | Description |
| --- | --- |
| **A.** “Chatty” nature of REST APIs | **1.** Static HTML is enhanced with event handlers after initial page load |
| **B.** Limitation of REST as a query mechanism | **2.** May require multiple API calls to fetch data for a single view |
| **C.** JavaScript Hydration | **3.** Focuses on decoupling storage, logic, and presentation using APIs |
| **D.** JAMStack approach | **4.** Does not allow clients to specify exactly what data is required in one request |

Which of the following options correctly matches Concept / Issue and Description?

- **A.** `A→2, B→4, C→1, D→3`
- **B.** `A→1, B→2, C→3, D→4`
- **C.** `A→2, B→1, C→4, D→3`
- **D.** `A→4, B→2, C→1, D→3`

::: details Answer
`A` — `A→2, B→4, C→1, D→3`
:::

---

## Q4 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

Point out the error with the following code that is used to display user data?

```js
async function getUser() {
  const response = fetch("https://api.example.com/user/1");

  if (!response.ok) {
    throw new Error("Request failed");
  }

  const data = await response.json();
  console.log(data.name);
}

getUser();
```

- **A.** `fetch()` should use POST method by default, not GET
- **B.** `response.ok` and `response.json()` will throw errors because response is a `Promise`
- **C.** `.json()` cannot be called on a `fetch` response; use `.text()` instead
- **D.** `fetch()` does not work inside `async` functions

::: details Answer
`B` — `response.ok` and `response.json()` will throw errors because response is a `Promise`
:::

---

## Q5 <Badge type="info" text="End Term · 18 Dec 2025" />

What happens to the fetch call when it gets a 404 status code (page not found)?

- **A.** Promise rejects automatically
- **B.** Promise resolves and `response.ok = true`
- **C.** Promise resolves and `response.ok = false`
- **D.** Promise stays as pending

::: details Answer
`C` — Promise resolves and `response.ok = false`
:::

---

## Q6 <Badge type="info" text="End Term · 06 May 2026" />

Consider the flask application `app.py` and an HTML file `index.html`:

`app.py`:

```python
from flask import Flask, jsonify
from datetime import datetime
import time

app = Flask(__name__)

@app.route('/')
def home():
    time.sleep(10)
    return jsonify(datetime.now().second), 200, {'Access-Control-Allow-Origin': '*'}

@app.route('/profile')
def profile():
    time.sleep(30)
    return jsonify(datetime.now().second), 200, {'Access-Control-Allow-Origin': '*'}

if __name__ == "__main__":
    app.run(debug=True)
```

`index.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Document</title>
  </head>
  <body>
    <script>
      function test() {
        const res1 = fetch('http://127.0.0.1:5000')
        const res2 = fetch('http://127.0.0.1:5000/profile')
        res1
          .then((res) => {
            return res.json()
          })
          .then((data) => {
            console.log(data)
          })

        res2
          .then((res) => {
            return res.json()
          })
          .then((data) => {
            console.log(data)
          })
      }
      test()
    </script>
  </body>
</html>
```

If a user visits `index.html` at 10:10:10 AM, what will be logged in the console?

- **A.** `20, 50`
- **B.** `20, 40`
- **C.** `40, 40`
- **D.** `50, 50`

::: details Answer
`B` — `20, 40`
:::

---

## Q7 <Badge type="info" text="End Term · 06 May 2026" />

Which of the following statement(s) is/are true about GraphQL?

- **A.** Mutations in GraphQL can be used to change the underlying data store.
- **B.** GraphQL services are created by defining types and fields of those types, then providing functions for each field.
- **C.** GraphQL can only fetch data from a single source.
- **D.** GraphQL allows only GET operations.

::: details Answer
`A`, `B`
:::

---

## Q8 <Badge type="info" text="Quiz 2 · 16 Mar 2025" />

Consider the following JavaScript code.

```js
async function fetchData() {
  try {
    const response = await fetch('https://api.example.com/data');
    if (!response.ok) throw new Error('HTTP error');
    const data = await response.json();
    return data;
  } catch (error) {
    if (error.name === 'TypeError') {
      return { status: 'network error' };
    }
    return { status: 'http error' };
  }
}
```

When the function is called what will be returned if the server is **unreachable**?

- **A.** `{ status: 'http error' }`
- **B.** `{ status: 'network error' }`
- **C.** `undefined`
- **D.** The promise will remain pending

::: details Answer
`B` — `{ status: 'network error' }`
:::

---

## Q9 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the following JavaScript code.

```js
async function fetchData() {
  try {
    const response = await fetch('https://api.example.com/data');
    if (!response.ok) throw new Error('HTTP error');
    const data = response.json();
    return data;
  } catch (error) {
    if (error.name === 'TypeError') {
      return { status: 'network error' };
    }
    return { status: 'http error' };
  }
}
```

When the function is called, what will be returned if the request gives a `200 OK`?

- **A.** `{ status: 'http error' }`
- **B.** `{ status: 'network error' }`
- **C.** `JSON data`
- **D.** The promise will remain pending

::: details Answer
`D` — The promise will remain pending
:::

---

## Q10 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the following Flask application (`server.py`) and an HTML file named `index.html`:

`server.py`

```python
from flask import Flask
import time

app = Flask(__name__)

@app.route("/api/slow1")
def slow_api_1():
    time.sleep(15)
    return "Response from Slow API 1", 200, {'Access-Control-Allow-Origin': '*'}

@app.route("/api/slow2")
def slow_api_2():
    time.sleep(25)
    return "Response from Slow API 2", 200, {'Access-Control-Allow-Origin': '*'}

if __name__ == "__main__":
    app.run(threaded=False)
```

`index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <title>Flask Fetch Example</title>
</head>
<body>
  <h1>Fetching API Data...</h1>

  <script>
    fetch("http://127.0.0.1:5000/api/slow1")
      .then(res => res.json())
      .then(data => console.log("API 1 Response:", data));

    fetch("http://127.0.0.1:5000/api/slow2")
      .then(res => res.json())
      .then(data => console.log("API 2 Response:", data));
  </script>
</body>
</html>
```

If you open `index.html` in a browser, approximately how long will it take for the second fetch call (`http://127.0.0.1:5000/api/slow2`) to complete and log the data to the console?

- **A.** `15 seconds`
- **B.** `25 seconds`
- **C.** `10 seconds`
- **D.** `40 seconds`

::: details Answer
`D` — `40 seconds`
:::

---

## Q11 <Badge type="info" text="End Term · 13 Apr 2025" />

Which of the following are advantages of using GraphQL over REST?

- **A.** It allows clients to fetch only the required fields, reducing over-fetching.
- **B.** It replaces the need for authentication mechanisms.
- **C.** It improves database performance automatically.
- **D.** It enforces a strict API response format.

::: details Answer
`A`
:::

# Week 11

*Caching with Redis*

<ExamFilter />

---

## Q1 <Badge type="info" text="End Term · 18 Dec 2025" />

When comparing Redis with a typical API data store (like a relational database accessed through REST APIs), which of the following statements is true?

- **A.** Redis can only store strings, unlike API data stores which can handle complex structures.
- **B.** Redis is an in-memory data structure store, often used as a cache or message broker to complement API-based data stores.
- **C.** Redis is a relational database and queries data using SQL, just like an API data store.
- **D.** Redis is slower than API-based databases because it stores everything in memory.

::: details Answer
`B`
:::

---

## Q2 <Badge type="info" text="End Term · 18 Dec 2025" />

Which of the following describe Redis features correctly?

- **A.** In-memory database
- **B.** Can support publish-subscribe (pub/sub)
- **C.** Can be used as Celery result backend
- **D.** Requires SQL to query

::: details Answer
`A`, `B`, `C`
:::

---

## Q3 <Badge type="info" text="End Term · 06 May 2026" />

What happens when this Flask caching code runs?

```python
from flask import Flask
from flask_caching import Cache
import time

app = Flask(__name__)
app.config['CACHE_TYPE'] = 'SimpleCache'
app.config['CACHE_DEFAULT_TIMEOUT'] = 300

cache = Cache(app)

@cache.memoize(timeout=300)
def compute_data(user_id):
    time.sleep(5)
    return f"Data for user {user_id}"

@app.route('/api/info/<int:user_id>')
def get_info(user_id):
    return compute_data(user_id)
```

If requests for user IDs `1, 2, 1` are made within 5 minutes, what's the total response time?

- **A.** `15 seconds`
- **B.** `10 seconds`
- **C.** `5 seconds`
- **D.** `0 seconds`

::: details Answer
`B` — `10 seconds`
:::

---

## Q4 <Badge type="info" text="End Term · 31 Aug 2025" />

In Flask, what is the main benefit of using the `@cache.cached()` decorator?

- **A.** It stores output in session storage
- **B.** It enables token authentication
- **C.** It sends compressed response headers
- **D.** It skips route execution for repeated inputs

::: details Answer
`D` — It skips route execution for repeated inputs
:::

---

## Q5 <Badge type="info" text="End Term · 31 Aug 2025" />

What is the main advantage of using caching in a Flask-based web application?

- **A.** It eliminates the need for client-side rendering
- **B.** It reduces server load by reusing responses for repeated requests
- **C.** It encrypts data transmission between server and client
- **D.** It avoids the need for database interactions completely

::: details Answer
`B` — It reduces server load by reusing responses for repeated requests
:::

---

## Q6 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the following Flask application (`server.py`):

```python
from flask import Flask
from flask_caching import Cache
import time

config = {
    "DEBUG": True,
    "CACHE_TYPE": "RedisCache",
    "CACHE_REDIS_URL": "redis://localhost:6379/1",
    "CACHE_DEFAULT_TIMEOUT": 300
}

app = Flask(__name__)
app.config.from_mapping(config)
cache = Cache(app)

@app.route('/data/<item>')
@cache.cached(timeout=100)
def get_data(item):
    time.sleep(25)
    return f"Data for {item}"

if __name__ == '__main__':
    app.run()
```

The application runs on `http://localhost:5000`.
A client makes two consecutive requests to `http://localhost:5000/data/apple` within 50 seconds.
What will be the approximate absolute difference between their latencies?

- **A.** `25 seconds`
- **B.** `35 seconds`
- **C.** `0 seconds`
- **D.** `15 seconds`

::: details Answer
`A` — `25 seconds`
:::

---

## Q7 <Badge type="info" text="End Term · 22 Dec 2024" />

Which of the following best describes the difference between `@cache.memoize()` and `@cache.cached()` in Flask-Caching?

- **A.** `@cache.memoize()` caches function results based on arguments, while `@cache.cached()` caches entire views.
- **B.** `@cache.cached()` caches function results based on arguments, while `@cache.memoize()` caches entire views.
- **C.** Both cache entire views, but `@cache.memoize()` uses Redis by default.
- **D.** Both methods are identical but use different syntax.

::: details Answer
`A`
:::

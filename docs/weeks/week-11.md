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

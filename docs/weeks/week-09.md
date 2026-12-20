# Week 9

*Introduction to Asynchronous programming · Async task with Celery · Task brokers — Redis*

<ExamFilter />

---

## Q1 <Badge type="info" text="End Term · 18 Dec 2025" />

What is the purpose of Redis in a Celery-based system?

- **A.** To automatically retry failed tasks
- **B.** To execute tasks in parallel
- **C.** To return computed results in JSON format
- **D.** To store scheduled tasks and serve as a message broker

::: details Answer
`D` — To store scheduled tasks and serve as a message broker
:::

---

## Q2 <Badge type="info" text="End Term · 13 Sep 2026" />

A news platform wants to send a morning digest email to all subscribers every day at 7 AM. Sweta sets up the beat schedule, starts Redis and Celery Beat, and then claims: "The Worker is optional here. Beat handles the scheduling and the execution of the task, so we do not need a separate Worker process." Is Sweta's claim correct? Choose the best answer.

- **A.** Yes. For tasks defined in `beat_schedule` , Celery Beat manages both the schedule and the execution, so running the Worker is redundant.
- **B.** No. Celery Beat cannot trigger tasks that involve database queries or email sending. Those tasks must be triggered manually using `.delay()` from the Flask app.
- **C.** No. Celery Beat is only a scheduler. At 7 AM, it pushes a task message into the Redis broker and stops there. Without a running Celery Worker to pick up that message, the digest email is never actually sent.
- **D.** Yes, but only when the task is defined with `.apply_async()` instead of inside `beat_schedule` . In that case, Beat handles execution too.

::: details Answer
`C`
:::

---

## Q3 <Badge type="info" text="End Term · 13 Sep 2026" />

In a Celery setup, we use two separate Redis databases:

```python
celery_app = Celery(
    'tasks',
    broker='redis://localhost:6379/1',
    backend='redis://localhost:6379/2',
    include=['tasks']
)
```

Which of the following best explains the conceptual difference between the broker and the backend?

- **A.** The backend is only needed when tasks involve sending emails; for tasks that only read from the database, only the broker is required.
- **B.** The broker and backend must always use different port numbers; using the same Redis port for both would cause a conflict.
- **C.** The broker distributes tasks evenly across multiple Celery workers, while the backend tracks which worker is currently processing which task.
- **D.** The broker stores task requests until a Celery worker picks and executes them, while the backend stores the task result after execution.

::: details Answer
`D`
:::

---

## Q4 <Badge type="info" text="End Term · 13 Sep 2026" />

Read the following code carefully and answer the given subquestions.

`tasks.py`:

```python
from celery import Celery
app = Celery("myapp", broker="redis://localhost:6379/0",
backend='redis://localhost:6379/0')

@app.task
def add(x, y):
    return x + y
```

Called from a view/script:

```python
result = add.delay(4, 6)
print(result)
print(type(result))
```

Checked immediately, right after `delay()` — worker hasn't processed it yet:

```python
from celery.result import AsyncResult
check = AsyncResult(result.id)
print(check.status)
```

Called separately, after waiting for the worker to finish the task:

```python
print(check.get(timeout=5))
```

### Q4.1

What do the two print statements, `print(result)` and `print(type(result))` in the first code block output?

- **A.** `10` and `<class 'int'>`
- **B.** *A task ID string* and `<class 'celery.result.AsyncResult'>`
- **C.** `None` and `<class 'NoneType'>`
- **D.** `10` and `<class 'celery.result.AsyncResult'>`

::: details Answer
`B` — *A task ID string* and `<class 'celery.result.AsyncResult'>`
:::

### Q4.2

What do `print(check.status)` (checked immediately) and the later `print(check.get(timeout=5))` (checked after the worker finishes) output?

- **A.** `"PENDING"` and `10`
- **B.** `"SUCCESS"` and `10`
- **C.** `10` and `"SUCCESS"`
- **D.** `"PENDING"` and `"SUCCESS"`

::: details Answer
`A` — `"PENDING"` and `10`
:::

---

## Q5 <Badge type="info" text="End Term · 31 Aug 2025" />

In a message queue system, if the consumer is slower than the producer, what is likely to occur first?

- **A.** Messages will be dropped
- **B.** Messages will accumulate in the queue
- **C.** The consumer will speed up automatically
- **D.** The producer will block until the consumer is ready

::: details Answer
`B` — Messages will accumulate in the queue
:::

---

## Q6 <Badge type="info" text="End Term · 31 Aug 2025" />

Which of the following is/are the potential benefits of using a message broker?

- **A.** A message broker makes the network scalable for adding more servers to the network.
- **B.** A message broker allows two servers in a network to directly communicate with each other, without an intermediary.
- **C.** A message broker is not suited in case of traffic spikes, as messages are retained in the queue until processed.
- **D.** A message broker can be used for batch processing of messages.

::: details Answer
`A, D`
:::

---

## Q7 <Badge type="info" text="End Term · 31 Aug 2025" />

Which statements are true about handling background tasks in Flask with Celery?

- **A.** Using `time.sleep()` blocks the event loop and is recommended for async tasks
- **B.** Celery allows long-running tasks to be executed asynchronously
- **C.** Polling is a strategy to check task status periodically
- **D.** Flask + Celery + Redis is a common stack for async task management

::: details Answer
`B, C, D`
:::

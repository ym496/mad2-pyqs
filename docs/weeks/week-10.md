# Week 10

*Understanding SSE and webhooks · Sending Mail using Python SMTP Server*

<ExamFilter />

---

## Q1 <Badge type="info" text="End Term · 18 Dec 2025" />

In a web application using webhooks and Redis for real-time data synchronization:

Scenario: An order management system where:
- When an order is created, a webhook is sent to a notification service
- Redis stores the current order cache
- Multiple concurrent requests update the cache

Which statements about this architecture are true?

- **A.** Webhooks guarantee that the notification service will process events in the exact order they were triggered
- **B.** Redis is suitable for this use case because it's an in-memory data structure store that provides fast access to cached data
- **C.** The webhook will automatically retry if the notification service is temporarily unavailable
- **D.** Webhooks use HTTP POST requests to communicate events asynchronously

::: details Answer
`B`, `D`
:::

---

## Q2 <Badge type="info" text="End Term · 06 May 2026" />

Which of the following HTTP methods does WebSocket use for initial handshake?

- **A.** `GET`
- **B.** `POST`
- **C.** `PUT`
- **D.** `DELETE`

::: details Answer
`A` — `GET`
:::

---

## Q3 <Badge type="info" text="End Term · 13 Sep 2026" />

A startup is building a food delivery app. The customer-facing screen shows live order status updates: `"Order Placed → Preparing → Out for Delivery → Delivered"`. Each stage is triggered by the restaurant or the delivery rider updating the status on their end. The customer's screen should reflect these changes in real time without refreshing the page.

Two developers debate about the right technology:
- Developer A says: "Let's use Server-Sent Events. It's the right fit here."
- Developer B says: "No, we must use WebSockets. SSE won't work."

Who is correct, and why?

- **A.** Developer B is correct. SSE cannot transmit JSON data, so structured order status objects cannot be pushed to the browser.
- **B.** Developer B is correct. SSE connections do not reconnect automatically when the network is briefly interrupted, making it unreliable for a live tracker.
- **C.** Developer A is correct, but only if WebSockets are set up as a mandatory fallback, since SSE requires HTTP/2 to function.
- **D.** Developer A is correct. The tracker only requires the server to push status updates to the customer, without the customer sending data back through the same connection. SSE is purpose-built for exactly this one-way server-to-client push scenario.

::: details Answer
`D`
:::

---

## Q4 <Badge type="info" text="End Term · 13 Sep 2026" />

A team builds an internal warehouse dashboard where multiple managers, each on a different computer, need to receive live low-stock alerts from the server in real time. They decide to use Flask-SSE with Redis. Which of the following best explains Redis's role in a Flask-SSE setup?

- **A.** Redis is used by Flask-SSE to authenticate connected users before events can be streamed to the browser.
- **B.** Redis is optional in Flask-SSE and is only recommended when the application has a very large number of concurrent users.
- **C.** Redis is only needed when SSE events must be stored permanently and replayed after reconnection.
- **D.** Flask-SSE uses Redis as a shared event channel so published messages can be delivered to connected clients.

::: details Answer
`D`
:::

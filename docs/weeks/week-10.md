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

---

## Q5 <Badge type="info" text="End Term · 31 Aug 2025" />

Which statements about webhooks are correct?

- **A.** They enable real-time data delivery
- **B.** They use HTTP POST requests typically
- **C.** They're designed for server-to-server communication
- **D.** They require polling from the client

::: details Answer
`A, B, C`
:::

---

## Q6 <Badge type="info" text="End Term · 31 Aug 2025" />

A popular e-commerce platform needs to notify multiple third-party services (inventory management, email marketing, analytics) whenever a customer places an order. The development team is considering different approaches to handle these notifications.

Scenario: When an order is placed, the system needs to:
- Update inventory levels in an external warehouse system
- Send a welcome email through a third-party email service
- Log analytics data to an external tracking service
- Update customer loyalty points in a CRM system

Which of the following statements about using webhooks for this scenario is MOST accurate?

- **A.** Webhooks are not suitable for this use case because they require the e-commerce platform to continuously poll each third-party service to check if they're ready to receive data, which would create unnecessary network overhead.
- **B.** Webhooks should be avoided in this scenario because they operate synchronously, meaning the customer's order placement would be delayed until all third-party services have successfully processed their notifications.
- **C.** Webhooks provide an ideal solution as they allow the e-commerce platform to push real-time notifications to all subscribed third-party services immediately when an order is placed, eliminating the need for these services to repeatedly poll for updates.
- **D.** Webhooks are primarily designed for read-only operations and cannot handle complex data payloads like order information, making them unsuitable for e-commerce transaction notifications.

::: details Answer
`C`
:::

---

## Q7 <Badge type="info" text="End Term · 13 Apr 2025" />

Which of the following is a key difference between WebSockets and Server-Sent Events (SSE)?

- **A.** SSE allows bidirectional communication, while WebSockets only allow server-to-client communication.
- **B.** WebSockets maintain a persistent connection, while SSE creates a new connection for each message.
- **C.** SSE works over HTTP and only supports server-to-client communication, whereas WebSockets provide full-duplex communication.
- **D.** WebSockets require an HTTP request for every message sent.

::: details Answer
`C`
:::

---

## Q8 <Badge type="info" text="End Term · 13 Apr 2025" />

Which HTTP method is typically used for sending webhook notifications?

- **A.** `GET`
- **B.** `POST`
- **C.** `DELETE`
- **D.** `PATCH`

::: details Answer
`B` — `POST`
:::

---

## Q9 <Badge type="info" text="End Term · 22 Dec 2024" />

Which of the following is true regarding long polling?

- **A.** Long polling opens multiple connections between the client and the server, and the server continuously sends updates to the client in real-time.
- **B.** Long polling involves the client repeatedly sending requests at fixed intervals to the server to check for updates, regardless of whether new data is available.
- **C.** Long polling allows the client to make a single request to the server, where the server holds the connection open until new data is available and then sends the response.
- **D.** Long polling uses WebSockets to maintain a persistent, bidirectional connection between the client and the server.

::: details Answer
`C`
:::

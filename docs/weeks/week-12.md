# Week 12

*CORS and Cookies*

<ExamFilter />

---

## Q1 <Badge type="info" text="End Term · 18 Dec 2025" />

In the following code snippet, which values should replace `option1` and `option2` so that the cookie is sent only over HTTPS and is restricted from cross-site requests?

```python
response.set_cookie('session_id', 'abc123', secure=option1, samesite=option2)
```

- **A.** `secure=True and samesite='Strict'`
- **B.** `secure=False and samesite='Strict'`
- **C.** `secure=True and samesite='None'`
- **D.** `secure=False and samesite='Lax'`

::: details Answer
`A` — `secure=True and samesite='Strict'`
:::

---

## Q2 <Badge type="info" text="End Term · 18 Dec 2025" />

You are working in VS Code terminal with Git CLI. You are currently on branch `appdev2`, and you want to merge the latest changes from the `main` branch into `appdev2`. Which of the following command sequences correctly performs the merge with a commit?

- **A.**
  ```bash
  git checkout main
  git merge appdev2
  git commit -m "Merged main into appdev2"
  ```
- **B.**
  ```bash
  git merge main
  git commit -m "Merged main into appdev2"
  ```
- **C.**
  ```bash
  git checkout appdev2
  git pull origin main
  git commit -m "Pulled changes from main into appdev2"
  ```
- **D.**
  ```bash
  git merge appdev2 main
  git commit -m "Merged main into appdev2"
  ```

::: details Answer
`B`
:::

---

## Q3 <Badge type="info" text="End Term · 06 May 2026" />

Which of the following is the correct statement?

- **A.** Cookie size can impact the website performance.
- **B.** Cookie size does not affect performance in any practical/meaningful sense.
- **C.** A request to `static.example.com` will include cookies set for `example.com`.
- **D.** A request to `static.example.com` will not include cookies set for `example.com`.

::: details Answer
`B`, `C`
:::

---

## Q4 <Badge type="info" text="End Term · 06 May 2026" />

Hamza is working on a project using Git and performs the following operations:
1. Creates a new branch and switches to it
2. Stages changes for commit
3. Commits changes with a message
4. Pushes the branch to a remote repository

Which of the following commands are correctly used for these operations?

- **A.** `git checkout -b feature-branch`
- **B.** `git add .`
- **C.** `git commit -m "Initial commit"`
- **D.** `git push origin feature-branch`
- **E.** `git branch feature-branch && git checkout main`
- **F.** `git push feature-branch origin`

::: details Answer
`A`, `B`, `C`, `D`
:::

---

## Q5 <Badge type="info" text="End Term · 13 Sep 2026" />

Match the testing concept in Column I with the most appropriate description in Column II.

| Column I | Column II |
| --- | --- |
| **1.** Unit Testing | **A.** Testing application behaviour across different browsers |
| **2.** E2E Testing | **B.** Commonly used for writing and running tests |
| **3.** Cross-Browser Testing | **C.** Testing individual Vue components independently |
| **4.** Jest / Mocha / Chai | **D.** Testing a complete application flow including backend interaction |

- **A.** `1-C, 2-B, 3-A, 4-D`
- **B.** `1-B, 2-C, 3-D, 4-A`
- **C.** `1-A, 2-D, 3-B, 4-C`
- **D.** `1-C, 2-D, 3-A, 4-B`

::: details Answer
`D` — `1-C, 2-D, 3-A, 4-B`
:::

---

## Q6 <Badge type="info" text="End Term · 13 Sep 2026" />

Match the performance metric in Column I with the most appropriate description in Column II.

| Column I | Column II |
| --- | --- |
| **1.** First Contentful Paint (FCP) | **A.** Measures unexpected movement of page elements |
| **2.** Largest Contentful Paint (LCP) | **B.** Measures how long the page is blocked from responding to user interaction |
| **3.** Total Blocking Time (TBT) | **C.** Measures when something first appears on the screen |
| **4.** Cumulative Layout Shift (CLS) | **D.** Measures when the largest visible content is rendered |

- **A.** `1-C, 2-D, 3-B, 4-A`
- **B.** `1-B, 2-C, 3-A, 4-D`
- **C.** `1-C, 2-B, 3-D, 4-A`
- **D.** `1-A, 2-B, 3-D, 4-C`

::: details Answer
`A` — `1-C, 2-D, 3-B, 4-A`
:::

---

## Q7 <Badge type="info" text="End Term · 13 Sep 2026" />

Which of the following are valid capabilities of Lighthouse while analyzing a website?

- **A.** Measuring performance metrics such as FCP, LCP and TBT
- **B.** Simulating slow networks and throttled conditions
- **C.** Automatically fixing accessibility and SEO issues in the source code
- **D.** Emulating mobile and desktop devices

::: details Answer
`A`, `B`, `D`
:::

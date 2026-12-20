# Week 8

*Issues with Simple HTML Login · Login Mechanism · Session-based vs Token-based Authentication · Flask Security · JWT-based Authentication · RBAC*

<ExamFilter />

---

## Q1 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Given that HTTP is stateless, which approach is commonly used to manage application state between the client and the server?

- **A.** Storing all state permanently in frontend memory across sessions
- **B.** Allowing the frontend to handle complex business logic and data storage
- **C.** Client or server maintaining state and explicitly exchanging it through requests
- **D.** Eliminating state entirely from web applications

::: details Answer
`C` — Client or server maintaining state and explicitly exchanging it through requests
:::

---

## Q2 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

You are building a login feature for a web application. The frontend sends the user’s email and password to the backend API. The backend validates credentials against a database. Which security issues exist in the code given below?

Frontend: `script.js`

```js
methods: {
  async login() {
    const response = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: this.email, password: this.password })
    });
    const data = await response.json();
    console.log(data.message);
  }
}
```

Backend: `app.py`

```python
@app.route('/login', methods=['POST'])
def login():
    email = request.json['email']
    password = request.json['password']
    query = f"SELECT * FROM users WHERE email = '{email}' AND password = '{password}'"
    result = db.execute(query)
    if result:
        return jsonify({"message": "Login successful"})
    return jsonify({"message": "Invalid credentials"})
```

- **A.** The SQL query is vulnerable to SQL injection attacks
- **B.** Passwords are stored and compared in plain text
- **C.** No authentication token (session/JWT) mechanism is implemented
- **D.** All of these.

::: details Answer
`D` — All of these.
:::

---

## Q3 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

A Vue frontend, a mobile app, and another backend service all call the same Flask API deployed on multiple servers. The team chooses JWT authentication. Which of the following statements are correct?

- **A.** Each request can carry the token, so any server can validate it without storing a per-user session in memory.
- **B.** JWT is API-friendly because clients can send it using the `Authorization: Bearer <token>` header.
- **C.** In Flask-JWT-Extended, `get_jwt_identity()` can read the identity stored in the token.
- **D.** Session-based authentication is usually easier to scale across multiple servers because no shared storage is needed. The team should have chosen this.

::: details Answer
`A`, `B`, `C`
:::

---

## Q4 <Badge type="info" text="End Term · 18 Dec 2025" />

Which of the following is considered a good practice for securing user authentication in a web application?

- **A.** Storing passwords as plain text in the database for quick lookup
- **B.** Using hashing algorithms like `"bcrypt"` or `"Argon2"` to store passwords securely
- **C.** Including user passwords directly in SQL queries for verification
- **D.** All of these

::: details Answer
`B` — Using hashing algorithms like `"bcrypt"` or `"Argon2"` to store passwords securely
:::

---

## Q5 <Badge type="info" text="End Term · 18 Dec 2025" />

How can you stop a Cross-Site Scripting (XSS) attack?

- **A.** Backend validation of user input and make sure any user-provided text is not executed as code.
- **B.** Store authentication token or jwt in cookies.
- **C.** Use `v-html` to show user generated data.
- **D.** Send cookies with every request to the backend.

::: details Answer
`A` — Backend validation of user input and make sure any user-provided text is not executed as code.
:::

---

## Q6 <Badge type="info" text="End Term · 06 May 2026" />

What is the main advantage of using JWT over session-based authentication?

- **A.** JWTs require server-side storage for each session.
- **B.** JWTs are stateless and eliminate the need for server-side session storage.
- **C.** JWTs are longer and contain more data than session IDs.
- **D.** JWTs automatically handle token expiration without additional logic.

::: details Answer
`B` — JWTs are stateless and eliminate the need for server-side session storage.
:::

---

## Q7 <Badge type="info" text="End Term · 06 May 2026" />

A JWT (JSON Web Token) is represented in the format: `"header.payload.signature"` . In authentication using Flask-JWT-Extended, what does the payload part of the JWT store?

- **A.** Encryption keys used to secure the token
- **B.** User-related data (claims) such as identity and expiration time
- **C.** The algorithm used for signing the token
- **D.** The hashed signature of the token

::: details Answer
`B` — User-related data (claims) such as identity and expiration time
:::

---

## Q8 <Badge type="info" text="End Term · 06 May 2026" />

Consider the following endpoints created with a working setup of `flask-security` and `flask-sqlalchemy`.

```python
@app.route('/api/open')
def open_endpoint():
    return jsonify({'message': 'Open access', 'status': 'success'})

@app.route('/api/secure')
@auth_required('token')
def secure_endpoint():
    return jsonify({'message': 'Secure access', 'status': 'authenticated'})

@app.route('/api/superuser')
@auth_required('token')
@roles_required('superuser')
def superuser_endpoint():
    return jsonify({'message': 'Superuser access', 'status': 'authorized'})
```

Three requests are made to this application:
1. `GET /api/open` (no authentication headers)
2. `GET /api/secure` (no authentication headers)
3. `GET /api/superuser` with valid authentication token but user has role `'basic'` (not `'superuser'`)

What will be the response status codes for these requests, respectively?

- **A.** `200, 200, 200`
- **B.** `200, 401, 403`
- **C.** `200, 403, 401`
- **D.** `401, 403, 403`

::: details Answer
`B` — `200, 401, 403`
:::

---

## Q9 <Badge type="info" text="End Term · 06 May 2026" />

Consider the following code:

```python
from flask import Flask, jsonify, request
from flask_jwt_extended import JWTManager, create_access_token,
jwt_required, get_jwt_identity

app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = "secret"
jwt = JWTManager(app)

@app.route("/login", methods=["POST"])
def login():
    username = request.json.get("username")
    access_token = create_access_token(identity=username)
    return jsonify(access_token=access_token)

@app.route("/stats")
@jwt_required()
def stats():
    current_user = get_jwt_identity()
    return jsonify(message=f"Welcome {current_user}")
```

You are developing an analytics platform using Flask and Flask-JWT-Extended. A user sends a POST request to `/login` with: `{ "username": "Jassi" }` . Then tries to access `/stats` . Which of the following statements are correct?

- **A.** The `/stats` route will return `"Welcome Jassi"` only if a valid JWT token is sent in the Authorization header
- **B.** If no token is sent, accessing `/stats` will result in an unauthorized error
- **C.** The JWT token must be sent as JSON in the request body to access `/stats`
- **D.** None of these

::: details Answer
`A`, `B`
:::

---

## Q10 <Badge type="info" text="End Term · 13 Sep 2026" />

A JWT token contains three parts: `header.payload.signature` . Which of the following best explains the relationship between the header and the signature in JWT authentication?

- **A.** The header stores the encrypted password used to generate the signature.
- **B.** The signature only protects the payload section; changes to the header do not affect token validation.
- **C.** The signature is generated using the encoded header, encoded payload, and a secret key. If the header is modified, the signature verification fails.
- **D.** The header contains the final signature hash generated after token creation.

::: details Answer
`C`
:::

---

## Q11 <Badge type="info" text="End Term · 13 Sep 2026" />

Consider the following Flask JWT code:

```python
from flask import Flask, jsonify
from flask_jwt_extended import JWTManager, create_access_token, jwt_required

app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = "secret"
jwt = JWTManager(app)

@app.route("/token")
def token():
    access_token = create_access_token(identity="Ravi")
    return jsonify(access_token=access_token)

@app.route("/dashboard")
@jwt_required()
def dashboard():
    return jsonify(message="Dashboard Access Granted")
```

A client first accesses `/token` and then tries to access `/dashboard` . Which of the following statements are correct?

- **A.** `/dashboard` can only be accessed if a valid JWT token is sent with the request.
- **B.** If the JWT token is missing or invalid, Flask-JWT-Extended returns an unauthorized error.
- **C.** The JWT token is typically sent in the `Authorization` header while accessing protected routes.
- **D.** The token generated by `/token` is automatically stored by Flask and reused for future requests.

::: details Answer
`A`, `B`, `C`
:::

---

## Q12 <Badge type="info" text="End Term · 13 Sep 2026" />

Consider the following code using `flask_jwt_extended`:

```python
app.config["JWT_SECRET_KEY"] = "my-secret"
jwt = JWTManager(app)

@jwt.user_identity_loader
def load(user):
    return user.username

@jwt.user_lookup_loader
def user_lookup(_jwt_header, jwt_data):
    identity = jwt_data["sub"]
    return User.query.filter_by(username=identity).one_or_none()

@app.route('/login', methods=["POST"])
def login():
    user = User.query.filter_by(username="u1").one_or_none()
    token = create_access_token(identity=user)
    return {"access_token": token}

@app.route('/dashboard')
@jwt_required()
def dashboard():
    return {
        "username": current_user.username
    }
```

Which of the following statements are correct? (Select all that apply)

- **A.** The `@jwt_required()` decorator ensures that only requests with a valid JWT can access `/dashboard` .
- **B.** The `user_identity_loader` determines what value is stored in the `"sub"` field of the JWT.
- **C.** If `user_lookup_loader` is removed, `current_user` will not be automatically populated.
- **D.** The `create_access_token(identity=user)` directly stores the entire user object inside the JWT.
- **E.** If no JWT is sent in the request, `/dashboard` will still execute but `current_user` will be `None`.
- **F.** The `current_user` object is reconstructed using the identity extracted from the JWT.

::: details Answer
`A`, `B`, `C`, `F`
:::

---

## Q13 <Badge type="info" text="End Term · 31 Aug 2025" />

Which of the following practices help protect against supply chain attacks?

- **A.** Storing keys only in environment variables
- **B.** Version pinning
- **C.** Using only packages with over 1000 stars on GitHub
- **D.** Reduce Dependencies

::: details Answer
`B, D`
:::

---

## Q14 <Badge type="info" text="End Term · 13 Apr 2025" />

Which of the following options is the correct sequence of steps in JWT authentication?

- **A.** Client sends credentials, server validates and responds with JWT, client stores JWT, client sends JWT with each request.
- **B.** Client sends credentials, server validates and stores session ID, client sends session ID with each request.
- **C.** Client sends JWT, server validates and issues a new JWT for each request.
- **D.** Client sends JWT, server decrypts JWT and checks credentials again.

::: details Answer
`A`
:::

---

## Q15 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the below Flask implementation with JWT based authentication.

```python
from flask import Flask, request, jsonify
import jwt
import datetime

app = Flask(__name__)
SECRET_KEY = "supersecret"

def generate_token(user):
    return jwt.encode(
        {"user": user, "exp": datetime.datetime.utcnow() + datetime.timedelta(seconds=10)},
        SECRET_KEY,
        algorithm="HS256"
    )

@app.route("/login", methods=["POST"])
def login():
    user = request.json.get("user")
    token = generate_token(user)
    return jsonify({"token": token})

@app.route("/protected", methods=["GET"])
def protected():
    token = request.headers.get("Authorization").split(" ")[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        return jsonify({"message": f"Hello {payload['user']}!"})
    except jwt.ExpiredSignatureError:
        return jsonify({"error": "Token expired"}), 401
    except jwt.InvalidTokenError:
        return jsonify({"error": "Invalid token"}), 403
```

If a Vue.js client sends this request 15 seconds after login, what response will it receive (assume the token sent is the one, which was received from login)?

```js
fetch("http://localhost:5000/protected", {
  method: "GET",
  headers: { "Authorization": "Bearer <JWT_TOKEN>" }
})
.then(res => res.json())
.then(console.log);
```

- **A.** `{ "message": "Hello user!" }`
- **B.** `{ "error": "Token expired" }`
- **C.** `{ "error": "Invalid token" }`
- **D.** `{ "message": "Access granted" }`

::: details Answer
`B` — `{ "error": "Token expired" }`
:::

---

## Q16 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the following Flask app implemented with JWT. The application running on `http://127.0.0.1:5000` and the user logs in using the `/login` endpoint. Read the following questions and select the correct statement.

```python
app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = "supersecretkey"
jwt = JWTManager(app)

@app.route("/login", methods=["POST"])
def login():
    user = {"username": "student", "role": "student"}
    access_token = create_access_token(identity=user)
    return jsonify(access_token=access_token)

@app.route("/protected", methods=["GET"])
@jwt_required()
def protected():
    current_user = get_jwt_identity()
    if current_user.get("role") != "admin":
        return jsonify({"message": "Forbidden: Insufficient permissions"}), 403

    return jsonify(message=f"Hello, {current_user['username']}!")

app.run()
```

### Q16.1

What will be the response by the following fetch request?

```js
fetch("http://127.0.0.1:5000/protected", {
  method: "GET"
})
.then(response => {
  return response.json();
})
.then(data => console.log("Protected Route Response:", data))
.catch(error => console.error("Error:", error));
```

- **A.** The request will be processed successfully, and `"Hello, student!"` will be returned.
- **B.** The request will fail with a `401 Unauthorized` error.
- **C.** The request will return an empty response with a `200 OK` status.
- **D.** The request will fail with a `403 Forbidden` error.

::: details Answer
`B` — The request will fail with a `401 Unauthorized` error.
:::

### Q16.2

What will be the result of the following fetch request?

```js
fetch("http://127.0.0.1:5000/protected", {
  method: "GET",
  headers: {
    "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVJ9.."
  }
})
.then(response => {
  if (response.status === 403) {
    throw new Error("403 Forbidden: Insufficient permissions");
  }
  return response.json();
})
.then(data => console.log("Protected Route Response:", data))
.catch(error => console.error("Error:", error));
```

- **A.** The request will be processed successfully, and `"Hello, student!"` will be returned.
- **B.** The request will fail with a `401 Unauthorized` error.
- **C.** The request will return an empty response with a `200 OK` status.
- **D.** The request will fail with a `403 Forbidden` error.

::: details Answer
`D` — The request will fail with a `403 Forbidden` error.
:::

---

## Q17 <Badge type="info" text="End Term · 13 Apr 2025" />

Consider the following Vue app with the Vue Router shown below and answer the given subquestions.

```js
const Login = { template: "<p>You are not logged in.</p>" }
const Profile = { template: "<p>Welcome to profile</p>" }
const Unauthorized = { template: "<p>You are not authorized</p>" }

const router = new VueRouter({
  routes: [
    { path: '/login', component: Login },
    { path: '/unauthorized', component: Unauthorized },
    { path: '/profile', component: Profile }
  ]
})

new Vue({
  el: '#app',
  router,
  data: {
    userRole: '',
    isAuthenticated: false
  },
  created() {
    this.checkAuthentication();
  },
  methods: {
    checkAuthentication() {
      const token = localStorage.getItem('token');
      console.log(`token got: ${token}`)
      this.isAuthenticated = !!token;
      // this.isAuthenticated = token ? true : false
      if (this.isAuthenticated) {
        this.userRole = localStorage.getItem('userRole') || 'user';
        console.log(`role got: ${this.userRole}`)
      } else {
        console.log("no token got")
        this.$router.replace('/login');
      }
    },
    hasAccess(requiredRole) {
      const roleHierarchy = {
        'admin': 3,
        'manager': 2,
        'user': 1
      };
      const currentRoleLevel = roleHierarchy[this.userRole] || 0;
      const requiredRoleLevel = roleHierarchy[requiredRole] || 0;
      console.log(`current role: ${this.userRole}`)
      console.log(`required role: ${requiredRole}`)

      return currentRoleLevel >= requiredRoleLevel;
    }
  },
  mounted() {
    if (!this.hasAccess('manager')) {
      console.log("has manager access")
      this.$router.replace('/unauthorized');
    }
    else {
      console.log(`has ${this.userRole} access`)
      this.$router.replace('/profile')
    }
  }
})
```

### Q17.1

What will be rendered on the browser if the application is loaded on the browser for the first time?

- **A.** `You are not logged in.`
- **B.** `Welcome to profile`
- **C.** `You are not authorized.`
- **D.** None of these.

::: details Answer
`C` — `You are not authorized.`
:::

### Q17.2

What will be rendered on the browser for the given value of `localStorage`?

```json
{
  token: 112,
  userRole: "manager"
}
```

- **A.** `You are not logged in.`
- **B.** `Welcome to profile`
- **C.** `You are not authorized.`
- **D.** None of these.

::: details Answer
`B` — `Welcome to profile`
:::

---

## Q18 <Badge type="info" text="End Term · 22 Dec 2024" />

Suppose you want the user data to only be accessible by an authenticated user. What security issue exists in this code?

```js
// javascript
methods: {
  async fetchUserData() {
    const response = await fetch(`/api/user/${this.userId}`)
    const data = await response.json()
    this.userData = data
  }
}
```

```python
# Flask route
@app.route('/api/user/<user_id>')
def get_user(user_id):
    query = f"SELECT * FROM users WHERE id = {user_id}"
    result = db.execute(query)
    return jsonify(result)
```

- **A.** No authentication check
- **B.** SQL injection vulnerability
- **C.** Unvalidated user input
- **D.** All of these

::: details Answer
`D` — All of these
:::

---

## Q19 <Badge type="info" text="End Term · 22 Dec 2024" />

What will happen if a page includes this CSP header and the script attempts to load an external JavaScript file from `otherurl.com`?

**CSP Header:**

```text
Content-Security-Policy: default-src 'self';
```

**HTML:**

```html
<script src="https://otherurl.com/code.js"></script>
```

- **A.** The script from `otherurl.com` will load normally.
- **B.** The script will fail to load, and an error will be logged in the console.
- **C.** The browser will display a warning and allow the script to load.
- **D.** Nothing will happen; the CSP only affects inline scripts.

::: details Answer
`B`
:::

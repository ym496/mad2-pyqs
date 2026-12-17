# Week 2

*Functions (types, arrow) · `call`, `apply`, `bind` · Object Context · Classes & Prototypes · Destructuring · Callbacks · `setTimeout`, `setInterval`, `clearTimeout`, `clearInterval`*

<ExamFilter />

---

## Q1 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Which of the following statements about JavaScript functions is/are true?

- **A.** Every function in JavaScript is an object.
- **B.** Arrow functions have their own “this” binding
- **C.** Function declarations are hoisted.
- **D.** Function expressions assigned to variables are hoisted with their function value.

::: details Answer
`A`, `C`
:::

---

## Q2 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Consider the following JavaScript code:

```js
var a = 3;
const obj1 = {
  a: 20,
  show: function () {
    console.log(this.a);
  }
};
const obj2 = { a: 10 };

obj1.show.apply(obj1);
```

What will be printed on the console?

- **A.** `20`
- **B.** `10`
- **C.** `undefined`
- **D.** `3`

::: details Answer
`A` — `20`
:::

---

## Q3 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

What will be the output of the following program ?

```js
const course = {
  courseName: 'Modern Application Development 2' ,
  courseCode: 'mad2' ,
}
const student = {
  __proto__: course,
  studentName: 'Rakesh' ,
  studentCity: 'Delhi' ,
}
const { courseName } = student
console.log(courseName)
```

- **A.** `Undefined`
- **B.** `Modern Application Development 2`
- **C.** `Will throw syntax error`
- **D.** `None of these`

::: details Answer
`B` — `Modern Application Development 2`
:::

---

## Q4 <Badge type="info" text="Quiz 1 · 15 Mar 2026" />

Consider the following JavaScript code:

```js
class Device {
  constructor(type) {
    this.type = type;
  }

  info() {
    return `${this.type} device`;
  }
}

class Mobile extends Device {
  constructor(type, brand) {
    super(type);
    this.brand = brand;
  }

  info(brand = "type") {
    return `${this.brand} is a ${this.type} device`;
  }
}

let d = new Device("Electronic");
let m = new Mobile("Electronic", "Samsung");

let x = m.info;
```

Which of the following statements are TRUE?

- **A.** `d.info()` returns `"Electronic device"`
- **B.** `m.info()` returns `"Samsung is a Electronic device"`
- **C.** Calling `x()` throws a runtime error
- **D.** `d.constructor()` returns `"Electronic device"`

::: details Answer
`A`, `B`, `C`
:::

---

## Q5 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Which of the following cases is a function being used as a callback?

- **A.** `items.forEach(item => console.log(item))`
- **B.** `setTimeout(showMessage, 1000)`
- **C.** `const result = showMessage()`
- **D.** `button.addEventListener("click", handleClick)`

::: details Answer
`A`, `B`, `D`
:::

---

## Q6 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

What is the correct output order for the following code?

```js
console.log("1")

setTimeout(() => {
  console.log("2")
  setTimeout(() => console.log("3"), 0)
}, 0)

console.log("4")
```

- **A.** `1 2 3 4`
- **B.** `1 4 2 3`
- **C.** `2 1 4 3`
- **D.** `4 1 2 3`

::: details Answer
`B` — `1 4 2 3`
:::

---

## Q7 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Consider the following JavaScript code snippet.

```js
const obj1 = {
    prop1: "Germany",
    prop2: "Spain",
    prop3: 50,
    method1: function(){
        console.log(`The European countries are ${this.prop2} and ${this.prop1}.`)
    },
    method2: function(param){
        let value = param + 2*this.prop3;
        console.log(`The final numerical value is: ${value}.`)
    }
}

const obj2 = {
    prop1: "England",
    prop2: "Italy",
    prop3: "25"
}

const func1 = obj1.method1;
const func2 = obj1.method2;

func1.apply(obj1);
func2.bind(obj2)(15);
```

What will be the output of the above code on the browsers’ console?

- **A.** `The European countries are Spain and Germany. The final numerical value is: 115.`
- **B.** `The European countries are Italy and England. The final numerical value is: 65.`
- **C.** `The European countries are Spain and Germany. The final numerical value is: 65.`
- **D.** `The European countries are Italy and England. The final numerical value is: 115.`

::: details Answer
`C` — `The European countries are Spain and Germany. The final numerical value is: 65.`
:::

---

## Q8 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Consider the following JavaScript code snippet.

```js
const obj1 = {
    prop1: "Aluminium",
    prop2: "Gold",
    prop3: "Silver"
}

const obj2 = {
    propA: "Argon",
    propB: "Neon"
}

const {prop2: element1, propA: element2} = {...obj2, ...obj1};

console.log(`The selected elements are: ${element1} and ${element2}`);
```

What will be the output of the above code on the browsers’ console?

- **A.** `The selected elements are: Gold and Argon`
- **B.** `The selected elements are: Aluminium and Silver`
- **C.** `The selected elements are: Argon and Neon`
- **D.** `The selected elements are: Gold and Neon`
- **E.** `The selected elements are: Argon and Gold`

::: details Answer
`A` — `The selected elements are: Gold and Argon`
:::

---

## Q9 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Consider the following JavaScript code snippet.

```js
class MathUtils {
  static add(a, b) {
    return a + b;
  }
  multiply(a, b) {
    return a * b;
  }
}

const utils = new MathUtils();
```

Which of the following statements is/are correct?

- **A.** `MathUtils.add(5, 3)` will work correctly and return `8`
- **B.** `utils.add(5, 3)` will work correctly and return `8`
- **C.** `utils.multiply(5, 3)` will work correctly and return `15`
- **D.** `MathUtils.multiply(5, 3)` will work correctly and return `15`

::: details Answer
`A`, `C`
:::

---

## Q10 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Consider the following JavaScript code snippet.

```js
var var1 = 25;
var var2 = 35;

const obj = {
  var1: 45,
  var2: 55,
  func1: function(){
    console.log(`You are accessing: ${var1}`)
  },
  func2: () => {
    console.log(`You are accessing: ${this.var2}`)
  },
}

obj.func1()
obj.func2()
```

What will be the output of the above code on the browsers’ console?

- **A.** `You are accessing: 45 You are accessing: 55`
- **B.** `You are accessing: 25 You are accessing: 35`
- **C.** `You are accessing: 25 You are accessing: 55`
- **D.** `You are accessing: 45 You are accessing: 35`

::: details Answer
`B` — `You are accessing: 25 You are accessing: 35`
:::

---

## Q11 <Badge type="info" text="Quiz 1 · 16 Jul 2026" />

Consider the following JavaScript code snippet.

```js
function first() {
  console.log("First start");
  setTimeout(function () {
    console.log("First timeout");
  }, 0);
  console.log("First end");
}

function second() {
  console.log("Second start");
  setTimeout(function () {
    console.log("Second timeout");
  }, 0);
}

console.log("Program start");
first();
second();
console.log("Program end");
```

What will be the output of the above code on the browsers’ console?

- **A.** `Program start First start   First timeout   First end   Second start   Second timeout   Program end`
- **B.** `Program start First start   First end   First timeout   Second start   Second timeout   Program end`
- **C.** `Program start First timeout   First start   First end   Second timeout   Second start   Program end`
- **D.** `Program start First start   First end   Second start   Program end First timeout   Second timeout`

::: details Answer
`D` — `Program start First start   First end   Second start   Program end First timeout   Second timeout`
:::

---

## Q12 <Badge type="info" text="Quiz 1 · 15 Nov 2026" />

Consider the following JavaScript code:

```js
function processPayment(amount, callback) {
    console.log("Processing ₹" + amount);

    // Payment processing completed
    callback(amount);
}

let generateReceipt = (amount) => {
    return "Receipt generated for ₹" + amount;
};

let sendNotification = (amount) => {
    console.log("SMS: Payment of ₹" + amount + " received");
};

processPayment(1500, generateReceipt);
processPayment(2500, sendNotification);
```

Based on the code above, answer the sub-questions below.

### Q12.1

What will be printed to the console?

- **A.** `Processing ₹1500 Receipt generated for ₹1500 Processing ₹2500 SMS: Payment of ₹2500 received`
- **B.** `Processing ₹1500 Processing ₹2500 SMS: Payment of ₹2500 received`
- **C.** `Receipt generated for ₹1500 Processing ₹1500 Processing ₹2500 SMS: Payment of ₹2500 received`
- **D.** `Processing ₹1500 Processing ₹2500`

::: details Answer
`B` — `Processing ₹1500 Processing ₹2500 SMS: Payment of ₹2500 received`
:::

### Q12.2

Now suppose the developer changes:

```js
processPayment(1500, generateReceipt);
```

to:

```js
processPayment(1500, (amount) => {
    return "Receipt generated for ₹" + console.log(amount);
});
```

What will be printed to the console now?

- **A.** `Processing ₹1500 Receipt generated for ₹undefined Processing ₹2500 SMS: Payment of ₹2500 received`
- **B.** `Processing ₹1500 1500 Receipt generated for ₹1500 Processing ₹2500 SMS: Payment of ₹2500 received`
- **C.** `Processing ₹1500 Receipt generated for ₹1500 Processing ₹2500 SMS: Payment of ₹2500 received`
- **D.** `Processing ₹1500 1500 Processing ₹2500 SMS: Payment of ₹2500 received`

::: details Answer
`D` — `Processing ₹1500 1500 Processing ₹2500 SMS: Payment of ₹2500 received`
:::

---

## Q13 <Badge type="info" text="Quiz 1 · 15 Nov 2026" />

Consider the following JavaScript code:

```js
class Vehicle {
    constructor(wheels) {
        this.wheels = wheels;
    }
    info() {
        return `${this.wheels} wheels`;
    }
    static category() {
        return "Transport";
    }
}

class Car extends Vehicle {
    constructor(wheels, brand) {
        super(wheels);
        this.brand = brand;
    }
    info() {
        return `${this.brand} has ${this.wheels} wheels`;
    }
}

let v = new Vehicle(2);
let c = new Car(4, "Audi");
let g = c.info;
```

Which of the following statements is/are true?

- **A.** `v.info()` returns `"2 wheels"`
- **B.** `c.info()` returns `"4 wheels"`
- **C.** `c.category()` throws a `TypeError`
- **D.** `g()` returns `"undefined has undefined wheels"`

::: details Answer
`A`, `C`
:::

---

## Q14 <Badge type="info" text="Quiz 1 · 15 Nov 2026" />

Given the following code, select all the statements that are TRUE about its execution if it is run as a regular script in a browser environment.

```js
var level = 1;

const counter = {
    level: 5,
    boost(a, b) {
        return this.level * a + b;
    }
};

const loose = counter.boost;
const fixed = counter.boost.bind({ level: 10 }, 2);
const rebound = fixed.bind({ level: 100 }, 3);

console.log(loose(2, 3));
console.log(fixed(4));
console.log(rebound());
console.log(counter.boost.call({ level: 7 }, [2, 3]));
```

- **A.** `loose(2, 3)` evaluates to `NaN`
- **B.** `fixed(4)` evaluates to `24`
- **C.** `rebound()` evaluates to `23`
- **D.** `counter.boost.call({ level: 7 }, [2, 3])` evaluates to `17`

::: details Answer
`B`, `C`
:::

---

## Q15 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Consider the following code snippet running in a browser.

```js
function inventory() {
    const weapon = { name: "Sword", stats: { damage: 10 } };

    const alias1 = weapon;
    const alias2 = { ...weapon };
    const alias3 = { name: weapon.name, stats: { ...weapon.stats } };

    alias1.name = "Shield";
    alias2.stats.damage = 99;
    alias3.stats.damage = 42;

    console.log(weapon.name);
    console.log(weapon.stats.damage);
    console.log(alias2.stats.damage);
    console.log(alias3.stats.damage);
}

inventory();
```

What will be the output on the console?

- **A.** `Shield 99 99 42`
- **B.** `Shield 10 99 42`
- **C.** `Sword 99 99 42`
- **D.** `Shield 99 42 42`

::: details Answer
`A` — `Shield 99 99 42`
:::

---

## Q16 <Badge type="info" text="Quiz 2 · 06 Apr 2026" />

Consider the following code snippet running on a browser. What is the output on the console?

```js
const obj = {
  val: 42,
  outer: function () {
    const inner = () => {
      console.log(this.val);
    };
    return inner;
  },
  alt: function () {
    console.log(this.val);
  }
};

const fn1 = obj.outer();
const fn2 = obj.outer;
const fn3 = obj.alt;

fn1();     // #1
fn2()();   // #2
fn3();     // #3
```

- **A.** `42 42 42`
- **B.** `42 undefined undefined`
- **C.** `42 undefined 42`
- **D.** `undefined undefined undefined`

::: details Answer
`B` — `42 undefined undefined`
:::

---

## Q17 <Badge type="info" text="Quiz 2 · 14 Aug 2026" />

Consider the following code:

```js
const settings = { theme: "light", layout: { sidebar: true } }
const copy = { ...settings }
copy.layout.sidebar = false
```

What happens to `settings.layout.sidebar` ?

- **A.** It remains `true` because spread syntax always creates a deep copy.
- **B.** It becomes `false` because the nested object is still shared in a shallow copy.
- **C.** It becomes `undefined` because `layout` is removed from the original object.
- **D.** The code throws an error because nested objects cannot be copied with spread syntax.

::: details Answer
`B` — It becomes `false` because the nested object is still shared in a shallow copy.
:::

---

## Q18 <Badge type="info" text="End Term · 18 Dec 2025" />

Consider the following JavaScript code snippet:

```js
const calculator = {
    multiplier: 5,
    calculate: function(a, b) {
        console.log(`Result: ${(a + b) * this.multiplier}`);
        return (a + b) * this.multiplier;
    }
};

const advancedCalc = {
    multiplier: 10,
    bonus: 20
};

const operation1 = calculator.calculate.call(advancedCalc, 3, 5);
const operation2 = calculator.calculate.bind(advancedCalc, 4);
operation2(8);
console.log(operation1);
console.log(typeof operation2);
```

What will be the output of the above program?

- **A.**
  ```text
  Result: 40
  Result: 60
  40
  object
  ```
- **B.**
  ```text
  Result: 80
  Result: 120
  80
  object
  ```
- **C.**
  ```text
  Result: 40
  Result: 60
  40
  function
  ```
- **D.**
  ```text
  Result: 80
  Result: 120
  80
  function
  ```

::: details Answer
`D`
:::

---

## Q19 <Badge type="info" text="End Term · 18 Dec 2025" />

Consider the following JavaScript snippet:

```js
const obj = {
  x: 50,
  getX() { return this.x; }
};
const fn = obj.getX.bind({ x: 7 });
console.log(fn());
```

What will be printed on the browsers' console?

- **A.** `50`
- **B.** `undefined`
- **C.** `Error`
- **D.** `7`

::: details Answer
`D` — `7`
:::

---

## Q20 <Badge type="info" text="End Term · 18 Dec 2025" />

Which of the following statements about the `"this"` keyword in JavaScript are correct?

- **A.** In a regular function, `"this"` is always bound to the global object (window in browsers)
- **B.** In an arrow function, `"this"` is inherited from the enclosing lexical scope
- **C.** The `.call()` method can be used to explicitly set the context of `"this"` in a function
- **D.** In a method called on an object, `"this"` always refers to that object regardless of how the function is defined

::: details Answer
`B`, `C`
:::

---

## Q21 <Badge type="info" text="End Term · 18 Dec 2025" />

A developer creates a Vue component with prototype chain inspection. The component uses class-based inheritance with lifecycle hooks. Consider the following scenario.

```js
class BaseComponent {
    constructor(name) {
        this.name = name;
    }
}

class AdvancedComponent extends BaseComponent {
    constructor(name, role) {
        super(name);
        this.role = role;
    }
}

const comp = new AdvancedComponent('Alice', 'admin');
console.log(comp.__proto__ === AdvancedComponent.prototype);
console.log(comp.__proto__.__proto__ === BaseComponent.prototype);
console.log(comp instanceof BaseComponent);
console.log(comp instanceof AdvancedComponent);
```

What will be the output on the browser's console?

- **A.** `true true true true`
- **B.** `true false true true`
- **C.** `false true true false`
- **D.** `true true false false`

::: details Answer
`A` — `true true true true`
:::

---

## Q22 <Badge type="info" text="End Term · 06 May 2026" />

Which of the following statements is true regarding the `"this"` keyword in JavaScript?

- **A.** `"this"` in an arrow function refers to the global object.
- **B.** `"this"` inside a regular function refers to the object that owns the function.
- **C.** Arrow functions do not have their own `"this"` and inherit it from the surrounding scope.
- **D.** `"this"` always points to the window object in browser environments.

::: details Answer
`C` — Arrow functions do not have their own `"this"` and inherit it from the surrounding scope.
:::

---

## Q23 <Badge type="info" text="End Term · 06 May 2026" />

Consider the following JavaScript program:

```js
class Animal {
  constructor(type) {
    this.type = type;
  }
  speak() {
    console.log(`${this.type} makes a sound`);
  }
  getType() {
    return `This is a ${this.type}`;
  }
}

class Dog extends Animal {
  constructor(type, breed) {
    super(type);
    this.breed = breed;
  }
  speak() {
    console.log(`${this.type} ${this.breed} barks`);
  }
}

const myDog = new Dog('Dog', 'Labrador');
myDog.speak();
console.log(myDog.getType());
console.log(myDog instanceof Dog);
console.log(myDog instanceof Animal);
console.log(Dog.prototype.__proto__ === Animal.prototype);
```

What will be the output of the above program on a browser's console?

- **A.**
  ```text
  Dog Labrador barks
  This is a Dog
  true
  true
  true
  ```
- **B.**
  ```text
  Dog makes a sound
  This is a Dog Labrador
  true
  false
  true
  ```
- **C.**
  ```text
  Dog Labrador barks
  This is a Dog Labrador
  true
  true
  false
  ```
- **D.**
  ```text
  Dog Labrador barks
  This is a Dog
  false
  true
  true
  ```

::: details Answer
`A`
:::

---

## Q24 <Badge type="info" text="End Term · 06 May 2026" />

Consider the following JavaScript program:

```js
const person = {
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    city: 'New York'
};

const { firstName, city, ...rest } = person;
const newPerson = { firstName, location: city, ...rest };

console.log(firstName);
console.log(rest);
console.log(newPerson);
```

What will be the output of the above program?

- **A.**
  ```text
  John
  { city: 'New York', lastName: 'Doe', age: 30 }
  { firstName: 'John', location: 'New York', city: 'New York', lastName: 'Doe', age: 30 }
  ```
- **B.**
  ```text
  John
  { lastName: 'Doe', age: 30 }
  { firstName: 'John', location: 'New York', lastName: 'Doe', age: 30 }
  ```
- **C.**
  ```text
  John
  { lastName: 'Doe', age: 30 }
  { firstName: 'John', location: 'New York', city: 'New York', lastName: 'Doe', age: 30 }
  ```
- **D.**
  ```text
  undefined
  { firstName: 'John', city: 'New York', lastName: 'Doe', age: 30 }
  { firstName: 'John', location: 'New York' }
  ```

::: details Answer
`B`
:::

---

## Q25 <Badge type="info" text="End Term · 06 May 2026" />

Consider the following code snippet running in a browser. What will be the output on the console?

```js
function inventory() {
    const item = { name: "Polycab", stats: { power: 20 } };

    const ref1 = item;
    const ref2 = { ...item };
    const ref3 = { name: item.name, stats: { ...item.stats } };

    ref1.name = "Ambrane";
    ref2.stats.power = 50;
    ref3.stats.power = 30;

    console.log(item.name);
    console.log(item.stats.power);
    console.log(ref2.stats.power);
    console.log(ref3.stats.power);
}

inventory();
```

- **A.** `Ambrane 20 50 30`
- **B.** `Polycab 50 50 30`
- **C.** `Ambrane 50 50 30`
- **D.** `Ambrane 50 30 30`

::: details Answer
`C` — `Ambrane 50 50 30`
:::

---

## Q26 <Badge type="info" text="End Term · 06 May 2026" />

Consider the following code snippet running on a browser. What is the output on the console?

```js
const obj = {
  value: 100,
  outerFunc: function () {
    const innerFunc = () => {
      console.log(this.value);
    };
    return innerFunc;
  },
  otherFunc: function () {
    console.log(this.value);
  }
};

const func1 = obj.outerFunc();
const func2 = obj.outerFunc;
const func3 = obj.otherFunc;

func1();     // #1
func2()();   // #2
func3();     // #3
```

- **A.** `100 100 100`
- **B.** `100 undefined 100`
- **C.** `undefined undefined undefined`
- **D.** `100 undefined undefined`

::: details Answer
`D` — `100 undefined undefined`
:::

---

## Q27 <Badge type="info" text="End Term · 13 Sep 2026" />

What is logged to the console after running the following code?

```js
const numbers = [10, 20, 30, 40, 50];
const [num1, , num2, ...rest] = numbers;
const [a = 100, b = 200] = [undefined, 0];

console.log(num1, num2, rest);
console.log(a, b);
```

- **A.** `10 30 [30, 40, 50]` and `100 0`
- **B.** `10 30 [40, 50]` and `100 200`
- **C.** `10 20 [30, 40, 50]` and `undefined 0`
- **D.** `10 30 [40, 50]` and `100 0`

::: details Answer
`D` — `10 30 [40, 50]` and `100 0`
:::

---

## Q28 <Badge type="info" text="End Term · 13 Sep 2026" />

What is logged to the console after running the following code?

```js
const user = {
  id: 1,
  profile: {
    name: "Riya",
    address: {
      city: "Pune",
      zip: "411001"
    }
  }
};

const {
  profile: {
    name,
    address: { city, state = "Maharashtra" }
  },
  role = "guest",
  profile
} = user;

console.log(name, city, state, role);
console.log(profile);
```

- **A.** `Riya Pune Maharashtra guest` `{ name: "Riya", address: { city: "Pune", zip: "411001" } }`
- **B.** `Riya Pune Maharashtra guest` `undefined`
- **C.** `undefined undefined Maharashtra guest` `{ name: "Riya", address: {...} }`
- **D.** This code throws a `SyntaxError` , because you cannot destructure profile into nested variables and also assign it to a plain variable profile in the same statement.

::: details Answer
`A`
:::

---

## Q29 <Badge type="info" text="End Term · 13 Sep 2026" />

Given the following code, select all the statements that are TRUE about its execution if the code is run in a browser environment.

```js
const calculator = {
  value: 10,
  add(a, b) {
    return this.value + a + b;
  }
};

const rawAdd = calculator.add;
const boundAdd = calculator.add.bind({ value: 100 }, 5);

console.log(rawAdd(1, 2));
console.log(boundAdd(10));
console.log(calculator.add.apply({ value: 50 }, [1, 2]));
```

- **A.** `rawAdd(1, 2)` evaluates to `NaN`
- **B.** `boundAdd(10)` evaluates to `115`
- **C.** `calculator.add.apply({ value: 50 }, [1, 2])` evaluates to `53`
- **D.** `calculator.add.apply({ value: 50 }, [1, 2])` throws a `TypeError`

::: details Answer
`A`, `B`, `C`
:::

---

## Q30 <Badge type="info" text="End Term · 13 Sep 2026" />

Given the following code running in the browser, select all the statements that are `TRUE` about its output:

```js
const value = "global";

const obj = {
  value: "objectValue",
  regularMethod: function () {
    console.log(this.value);
  },
  arrowMethod: () => {
    console.log(this.value);
  },
  nested: {
    value: "nestedValue",
    regularInNested: function () {
      console.log(this.value);
    },
    arrowInNested: () => {
      console.log(this.value);
    }
  },
  delayedRegular: function () {
    setTimeout(function () {
      console.log(this.value);
    }, 100);
  },
  delayedArrow: function () {
    setTimeout(() => {
      console.log(this.value);
    }, 100);
  }
};

obj.regularMethod();
obj.arrowMethod();
obj.nested.regularInNested();
obj.nested.arrowInNested();
obj.delayedRegular();
obj.delayedArrow();
```

- **A.** `obj.regularMethod()` logs `"objectValue"`
- **B.** `obj.arrowMethod()` logs `"objectValue"`
- **C.** `obj.nested.regularInNested()` logs `"nestedValue"`
- **D.** `obj.nested.arrowInNested()` logs `undefined`
- **E.** `obj.delayedArrow()` logs `"objectValue"`
- **F.** `obj.delayedRegular()` logs `"objectValue"`

::: details Answer
`A`, `C`, `D`, `E`
:::

---

## Q31 <Badge type="info" text="End Term · 13 Sep 2026" />

Consider the following javascript code:

```js
const user = {
  name: "Rahul",
  skills: ["Python", "SQL"]
}
```

Note: Each sub question runs on its own, starting from the original `'user'` object. Based on the above data, answer the given subquestions.

### Q31.1

```js
const cloned = { ...user }

cloned.name = "Amit"
cloned.skills.push("JavaScript")

console.log(user.name)
console.log(user.skills.length)
```

What will be logged in the console ?

- **A.** `Rahul 2`
- **B.** `Amit 3`
- **C.** `Rahul 3`
- **D.** `Amit 2`

::: details Answer
`C` — `Rahul 3`
:::

### Q31.2

```js
const cloned = {
  ...user,
  skills: [...user.skills]
}

cloned.skills.push("JavaScript")

console.log(user.skills.length)
console.log(cloned.skills.length)
```

What will be logged in the console ?

- **A.** `2 3`
- **B.** `3 3`
- **C.** `2 2`
- **D.** `3 2`

::: details Answer
`A` — `2 3`
:::

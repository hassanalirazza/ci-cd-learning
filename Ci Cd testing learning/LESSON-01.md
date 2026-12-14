# Lesson 1: Automated tests (CI/CD starts here)

## Why QA people already know half of CI/CD

As a QA, you already do this:

1. A developer finishes a feature.
2. You run your test cases.
3. You report **pass** or **fail**.

CI does **exactly the same thing**, but:
- a computer runs the tests, not a person,
- it happens **automatically on every code change**,
- it takes seconds, not hours.

So the heart of CI is: **test cases written as code**. That's what this lesson covers.

---

## What's in this folder

| File | What it is | QA comparison |
|---|---|---|
| `src/cart.js` | The app: a tiny shopping cart | The "application under test" |
| `tests/cart.test.js` | 4 automated test cases | Your test case document |
| `package.json` | Project settings, including the `test` command | The "how to run the tests" instructions |

## Reading a test case

```js
test("SAVE10 gives 10% off", () => {
  assert.strictEqual(applyDiscount(100, "SAVE10"), 90);
});
```

Read it like a test case:
- **Title:** SAVE10 gives 10% off
- **Steps:** apply code `SAVE10` to a total of `100`
- **Expected result:** `90`

`assert.strictEqual(actual, expected)` simply means "actual must equal expected, otherwise FAIL".

---

## Try it yourself

Open the Terminal in this folder and run:

```bash
npm test
```

You should see `# pass 4` and `# fail 0`. All green ✅

### Exercise 1: Break the app (play the bug)

1. Open `src/cart.js`.
2. Change `total * 0.9` to `total * 0.8` (a developer "accidentally" gives 20% off).
3. Run `npm test` again.
4. You should see **1 failing test**, plus what it expected and what it actually got.
5. Change it back to `0.9` and run again. All green again.

👉 This is the moment that matters: **the test caught the bug without a human checking anything.**

### Exercise 2: Write your own test case

Add this at the bottom of `tests/cart.test.js`, then run `npm test`:

```js
test("discount code is case sensitive", () => {
  assert.strictEqual(applyDiscount(100, "save10"), 100);
});
```

Now try writing one yourself. Ideas:
- A cart with one item, quantity 5
- What should happen with an empty discount code `""`?

---

## What's next: Lesson 2

Right now **you** have to remember to type `npm test`. In Lesson 2 we put this project
on GitHub and add a **GitHub Actions** pipeline, so the tests run **automatically**
every time anyone pushes code. That's CI.

# Lesson 2: Your first CI pipeline (GitHub Actions)

## The idea

In Lesson 1 **you** typed `npm test`. Now **GitHub** will do it for you, automatically,
every time code is pushed. Nobody can "forget to test" anymore.

## The pipeline file

GitHub looks for pipeline files in `.github/workflows/`. Ours is `.github/workflows/ci.yml`.
It answers three questions:

| Question | In the file | Meaning |
|---|---|---|
| **When?** | `on: push, pull_request` | Run on every push and every pull request |
| **Where?** | `runs-on: ubuntu-latest` | On a fresh Linux computer GitHub lends you |
| **What?** | `steps:` | Download code → install Node.js → run `npm test` |

> 💡 **YAML tip:** indentation (spaces) matters in `.yml` files, a bit like Python.
> Never use tabs.

---

## Step 1: Push the code to GitHub (you do this)

Open the Terminal in this folder and run:

```bash
git push -u origin main
```

If it asks you to sign in, sign in with your **personal** GitHub account (`hassanalirazza`).

## Step 2: Watch the pipeline run

1. Open https://github.com/hassanalirazza/ci-cd-learning/actions
2. You'll see a run called **CI**. Click it.
3. Click the **test** job to watch each step live.
4. After about 30 seconds you should get a green ✅.

🎉 That's CI: your tests ran on a computer that isn't yours, with no clicks from you.

---

## Exercise 3: Make the pipeline go red ❌

1. In `src/cart.js`, change `total * 0.9` to `total * 0.8`.
2. Commit and push:
   ```bash
   git add .
   git commit -m "Break the discount on purpose"
   git push
   ```
3. Go to the **Actions** tab. The run turns red ❌. Click into it and find
   **which test failed** and **why** (expected vs. actual).
4. Fix it back to `0.9`, then commit and push again → green ✅.

As a QA, notice: the pipeline's log is a **bug report**, generated automatically.

## Exercise 4: Look around

- On the repo's main page, find the small ✅ or ❌ next to the latest commit.
- Click **Commits** and you can see the test result for *every* change in history.

---

## What's next: Lesson 3

- **Pull requests:** propose changes on a branch, and CI checks them *before* they reach `main`.
- **Branch protection:** GitHub *blocks* merging if tests fail. This is the "quality gate".

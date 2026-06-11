import type { Track } from '../../lib/types'

export const pythonTrack: Track = {
  id: 'python-foundations',
  title: 'Python Foundations',
  tagline: 'The language of data science. Write and run real Python on your phone.',
  icon: '🐍',
  color: '#34d399',
  level: 'Beginner',
  lessons: [
    {
      id: 'py-variables',
      title: 'Variables, Types & f-strings',
      minutes: 12,
      blocks: [
        {
          kind: 'concept',
          title: 'The atoms of every analysis',
          md: `Python is the most-used language in data science because it reads like English and has a library for everything (\`pandas\`, \`numpy\`, \`scikit-learn\`…).

Core types you'll use daily:

\`\`\`python
revenue = 1499.99        # float
n_orders = 42            # int
customer = "Ava Chen"    # str
is_active = True         # bool
\`\`\`

- \`type(x)\` tells you what something is; \`int("42")\`, \`float("3.5")\`, \`str(99)\` convert between types.
- **f-strings** format output: \`f"Revenue: {revenue:.2f}"\` → \`Revenue: 1499.99\` (the \`:.2f\` rounds to 2 decimals — you'll use this constantly in reports).
- Division \`/\` always returns a float; \`//\` is integer division; \`%\` is remainder; \`**\` is power.`,
        },
        {
          kind: 'example',
          title: 'Calculate and report a metric',
          lang: 'python',
          code: `revenue = 12500.0
n_orders = 48
aov = revenue / n_orders  # average order value

print(f"Orders: {n_orders}")
print(f"AOV: $\{aov:.2f}")`,
        },
        {
          kind: 'exercise',
          id: 'ex-py-var-1',
          title: 'Conversion rate calculator',
          lang: 'python',
          prompt: `A landing page had **2,840 visitors** and **142 signups**. Create variables \`visitors\` and \`signups\`, compute \`conversion_rate\` as a **percentage** (signups / visitors × 100), and print it formatted to 1 decimal place like \`Conversion rate: 5.0%\`.`,
          starter: `visitors = 2840
signups = 142

conversion_rate = # your formula

print(f"Conversion rate: {conversion_rate:.1f}%")`,
          solution: `visitors = 2840
signups = 142
conversion_rate = signups / visitors * 100
print(f"Conversion rate: {conversion_rate:.1f}%")`,
          tests: `assert abs(conversion_rate - 5.0) < 0.01, f"conversion_rate is {conversion_rate}, expected 5.0"
print("OK: conversion_rate is correct")`,
          hint: 'Percentage = `signups / visitors * 100`.',
        },
        {
          kind: 'quiz',
          id: 'q-py-var-1',
          question: 'What does `7 // 2` evaluate to in Python 3?',
          choices: ['`3.5`', '`3`', '`4`', '`1`'],
          answer: 1,
          explain: '`//` is floor division — it drops the fractional part (7/2 = 3.5 → 3).',
        },
        {
          kind: 'quiz',
          id: 'q-py-var-2',
          question: 'Which f-string prints `Price: $19.99` given `p = 19.991`?',
          choices: [
            '`f"Price: ${p}"`',
            '`f"Price: ${p:.2f}"`',
            '`f"Price: $%.2f" % p`',
            '`f"Price: ${round(p)}"`',
          ],
          answer: 1,
          explain: 'The format spec `:.2f` renders a float with exactly 2 decimal places.',
        },
      ],
    },
    {
      id: 'py-control',
      title: 'Conditionals & Loops',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'Making decisions and repeating work',
          md: `Data work is full of rules ("flag orders over $500") and repetition ("do this for every row"). That's \`if\` and \`for\`.

\`\`\`python
if amount > 500:
    tier = "high"
elif amount > 100:
    tier = "medium"
else:
    tier = "low"
\`\`\`

Loops + accumulator is the most important micro-pattern in programming:

\`\`\`python
total = 0
for price in [29.99, 105.50, 12.00]:
    total += price
\`\`\`

Handy companions: \`range(n)\` counts 0…n-1, \`enumerate(items)\` gives \`(index, item)\` pairs, \`break\` exits early, \`continue\` skips to the next iteration. Indentation (4 spaces) **is** the syntax — no braces.`,
        },
        {
          kind: 'example',
          title: 'Counting with a condition',
          lang: 'python',
          code: `orders = [120, 540, 33, 760, 89, 240]

big_orders = 0
for amount in orders:
    if amount > 200:
        big_orders += 1

print(f"{big_orders} of {len(orders)} orders are over $200")`,
        },
        {
          kind: 'exercise',
          id: 'ex-py-ctrl-1',
          title: 'Revenue accumulator',
          lang: 'python',
          prompt: `You have a list of daily revenues. Compute:
1. \`total\` — the sum (with a loop, not \`sum()\` — build the muscle!)
2. \`best_day\` — the highest single value (loop, not \`max()\`)`,
          starter: `revenues = [1200, 980, 1450, 2210, 1100, 1875, 1330]

total = 0
best_day = 0
# your loop here

print(total, best_day)`,
          solution: `revenues = [1200, 980, 1450, 2210, 1100, 1875, 1330]
total = 0
best_day = 0
for r in revenues:
    total += r
    if r > best_day:
        best_day = r
print(total, best_day)`,
          tests: `assert total == 10145, f"total is {total}, expected 10145"
assert best_day == 2210, f"best_day is {best_day}, expected 2210"
print("OK: loop logic is correct")`,
          hint: 'One loop can do both: add to `total`, and update `best_day` when `r > best_day`.',
        },
        {
          kind: 'exercise',
          id: 'ex-py-ctrl-2',
          title: 'FizzBuzz, data edition',
          lang: 'python',
          prompt: `Classic warm-up screen question. For numbers 1–15, build a list \`labels\` where multiples of 3 are \`"Fizz"\`, multiples of 5 are \`"Buzz"\`, multiples of both are \`"FizzBuzz"\`, and everything else is the number itself (as an \`int\`).`,
          starter: `labels = []
for n in range(1, 16):
    # append the right thing to labels
    pass

print(labels)`,
          solution: `labels = []
for n in range(1, 16):
    if n % 15 == 0:
        labels.append("FizzBuzz")
    elif n % 3 == 0:
        labels.append("Fizz")
    elif n % 5 == 0:
        labels.append("Buzz")
    else:
        labels.append(n)
print(labels)`,
          tests: `assert labels == [1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz"], f"labels is {labels}"
print("OK: FizzBuzz conquered")`,
          hint: 'Check the "both" case first (`n % 15 == 0`), otherwise `n % 3` would catch 15 too early.',
        },
        {
          kind: 'quiz',
          id: 'q-py-ctrl-1',
          question: 'What does `range(1, 6)` produce?',
          choices: ['1, 2, 3, 4, 5, 6', '1, 2, 3, 4, 5', '0, 1, 2, 3, 4, 5', '2, 3, 4, 5, 6'],
          answer: 1,
          explain: 'range is inclusive of the start, exclusive of the stop — a pattern used across Python (slicing too).',
        },
        {
          kind: 'quiz',
          id: 'q-py-ctrl-2',
          question: 'Why must the `n % 15` check come before `n % 3` in FizzBuzz?',
          choices: [
            'Because 15 is larger than 3',
            'Python evaluates elif branches in order, and the first match wins',
            'The % operator requires descending order',
            'It does not matter',
          ],
          answer: 1,
          explain: 'if/elif short-circuits top to bottom — a frequent source of subtle bugs in real condition chains.',
        },
      ],
    },
    {
      id: 'py-functions',
      title: 'Functions: Reusable Analysis',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'Package logic once, use it everywhere',
          md: `Functions turn "that snippet I keep pasting" into a named, testable unit — the difference between a notebook mess and professional code.

\`\`\`python
def percent_change(old, new):
    """Return % change from old to new."""
    if old == 0:
        return None          # guard against division by zero
    return (new - old) / old * 100

growth = percent_change(120, 150)   # 25.0
\`\`\`

Essentials:

- \`return\` sends a value back (no return → \`None\`)
- **Default arguments**: \`def top_n(items, n=5):\`
- Docstrings (\`"""..."""\`) document intent — interviewers notice them
- Keep functions **pure** when you can (same inputs → same output, no side effects); they're far easier to test and debug.`,
        },
        {
          kind: 'example',
          title: 'A reusable metric function',
          lang: 'python',
          code: `def aov(revenue, orders):
    """Average order value, safe against zero orders."""
    if orders == 0:
        return 0.0
    return revenue / orders

print(aov(12500, 48))
print(aov(900, 0))   # no crash!`,
        },
        {
          kind: 'exercise',
          id: 'ex-py-fn-1',
          title: 'Write percent_change',
          lang: 'python',
          prompt: `Implement \`percent_change(old, new)\`:
- returns the percentage change from \`old\` to \`new\`
- returns \`None\` if \`old\` is 0 (can't divide by zero)

E.g. \`percent_change(100, 125)\` → \`25.0\`, \`percent_change(80, 60)\` → \`-25.0\`.`,
          starter: `def percent_change(old, new):
    # your code
    pass

print(percent_change(100, 125))`,
          solution: `def percent_change(old, new):
    if old == 0:
        return None
    return (new - old) / old * 100

print(percent_change(100, 125))`,
          tests: `assert abs(percent_change(100, 125) - 25.0) < 1e-9
assert abs(percent_change(80, 60) - (-25.0)) < 1e-9
assert percent_change(0, 50) is None
print("OK: percent_change handles all cases")`,
          hint: 'Formula: `(new - old) / old * 100`. Check `old == 0` first.',
        },
        {
          kind: 'exercise',
          id: 'ex-py-fn-2',
          title: 'Grade the metric',
          lang: 'python',
          prompt: `Write \`health_label(score)\` that maps a metric score to a label:
- 90 or above → \`"excellent"\`
- 70–89 → \`"good"\`
- 50–69 → \`"warning"\`
- below 50 → \`"critical"\``,
          starter: `def health_label(score):
    pass

print(health_label(83))`,
          solution: `def health_label(score):
    if score >= 90:
        return "excellent"
    elif score >= 70:
        return "good"
    elif score >= 50:
        return "warning"
    return "critical"

print(health_label(83))`,
          tests: `assert health_label(95) == "excellent"
assert health_label(90) == "excellent"
assert health_label(89) == "good"
assert health_label(70) == "good"
assert health_label(69) == "warning"
assert health_label(50) == "warning"
assert health_label(49) == "critical"
print("OK: all boundaries correct")`,
          hint: 'Order the checks from highest threshold down and the elifs handle the ranges for you. Watch the boundary values (90, 70, 50).',
        },
        {
          kind: 'quiz',
          id: 'q-py-fn-1',
          question: 'What does a function return if it has no `return` statement?',
          choices: ['`0`', '`""`', '`None`', 'It raises an error'],
          answer: 2,
          explain: 'Every Python function returns None implicitly when no return is hit.',
        },
        {
          kind: 'quiz',
          id: 'q-py-fn-2',
          question: 'A "pure" function is one that…',
          choices: [
            'contains no loops',
            'always returns the same output for the same inputs, with no side effects',
            'is written entirely in C',
            'has a docstring',
          ],
          answer: 1,
          explain: 'Purity makes code testable and parallelizable — a concept that shows up again in Spark and dbt.',
        },
      ],
    },
    {
      id: 'py-collections',
      title: 'Lists, Dicts & Sets',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: 'The data structures of data work',
          md: `**Lists** — ordered sequences. Slicing is everything:

\`\`\`python
prices = [10, 20, 30, 40, 50]
prices[0]     # 10
prices[-1]    # 50 (negative = from the end)
prices[1:3]   # [20, 30] (stop is exclusive)
\`\`\`

**Dicts** — key → value lookups, the in-memory cousin of a database row:

\`\`\`python
order = {"id": 101, "total": 219.97, "status": "completed"}
order["total"]              # 219.97
order.get("coupon", None)   # safe lookup with default
\`\`\`

**Counting with a dict** — the most useful 4 lines in analytics:

\`\`\`python
counts = {}
for city in cities:
    counts[city] = counts.get(city, 0) + 1
\`\`\`

**Sets** — unique values with instant membership tests: \`seen = set()\`, \`x in seen\` is O(1). Dedupe a list with \`list(set(items))\`.`,
        },
        {
          kind: 'example',
          title: 'Counting categories',
          lang: 'python',
          code: `events = ["click", "view", "click", "buy", "view", "click"]

counts = {}
for e in events:
    counts[e] = counts.get(e, 0) + 1

print(counts)`,
        },
        {
          kind: 'exercise',
          id: 'ex-py-coll-1',
          title: 'Build the frequency table',
          lang: 'python',
          prompt: `Given a list of purchase categories, build a dict \`counts\` mapping each category to how many times it appears.`,
          starter: `purchases = ["electronics", "books", "electronics", "toys",
             "books", "electronics", "groceries"]

counts = {}
# your loop

print(counts)`,
          solution: `purchases = ["electronics", "books", "electronics", "toys",
             "books", "electronics", "groceries"]
counts = {}
for p in purchases:
    counts[p] = counts.get(p, 0) + 1
print(counts)`,
          tests: `assert counts == {"electronics": 3, "books": 2, "toys": 1, "groceries": 1}, f"counts is {counts}"
print("OK: frequency table built")`,
          hint: '`counts[p] = counts.get(p, 0) + 1` inside the loop.',
        },
        {
          kind: 'exercise',
          id: 'ex-py-coll-2',
          title: 'Slice and dice',
          lang: 'python',
          prompt: `Given the sorted \`daily_users\` list, extract:
1. \`first_week\` — the first 7 values
2. \`last_day\` — the final value
3. \`weekend\` — the 6th and 7th values (index 5 and 6)`,
          starter: `daily_users = [120, 135, 142, 156, 161, 198, 210, 175, 168, 180]

first_week = # slice
last_day = # index
weekend = # slice

print(first_week, last_day, weekend)`,
          solution: `daily_users = [120, 135, 142, 156, 161, 198, 210, 175, 168, 180]
first_week = daily_users[:7]
last_day = daily_users[-1]
weekend = daily_users[5:7]
print(first_week, last_day, weekend)`,
          tests: `assert first_week == [120, 135, 142, 156, 161, 198, 210]
assert last_day == 180
assert weekend == [198, 210]
print("OK: slicing mastered")`,
          hint: '`[:7]` takes the first 7; `[-1]` is the last item; `[5:7]` takes indexes 5 and 6.',
        },
        {
          kind: 'quiz',
          id: 'q-py-coll-1',
          question: 'What does `nums[2:5]` return for `nums = [0, 1, 2, 3, 4, 5, 6]`?',
          choices: ['`[2, 3, 4, 5]`', '`[2, 3, 4]`', '`[1, 2, 3]`', '`[3, 4, 5]`'],
          answer: 1,
          explain: 'Slices include the start index and exclude the stop index.',
        },
        {
          kind: 'quiz',
          id: 'q-py-coll-2',
          question: 'You need to check whether each of 1M user IDs appeared in a list of 1M known IDs. The fastest structure for the lookups is…',
          choices: ['a list', 'a tuple', 'a set', 'a sorted string'],
          answer: 2,
          explain: 'Set membership is O(1) on average vs O(n) for lists — this exact answer wins interview points.',
        },
      ],
    },
    {
      id: 'py-comprehensions',
      title: 'Comprehensions & Sorting',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'Transform data in one elegant line',
          md: `List comprehensions are Python's signature move — transform + filter in one readable expression:

\`\`\`python
prices = [19.99, 250.0, 89.5, 540.0]

with_tax  = [p * 1.08 for p in prices]            # map
big       = [p for p in prices if p > 100]        # filter
big_taxed = [p * 1.08 for p in prices if p > 100] # both
\`\`\`

Dict comprehensions too: \`{name: len(name) for name in names}\`.

**Sorting** with a key function unlocks "top N by metric":

\`\`\`python
orders = [{"id": 1, "total": 99}, {"id": 2, "total": 250}]
top = sorted(orders, key=lambda o: o["total"], reverse=True)
\`\`\`

\`lambda\` is just a tiny inline function. You'll write \`key=lambda x: x[...]\` hundreds of times in your career.`,
        },
        {
          kind: 'example',
          title: 'Top products in one line each',
          lang: 'python',
          code: `products = [
    {"name": "Monitor", "price": 329.0},
    {"name": "Hub", "price": 39.99},
    {"name": "Chair", "price": 389.0},
]

names = [p["name"] for p in products]
pricey = [p["name"] for p in products if p["price"] > 100]
by_price = sorted(products, key=lambda p: p["price"], reverse=True)

print(names)
print(pricey)
print(by_price[0]["name"])`,
        },
        {
          kind: 'exercise',
          id: 'ex-py-comp-1',
          title: 'Clean and convert',
          lang: 'python',
          prompt: `\`raw\` contains revenue strings with dollar signs, and some bad entries. Using a list comprehension, build \`clean\`: keep only entries that **start with "$"**, strip the \`$\`, and convert to \`float\`.`,
          starter: `raw = ["$1200.50", "N/A", "$890.00", "missing", "$2310.75"]

clean = # one comprehension

print(clean)`,
          solution: `raw = ["$1200.50", "N/A", "$890.00", "missing", "$2310.75"]
clean = [float(s[1:]) for s in raw if s.startswith("$")]
print(clean)`,
          tests: `assert clean == [1200.5, 890.0, 2310.75], f"clean is {clean}"
print("OK: data cleaned in one line")`,
          hint: '`[float(s[1:]) for s in raw if s.startswith("$")]` — `s[1:]` drops the dollar sign.',
        },
        {
          kind: 'exercise',
          id: 'ex-py-comp-2',
          title: 'Top 2 customers by spend',
          lang: 'python',
          prompt: `Sort \`customers\` by \`"spend"\` descending and build \`top2\` — a list of just the **names** of the top two spenders.`,
          starter: `customers = [
    {"name": "Ava", "spend": 1200},
    {"name": "Liam", "spend": 3400},
    {"name": "Sofia", "spend": 890},
    {"name": "Noah", "spend": 2750},
]

top2 = # sort, then take names

print(top2)`,
          solution: `customers = [
    {"name": "Ava", "spend": 1200},
    {"name": "Liam", "spend": 3400},
    {"name": "Sofia", "spend": 890},
    {"name": "Noah", "spend": 2750},
]
ranked = sorted(customers, key=lambda c: c["spend"], reverse=True)
top2 = [c["name"] for c in ranked[:2]]
print(top2)`,
          tests: `assert top2 == ["Liam", "Noah"], f"top2 is {top2}"
print("OK: leaderboard built")`,
          hint: 'First `sorted(..., key=lambda c: c["spend"], reverse=True)`, then a comprehension over the first two items.',
        },
        {
          kind: 'quiz',
          id: 'q-py-comp-1',
          question: 'What does `[x * 2 for x in range(4) if x % 2 == 0]` produce?',
          choices: ['`[0, 4]`', '`[0, 2, 4, 6]`', '`[2, 6]`', '`[0, 4, 8]`'],
          answer: 0,
          explain: 'range(4) = 0,1,2,3 → keep evens (0, 2) → double them (0, 4).',
        },
        {
          kind: 'quiz',
          id: 'q-py-comp-2',
          question: 'In `sorted(rows, key=lambda r: r["date"])`, what is the lambda doing?',
          choices: [
            'Filtering out rows without dates',
            'Telling sorted() what value to compare for each row',
            'Converting dates to strings',
            'Sorting in reverse',
          ],
          answer: 1,
          explain: 'The key function extracts the comparison value per element — the workhorse of custom sorting.',
        },
      ],
    },
    {
      id: 'py-capstone',
      title: 'Capstone: Mini Data Pipeline',
      minutes: 18,
      blocks: [
        {
          kind: 'concept',
          title: 'Raw logs → clean metrics',
          md: `Time to chain everything together. You're handed raw, messy order records (every real dataset is messy) and must produce reliable numbers.

The professional pattern:

1. **Parse** — convert raw strings into typed values
2. **Validate** — drop or fix records that fail rules
3. **Aggregate** — compute the metrics
4. **Report** — format the output

You now know every tool required: loops, conditionals, functions, dicts, comprehensions, f-strings. This pipeline shape — parse → validate → aggregate → report — scales from 5 records on your phone to 5 billion in Spark.`,
        },
        {
          kind: 'exercise',
          id: 'ex-py-cap-1',
          title: 'The full pipeline',
          lang: 'python',
          prompt: `Each raw record is \`"order_id,amount,status"\`. Build:

1. \`valid\` — list of dicts \`{"order_id": int, "amount": float, "status": str}\` for records that parse cleanly **and** have a positive amount **and** status ≠ \`"cancelled"\`
2. \`total_revenue\` — sum of valid amounts
3. \`n_dropped\` — how many raw records were rejected`,
          starter: `raw = [
    "101,219.97,completed",
    "102,449.50,completed",
    "103,-10.00,completed",   # bad: negative
    "104,329.00,cancelled",   # bad: cancelled
    "105,abc,completed",      # bad: not a number
    "106,237.49,shipped",
]

valid = []
n_dropped = 0

for line in raw:
    parts = line.split(",")
    # parse, validate, append or drop
    pass

total_revenue = 0  # compute from valid

print(len(valid), n_dropped, total_revenue)`,
          solution: `raw = [
    "101,219.97,completed",
    "102,449.50,completed",
    "103,-10.00,completed",
    "104,329.00,cancelled",
    "105,abc,completed",
    "106,237.49,shipped",
]

valid = []
n_dropped = 0

for line in raw:
    parts = line.split(",")
    try:
        rec = {"order_id": int(parts[0]), "amount": float(parts[1]), "status": parts[2]}
    except ValueError:
        n_dropped += 1
        continue
    if rec["amount"] <= 0 or rec["status"] == "cancelled":
        n_dropped += 1
        continue
    valid.append(rec)

total_revenue = sum(r["amount"] for r in valid)
print(len(valid), n_dropped, total_revenue)`,
          tests: `assert len(valid) == 3, f"expected 3 valid records, got {len(valid)}"
assert n_dropped == 3, f"expected 3 dropped, got {n_dropped}"
assert abs(total_revenue - 906.96) < 0.01, f"total_revenue is {total_revenue}"
assert all(isinstance(r["amount"], float) for r in valid)
print("OK: pipeline produces clean, correct metrics")`,
          hint: 'Wrap the conversions in `try/except ValueError` to catch `"abc"`. Then check amount > 0 and status != "cancelled" before appending.',
        },
        {
          kind: 'quiz',
          id: 'q-py-cap-1',
          question: 'Why count dropped records instead of silently skipping them?',
          choices: [
            'It makes the code run faster',
            'Data quality visibility — if 40% of records suddenly drop, you want an alarm, not a quiet wrong number',
            'Python requires exception counting',
            'To use more memory',
          ],
          answer: 1,
          explain: 'Tracking rejects is a data-engineering best practice: silent data loss is how dashboards lie.',
        },
        {
          kind: 'quiz',
          id: 'q-py-cap-2',
          question: 'Which exception does `float("abc")` raise?',
          choices: ['`TypeError`', '`KeyError`', '`ValueError`', '`SyntaxError`'],
          answer: 2,
          explain: 'The type (str) is fine; the *value* cannot be parsed — hence ValueError.',
        },
      ],
    },
    {
      id: 'py-json',
      title: 'JSON: The Language of APIs',
      minutes: 15,
      blocks: [
        {
          kind: 'concept',
          title: 'Half the data you will ever touch arrives as JSON',
          md: `APIs, logs, config files, NoSQL exports — all JSON. Python's mapping is direct:

| JSON | Python |
|---|---|
| object \`{}\` | dict |
| array \`[]\` | list |
| string / number | str / int / float |
| true / false / null | True / False / None |

\`\`\`python
import json

data = json.loads(raw_string)   # parse  (loads = "load string")
text = json.dumps(data, indent=2)  # serialize
\`\`\`

Real API responses are **nested** — dicts in lists in dicts. Navigate defensively:

\`\`\`python
user["orders"]                  # KeyError if missing — fails loudly
user.get("orders", [])          # default if missing — fails gracefully
\`\`\`

The daily-work pattern: parse → loop the records → pull out the fields you need → aggregate. Exactly like the data pipeline capstone, but with structure instead of comma-splitting.`,
        },
        {
          kind: 'example',
          title: 'Walking a nested response',
          lang: 'python',
          code: `import json

raw = '{"team": "Data", "members": [{"name": "Dana", "level": 5}, {"name": "Raj", "level": 4}]}'
data = json.loads(raw)

print(data["team"])
for m in data["members"]:
    print(f"{m['name']} is level {m['level']}")
print(data.get("budget", "no budget field"))`,
        },
        {
          kind: 'exercise',
          id: 'ex-py-json-1',
          title: 'Mine the API response',
          lang: 'python',
          prompt: `Parse \`raw\` and compute:
1. \`n_users\` — how many users
2. \`revenue\` — the sum of every order total across all users
3. \`biggest_spender\` — the **name** of the user whose orders sum highest`,
          starter: `import json

raw = '{"users": [{"id": 1, "name": "Ava", "orders": [{"total": 120.5}, {"total": 89.0}]}, {"id": 2, "name": "Liam", "orders": []}, {"id": 3, "name": "Sofia", "orders": [{"total": 230.0}]}]}'

data = json.loads(raw)

n_users = # ...
revenue = # ...
biggest_spender = # ...

print(n_users, revenue, biggest_spender)`,
          solution: `import json

raw = '{"users": [{"id": 1, "name": "Ava", "orders": [{"total": 120.5}, {"total": 89.0}]}, {"id": 2, "name": "Liam", "orders": []}, {"id": 3, "name": "Sofia", "orders": [{"total": 230.0}]}]}'

data = json.loads(raw)

n_users = len(data["users"])
revenue = sum(o["total"] for u in data["users"] for o in u["orders"])
spend = {u["name"]: sum(o["total"] for o in u["orders"]) for u in data["users"]}
biggest_spender = max(spend, key=spend.get)

print(n_users, revenue, biggest_spender)`,
          tests: `assert n_users == 3, f"n_users is {n_users}"
assert abs(revenue - 439.5) < 1e-9, f"revenue is {revenue}"
assert biggest_spender == "Sofia", f"biggest_spender is {biggest_spender}"
print("OK: nested JSON mined correctly")`,
          hint: 'Per-user spend first (a dict comprehension works), then `max(spend, key=spend.get)`. Sofia’s single 230.0 beats Ava’s 120.5 + 89.0.',
        },
        {
          kind: 'quiz',
          id: 'q-py-json-1',
          question: 'What is the difference between `json.load` and `json.loads`?',
          choices: [
            'loads is the newer name',
            'load reads from a file object; loads parses a string',
            'loads is for lists only',
            'load validates, loads does not',
          ],
          answer: 1,
          explain: 'The trailing "s" means string. Same pair exists for writing: dump (file) vs dumps (string).',
        },
        {
          kind: 'quiz',
          id: 'q-py-json-2',
          question: 'An API sometimes omits the `"discount"` field. Which access pattern won\'t crash?',
          choices: [
            '`order["discount"]`',
            '`order.get("discount", 0)`',
            '`order.discount`',
            '`order[discount]`',
          ],
          answer: 1,
          explain:
            '.get with a default is the defensive idiom for optional fields. Brackets raise KeyError; attribute access doesn\'t work on dicts at all.',
        },
      ],
    },
    {
      id: 'py-dates',
      title: 'Dates, Deltas & Streaks',
      minutes: 15,
      blocks: [
        {
          kind: 'concept',
          title: 'Time bugs are the most expensive bugs',
          md: `The \`datetime\` module turns date strings into objects you can do math on:

\`\`\`python
from datetime import date, timedelta

d = date.fromisoformat("2024-07-15")
d.weekday()              # 0 = Monday … 6 = Sunday
d + timedelta(days=30)   # date arithmetic
(d2 - d1).days           # difference as an int
\`\`\`

Rules that prevent production incidents:

1. **Store and compute in UTC; convert to local time only for display.** Mixed timezones silently shift events across day boundaries and corrupt every daily metric downstream.
2. **Never do date math on strings** — \`"2024-1-9" < "2024-08-15"\` is False in string-land (\`"1"\` sorts after \`"0"\`)! Parse first.
3. ISO format (\`YYYY-MM-DD\`) in, ISO format out — it's what every other tool expects.

A classic interview/real-work task you now have the tools for: find the **longest streak of consecutive days** in an activity log — the same logic that powers this app's streak counter.`,
        },
        {
          kind: 'example',
          title: 'Date math basics',
          lang: 'python',
          code: `from datetime import date, timedelta

launch = date.fromisoformat("2024-03-08")
review = launch + timedelta(days=90)
gap = (review - launch).days

print(f"90-day review lands on {review} (a weekday index {review.weekday()})")
print(f"gap check: {gap} days")`,
        },
        {
          kind: 'exercise',
          id: 'ex-py-dates-1',
          title: 'Longest activity streak',
          lang: 'python',
          prompt: `\`active_days\` holds ISO date strings (unsorted, no duplicates). Compute \`longest\` — the length of the longest run of **consecutive calendar days**.

Plan: parse all to \`date\` objects, sort, walk the list comparing each day to the previous (\`(cur - prev).days == 1\` extends the run).`,
          starter: `from datetime import date

active_days = ["2024-01-05", "2024-01-01", "2024-01-02",
               "2024-01-03", "2024-01-08", "2024-01-09",
               "2024-01-10", "2024-01-11", "2024-01-20"]

longest = 1
# parse, sort, walk

print(longest)`,
          solution: `from datetime import date

active_days = ["2024-01-05", "2024-01-01", "2024-01-02",
               "2024-01-03", "2024-01-08", "2024-01-09",
               "2024-01-10", "2024-01-11", "2024-01-20"]

days = sorted(date.fromisoformat(d) for d in active_days)
longest = 1
run = 1
for prev, cur in zip(days, days[1:]):
    if (cur - prev).days == 1:
        run += 1
        longest = max(longest, run)
    else:
        run = 1

print(longest)`,
          tests: `assert longest == 4, f"longest is {longest}, expected 4 (Jan 8-11)"
print("OK: streak logic correct")`,
          hint: 'Two counters: the current `run` and the best-so-far `longest`. Reset `run` to 1 when the gap isn’t exactly 1 day. The Jan 8–11 run (4 days) beats Jan 1–3 (3 days).',
        },
        {
          kind: 'quiz',
          id: 'q-py-dates-1',
          question: 'Why is comparing raw date strings like `"2024-7-9" < "2024-11-02"` dangerous?',
          choices: [
            'String comparison is slow',
            'Without zero-padding, "7" sorts after "1", so July looks later than November',
            'Python forbids comparing strings',
            'It works fine — strings always compare correctly',
          ],
          answer: 1,
          explain:
            'ISO ordering only holds with strict zero-padded YYYY-MM-DD. The moment formats vary, parse to date objects before comparing.',
        },
        {
          kind: 'quiz',
          id: 'q-py-dates-2',
          question: 'Your daily-active-users chart shows a weird dip every day at midnight UTC for Asian users. Most likely cause?',
          choices: [
            'Users in Asia sleep at UTC midnight',
            'Events are bucketed by UTC day, splitting Asian evenings across two "days"',
            'A database index is missing',
            'Leap seconds',
          ],
          answer: 1,
          explain:
            'Timezone-naive daily bucketing slices foreign-timezone activity mid-evening. Compute in UTC, but bucket user-facing metrics in the user\'s timezone — or at least know which one you chose.',
        },
      ],
    },
  ],
}

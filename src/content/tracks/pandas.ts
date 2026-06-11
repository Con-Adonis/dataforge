import type { Track } from '../../lib/types'

export const pandasTrack: Track = {
  id: 'data-wrangling',
  title: 'Pandas & NumPy',
  tagline: 'Where analysts live: load, clean, reshape and summarize real datasets.',
  icon: '🐼',
  color: '#a78bfa',
  level: 'Intermediate',
  lessons: [
    {
      id: 'dw-numpy',
      title: 'NumPy: Vectorized Thinking',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'Stop looping, start vectorizing',
          md: `NumPy arrays compute over **whole columns at once** — 10–100× faster than Python loops, and the mental model behind pandas, scikit-learn and PyTorch.

\`\`\`python
import numpy as np

prices = np.array([19.99, 250.0, 89.5, 540.0])
prices * 1.08          # tax on every element, no loop
prices > 100           # boolean array: [False, True, False, True]
prices[prices > 100]   # boolean masking — THE key trick
\`\`\`

Instant statistics: \`arr.mean()\`, \`arr.std()\`, \`arr.min()\`, \`arr.sum()\`, \`np.median(arr)\`, \`np.percentile(arr, 95)\`.

> ⚠️ First run downloads the NumPy package (~8 MB) — it's cached for offline use afterwards.`,
        },
        {
          kind: 'example',
          title: 'Vectorized metrics',
          lang: 'python',
          code: `import numpy as np

daily_revenue = np.array([1200, 980, 1450, 2210, 1100, 1875, 1330])

print("mean:", daily_revenue.mean().round(2))
print("std:", daily_revenue.std().round(2))
print("days over 1300:", (daily_revenue > 1300).sum())`,
        },
        {
          kind: 'exercise',
          id: 'ex-dw-np-1',
          title: 'Boolean masking',
          lang: 'python',
          prompt: `Given an array of response times (ms), compute:
1. \`p95\` — the 95th percentile (\`np.percentile\`)
2. \`slow\` — a new array containing only values **above 200**
3. \`slow_share\` — the **fraction** of requests above 200 (between 0 and 1)`,
          starter: `import numpy as np

times = np.array([120, 95, 340, 180, 220, 150, 460, 88, 210, 130])

p95 = # ...
slow = # ...
slow_share = # ...

print(p95, slow, slow_share)`,
          solution: `import numpy as np
times = np.array([120, 95, 340, 180, 220, 150, 460, 88, 210, 130])
p95 = np.percentile(times, 95)
slow = times[times > 200]
slow_share = (times > 200).mean()
print(p95, slow, slow_share)`,
          tests: `import numpy as np
assert abs(p95 - 406.0) < 0.01, f"p95 is {p95}"
assert list(slow) == [340, 220, 460, 210], f"slow is {list(slow)}"
assert abs(slow_share - 0.4) < 1e-9, f"slow_share is {slow_share}"
print("OK: masking and percentiles down")`,
          hint: 'A boolean array\'s `.mean()` is the fraction of True values — a beautiful trick worth memorizing.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-np-1',
          question: 'What is `(arr > 100).mean()` computing?',
          choices: [
            'The mean of values above 100',
            'The fraction of elements above 100',
            'The count of elements above 100',
            'An error — you cannot take the mean of booleans',
          ],
          answer: 1,
          explain: 'True counts as 1, False as 0, so the mean of a boolean mask is the share that satisfies the condition.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-np-2',
          question: 'Why is vectorized NumPy faster than a Python for-loop?',
          choices: [
            'It runs on the GPU automatically',
            'The loop happens in optimized C over contiguous memory instead of interpreted Python',
            'It skips half the elements',
            'It caches the result',
          ],
          answer: 1,
          explain: 'NumPy pushes the loop down into compiled C with contiguous arrays — that is the entire speed secret.',
        },
      ],
    },
    {
      id: 'dw-df',
      title: 'DataFrames: Your New Home',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'A table you can program',
          md: `A pandas **DataFrame** is a table — like a SQL result or spreadsheet — with superpowers.

\`\`\`python
import pandas as pd

df = pd.DataFrame({
    "product": ["Monitor", "Hub", "Chair"],
    "category": ["Electronics", "Electronics", "Furniture"],
    "price": [329.0, 39.99, 389.0],
})
\`\`\`

First moves on any new dataset (interviewers expect this checklist):

- \`df.head()\` — first rows
- \`df.shape\` — (rows, columns)
- \`df.info()\` — dtypes + missing values
- \`df.describe()\` — summary statistics
- \`df["price"]\` — one column (a **Series**)
- \`df["price"].mean()\` — instant aggregates

New columns from old ones are vectorized, just like NumPy:

\`\`\`python
df["price_with_tax"] = df["price"] * 1.08
\`\`\`

> ⚠️ First pandas import downloads ~12 MB (one-time, then cached offline).`,
        },
        {
          kind: 'example',
          title: 'Build and inspect a DataFrame',
          lang: 'python',
          code: `import pandas as pd

df = pd.DataFrame({
    "product": ["Monitor", "Hub", "Chair", "Lamp"],
    "category": ["Electronics", "Electronics", "Furniture", "Furniture"],
    "price": [329.0, 39.99, 389.0, 54.25],
})

print(df.shape)
print(df["price"].mean())
print(df.describe())`,
        },
        {
          kind: 'exercise',
          id: 'ex-dw-df-1',
          title: 'Derive a column',
          lang: 'python',
          prompt: `The DataFrame below has \`units\` and \`unit_price\`. Add a column \`revenue\` (= units × unit_price), then compute \`total\` — the sum of the revenue column.`,
          starter: `import pandas as pd

df = pd.DataFrame({
    "product": ["Keyboard", "Monitor", "Hub", "Headphones"],
    "units": [3, 2, 5, 1],
    "unit_price": [89.99, 329.0, 39.99, 199.99],
})

# add df["revenue"], then:
total = # ...

print(df)
print(total)`,
          solution: `import pandas as pd
df = pd.DataFrame({
    "product": ["Keyboard", "Monitor", "Hub", "Headphones"],
    "units": [3, 2, 5, 1],
    "unit_price": [89.99, 329.0, 39.99, 199.99],
})
df["revenue"] = df["units"] * df["unit_price"]
total = df["revenue"].sum()
print(df)
print(total)`,
          tests: `assert "revenue" in df.columns, "df needs a revenue column"
assert abs(total - 1327.91) < 0.01, f"total is {total}"
print("OK: derived column + aggregate")`,
          hint: '`df["revenue"] = df["units"] * df["unit_price"]` multiplies row-wise automatically.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-df-1',
          question: 'What does `df.shape` return for a DataFrame with 1,000 rows and 8 columns?',
          choices: ['`8000`', '`(8, 1000)`', '`(1000, 8)`', '`[1000, 8]`'],
          answer: 2,
          explain: 'shape is a (rows, columns) tuple — rows first, always.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-df-2',
          question: 'Which method gives you dtypes and non-null counts in one view — your first data-quality check?',
          choices: ['`df.head()`', '`df.info()`', '`df.columns`', '`df.values`'],
          answer: 1,
          explain: 'df.info() is the fastest way to spot wrong types and missing data on first contact with a dataset.',
        },
      ],
    },
    {
      id: 'dw-select',
      title: 'Filtering & Selecting Rows',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'WHERE clauses, pandas style',
          md: `Boolean masks filter DataFrames exactly like NumPy arrays:

\`\`\`python
df[df["price"] > 100]                          # one condition
df[(df["price"] > 100) & (df["cat"] == "A")]   # AND — note the ()!
df[(df["cat"] == "A") | (df["cat"] == "B")]    # OR
df[df["cat"].isin(["A", "B"])]                 # cleaner OR
df[df["name"].str.startswith("N")]             # string conditions
\`\`\`

Three rules that prevent 90% of beginner pandas bugs:

1. Use \`&\` / \`|\` (not \`and\` / \`or\`) and **wrap each condition in parentheses**.
2. Select label-based with \`.loc[rows, cols]\`: \`df.loc[df["price"] > 100, ["name", "price"]]\`.
3. When creating columns on a filtered frame, use \`.loc\` to avoid the infamous \`SettingWithCopyWarning\`.`,
        },
        {
          kind: 'example',
          title: 'Compound filters',
          lang: 'python',
          code: `import pandas as pd

df = pd.DataFrame({
    "name": ["Monitor", "Hub", "Chair", "Lamp", "Pen"],
    "category": ["Electronics", "Electronics", "Furniture", "Furniture", "Stationery"],
    "price": [329.0, 39.99, 389.0, 54.25, 24.0],
})

pricey_furniture = df[(df["category"] == "Furniture") & (df["price"] > 100)]
print(pricey_furniture)`,
        },
        {
          kind: 'exercise',
          id: 'ex-dw-sel-1',
          title: 'Multi-condition filter',
          lang: 'python',
          prompt: `From \`orders\`, build \`target\`: orders that are **completed** AND have \`amount >= 200\`. Then compute \`n_target\` (row count) and \`avg_amount\` (mean amount of those rows).`,
          starter: `import pandas as pd

orders = pd.DataFrame({
    "order_id": [101, 102, 103, 104, 105, 106],
    "amount": [219.97, 449.50, 64.99, 329.00, 749.99, 187.49],
    "status": ["completed", "completed", "completed", "cancelled", "completed", "shipped"],
})

target = # filter here
n_target = # ...
avg_amount = # ...

print(n_target, avg_amount)`,
          solution: `import pandas as pd
orders = pd.DataFrame({
    "order_id": [101, 102, 103, 104, 105, 106],
    "amount": [219.97, 449.50, 64.99, 329.00, 749.99, 187.49],
    "status": ["completed", "completed", "completed", "cancelled", "completed", "shipped"],
})
target = orders[(orders["status"] == "completed") & (orders["amount"] >= 200)]
n_target = len(target)
avg_amount = target["amount"].mean()
print(n_target, avg_amount)`,
          tests: `assert n_target == 3, f"n_target is {n_target}"
assert abs(avg_amount - 473.153333) < 0.001, f"avg_amount is {avg_amount}"
print("OK: compound filtering works")`,
          hint: 'Parentheses around each condition: `(cond1) & (cond2)`.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-sel-1',
          question: 'Why does `df[df.a > 1 & df.b < 5]` blow up while `df[(df.a > 1) & (df.b < 5)]` works?',
          choices: [
            'You cannot combine two conditions in pandas',
            '`&` binds tighter than `>`/`<`, so without parentheses Python parses `1 & df.b` first',
            '`&` only works with .loc',
            'The first needs `and` instead',
          ],
          answer: 1,
          explain: 'Operator precedence: bitwise & beats comparisons. The parentheses are not optional style — they are correctness.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-sel-2',
          question: 'Which is the idiomatic pandas equivalent of SQL `WHERE country IN (\'USA\',\'Canada\')`?',
          choices: [
            '`df[df.country in ["USA","Canada"]]`',
            '`df[df["country"].isin(["USA", "Canada"])]`',
            '`df.where(country=("USA","Canada"))`',
            '`df.filter(["USA","Canada"])`',
          ],
          answer: 1,
          explain: '.isin() is the vectorized membership test; plain `in` does not broadcast over a Series.',
        },
      ],
    },
    {
      id: 'dw-groupby',
      title: 'GroupBy: Split-Apply-Combine',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: 'The most valuable method in pandas',
          md: `\`groupby\` is SQL's GROUP BY with more power. The mental model: **split** rows into groups → **apply** an aggregate → **combine** into a result.

\`\`\`python
df.groupby("category")["price"].mean()        # one metric
df.groupby("category").agg(                   # named multi-metrics
    n=("price", "count"),
    avg_price=("price", "mean"),
    total=("price", "sum"),
)
\`\`\`

The named-aggregation form (\`agg(name=(col, func))\`) produces clean column names — use it in portfolio projects, it reads beautifully.

Useful follow-ups: \`.reset_index()\` turns the group keys back into columns; \`.sort_values("total", ascending=False)\` ranks groups; \`.nlargest(3, "total")\` is a tidy top-N.`,
        },
        {
          kind: 'example',
          title: 'Revenue by category',
          lang: 'python',
          code: `import pandas as pd

sales = pd.DataFrame({
    "category": ["Electronics", "Furniture", "Electronics", "Stationery", "Furniture"],
    "revenue": [329.0, 449.5, 199.99, 62.5, 389.0],
})

summary = sales.groupby("category").agg(
    n=("revenue", "count"),
    total=("revenue", "sum"),
).reset_index()

print(summary)`,
        },
        {
          kind: 'exercise',
          id: 'ex-dw-gb-1',
          title: 'Department salary report',
          lang: 'python',
          prompt: `Group \`emp\` by \`department\` and build \`report\` with named aggregations:
- \`n\` — employee count
- \`avg_salary\` — mean salary
- \`top\` — max salary

Then call \`.reset_index()\` and store the department with the highest \`avg_salary\` in \`best_dept\` (a string).`,
          starter: `import pandas as pd

emp = pd.DataFrame({
    "department": ["Data", "Data", "Data", "Eng", "Eng", "Marketing"],
    "salary": [142000, 118000, 96000, 135000, 121000, 88000],
})

report = # groupby + agg + reset_index
best_dept = # ...

print(report)
print(best_dept)`,
          solution: `import pandas as pd
emp = pd.DataFrame({
    "department": ["Data", "Data", "Data", "Eng", "Eng", "Marketing"],
    "salary": [142000, 118000, 96000, 135000, 121000, 88000],
})
report = emp.groupby("department").agg(
    n=("salary", "count"),
    avg_salary=("salary", "mean"),
    top=("salary", "max"),
).reset_index()
best_dept = report.sort_values("avg_salary", ascending=False).iloc[0]["department"]
print(report)
print(best_dept)`,
          tests: `assert set(report.columns) == {"department", "n", "avg_salary", "top"}, f"columns: {list(report.columns)}"
assert best_dept == "Eng", f"best_dept is {best_dept}"
row = report[report["department"] == "Data"].iloc[0]
assert row["n"] == 3 and row["top"] == 142000
print("OK: split-apply-combine mastered")`,
          hint: 'After reset_index, `report.sort_values("avg_salary", ascending=False).iloc[0]["department"]` grabs the winner.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-gb-1',
          question: '`df.groupby("city")["sales"].mean()` is equivalent to which SQL?',
          choices: [
            '`SELECT AVG(sales) FROM df`',
            '`SELECT city, AVG(sales) FROM df GROUP BY city`',
            '`SELECT city, sales FROM df ORDER BY city`',
            '`SELECT DISTINCT city FROM df`',
          ],
          answer: 1,
          explain: 'groupby(key)[col].agg ≡ SELECT key, AGG(col) … GROUP BY key. Knowing both dialects is a superpower.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-gb-2',
          question: 'What does `.reset_index()` do after a groupby aggregation?',
          choices: [
            'Re-sorts rows by the original order',
            'Moves the group keys from the index back into regular columns',
            'Deletes the index column entirely',
            'Renumbers the groups randomly',
          ],
          answer: 1,
          explain: 'Aggregations put group keys in the index; reset_index() returns a flat table that is easier to merge, plot and export.',
        },
      ],
    },
    {
      id: 'dw-merge',
      title: 'Merge & Concat: Joining Data',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'SQL joins, pandas dialect',
          md: `Real analyses combine sources: orders + customers, metrics + targets, this month + last month.

\`\`\`python
pd.merge(orders, customers, on="customer_id", how="left")
\`\`\`

- \`how="inner"\` (default) keeps matches only; \`"left"\` keeps all left rows — same semantics as SQL.
- Different key names? \`left_on="cust_id", right_on="customer_id"\`.
- Stacking same-shaped tables (e.g. monthly files): \`pd.concat([jan, feb, mar], ignore_index=True)\`.

The same join trap from SQL applies: merging one-to-many **duplicates rows** — validate with \`validate="one_to_many"\` and check \`len(df)\` before/after. Senior-level habit: assert your row counts.`,
        },
        {
          kind: 'example',
          title: 'Left join with missing matches',
          lang: 'python',
          code: `import pandas as pd

customers = pd.DataFrame({
    "customer_id": [1, 2, 3],
    "name": ["Ava", "Liam", "Sofia"],
})
orders = pd.DataFrame({
    "order_id": [101, 102, 103],
    "customer_id": [1, 1, 2],
    "amount": [219.97, 199.99, 449.50],
})

merged = pd.merge(customers, orders, on="customer_id", how="left")
print(merged)  # Sofia appears with NaN — she has no orders`,
        },
        {
          kind: 'exercise',
          id: 'ex-dw-mg-1',
          title: 'Join and aggregate',
          lang: 'python',
          prompt: `Merge \`orders\` with \`customers\` (inner, on \`customer_id\`), then build \`by_country\`: total \`amount\` per \`country\`, as a DataFrame with columns \`country\` and \`total\` (use named aggregation + reset_index). Finally store the top country (string) in \`top_country\`.`,
          starter: `import pandas as pd

customers = pd.DataFrame({
    "customer_id": [1, 2, 3, 4],
    "country": ["USA", "USA", "Italy", "Canada"],
})
orders = pd.DataFrame({
    "order_id": [101, 102, 103, 104, 105],
    "customer_id": [1, 2, 1, 3, 4],
    "amount": [219.97, 449.50, 199.99, 62.50, 389.00],
})

merged = # ...
by_country = # ...
top_country = # ...

print(by_country)
print(top_country)`,
          solution: `import pandas as pd
customers = pd.DataFrame({
    "customer_id": [1, 2, 3, 4],
    "country": ["USA", "USA", "Italy", "Canada"],
})
orders = pd.DataFrame({
    "order_id": [101, 102, 103, 104, 105],
    "customer_id": [1, 2, 1, 3, 4],
    "amount": [219.97, 449.50, 199.99, 62.50, 389.00],
})
merged = pd.merge(orders, customers, on="customer_id", how="inner")
by_country = merged.groupby("country").agg(total=("amount", "sum")).reset_index()
top_country = by_country.sort_values("total", ascending=False).iloc[0]["country"]
print(by_country)
print(top_country)`,
          tests: `assert len(merged) == 5, f"merged has {len(merged)} rows, expected 5"
assert set(by_country.columns) == {"country", "total"}
assert top_country == "USA", f"top_country is {top_country}"
usa = by_country[by_country["country"] == "USA"]["total"].iloc[0]
assert abs(usa - 869.46) < 0.01
print("OK: merge + groupby pipeline works")`,
          hint: 'Chain it: merge → groupby("country").agg(total=("amount","sum")) → reset_index → sort_values.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-mg-1',
          question: 'After `pd.merge(a, b, on="id", how="inner")`, rows of `a` with no match in `b` are…',
          choices: ['kept with NaN', 'dropped', 'duplicated', 'set to zero'],
          answer: 1,
          explain: 'Inner join keeps the intersection only. Use how="left" to keep all of a.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-mg-2',
          question: 'You merge a 1,000-row orders table with a customer table and suddenly have 1,180 rows. Most likely cause?',
          choices: [
            'pandas added padding rows',
            'Duplicate customer_id values on the customer side fanned out the join',
            'The how="left" flag is broken',
            'Floating point error',
          ],
          answer: 1,
          explain: 'Unexpected row growth after a merge = duplicate keys. validate="many_to_one" would have raised immediately.',
        },
      ],
    },
    {
      id: 'dw-clean',
      title: 'Capstone: Cleaning Messy Data',
      minutes: 18,
      blocks: [
        {
          kind: 'concept',
          title: '80% of the job, honestly',
          md: `Every survey agrees: analysts spend most of their time cleaning. The core toolkit:

\`\`\`python
df.isna().sum()                       # missing values per column
df.dropna(subset=["amount"])          # drop rows missing critical fields
df["region"].fillna("unknown")        # fill non-critical gaps
df["amount"] = pd.to_numeric(df["amount"], errors="coerce")  # force numeric, bad → NaN
df.drop_duplicates(subset=["order_id"])
df["email"].str.lower().str.strip()   # normalize text
\`\`\`

The professional decision framework for missing data:
- **Critical field missing** (the metric itself) → usually drop the row
- **Dimension missing** (e.g. region) → fill with \`"unknown"\` so totals still add up
- **Always count what you dropped** — your number's credibility depends on it.`,
        },
        {
          kind: 'exercise',
          id: 'ex-dw-cl-1',
          title: 'The messy export',
          lang: 'python',
          prompt: `Ops sent you a horrid CSV export. Clean \`df\`:

1. Convert \`amount\` to numeric (\`errors="coerce"\`), then **drop rows** where it's missing
2. Fill missing \`region\` with \`"unknown"\`
3. Drop duplicate \`order_id\`s (keep the first)
4. Store the final row count in \`n_clean\` and total amount in \`total\``,
          starter: `import pandas as pd

df = pd.DataFrame({
    "order_id": [1, 2, 2, 3, 4, 5, 6],
    "amount": ["219.97", "449.50", "449.50", "oops", None, "187.49", "62.50"],
    "region": ["west", None, None, "east", "west", None, "south"],
})

# clean df here

n_clean = # ...
total = # ...

print(df)
print(n_clean, total)`,
          solution: `import pandas as pd
df = pd.DataFrame({
    "order_id": [1, 2, 2, 3, 4, 5, 6],
    "amount": ["219.97", "449.50", "449.50", "oops", None, "187.49", "62.50"],
    "region": ["west", None, None, "east", "west", None, "south"],
})
df["amount"] = pd.to_numeric(df["amount"], errors="coerce")
df = df.dropna(subset=["amount"])
df["region"] = df["region"].fillna("unknown")
df = df.drop_duplicates(subset=["order_id"])
n_clean = len(df)
total = df["amount"].sum()
print(df)
print(n_clean, total)`,
          tests: `assert n_clean == 4, f"n_clean is {n_clean}, expected 4"
assert abs(total - 919.46) < 0.01, f"total is {total}"
assert df["region"].isna().sum() == 0, "region still has missing values"
assert df["order_id"].duplicated().sum() == 0, "duplicate order_ids remain"
print("OK: dataset is clean and trustworthy")`,
          hint: 'Order matters: coerce to numeric first (so "oops" becomes NaN), then dropna(subset=["amount"]), then fillna, then drop_duplicates.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-cl-1',
          question: 'What does `pd.to_numeric(col, errors="coerce")` do with the string `"oops"`?',
          choices: ['Raises ValueError', 'Converts it to 0', 'Converts it to NaN', 'Leaves it as a string'],
          answer: 2,
          explain: 'coerce turns unparseable values into NaN so you can handle them explicitly — usually exactly what you want.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-cl-2',
          question: 'Revenue is missing for 2% of rows; region is missing for 30%. The pragmatic cleaning strategy is…',
          choices: [
            'Drop all rows with any missing value',
            'Fill revenue with 0 and drop missing regions',
            'Drop rows missing revenue (critical), fill region with "unknown" (dimension)',
            'Fill everything with the column mean',
          ],
          answer: 2,
          explain: 'Fabricating the metric (revenue) corrupts results; dropping 30% of rows for a label you can bucket as "unknown" wastes data.',
        },
      ],
    },
    {
      id: 'dw-reshape',
      title: 'Reshaping: Pivot & Melt',
      minutes: 15,
      blocks: [
        {
          kind: 'concept',
          title: 'Long for computing, wide for humans',
          md: `Data has two shapes:

**Long** — one row per observation (\`month, region, sales\`). Databases produce it; \`groupby\` loves it.
**Wide** — one row per entity, one column per category (months down, regions across). Humans and Excel love it.

Professional analysts move between them constantly:

\`\`\`python
# long → wide (the report view)
wide = df.pivot_table(index="month", columns="region",
                      values="sales", aggfunc="sum")

# wide → long (back to analyzable)
long = wide.reset_index().melt(id_vars="month",
                               var_name="region", value_name="sales")
\`\`\`

\`pivot_table\` quietly does a groupby too — duplicates of an (index, column) pair get aggregated by \`aggfunc\` (**default \`"mean"\`** — a classic silent-bug source; state it explicitly).

Rule of thumb worth repeating in interviews: **store and process long, present wide.**`,
        },
        {
          kind: 'example',
          title: 'Long → wide in one call',
          lang: 'python',
          code: `import pandas as pd

long = pd.DataFrame({
    "month": ["Jan", "Jan", "Feb", "Feb"],
    "region": ["east", "west", "east", "west"],
    "sales": [100, 150, 120, 130],
})

wide = long.pivot_table(index="month", columns="region",
                        values="sales", aggfunc="sum")
print(wide)`,
        },
        {
          kind: 'exercise',
          id: 'ex-dw-rs-1',
          title: 'Build the regional report',
          lang: 'python',
          prompt: `\`sales\` is long — and note the **two** Jan/east rows that must be summed. Build \`wide\` with \`pivot_table\` (months as index, regions as columns, summed sales), then extract \`jan_east\` and \`feb_west\` as numbers from it with \`.loc\`.`,
          starter: `import pandas as pd

sales = pd.DataFrame({
    "month": ["Jan", "Jan", "Feb", "Feb", "Jan"],
    "region": ["east", "west", "east", "west", "east"],
    "sales": [100, 150, 120, 130, 50],
})

wide = # pivot_table here
jan_east = # ...
feb_west = # ...

print(wide)
print(jan_east, feb_west)`,
          solution: `import pandas as pd

sales = pd.DataFrame({
    "month": ["Jan", "Jan", "Feb", "Feb", "Jan"],
    "region": ["east", "west", "east", "west", "east"],
    "sales": [100, 150, 120, 130, 50],
})

wide = sales.pivot_table(index="month", columns="region",
                         values="sales", aggfunc="sum")
jan_east = wide.loc["Jan", "east"]
feb_west = wide.loc["Feb", "west"]

print(wide)
print(jan_east, feb_west)`,
          tests: `assert wide.shape == (2, 2), f"wide shape is {wide.shape}"
assert jan_east == 150, f"jan_east is {jan_east} — did the two Jan/east rows get summed?"
assert feb_west == 130, f"feb_west is {feb_west}"
assert wide.loc["Feb", "east"] == 120
print("OK: pivot mastered, duplicates aggregated")`,
          hint: 'Without `aggfunc="sum"` the duplicate Jan/east rows would be *averaged* (75!) instead of summed (150) — the exact silent bug from the lesson.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-rs-1',
          question: 'You call `pivot_table` without specifying `aggfunc` and your revenue report looks suspiciously low. Why?',
          choices: [
            'pivot_table drops duplicate rows',
            'The default aggfunc is "mean", so duplicate cells were averaged instead of summed',
            'pivot_table only works on sorted data',
            'NaNs were counted as zero',
          ],
          answer: 1,
          explain: 'The mean-by-default behavior has shipped wrong numbers to many real dashboards. Always state aggfunc explicitly.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-rs-2',
          question: 'You receive an Excel sheet with one column per month (wide). Before doing groupby analysis you should…',
          choices: [
            'transpose it',
            'melt it to long format (one row per entity-month)',
            'pivot it wider',
            'convert it to a NumPy array',
          ],
          answer: 1,
          explain: 'melt = wide → long. Long format is what groupby, plotting libraries and databases all expect.',
        },
      ],
    },
    {
      id: 'dw-time',
      title: 'Time Series: Resample & Rolling',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: 'The datetime index superpower',
          md: `Give pandas a real datetime index and it speaks calendar fluently:

\`\`\`python
df["date"] = pd.to_datetime(df["date"])
ts = df.set_index("date")["sales"]

ts.resample("W").sum()      # daily → weekly totals
ts.resample("MS").mean()    # monthly averages (MS = month start)
ts.rolling(7).mean()        # 7-day moving average (smooths noise)
ts.shift(1)                 # yesterday's value → growth rates
\`\`\`

- **resample** is a groupby over time buckets — it knows weeks, months, quarters.
- **rolling** slides a window over the series; the first \`n−1\` values are NaN (not enough history) — expected, not a bug.
- **shift** aligns a series with its own past: \`(ts / ts.shift(7) - 1)\` = week-over-week growth.

Every retail dashboard you've ever seen — "weekly revenue, 4-week moving average, YoY growth" — is these three methods in a trench coat.`,
        },
        {
          kind: 'example',
          title: 'Daily noise → weekly signal',
          lang: 'python',
          code: `import pandas as pd

ts = pd.Series(
    [10, 12, 11, 15, 14, 16, 18, 17, 20, 22],
    index=pd.date_range("2024-01-01", periods=10, freq="D"),
)

print(ts.resample("W").sum())
print(ts.rolling(3).mean().tail(3))`,
        },
        {
          kind: 'exercise',
          id: 'ex-dw-ts-1',
          title: 'Weekly totals and the smoother',
          lang: 'python',
          prompt: `Using the same kind of series, compute:
1. \`weekly\` — weekly sums via \`resample("W").sum()\`
2. \`roll_last\` — the **final value** of the 3-day rolling mean (a float)

(2024-01-01 was a Monday; pandas weeks end on Sunday, so the first bucket holds the first 7 days.)`,
          starter: `import pandas as pd

ts = pd.Series(
    [10, 12, 11, 15, 14, 16, 18, 17, 20, 22],
    index=pd.date_range("2024-01-01", periods=10, freq="D"),
)

weekly = # ...
roll_last = # ...

print(weekly)
print(roll_last)`,
          solution: `import pandas as pd

ts = pd.Series(
    [10, 12, 11, 15, 14, 16, 18, 17, 20, 22],
    index=pd.date_range("2024-01-01", periods=10, freq="D"),
)

weekly = ts.resample("W").sum()
roll_last = ts.rolling(3).mean().iloc[-1]

print(weekly)
print(roll_last)`,
          tests: `assert len(weekly) == 2, f"expected 2 weekly buckets, got {len(weekly)}"
assert weekly.iloc[0] == 96, f"first week is {weekly.iloc[0]}, expected 96"
assert weekly.iloc[1] == 59, f"second week is {weekly.iloc[1]}, expected 59"
assert abs(roll_last - 19.666667) < 0.001, f"roll_last is {roll_last}"
print("OK: resample and rolling under control")`,
          hint: 'Week 1 = Mon Jan 1 … Sun Jan 7 → 10+12+11+15+14+16+18 = 96. The last rolling-3 window is (17, 20, 22).',
        },
        {
          kind: 'quiz',
          id: 'q-dw-ts-1',
          question: 'A 7-day rolling mean of a daily series starts with 6 NaN values. This means…',
          choices: [
            'the data is corrupted',
            'expected behavior — the window needs 7 points before it can produce a value',
            'you must fillna(0) first',
            'rolling only works on weekly data',
          ],
          answer: 1,
          explain: 'No full window, no value. Pass min_periods if you want partial-window output — but know you changed the definition.',
        },
        {
          kind: 'quiz',
          id: 'q-dw-ts-2',
          question: 'Which computes week-over-week growth of a daily series correctly?',
          choices: [
            '`ts / ts - 1`',
            '`ts.diff(7)` only',
            '`ts / ts.shift(7) - 1`',
            '`ts.rolling(7).sum()`',
          ],
          answer: 2,
          explain: 'shift(7) aligns each day with the same weekday last week; the ratio minus 1 is the growth rate. diff(7) gives the absolute change.',
        },
      ],
    },
  ],
}

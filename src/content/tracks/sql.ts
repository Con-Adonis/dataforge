import type { Track } from '../../lib/types'

export const sqlTrack: Track = {
  id: 'sql-foundations',
  title: 'SQL Foundations',
  tagline: 'The #1 skill on every data job listing. Query a real database, on your phone.',
  icon: '🗄️',
  color: '#22d3ee',
  level: 'Beginner',
  lessons: [
    {
      id: 'sql-select',
      title: 'SELECT: Your First Queries',
      minutes: 12,
      blocks: [
        {
          kind: 'concept',
          title: 'Why SQL rules the data world',
          md: `SQL (Structured Query Language) is how you talk to databases — and **over 90% of data analyst job postings require it**. Every company stores its money-making data in tables, and SQL is the universal way to get it out.

A query has a simple anatomy:

\`\`\`sql
SELECT column1, column2   -- what you want
FROM table_name           -- where it lives
LIMIT 10;                 -- how many rows
\`\`\`

Key tools in this lesson:

- \`SELECT *\` grabs **every column** (great for exploring, wasteful in production)
- \`SELECT col AS alias\` renames a column in the output
- \`DISTINCT\` removes duplicate values
- \`LIMIT n\` caps the number of rows returned

In this app you'll query **NovaMart**, a small e-commerce company with customers, products, orders, order_items and employees tables. The database runs *entirely on your phone* — break anything you like, it resets on every run.`,
        },
        {
          kind: 'example',
          title: 'Explore the customers table',
          lang: 'sql',
          md: 'Run it — this returns the first five customers.',
          code: `SELECT customer_id, name, city, country
FROM customers
LIMIT 5;`,
        },
        {
          kind: 'exercise',
          id: 'ex-sql-select-1',
          title: 'Pick your columns',
          lang: 'sql',
          prompt: `Select the **name**, **category** and **price** of every product in the \`products\` table.`,
          starter: `SELECT -- your columns here
FROM products;`,
          solution: `SELECT name, category, price FROM products;`,
          hint: 'List the three column names after `SELECT`, separated by commas.',
        },
        {
          kind: 'exercise',
          id: 'ex-sql-select-2',
          title: 'Unique values with DISTINCT',
          lang: 'sql',
          prompt: `Marketing wants to know which **countries** NovaMart's customers come from — each country listed **once**. Return a single column called \`country\`.`,
          starter: `SELECT `,
          solution: `SELECT DISTINCT country FROM customers;`,
          hint: 'Use `SELECT DISTINCT country FROM customers;`',
        },
        {
          kind: 'quiz',
          id: 'q-sql-select-1',
          question: 'What does `SELECT DISTINCT city FROM customers;` return?',
          choices: [
            'Every city value, including duplicates',
            'Each unique city exactly once',
            'The number of unique cities',
            'Only cities that appear more than once',
          ],
          answer: 1,
          explain: 'DISTINCT deduplicates the result set — each unique value appears once.',
        },
        {
          kind: 'quiz',
          id: 'q-sql-select-2',
          question: 'Why is `SELECT *` discouraged in production queries?',
          choices: [
            'It is invalid SQL in most databases',
            'It only returns the first row',
            'It fetches unneeded columns, wasting I/O, and breaks when the schema changes',
            'It ignores the LIMIT clause',
          ],
          answer: 2,
          explain:
            'Asking for everything moves more data than needed and makes pipelines fragile when columns are added or reordered.',
        },
      ],
    },
    {
      id: 'sql-where',
      title: 'WHERE & ORDER BY: Filtering and Sorting',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'Slice the data you actually need',
          md: `\`WHERE\` filters rows **before** they're returned. It's where analysis starts: "revenue *for completed orders*", "users *who signed up in Q2*".

Filter operators you must know cold:

| Operator | Example |
|---|---|
| \`=\`, \`!=\`, \`<\`, \`>=\` | \`price >= 100\` |
| \`AND\`, \`OR\`, \`NOT\` | \`country = 'USA' AND city = 'Seattle'\` |
| \`IN\` | \`country IN ('USA','Canada')\` |
| \`BETWEEN\` | \`price BETWEEN 50 AND 200\` (inclusive!) |
| \`LIKE\` | \`name LIKE 'A%'\` (% = any chars, _ = one char) |
| \`IS NULL\` | \`email IS NULL\` — never use \`= NULL\`! |

\`ORDER BY column DESC\` sorts results (\`ASC\` is the default). Combine with \`LIMIT\` for "top N" questions — the bread and butter of analytics.`,
        },
        {
          kind: 'example',
          title: 'Top 3 most expensive electronics',
          lang: 'sql',
          code: `SELECT name, price
FROM products
WHERE category = 'Electronics'
ORDER BY price DESC
LIMIT 3;`,
        },
        {
          kind: 'exercise',
          id: 'ex-sql-where-1',
          title: 'Filter with multiple conditions',
          lang: 'sql',
          prompt: `Find all **completed** orders placed **on or after 2024-07-01**. Return \`order_id\`, \`customer_id\` and \`order_date\`.`,
          starter: `SELECT order_id, customer_id, order_date
FROM orders
WHERE `,
          solution: `SELECT order_id, customer_id, order_date
FROM orders
WHERE status = 'completed' AND order_date >= '2024-07-01';`,
          hint: "Dates stored as ISO text ('YYYY-MM-DD') compare correctly with `>=`. Combine both conditions with `AND`.",
        },
        {
          kind: 'exercise',
          id: 'ex-sql-where-2',
          title: 'Top spender hunt',
          lang: 'sql',
          prompt: `Return the **name and price** of the **2 cheapest** products whose name **starts with the letter 'N'** or costs **under 30**. Sort by price ascending.

(Use \`LIKE\` and \`OR\` — and mind the order of operations with parentheses!)`,
          starter: `SELECT name, price
FROM products
`,
          solution: `SELECT name, price
FROM products
WHERE name LIKE 'N%' OR price < 30
ORDER BY price ASC
LIMIT 2;`,
          ordered: true,
          hint: "`WHERE name LIKE 'N%' OR price < 30 ORDER BY price ASC LIMIT 2`",
        },
        {
          kind: 'quiz',
          id: 'q-sql-where-1',
          question: 'Which condition correctly finds customers with **no email on file**?',
          choices: ['`WHERE email = NULL`', '`WHERE email == NULL`', '`WHERE email IS NULL`', "`WHERE email = 'NULL'`"],
          answer: 2,
          explain:
            'NULL is "unknown", and nothing equals unknown — even NULL. SQL requires IS NULL / IS NOT NULL.',
        },
        {
          kind: 'quiz',
          id: 'q-sql-where-2',
          question: 'What does `price BETWEEN 50 AND 200` include?',
          choices: [
            'Prices strictly greater than 50 and less than 200',
            'Prices from 50 to 200, including both endpoints',
            'Prices from 50 to 199.99 only',
            'It depends on the database vendor',
          ],
          answer: 1,
          explain: 'BETWEEN is inclusive on both ends in standard SQL.',
        },
      ],
    },
    {
      id: 'sql-agg',
      title: 'GROUP BY: Aggregation & Business Metrics',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: 'From rows to insights',
          md: `Aggregation collapses many rows into summary numbers — this is where SQL becomes *analytics*.

The five core aggregate functions: \`COUNT()\`, \`SUM()\`, \`AVG()\`, \`MIN()\`, \`MAX()\`.

\`GROUP BY\` computes them **per group**:

\`\`\`sql
SELECT category, COUNT(*) AS n, AVG(price) AS avg_price
FROM products
GROUP BY category;
\`\`\`

Two rules interviewers love to test:

1. **Every non-aggregated column in SELECT must appear in GROUP BY.**
2. \`WHERE\` filters **rows before** grouping; \`HAVING\` filters **groups after** aggregation.

\`\`\`sql
-- categories with average price above 100
SELECT category, AVG(price) AS avg_price
FROM products
GROUP BY category
HAVING AVG(price) > 100;
\`\`\`

Also: \`COUNT(*)\` counts rows, \`COUNT(col)\` counts **non-NULL** values of col, \`COUNT(DISTINCT col)\` counts unique values.`,
        },
        {
          kind: 'example',
          title: 'Orders per status',
          lang: 'sql',
          code: `SELECT status, COUNT(*) AS num_orders
FROM orders
GROUP BY status
ORDER BY num_orders DESC;`,
        },
        {
          kind: 'exercise',
          id: 'ex-sql-agg-1',
          title: 'Category report',
          lang: 'sql',
          prompt: `For each product **category**, return the category, the **number of products** as \`n_products\`, and the **average price** as \`avg_price\`.`,
          starter: `SELECT category,
       -- count and average here
FROM products
GROUP BY category;`,
          solution: `SELECT category, COUNT(*) AS n_products, AVG(price) AS avg_price
FROM products
GROUP BY category;`,
          hint: 'You need `COUNT(*) AS n_products` and `AVG(price) AS avg_price`.',
        },
        {
          kind: 'exercise',
          id: 'ex-sql-agg-2',
          title: 'Power buyers (HAVING)',
          lang: 'sql',
          prompt: `Find customers who placed **3 or more orders** (any status). Return \`customer_id\` and the order count as \`n_orders\`.`,
          starter: `SELECT customer_id, COUNT(*) AS n_orders
FROM orders
`,
          solution: `SELECT customer_id, COUNT(*) AS n_orders
FROM orders
GROUP BY customer_id
HAVING COUNT(*) >= 3;`,
          hint: 'Group by customer, then filter the groups: `HAVING COUNT(*) >= 3`.',
        },
        {
          kind: 'quiz',
          id: 'q-sql-agg-1',
          question: 'A query needs *"average salary per department, but only departments with more than 5 employees"*. Where does each condition go?',
          choices: [
            'Both in WHERE',
            'Department size check in HAVING, because it filters aggregated groups',
            'Both in HAVING',
            'Department size check in WHERE, because it runs first',
          ],
          answer: 1,
          explain:
            "COUNT(*) > 5 is a property of a *group*, not a row — so it must live in HAVING. Row-level filters belong in WHERE.",
        },
        {
          kind: 'quiz',
          id: 'q-sql-agg-2',
          question: 'The `customers.email` column has 12 rows, 1 of them NULL. What does `COUNT(email)` return?',
          choices: ['12', '11', '1', 'NULL'],
          answer: 1,
          explain: 'COUNT(column) skips NULLs; COUNT(*) would return 12.',
        },
      ],
    },
    {
      id: 'sql-joins',
      title: 'JOINs: Combining Tables',
      minutes: 18,
      blocks: [
        {
          kind: 'concept',
          title: 'Real questions span multiple tables',
          md: `"Revenue by country" needs \`customers\` + \`orders\` + \`order_items\`. JOINs stitch tables together on a shared key.

\`\`\`sql
SELECT c.name, o.order_id
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id;
\`\`\`

The join family:

- **INNER JOIN** (just \`JOIN\`): keep rows that match in **both** tables
- **LEFT JOIN**: keep **all left rows**; unmatched right columns become NULL
- **RIGHT/FULL**: mirror image / both sides (SQLite supports LEFT + INNER)

**The classic interview pattern:** find customers with *no* orders →

\`\`\`sql
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL;
\`\`\`

Tips: always alias tables (\`orders o\`), always join on keys, and know that joins can **duplicate rows** when the relationship is one-to-many — a top cause of inflated metrics in dashboards!`,
        },
        {
          kind: 'example',
          title: 'Order lines with product names',
          lang: 'sql',
          code: `SELECT o.order_id, p.name AS product, oi.quantity, oi.unit_price
FROM order_items oi
JOIN orders o   ON oi.order_id = o.order_id
JOIN products p ON oi.product_id = p.product_id
LIMIT 8;`,
        },
        {
          kind: 'exercise',
          id: 'ex-sql-joins-1',
          title: 'Who bought what?',
          lang: 'sql',
          prompt: `Return each **completed** order with its customer's name: columns \`order_id\`, \`name\`, \`order_date\`. Join \`orders\` to \`customers\`.`,
          starter: `SELECT o.order_id, c.name, o.order_date
FROM orders o
-- join customers here
WHERE o.status = 'completed';`,
          solution: `SELECT o.order_id, c.name, o.order_date
FROM orders o
JOIN customers c ON o.customer_id = c.customer_id
WHERE o.status = 'completed';`,
          hint: '`JOIN customers c ON o.customer_id = c.customer_id`',
        },
        {
          kind: 'exercise',
          id: 'ex-sql-joins-2',
          title: 'The silent customers (LEFT JOIN)',
          lang: 'sql',
          prompt: `Find customers who have **never placed any order**. Return just their \`name\`.

This is one of the most common SQL interview questions — nail the LEFT JOIN + IS NULL pattern.`,
          starter: `SELECT c.name
FROM customers c
`,
          solution: `SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL;`,
          hint: 'LEFT JOIN keeps every customer; those without a match have NULL order columns. Filter `WHERE o.order_id IS NULL`.',
        },
        {
          kind: 'quiz',
          id: 'q-sql-joins-1',
          question: 'Table A has 10 rows, table B has 10 rows, and each A row matches exactly 3 B rows. How many rows does `A INNER JOIN B` return?',
          choices: ['10', '13', '30', '100'],
          answer: 2,
          explain:
            'Joins return one row per matching pair: 10 × 3 = 30. One-to-many joins multiply rows — watch for double-counted metrics!',
        },
        {
          kind: 'quiz',
          id: 'q-sql-joins-2',
          question: 'In a LEFT JOIN of `customers LEFT JOIN orders`, what happens to customers with no orders?',
          choices: [
            'They are dropped from the result',
            'They appear once, with order columns set to NULL',
            'They cause an error',
            'They appear once per existing order anyway',
          ],
          answer: 1,
          explain: 'LEFT JOIN preserves all left-side rows and fills missing right-side columns with NULL.',
        },
      ],
    },
    {
      id: 'sql-cte',
      title: 'Subqueries & CTEs: Thinking in Steps',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: 'Break big questions into small queries',
          md: `Complex analysis = chains of simple steps. Two tools let you nest logic:

**Subquery** — a query inside a query:

\`\`\`sql
SELECT name, price
FROM products
WHERE price > (SELECT AVG(price) FROM products);
\`\`\`

**CTE (Common Table Expression)** — a named step using \`WITH\`. Same power, far more readable, and the style senior analysts expect in code review:

\`\`\`sql
WITH order_revenue AS (
  SELECT order_id, SUM(quantity * unit_price) AS revenue
  FROM order_items
  GROUP BY order_id
)
SELECT o.order_date, r.revenue
FROM orders o
JOIN order_revenue r ON r.order_id = o.order_id;
\`\`\`

Use CTEs to: compute a metric then filter on it, pre-aggregate before a join (avoids row-multiplication bugs!), or make a 50-line query readable.`,
        },
        {
          kind: 'example',
          title: 'Products above average price',
          lang: 'sql',
          code: `SELECT name, price,
       (SELECT AVG(price) FROM products) AS overall_avg
FROM products
WHERE price > (SELECT AVG(price) FROM products);`,
        },
        {
          kind: 'exercise',
          id: 'ex-sql-cte-1',
          title: 'Above-average earners',
          lang: 'sql',
          prompt: `Using a **subquery**, find employees who earn **more than the average salary** of all employees. Return \`name\` and \`salary\`.`,
          starter: `SELECT name, salary
FROM employees
WHERE salary > `,
          solution: `SELECT name, salary
FROM employees
WHERE salary > (SELECT AVG(salary) FROM employees);`,
          hint: 'The subquery `(SELECT AVG(salary) FROM employees)` returns one number you can compare against.',
        },
        {
          kind: 'exercise',
          id: 'ex-sql-cte-2',
          title: 'Order revenue with a CTE',
          lang: 'sql',
          prompt: `Using a **CTE**, compute revenue per order from \`order_items\` (\`SUM(quantity * unit_price)\`), then return the **top 3 orders by revenue**: columns \`order_id\`, \`revenue\`, sorted descending.`,
          starter: `WITH order_revenue AS (
  -- step 1: revenue per order
)
SELECT `,
          solution: `WITH order_revenue AS (
  SELECT order_id, SUM(quantity * unit_price) AS revenue
  FROM order_items
  GROUP BY order_id
)
SELECT order_id, revenue
FROM order_revenue
ORDER BY revenue DESC
LIMIT 3;`,
          ordered: true,
          hint: 'Inside the CTE: `SELECT order_id, SUM(quantity*unit_price) AS revenue FROM order_items GROUP BY order_id`.',
        },
        {
          kind: 'quiz',
          id: 'q-sql-cte-1',
          question: 'Why pre-aggregate in a CTE *before* joining, instead of joining first and aggregating after?',
          choices: [
            'It is required by the SQL standard',
            'CTEs are always faster',
            'Joining one-to-many first can duplicate rows and silently inflate SUMs',
            'You cannot aggregate after a join',
          ],
          answer: 2,
          explain:
            'Aggregating to one row per key first makes the subsequent join safe — a classic defense against double-counting.',
        },
        {
          kind: 'quiz',
          id: 'q-sql-cte-2',
          question: 'What does `WITH x AS (...)` create?',
          choices: [
            'A permanent table in the database',
            'A named temporary result usable only in that query',
            'A view visible to other users',
            'An index on the result',
          ],
          answer: 1,
          explain: 'A CTE exists only for the duration of the single statement that defines it.',
        },
      ],
    },
    {
      id: 'sql-window',
      title: 'Window Functions: The Senior-Level Skill',
      minutes: 20,
      blocks: [
        {
          kind: 'concept',
          title: 'Aggregate without collapsing rows',
          md: `Window functions compute aggregates **across rows while keeping every row** — the single most common topic in senior analyst interviews.

\`\`\`sql
SELECT name, department, salary,
       RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank
FROM employees;
\`\`\`

- \`PARTITION BY\` = "restart the calculation for each group"
- \`ORDER BY\` inside \`OVER\` = the ordering the function walks through

The greatest hits:

| Function | Use case |
|---|---|
| \`ROW_NUMBER()\` | dedupe, "first event per user" |
| \`RANK()\` / \`DENSE_RANK()\` | top-N per group (RANK skips after ties) |
| \`LAG()\` / \`LEAD()\` | compare to previous row — growth, churn |
| \`SUM() OVER (ORDER BY ...)\` | running totals |
| \`AVG() OVER (... ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)\` | moving average |

**Top-N per group** — memorize this pattern:

\`\`\`sql
WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn
  FROM employees
)
SELECT * FROM ranked WHERE rn = 1;   -- highest paid per department
\`\`\``,
        },
        {
          kind: 'example',
          title: 'Salary rank within department',
          lang: 'sql',
          code: `SELECT name, department, salary,
       RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank
FROM employees;`,
        },
        {
          kind: 'exercise',
          id: 'ex-sql-window-1',
          title: 'Top earner per department',
          lang: 'sql',
          prompt: `Using \`ROW_NUMBER()\`, return the **single highest-paid employee in each department**: columns \`name\`, \`department\`, \`salary\`.`,
          starter: `WITH ranked AS (
  SELECT name, department, salary,
         -- window function here
  FROM employees
)
SELECT name, department, salary
FROM ranked
WHERE `,
          solution: `WITH ranked AS (
  SELECT name, department, salary,
         ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn
  FROM employees
)
SELECT name, department, salary
FROM ranked
WHERE rn = 1;`,
          hint: '`ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) AS rn` … then `WHERE rn = 1`.',
        },
        {
          kind: 'exercise',
          id: 'ex-sql-window-2',
          title: 'Running revenue total',
          lang: 'sql',
          prompt: `Build a **running total** of order revenue over time. Start from a CTE that computes each order's revenue, then return \`order_date\`, \`revenue\`, and \`running_total\` (cumulative sum ordered by \`order_date\`, then \`order_id\` to break ties). Only include **completed** orders.`,
          starter: `WITH rev AS (
  SELECT o.order_id, o.order_date,
         SUM(oi.quantity * oi.unit_price) AS revenue
  FROM orders o
  JOIN order_items oi ON oi.order_id = o.order_id
  WHERE o.status = 'completed'
  GROUP BY o.order_id, o.order_date
)
SELECT order_date, revenue,
       -- running total here
FROM rev
ORDER BY order_date, order_id;`,
          solution: `WITH rev AS (
  SELECT o.order_id, o.order_date,
         SUM(oi.quantity * oi.unit_price) AS revenue
  FROM orders o
  JOIN order_items oi ON oi.order_id = o.order_id
  WHERE o.status = 'completed'
  GROUP BY o.order_id, o.order_date
)
SELECT order_date, revenue,
       SUM(revenue) OVER (ORDER BY order_date, order_id) AS running_total
FROM rev
ORDER BY order_date, order_id;`,
          ordered: true,
          hint: '`SUM(revenue) OVER (ORDER BY order_date, order_id) AS running_total`',
        },
        {
          kind: 'quiz',
          id: 'q-sql-window-1',
          question: 'Salaries in a department are 100, 90, 90, 80. What ranks does `RANK()` (ORDER BY salary DESC) assign?',
          choices: ['1, 2, 2, 3', '1, 2, 2, 4', '1, 2, 3, 4', '1, 1, 2, 3'],
          answer: 1,
          explain: 'RANK leaves gaps after ties (1,2,2,4); DENSE_RANK would give 1,2,2,3.',
        },
        {
          kind: 'quiz',
          id: 'q-sql-window-2',
          question: 'Which function lets you compute month-over-month growth by accessing the *previous* row\'s value?',
          choices: ['`ROW_NUMBER()`', '`LAG()`', '`FIRST_VALUE()`', '`NTILE()`'],
          answer: 1,
          explain: 'LAG(col) returns the value from the previous row in the window order — perfect for deltas and growth rates.',
        },
      ],
    },
    {
      id: 'sql-capstone',
      title: 'Capstone: The Revenue Investigation',
      minutes: 20,
      blocks: [
        {
          kind: 'concept',
          title: 'Your first stakeholder request',
          md: `📧 *From: VP of Sales*
*Subject: Need numbers before the board meeting*

> "Three things: (1) total completed revenue per **country**, (2) our **best-selling product by units**, and (3) each customer's revenue with a **rank**. By Friday."

This is what the job actually looks like — vague-ish asks you translate into precise queries. Remember:

- Revenue lives in \`order_items\` (\`quantity * unit_price\`), but order **status** and **dates** live in \`orders\`, and **country** lives in \`customers\` — you'll need joins.
- Exclude cancelled orders from revenue. Stakeholders rarely say this; good analysts ask (or state assumptions).
- Pre-aggregate in CTEs to keep joins safe.`,
        },
        {
          kind: 'exercise',
          id: 'ex-sql-cap-1',
          title: '1) Revenue by country',
          lang: 'sql',
          prompt: `Compute **total completed-order revenue per country**: columns \`country\`, \`revenue\`, sorted by revenue descending.`,
          starter: `SELECT c.country,
       SUM(oi.quantity * oi.unit_price) AS revenue
FROM `,
          solution: `SELECT c.country,
       SUM(oi.quantity * oi.unit_price) AS revenue
FROM order_items oi
JOIN orders o ON oi.order_id = o.order_id
JOIN customers c ON o.customer_id = c.customer_id
WHERE o.status = 'completed'
GROUP BY c.country
ORDER BY revenue DESC;`,
          ordered: true,
          hint: 'Join order_items → orders → customers, filter completed, GROUP BY country.',
        },
        {
          kind: 'exercise',
          id: 'ex-sql-cap-2',
          title: '2) Best-selling product',
          lang: 'sql',
          prompt: `Find the product with the most **units sold** across completed orders. Return \`name\` and \`units_sold\` — just the top one.`,
          starter: `SELECT p.name, SUM(oi.quantity) AS units_sold
FROM order_items oi
`,
          solution: `SELECT p.name, SUM(oi.quantity) AS units_sold
FROM order_items oi
JOIN orders o ON oi.order_id = o.order_id
JOIN products p ON oi.product_id = p.product_id
WHERE o.status = 'completed'
GROUP BY p.name
ORDER BY units_sold DESC
LIMIT 1;`,
          hint: 'GROUP BY product, ORDER BY units DESC, LIMIT 1. Don\'t forget to exclude cancelled orders.',
        },
        {
          kind: 'exercise',
          id: 'ex-sql-cap-3',
          title: '3) Customer revenue leaderboard',
          lang: 'sql',
          prompt: `Build the leaderboard: each customer's **name**, **total completed revenue** as \`revenue\`, and \`rank\` using \`DENSE_RANK()\` (highest revenue = rank 1). Sort by rank.`,
          starter: `WITH cust_rev AS (
  SELECT c.name, SUM(oi.quantity * oi.unit_price) AS revenue
  FROM order_items oi
  JOIN orders o ON oi.order_id = o.order_id
  JOIN customers c ON o.customer_id = c.customer_id
  WHERE o.status = 'completed'
  GROUP BY c.name
)
SELECT `,
          solution: `WITH cust_rev AS (
  SELECT c.name, SUM(oi.quantity * oi.unit_price) AS revenue
  FROM order_items oi
  JOIN orders o ON oi.order_id = o.order_id
  JOIN customers c ON o.customer_id = c.customer_id
  WHERE o.status = 'completed'
  GROUP BY c.name
)
SELECT name, revenue,
       DENSE_RANK() OVER (ORDER BY revenue DESC) AS rank
FROM cust_rev
ORDER BY rank;`,
          ordered: true,
          hint: '`DENSE_RANK() OVER (ORDER BY revenue DESC) AS rank` on top of the CTE.',
        },
        {
          kind: 'quiz',
          id: 'q-sql-cap-1',
          question: 'The VP asks for "revenue". What should a strong analyst do about cancelled orders?',
          choices: [
            'Include them — more data is better',
            'Exclude them silently',
            'Exclude them and state the assumption in the deliverable',
            'Ask engineering to delete them',
          ],
          answer: 2,
          explain:
            'Stating assumptions ("revenue = completed orders only") is what separates trusted analysts from spreadsheet operators.',
        },
      ],
    },
    {
      id: 'sql-datetime',
      title: 'Dates & Time: The Analyst’s Calendar',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: 'Almost every business question has a date in it',
          md: `"Revenue *per month*", "signups *this quarter*", "orders *in the last 30 days*" — time bucketing is the most common transformation in analytics.

SQLite stores dates as ISO-8601 text (\`'2024-07-15'\`), which has a beautiful property: **alphabetical order = chronological order**, so comparisons and sorting just work.

The toolkit:

\`\`\`sql
strftime('%Y-%m', order_date)        -- '2024-07'  → month bucketing
strftime('%w', order_date)           -- day of week (0 = Sunday)
date(order_date, '+30 days')         -- date arithmetic
julianday(a) - julianday(b)          -- difference in days
date('now')                          -- today
\`\`\`

**The month-bucket pattern** — memorize it, you'll write it weekly:

\`\`\`sql
SELECT strftime('%Y-%m', order_date) AS month, COUNT(*) AS orders
FROM orders
GROUP BY month
ORDER BY month;
\`\`\`

Other databases spell it differently (\`DATE_TRUNC('month', ...)\` in Postgres/Snowflake, \`FORMAT_DATE\` in BigQuery) but the *idea* — truncate timestamps to a grain, then group — is universal.`,
        },
        {
          kind: 'example',
          title: 'Orders per month',
          lang: 'sql',
          code: `SELECT strftime('%Y-%m', order_date) AS month,
       COUNT(*) AS n_orders
FROM orders
GROUP BY month
ORDER BY month;`,
        },
        {
          kind: 'exercise',
          id: 'ex-sql-dt-1',
          title: 'Monthly revenue trend',
          lang: 'sql',
          prompt: `Build the chart-ready table: **completed-order revenue per month**. Columns \`month\` (format \`YYYY-MM\`) and \`revenue\`, ordered by month ascending.`,
          starter: `SELECT strftime('%Y-%m', o.order_date) AS month,
       -- revenue here
FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
`,
          solution: `SELECT strftime('%Y-%m', o.order_date) AS month,
       SUM(oi.quantity * oi.unit_price) AS revenue
FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
WHERE o.status = 'completed'
GROUP BY month
ORDER BY month;`,
          ordered: true,
          hint: 'Filter `status = \'completed\'`, `GROUP BY month`, `ORDER BY month`.',
        },
        {
          kind: 'exercise',
          id: 'ex-sql-dt-2',
          title: 'Customer tenure',
          lang: 'sql',
          prompt: `For each customer, compute how many **days** they had been signed up as of \`2024-10-01\`: columns \`name\` and \`tenure_days\` (a whole number — wrap the julianday difference in \`CAST(... AS INTEGER)\`), ordered by tenure_days descending.`,
          starter: `SELECT name,
       -- days between signup_date and 2024-10-01
FROM customers
`,
          solution: `SELECT name,
       CAST(julianday('2024-10-01') - julianday(signup_date) AS INTEGER) AS tenure_days
FROM customers
ORDER BY tenure_days DESC;`,
          ordered: true,
          hint: '`julianday(\'2024-10-01\') - julianday(signup_date)` gives days as a float; CAST it to INTEGER.',
        },
        {
          kind: 'quiz',
          id: 'q-sql-dt-1',
          question: 'Why does `WHERE order_date >= \'2024-07-01\'` work correctly on ISO-8601 text dates?',
          choices: [
            'SQLite secretly converts text to timestamps',
            'ISO-8601 (YYYY-MM-DD) sorts alphabetically in the same order as chronologically',
            'It only works by luck on this dataset',
            'Text comparison ignores the dashes',
          ],
          answer: 1,
          explain:
            'Fixed-width, biggest-unit-first formatting makes string order equal date order — the reason ISO-8601 is the universal data interchange format.',
        },
        {
          kind: 'quiz',
          id: 'q-sql-dt-2',
          question: 'The Postgres equivalent of the month-bucket pattern is…',
          choices: [
            "`SPLIT(order_date, '-')`",
            "`DATE_TRUNC('month', order_date)`",
            '`MONTHNAME(order_date)`',
            '`EXTRACT(order_date)`',
          ],
          answer: 1,
          explain:
            'DATE_TRUNC truncates a timestamp to a grain (month, week, day) — same idea as strftime bucketing, and a very common interview vocabulary check.',
        },
      ],
    },
    {
      id: 'sql-selfjoin',
      title: 'Self-Joins & Hierarchies',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: 'When a table relates to itself',
          md: `Employees have managers *who are also employees*. To pair each row with its related row in the **same table**, join the table to itself with two aliases:

\`\`\`sql
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.employee_id;
\`\`\`

Read it as two copies: \`e\` (the employee view) and \`m\` (the manager view). LEFT JOIN keeps people with no manager (the executives, \`manager_id IS NULL\`).

Self-joins power a whole question family interviewers love:

- "Employees who earn more/less than their manager" (LeetCode #181, asked constantly)
- "How many direct reports does each manager have?"
- "Pairs of customers in the same city"

Bonus tool — **set operations** stack results vertically:

- \`UNION ALL\` — concatenate, keep duplicates (fast)
- \`UNION\` — concatenate, dedupe (slower)
- \`INTERSECT\` / \`EXCEPT\` — rows in both / rows in the first only`,
        },
        {
          kind: 'example',
          title: 'Everyone with their manager',
          lang: 'sql',
          code: `SELECT e.name AS employee, e.department,
       m.name AS manager
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.employee_id
ORDER BY e.department, e.name;`,
        },
        {
          kind: 'exercise',
          id: 'ex-sql-sj-1',
          title: 'The classic: salary vs manager',
          lang: 'sql',
          prompt: `Find employees who earn **less than their manager**. Return \`employee\` (their name), \`salary\`, and \`manager\` (the manager's name).`,
          starter: `SELECT e.name AS employee, e.salary,
       m.name AS manager
FROM employees e
`,
          solution: `SELECT e.name AS employee, e.salary,
       m.name AS manager
FROM employees e
JOIN employees m ON e.manager_id = m.employee_id
WHERE e.salary < m.salary;`,
          hint: 'Inner join `employees m ON e.manager_id = m.employee_id`, then compare `e.salary < m.salary`.',
        },
        {
          kind: 'exercise',
          id: 'ex-sql-sj-2',
          title: 'Direct reports per manager',
          lang: 'sql',
          prompt: `Count each manager's **direct reports**: columns \`manager\` (name) and \`reports\`, ordered by reports descending, then manager ascending.`,
          starter: `SELECT m.name AS manager,
       COUNT(*) AS reports
FROM employees e
`,
          solution: `SELECT m.name AS manager,
       COUNT(*) AS reports
FROM employees e
JOIN employees m ON e.manager_id = m.employee_id
GROUP BY m.name
ORDER BY reports DESC, manager ASC;`,
          ordered: true,
          hint: 'Join employee→manager, then GROUP BY the manager’s name.',
        },
        {
          kind: 'quiz',
          id: 'q-sql-sj-1',
          question: 'Why does the salary-comparison query use an INNER join while the "everyone with their manager" example uses LEFT?',
          choices: [
            'INNER is faster, always prefer it',
            'Executives have no manager to compare against, so dropping them is correct for the comparison — but wrong for a full roster',
            'LEFT JOIN cannot be used on the same table',
            'No reason; they are interchangeable',
          ],
          answer: 1,
          explain:
            'Join type encodes intent: comparisons need both sides to exist; roster listings must keep unmatched rows. Choosing deliberately is the skill.',
        },
        {
          kind: 'quiz',
          id: 'q-sql-sj-2',
          question: 'You stack two quarterly extract tables that may share rows. You need each row exactly once. Which operator?',
          choices: ['`UNION ALL`', '`UNION`', '`INTERSECT`', '`CROSS JOIN`'],
          answer: 1,
          explain:
            'UNION dedupes across the stacked result; UNION ALL would keep the shared rows twice. (When inputs are known disjoint, UNION ALL is preferred — it skips the dedupe cost.)',
        },
      ],
    },
  ],
}

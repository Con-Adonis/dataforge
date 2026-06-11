import type { Track } from '../../lib/types'

export const interviewTrack: Track = {
  id: 'interview-prep',
  title: 'Interview Prep',
  tagline: 'Drills for the questions companies actually ask. Get hired.',
  icon: '🎯',
  color: '#34d399',
  level: 'Advanced',
  lessons: [
    {
      id: 'iv-sql',
      title: 'SQL Interview Drills',
      minutes: 18,
      blocks: [
        {
          kind: 'concept',
          title: 'What SQL screens test',
          md: `Nearly every data interview opens with live SQL. The questions cluster into five archetypes:

1. **Top-N per group** → window functions (\`ROW_NUMBER\`)
2. **Find rows without a match** → \`LEFT JOIN … IS NULL\` (or \`NOT EXISTS\`)
3. **Second-highest X** → \`ORDER BY … LIMIT 1 OFFSET 1\` or \`DENSE_RANK\`
4. **Deduplicate** → \`ROW_NUMBER() OVER (PARTITION BY key ORDER BY updated_at DESC)\` then keep rn=1
5. **Month-over-month change** → \`LAG()\`

Process points interviewers grade: restate the question, state assumptions out loud ("I'll exclude cancelled orders"), write readable CTEs, and sanity-check the result ("12 rows — matches the 12 customers, good").

Drill the two below without hints if you can — they're verbatim classics.`,
        },
        {
          kind: 'exercise',
          id: 'ex-iv-sql-1',
          title: 'Classic: second-highest salary',
          lang: 'sql',
          prompt: `Return the **second-highest distinct salary** in \`employees\` as a column named \`salary\`. (Asked at hundreds of companies, verbatim.)`,
          starter: `SELECT `,
          solution: `SELECT DISTINCT salary
FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 1;`,
          hint: 'DISTINCT first (duplicate salaries!), sort descending, skip one row: `LIMIT 1 OFFSET 1`.',
        },
        {
          kind: 'exercise',
          id: 'ex-iv-sql-2',
          title: 'Classic: customers above the average',
          lang: 'sql',
          prompt: `Return customers whose **completed-order revenue** exceeds the **average customer revenue**. Columns: \`name\`, \`revenue\`. (Two CTEs or a CTE + subquery work nicely.)`,
          starter: `WITH cust_rev AS (
  SELECT c.customer_id, c.name,
         SUM(oi.quantity * oi.unit_price) AS revenue
  FROM customers c
  JOIN orders o ON o.customer_id = c.customer_id
  JOIN order_items oi ON oi.order_id = o.order_id
  WHERE o.status = 'completed'
  GROUP BY c.customer_id, c.name
)
SELECT `,
          solution: `WITH cust_rev AS (
  SELECT c.customer_id, c.name,
         SUM(oi.quantity * oi.unit_price) AS revenue
  FROM customers c
  JOIN orders o ON o.customer_id = c.customer_id
  JOIN order_items oi ON oi.order_id = o.order_id
  WHERE o.status = 'completed'
  GROUP BY c.customer_id, c.name
)
SELECT name, revenue
FROM cust_rev
WHERE revenue > (SELECT AVG(revenue) FROM cust_rev);`,
          hint: 'The CTE is reusable: filter it against `(SELECT AVG(revenue) FROM cust_rev)`.',
        },
        {
          kind: 'quiz',
          id: 'q-iv-sql-1',
          question: 'Interviewer: "This events table has duplicate rows per user — get each user\'s LATEST event." Your move?',
          choices: [
            '`SELECT DISTINCT user_id FROM events`',
            '`ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_time DESC)` in a CTE, keep rn = 1',
            '`GROUP BY user_id` and select all columns',
            '`ORDER BY event_time DESC LIMIT 1`',
          ],
          answer: 1,
          explain:
            'The dedupe-with-window pattern. GROUP BY can\'t return whole latest rows cleanly; LIMIT 1 returns one row total.',
        },
        {
          kind: 'quiz',
          id: 'q-iv-sql-2',
          question: 'Execution order question (a favorite): which runs FIRST logically?',
          choices: ['SELECT', 'ORDER BY', 'FROM (and JOINs)', 'LIMIT'],
          answer: 2,
          explain:
            'Logical order: FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. Explains why you can\'t use SELECT aliases in WHERE.',
        },
      ],
    },
    {
      id: 'iv-python',
      title: 'Python Interview Drills',
      minutes: 18,
      blocks: [
        {
          kind: 'concept',
          title: 'The data-flavored coding screen',
          md: `Data roles rarely ask LeetCode-hard. They ask **data manipulation under time pressure**:

- Frequency counting and top-K (dicts + sorting)
- Grouping records and aggregating (the manual groupby)
- Two-list problems: overlap, missing, reconciliation (sets)
- String cleaning and parsing
- The occasional easy classic (two-sum, palindrome, FizzBuzz) as a warm-up

Patterns worth having in muscle memory:

\`\`\`python
counts.get(k, 0) + 1                       # count
groups.setdefault(key, []).append(row)     # group
sorted(d.items(), key=lambda kv: -kv[1])   # rank a dict
set(a) - set(b)                            # what's missing
\`\`\`

Speak while you code, state complexity ("dict pass is O(n)"), and test with a tiny example before declaring victory.`,
        },
        {
          kind: 'exercise',
          id: 'ex-iv-py-1',
          title: 'Classic: top-K frequent items',
          lang: 'python',
          prompt: `Write \`top_k(items, k)\` → list of the k most frequent items, most frequent first. **Tie-break alphabetically** (so results are deterministic).`,
          starter: `def top_k(items, k):
    pass

events = ["view", "click", "view", "buy", "view", "click", "cart", "click", "view"]
print(top_k(events, 2))`,
          solution: `def top_k(items, k):
    counts = {}
    for it in items:
        counts[it] = counts.get(it, 0) + 1
    ranked = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))
    return [item for item, _ in ranked[:k]]

events = ["view", "click", "view", "buy", "view", "click", "cart", "click", "view"]
print(top_k(events, 2))`,
          tests: `assert top_k(["view","click","view","buy","view","click","cart","click","view"], 2) == ["view", "click"]
assert top_k(["b","a","b","a"], 2) == ["a", "b"], "ties break alphabetically"
assert top_k(["x"], 5) == ["x"]
print("OK: top-K in interview shape")`,
          hint: 'Sort key `(-count, item)` gets you descending count with alphabetical tie-break in one line.',
        },
        {
          kind: 'exercise',
          id: 'ex-iv-py-2',
          title: 'Classic: reconcile two systems',
          lang: 'python',
          prompt: `Billing and CRM disagree (they always do). Compute:
- \`missing_in_crm\` — sorted list of IDs in billing but not CRM
- \`missing_in_billing\` — sorted list of IDs in CRM but not billing
- \`in_both\` — count of IDs present in both`,
          starter: `billing = [101, 102, 103, 105, 108, 110, 112]
crm     = [101, 103, 104, 105, 110, 111]

missing_in_crm = # ...
missing_in_billing = # ...
in_both = # ...

print(missing_in_crm, missing_in_billing, in_both)`,
          solution: `billing = [101, 102, 103, 105, 108, 110, 112]
crm     = [101, 103, 104, 105, 110, 111]

missing_in_crm = sorted(set(billing) - set(crm))
missing_in_billing = sorted(set(crm) - set(billing))
in_both = len(set(billing) & set(crm))

print(missing_in_crm, missing_in_billing, in_both)`,
          tests: `assert missing_in_crm == [102, 108, 112], f"{missing_in_crm}"
assert missing_in_billing == [104, 111], f"{missing_in_billing}"
assert in_both == 4, f"{in_both}"
print("OK: set operations — the reconciliation workhorse")`,
          hint: 'Set difference (`-`) and intersection (`&`) make this 3 lines. Sort the results.',
        },
        {
          kind: 'quiz',
          id: 'q-iv-py-1',
          question: 'Time complexity of checking `x in my_list` vs `x in my_set`?',
          choices: ['Both O(1)', 'O(n) vs O(1) average', 'O(log n) vs O(1)', 'O(n) vs O(log n)'],
          answer: 1,
          explain: 'Lists scan linearly; sets hash. Saying this unprompted while choosing a set scores interview points.',
        },
        {
          kind: 'quiz',
          id: 'q-iv-py-2',
          question: 'What does `sorted(d.items(), key=lambda kv: -kv[1])[:3]` give you for a dict of counts?',
          choices: [
            'The 3 smallest counts',
            'The 3 (key, count) pairs with the highest counts',
            'A random sample of 3',
            'A TypeError',
          ],
          answer: 1,
          explain: 'items() yields pairs; negating the count sorts descending; slice takes the top 3. A one-liner worth memorizing.',
        },
      ],
    },
    {
      id: 'iv-metrics',
      title: 'Product Sense & Metrics Cases',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: '"Our metric dropped — investigate."',
          md: `The case interview tests structured thinking. The framework for **metric-drop questions**:

1. **Clarify**: Which metric exactly? How big a drop, since when, vs what baseline?
2. **Data issues first** (the unsexy truth: it's often logging): tracking changes, pipeline delays, definition changes, bot filtering.
3. **Segment**: by platform, region, browser, new vs returning, acquisition channel. A drop concentrated in one segment is a clue; a uniform drop suggests measurement or seasonality.
4. **Internal causes**: releases, experiments, pricing changes, outages.
5. **External causes**: seasonality, holidays, competitors, news, weather.
6. **Quantify & recommend**: size the impact, propose the fix, define the metric to watch.

For **"design a metric"** questions, use a simple hierarchy: one North Star (value delivered), 2–3 drivers (inputs you can move), and guardrails (what must not break — latency, churn, revenue). Always name the guardrail; it signals seniority.`,
        },
        {
          kind: 'quiz',
          id: 'q-iv-mx-1',
          question: 'DAU dropped 18% overnight. Your literal FIRST check should be…',
          choices: [
            'Competitor launches',
            'Whether tracking/logging changed — was a release shipped, did one platform\'s events stop flowing?',
            'Seasonality models',
            'User interviews',
          ],
          answer: 1,
          explain: 'Overnight cliff drops are usually instrumentation. Segmenting by platform finds it in minutes (e.g. iOS events at zero).',
        },
        {
          kind: 'quiz',
          id: 'q-iv-mx-2',
          question: 'Choosing a North Star metric for a food-delivery app, the strongest candidate is…',
          choices: [
            'App downloads',
            'Completed orders per week (or orders per active customer)',
            'Total registered users',
            'Push notifications sent',
          ],
          answer: 1,
          explain: 'A North Star should capture delivered value and repeat behavior. Downloads and registrations are vanity metrics.',
        },
        {
          kind: 'quiz',
          id: 'q-iv-mx-3',
          question: 'Average revenue per user rose 12% while total revenue FELL 5%. What happened?',
          choices: [
            'Impossible — check the math',
            'The user base shrank: fewer (but higher-spending) users remain — a mix effect',
            'Revenue is lagging ARPU',
            'Currency fluctuation',
          ],
          answer: 1,
          explain: 'Ratios rise when the denominator shrinks faster. Losing low-spend users raises ARPU while revenue falls — always decompose ratio metrics.',
        },
        {
          kind: 'quiz',
          id: 'q-iv-mx-4',
          question: 'An experiment shows +2% conversion (p=0.01) but −8% average order value. Ship it?',
          choices: [
            'Yes — conversion is significant',
            'Compute the net revenue effect first; a guardrail metric is failing',
            'No — never ship with any negative metric',
            'Rerun until AOV improves',
          ],
          answer: 1,
          explain: 'Significance ≠ ship. More small orders may net negative. Quantify net impact and respect guardrails — exactly what review committees ask.',
        },
      ],
    },
    {
      id: 'iv-process',
      title: 'Behavioral, Portfolio & the Job Hunt',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'The non-technical 50% of the offer',
          md: `**Behavioral answers: STAR** — Situation, Task, Action, Result. Prepare 5 stories you can bend to any question: a project you're proud of, a conflict, a failure, an ambiguous problem, influencing without authority. **Quantify results** ("cut report time from 3 days to 2 hours").

**Resume rules** (data roles specifically):
- Bullet formula: *verb + what + tool + quantified outcome*. "Built churn model (Python, XGBoost) flagging 78% of churners; retention campaign saved ~$120k/yr."
- Projects section beats coursework. Three deep projects > ten tutorials.
- Mirror the job posting's keywords (ATS filters are real): SQL, Python, dashboards, A/B testing, stakeholder communication.

**Portfolio**: GitHub with READMEs that state the *business question*, decisions, and results (with charts) — recruiters read READMEs, not notebooks. Deploy one thing (Streamlit/dashboard) so non-technical people can click it.

**Interview loop shape** (typical): recruiter screen → SQL/Python screen → take-home or live case → technical deep-dive + behavioral + hiring manager. Send a take-home with a clean README and stated assumptions; treat it like work product, not homework.`,
        },
        {
          kind: 'quiz',
          id: 'q-iv-pr-1',
          question: 'Which resume bullet is strongest for a data analyst application?',
          choices: [
            '"Responsible for data analysis and reporting"',
            '"Worked with Python, SQL, Excel, Tableau, R, SAS, Spark, Hadoop"',
            '"Automated weekly sales reporting in SQL + Python, cutting delivery from 3 days to 2 hours for 40 stakeholders"',
            '"Completed 14 online data science courses"',
          ],
          answer: 2,
          explain: 'Action + tools + quantified outcome + audience. Responsibility lists and tool dumps say nothing about impact.',
        },
        {
          kind: 'quiz',
          id: 'q-iv-pr-2',
          question: 'In a take-home assignment, what most reliably separates the top 10% of candidates?',
          choices: [
            'Using the fanciest model',
            'A clear README: the question, assumptions stated, key findings up front, and honest limitations',
            'Submitting within an hour',
            'Maximum code volume',
          ],
          answer: 1,
          explain: 'Reviewers spend ~10 minutes per submission. Communication and judgment — not model exotica — win offers.',
        },
        {
          kind: 'quiz',
          id: 'q-iv-pr-3',
          question: '"Tell me about a time your analysis was wrong." The strongest answer structure?',
          choices: [
            'Explain it was a teammate\'s data error',
            'Claim it has never happened',
            'STAR: the mistake, how you caught it, how you corrected the record with stakeholders, and the process change that prevents repeats',
            'Pivot to a success story',
          ],
          answer: 2,
          explain: 'They\'re testing integrity and growth. Owning the error + the systemic fix is the senior answer; "never happened" ends interviews.',
        },
      ],
    },
    {
      id: 'iv-stats',
      title: 'Statistics Rapid-Fire',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: 'The 10-minute stats gauntlet',
          md: `Most data science loops include a rapid-fire stats round. The recurring cast:

- **Expected value** — \`E[X] = Σ xᵢ·pᵢ\`. Asked via dice, coins and pricing games. \`E[X²] − E[X]²\` gives the variance.
- **Geometric intuition** — "expected flips until heads" = 1/p (fair coin: 2). Memoryless: after 5 tails, still 2 more expected.
- **The birthday problem** — 23 people → >50% chance of a shared birthday. The lesson: pairs grow quadratically; intuition fails on collisions.
- **Conditional probability traps** — the two-children puzzle, base-rate fallacies (your Bayes lesson), Monty Hall (switch: ⅔).
- **Knowing the limits of your tools** — Pearson r only sees *linear* relationships; a perfect parabola can have r = 0.

Process tip: think out loud, define the random variable, write the formula *before* plugging numbers. A wrong answer with clean reasoning scores better than a lucky guess.`,
        },
        {
          kind: 'exercise',
          id: 'ex-iv-st-1',
          title: 'EV and variance, by hand',
          lang: 'python',
          prompt: `Implement \`expected_value(outcomes, probs)\` and \`variance(outcomes, probs)\` (using \`E[X²] − E[X]²\`).

Then evaluate a pricing game: pay $4 to roll one fair die and win that many dollars. Store the player's expected **profit** in \`profit\`.`,
          starter: `def expected_value(outcomes, probs):
    pass

def variance(outcomes, probs):
    pass

die = [1, 2, 3, 4, 5, 6]
fair = [1/6] * 6

profit = # EV of the roll minus the $4 cost

print(expected_value(die, fair), variance(die, fair), profit)`,
          solution: `def expected_value(outcomes, probs):
    return sum(x * p for x, p in zip(outcomes, probs))

def variance(outcomes, probs):
    ev = expected_value(outcomes, probs)
    ev2 = sum(x * x * p for x, p in zip(outcomes, probs))
    return ev2 - ev ** 2

die = [1, 2, 3, 4, 5, 6]
fair = [1/6] * 6

profit = expected_value(die, fair) - 4

print(expected_value(die, fair), variance(die, fair), profit)`,
          tests: `assert abs(expected_value(die, fair) - 3.5) < 1e-9
assert abs(variance(die, fair) - 35/12) < 1e-9, f"variance is {variance(die, fair)}, expected 35/12 ≈ 2.9167"
assert abs(profit - (-0.5)) < 1e-9, f"profit is {profit}: a $4 ticket for a 3.5 EV roll loses 50 cents"
assert abs(expected_value([0, 100], [0.9, 0.1]) - 10) < 1e-9
print("OK: EV machinery ready for the gauntlet")`,
          hint: 'E[X] of a die = 3.5. E[X²] = (1+4+9+16+25+36)/6 = 91/6, so Var = 91/6 − 12.25 = 35/12.',
        },
        {
          kind: 'quiz',
          id: 'q-iv-st-1',
          question: 'Expected number of fair-coin flips to see the first heads — and does flipping 5 tails in a row change it?',
          choices: [
            '2 flips; after 5 tails, fewer are expected (heads is "due")',
            '2 flips; after 5 tails, still 2 more expected — the process is memoryless',
            '1 flip either way',
            'It depends on the coin\'s history',
          ],
          answer: 1,
          explain:
            'Geometric distribution: E = 1/p = 2, and independence means history is irrelevant. "Due for a win" is the gambler\'s fallacy.',
        },
        {
          kind: 'quiz',
          id: 'q-iv-st-2',
          question: 'Roughly how many people in a room make a shared birthday more likely than not?',
          choices: ['183', '57', '23', '365'],
          answer: 2,
          explain:
            '23 people create 253 pairs — collisions scale with pairs, not people. The same math explains hash collisions and duplicate user IDs.',
        },
        {
          kind: 'quiz',
          id: 'q-iv-st-3',
          question: 'y is a perfect symmetric parabola in x (y = x², with x centered at 0). What is the Pearson correlation?',
          choices: [
            'Close to +1 — the relationship is perfect',
            'Close to 0 — Pearson only detects linear association',
            'Exactly −1',
            'Undefined',
          ],
          answer: 1,
          explain:
            'A perfect *nonlinear* relationship can be invisible to r. This is the interview version of "always plot your data" (hello, Anscombe).',
        },
        {
          kind: 'quiz',
          id: 'q-iv-st-4',
          question: 'Monty Hall: you pick a door, the host (who knows) opens a different door revealing a goat and offers a switch. You should…',
          choices: [
            'Stay — it\'s now 50/50',
            'Switch — winning probability becomes 2/3',
            'Switch — but only for 3 doors exactly, it\'s 50/50 otherwise',
            'It never matters',
          ],
          answer: 1,
          explain:
            'Your initial pick wins 1/3 of the time; the host\'s reveal concentrates the remaining 2/3 onto the other closed door. Explaining *why* is the real test.',
        },
      ],
    },
  ],
}

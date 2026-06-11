import type { Track } from '../../lib/types'

export const statsTrack: Track = {
  id: 'statistics',
  title: 'Statistics & Probability',
  tagline: 'The thinking behind the tools — what separates scientists from script-runners.',
  icon: '📐',
  color: '#fbbf24',
  level: 'Intermediate',
  lessons: [
    {
      id: 'st-descriptive',
      title: 'Describing Data Honestly',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'Mean, median, and when each one lies',
          md: `Descriptive statistics compress a column into a story. The classic trio:

- **Mean** — the balance point. Sensitive to outliers.
- **Median** — the middle value. Robust to outliers.
- **Standard deviation** — typical distance from the mean.

**The interview classic:** *"Average salary at a 10-person startup is $300k."* One founder earns $2.5M; everyone else earns ~$56k. The **median** tells the true story — always check both, and if mean ≫ median, the data is **right-skewed** (income, house prices, session times all are).

Percentiles generalize the median: the 25th/75th percentiles (Q1/Q3) bound the middle half, and **IQR = Q3 − Q1** powers the standard outlier rule: flag values beyond \`Q1 − 1.5·IQR\` or \`Q3 + 1.5·IQR\`.`,
        },
        {
          kind: 'example',
          title: 'When the mean misleads',
          lang: 'python',
          code: `import statistics as st

salaries = [52, 55, 48, 61, 58, 53, 50, 56, 60, 2500]  # in $k

print("mean:  ", st.mean(salaries))
print("median:", st.median(salaries))
print("stdev: ", round(st.stdev(salaries), 1))`,
        },
        {
          kind: 'exercise',
          id: 'ex-st-desc-1',
          title: 'Outlier detector',
          lang: 'python',
          prompt: `Implement the IQR outlier rule. Given \`data\`, compute \`q1\`, \`q3\` (use \`statistics.quantiles(data, n=4)\` — it returns [Q1, Q2, Q3]), \`iqr\`, and \`outliers\` — a list of values outside \`[q1 - 1.5*iqr, q3 + 1.5*iqr]\`.`,
          starter: `import statistics

data = [12, 15, 14, 10, 8, 13, 16, 11, 14, 95, 13, 12, 2]

quartiles = statistics.quantiles(data, n=4)
q1 = # ...
q3 = # ...
iqr = # ...
outliers = # ...

print(q1, q3, iqr, outliers)`,
          solution: `import statistics
data = [12, 15, 14, 10, 8, 13, 16, 11, 14, 95, 13, 12, 2]
quartiles = statistics.quantiles(data, n=4)
q1 = quartiles[0]
q3 = quartiles[2]
iqr = q3 - q1
outliers = [x for x in data if x < q1 - 1.5 * iqr or x > q3 + 1.5 * iqr]
print(q1, q3, iqr, outliers)`,
          tests: `assert q1 == 10.5, f"q1 is {q1}"
assert q3 == 14.5, f"q3 is {q3}"
assert outliers == [95, 2], f"outliers is {outliers}"
print("OK: outlier fence built correctly")`,
          hint: 'quantiles(n=4) returns [Q1, median, Q3] — indexes 0 and 2. Then a comprehension with the two fence conditions.',
        },
        {
          kind: 'quiz',
          id: 'q-st-desc-1',
          question: 'Mean session time is 8.4 min, median is 2.1 min. The distribution is…',
          choices: [
            'left-skewed',
            'right-skewed — a few very long sessions pull the mean up',
            'symmetric',
            'bimodal, necessarily',
          ],
          answer: 1,
          explain: 'Mean ≫ median is the signature of right skew. Report the median (and say why) — that is analyst maturity.',
        },
        {
          kind: 'quiz',
          id: 'q-st-desc-2',
          question: 'Which statistic is most appropriate for "typical house price in the city"?',
          choices: ['Mean', 'Median', 'Mode', 'Standard deviation'],
          answer: 1,
          explain: 'Prices are right-skewed; a few mansions distort the mean. Real-estate reporting uses medians for exactly this reason.',
        },
      ],
    },
    {
      id: 'st-probability',
      title: 'Probability & Bayes',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: 'The math of uncertainty',
          md: `Rules you'll actually use:

- \`P(A and B) = P(A) × P(B)\` **only if independent**
- \`P(A or B) = P(A) + P(B) − P(A and B)\`
- **Conditional**: \`P(A|B) = P(A and B) / P(B)\` — "probability of A *given* B"

**Bayes' theorem** updates beliefs with evidence:

\`P(A|B) = P(B|A) × P(A) / P(B)\`

The famous medical-test puzzle: a disease affects **1%** of people; the test catches **99%** of cases but false-alarms on **5%** of healthy people. You test positive — what's the chance you're sick?

Intuition says ~99%. Bayes says: of 10,000 people, 100 are sick (99 test positive) and 9,900 are healthy (495 test positive). So P(sick | positive) = 99/(99+495) ≈ **17%**. Base rates dominate — this exact reasoning runs fraud models, spam filters and medical AI.`,
        },
        {
          kind: 'example',
          title: 'Simulating the test paradox',
          lang: 'python',
          code: `import random
random.seed(42)

sick_and_pos = healthy_and_pos = 0
for _ in range(100_000):
    sick = random.random() < 0.01
    if sick:
        if random.random() < 0.99: sick_and_pos += 1
    else:
        if random.random() < 0.05: healthy_and_pos += 1

p = sick_and_pos / (sick_and_pos + healthy_and_pos)
print(f"P(sick | positive) ≈ {p:.3f}")`,
        },
        {
          kind: 'exercise',
          id: 'ex-st-prob-1',
          title: 'Bayes calculator',
          lang: 'python',
          prompt: `Write \`bayes(prior, sensitivity, false_positive_rate)\` returning \`P(condition | positive test)\`.

Use the law of total probability for the denominator:
\`P(pos) = sensitivity × prior + false_positive_rate × (1 − prior)\``,
          starter: `def bayes(prior, sensitivity, false_positive_rate):
    pass

# the disease example: should be ~0.1666
print(bayes(0.01, 0.99, 0.05))`,
          solution: `def bayes(prior, sensitivity, false_positive_rate):
    p_pos = sensitivity * prior + false_positive_rate * (1 - prior)
    return sensitivity * prior / p_pos

print(bayes(0.01, 0.99, 0.05))`,
          tests: `assert abs(bayes(0.01, 0.99, 0.05) - 0.16666) < 0.001, f"got {bayes(0.01, 0.99, 0.05)}"
assert abs(bayes(0.5, 0.9, 0.1) - 0.9) < 1e-9
assert abs(bayes(0.001, 0.99, 0.01) - 0.0902) < 0.001
print("OK: Bayes' theorem implemented")`,
          hint: 'Numerator: `sensitivity * prior`. Denominator: that plus `false_positive_rate * (1 - prior)`.',
        },
        {
          kind: 'quiz',
          id: 'q-st-prob-1',
          question: 'A fraud model flags 1 in 50 legit transactions (FPR 2%) and catches 95% of fraud. Fraud rate is 0.1%. Roughly what share of *flagged* transactions are actually fraud?',
          choices: ['~95%', '~50%', '~5%', '~0.1%'],
          answer: 2,
          explain:
            'Per 100k transactions: ~95 true frauds flagged vs ~1,998 false alarms → 95/2093 ≈ 4.5%. Low base rates crush precision — the central operational challenge of fraud/anomaly detection.',
        },
        {
          kind: 'quiz',
          id: 'q-st-prob-2',
          question: 'P(A)=0.3, P(B)=0.4, A and B independent. What is P(A or B)?',
          choices: ['0.7', '0.58', '0.12', '0.42'],
          answer: 1,
          explain: 'P(A or B) = 0.3 + 0.4 − (0.3 × 0.4) = 0.58. Forgetting to subtract the overlap is the classic error.',
        },
      ],
    },
    {
      id: 'st-distributions',
      title: 'Distributions & the Normal Curve',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'Shapes that data takes',
          md: `A distribution describes which values occur and how often. The ones to know:

- **Normal (Gaussian)** — the bell curve. Defined by mean μ and std σ. The **68–95–99.7 rule**: ~68% of values within ±1σ, ~95% within ±2σ, ~99.7% within ±3σ.
- **Binomial** — count of successes in n yes/no trials (conversions out of visitors!).
- **Poisson** — counts of events per interval (support tickets per hour).
- **Log-normal / power-law** — heavy right tails: incomes, city sizes, viral posts.

**Z-scores** standardize any value: \`z = (x − μ) / σ\` — "how many standard deviations from the mean?" |z| > 3 is a common outlier flag, and z-scores let you compare apples to oranges (SAT vs ACT, latency vs revenue).`,
        },
        {
          kind: 'example',
          title: 'The 68-95-99.7 rule, verified by simulation',
          lang: 'python',
          code: `import random
random.seed(7)

xs = [random.gauss(100, 15) for _ in range(50_000)]

within1 = sum(1 for x in xs if 85 <= x <= 115) / len(xs)
within2 = sum(1 for x in xs if 70 <= x <= 130) / len(xs)

print(f"within 1 sigma: {within1:.3f}  (theory: 0.683)")
print(f"within 2 sigma: {within2:.3f}  (theory: 0.954)")`,
        },
        {
          kind: 'exercise',
          id: 'ex-st-dist-1',
          title: 'Z-score anomaly flagger',
          lang: 'python',
          prompt: `Write \`zscores(data)\` returning the z-score of each value, then build \`anomalies\` — values in \`latencies\` with **|z| > 2**.

(Compute mean and population std yourself: \`std = (sum((x-mean)**2 for x in data) / len(data)) ** 0.5\`)`,
          starter: `latencies = [102, 98, 110, 95, 105, 99, 101, 230, 97, 103]

def zscores(data):
    pass

zs = zscores(latencies)
anomalies = # values where |z| > 2

print(anomalies)`,
          solution: `latencies = [102, 98, 110, 95, 105, 99, 101, 230, 97, 103]

def zscores(data):
    mean = sum(data) / len(data)
    std = (sum((x - mean) ** 2 for x in data) / len(data)) ** 0.5
    return [(x - mean) / std for x in data]

zs = zscores(latencies)
anomalies = [x for x, z in zip(latencies, zs) if abs(z) > 2]
print(anomalies)`,
          tests: `assert anomalies == [230], f"anomalies is {anomalies}"
assert abs(sum(zs)) < 1e-9, "z-scores must sum to ~0"
assert abs(max(zs) - 2.983) < 0.01, f"max z is {max(zs)}"
print("OK: z-score flagger works")`,
          hint: '`zip(latencies, zs)` pairs each value with its z-score for the final comprehension.',
        },
        {
          kind: 'quiz',
          id: 'q-st-dist-1',
          question: 'Daily signups average 200 with σ=20, roughly normal. About how often should you expect a day **below 160**?',
          choices: ['~16% of days', '~2.5% of days', '~32% of days', 'Never'],
          answer: 1,
          explain: '160 is 2σ below the mean. ~95% lies within ±2σ, so ~5% is outside, half of that (2.5%) in the lower tail.',
        },
        {
          kind: 'quiz',
          id: 'q-st-dist-2',
          question: 'Which distribution models "number of conversions out of 1,000 visitors, each converting with probability 0.04"?',
          choices: ['Normal', 'Poisson', 'Binomial', 'Uniform'],
          answer: 2,
          explain: 'Fixed number of independent yes/no trials with constant probability = binomial (n=1000, p=0.04).',
        },
      ],
    },
    {
      id: 'st-sampling',
      title: 'Sampling & the Central Limit Theorem',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: 'Why samples work at all',
          md: `You can't measure every user — you sample. Two pillars make inference possible:

**The Central Limit Theorem (CLT):** the *average* of a large-enough sample is approximately normally distributed **no matter what shape the underlying data has**. This is why we can build confidence intervals on revenue (wildly skewed) using normal math.

**Standard error (SE)** — how much sample means wobble:

\`SE = σ / √n\`

Note the √n: to **halve** your uncertainty you need **4×** the sample. That one fact explains why experiments take longer than PMs want.

A quick **95% confidence interval** for a mean: \`mean ± 1.96 × SE\`. Honest reading: *the procedure* captures the true mean 95% of the time — it's a statement about the method, not a 95% probability for this single interval.`,
        },
        {
          kind: 'example',
          title: 'Watch the CLT happen',
          lang: 'python',
          code: `import random
random.seed(1)

# Wildly skewed population: most values tiny, a few huge
population = [random.expovariate(1/100) for _ in range(100_000)]

means = []
for _ in range(2_000):
    sample = random.sample(population, 50)
    means.append(sum(sample) / len(sample))

lo = sum(1 for m in means if m < 80) / len(means)
hi = sum(1 for m in means if m > 120) / len(means)
print(f"sample means mostly cluster near 100: P(<80)={lo:.3f}, P(>120)={hi:.3f}")`,
        },
        {
          kind: 'exercise',
          id: 'ex-st-samp-1',
          title: 'Confidence interval builder',
          lang: 'python',
          prompt: `Write \`ci95(sample)\` that returns a tuple \`(low, high)\` for the 95% CI of the mean:
- mean = sum/n
- sample std (n−1 denominator): \`(sum((x-mean)**2) / (n-1)) ** 0.5\`
- SE = std / √n, interval = mean ± 1.96 × SE`,
          starter: `def ci95(sample):
    pass

data = [12.1, 11.8, 12.5, 12.0, 11.6, 12.3, 12.2, 11.9, 12.4, 12.0]
low, high = ci95(data)
print(f"95% CI: [{low:.3f}, {high:.3f}]")`,
          solution: `def ci95(sample):
    n = len(sample)
    mean = sum(sample) / n
    std = (sum((x - mean) ** 2 for x in sample) / (n - 1)) ** 0.5
    se = std / n ** 0.5
    return (mean - 1.96 * se, mean + 1.96 * se)

data = [12.1, 11.8, 12.5, 12.0, 11.6, 12.3, 12.2, 11.9, 12.4, 12.0]
low, high = ci95(data)
print(f"95% CI: [{low:.3f}, {high:.3f}]")`,
          tests: `lo, hi = ci95([12.1, 11.8, 12.5, 12.0, 11.6, 12.3, 12.2, 11.9, 12.4, 12.0])
assert abs(lo - 11.9069) < 0.005, f"low is {lo}"
assert abs(hi - 12.2531) < 0.005, f"high is {hi}"
assert hi > lo
print("OK: confidence intervals constructed")`,
          hint: 'Careful with the std: divide by (n−1), not n — the sample version corrects bias.',
        },
        {
          kind: 'quiz',
          id: 'q-st-samp-1',
          question: 'To cut a confidence interval\'s width in half, the sample size must…',
          choices: ['double', 'quadruple', 'increase by 50%', 'stay the same — just use 90% instead'],
          answer: 1,
          explain: 'Width ∝ 1/√n, so halving width needs 4× the n. Budget your experiments accordingly.',
        },
        {
          kind: 'quiz',
          id: 'q-st-samp-2',
          question: 'You survey only users who responded to an email about satisfaction. The main threat to validity is…',
          choices: ['small sample size', 'selection bias — responders differ systematically from non-responders', 'the CLT failing', 'too many questions'],
          answer: 1,
          explain: 'No sample size fixes a biased sampling frame. Happy/angry users respond more — the silent middle is missing.',
        },
      ],
    },
    {
      id: 'st-testing',
      title: 'Hypothesis Testing & A/B Tests',
      minutes: 18,
      blocks: [
        {
          kind: 'concept',
          title: 'Is the difference real or just noise?',
          md: `The A/B test is the data scientist's scalpel. The logic:

1. **Null hypothesis (H₀):** no difference between A and B.
2. Compute how surprising your observed difference would be **if H₀ were true** → the **p-value**.
3. p < 0.05 (the usual threshold α) → "statistically significant" → reject H₀.

What a p-value **is not**: the probability H₀ is true, or the probability your result is a fluke. It is: *P(data this extreme | H₀ true)*.

For comparing two conversion rates, the z-test statistic is:

\`z = (p₁ − p₂) / SE\`, where \`SE = √(p̂(1−p̂)(1/n₁ + 1/n₂))\` and p̂ is the pooled rate.

|z| > 1.96 ⇒ p < 0.05 (two-sided).

Errors have names: **Type I** = false positive (shipping a dud), **Type II** = false negative (killing a winner). Pitfalls that get people fired: peeking at results daily and stopping when significant, running 20 metrics and reporting the one that "won" (multiple comparisons), and ignoring practical significance (a 0.01% lift can be significant and worthless).`,
        },
        {
          kind: 'example',
          title: 'Permutation test — significance by simulation',
          lang: 'python',
          code: `import random
random.seed(3)

# conversions: control 200/5000, variant 245/5000
a = [1]*200 + [0]*4800
b = [1]*245 + [0]*4755
observed = sum(b)/len(b) - sum(a)/len(a)

pool = a + b
count = 0
for _ in range(2000):
    random.shuffle(pool)
    pa, pb = pool[:5000], pool[5000:]
    if abs(sum(pb)/5000 - sum(pa)/5000) >= abs(observed):
        count += 1

print(f"observed lift: {observed:.4f}")
print(f"p-value ≈ {count/2000:.3f}")`,
        },
        {
          kind: 'exercise',
          id: 'ex-st-test-1',
          title: 'Two-proportion z-test',
          lang: 'python',
          prompt: `Implement \`ab_z(conv_a, n_a, conv_b, n_b)\` returning the z-statistic for a two-proportion test, and \`significant\` (True/False at |z| > 1.96) for: control 480/12000 vs variant 560/12000.

Steps: rates p1, p2 → pooled \`p = (conv_a+conv_b)/(n_a+n_b)\` → \`se = (p*(1-p)*(1/n_a+1/n_b)) ** 0.5\` → \`z = (p2-p1)/se\`.`,
          starter: `def ab_z(conv_a, n_a, conv_b, n_b):
    pass

z = ab_z(480, 12000, 560, 12000)
significant = # ...

print(f"z = {z:.3f}, significant: {significant}")`,
          solution: `def ab_z(conv_a, n_a, conv_b, n_b):
    p1 = conv_a / n_a
    p2 = conv_b / n_b
    p = (conv_a + conv_b) / (n_a + n_b)
    se = (p * (1 - p) * (1 / n_a + 1 / n_b)) ** 0.5
    return (p2 - p1) / se

z = ab_z(480, 12000, 560, 12000)
significant = abs(z) > 1.96
print(f"z = {z:.3f}, significant: {significant}")`,
          tests: `assert abs(ab_z(480, 12000, 560, 12000) - 2.5305) < 0.01, f"z is {ab_z(480, 12000, 560, 12000)}"
assert significant == True
assert abs(ab_z(500, 10000, 510, 10000) - 0.3186) < 0.01
print("OK: you can call an A/B test")`,
          hint: 'Follow the formula step by step; the pooled rate uses combined conversions over combined sample size.',
        },
        {
          kind: 'quiz',
          id: 'q-st-test-1',
          question: 'p = 0.03 in your A/B test. The correct interpretation is…',
          choices: [
            'There is a 97% chance the variant is better',
            'If there were truly no difference, data this extreme would occur ~3% of the time',
            'The variant improves conversion by 3%',
            'The null hypothesis has a 3% chance of being true',
          ],
          answer: 1,
          explain: 'The p-value conditions on H₀ being true. The other three readings are the most common stats mistakes in industry.',
        },
        {
          kind: 'quiz',
          id: 'q-st-test-2',
          question: 'A PM checks the test dashboard daily and wants to stop the moment p < 0.05. The problem?',
          choices: [
            'Nothing — efficiency!',
            'Peeking inflates the false-positive rate far above 5%',
            'Dashboards cannot compute p-values',
            'It causes Type II errors only',
          ],
          answer: 1,
          explain: 'Repeated looks = repeated chances for noise to cross the line. Fix the sample size in advance or use sequential testing methods.',
        },
      ],
    },
    {
      id: 'st-regression',
      title: 'Correlation & Regression',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: 'Relationships between variables',
          md: `**Pearson correlation r** measures linear association, from −1 to +1:

\`r = Σ(x−x̄)(y−ȳ) / √(Σ(x−x̄)² · Σ(y−ȳ)²)\`

**Simple linear regression** fits the best line ŷ = a + bx, where:

\`b = Σ(x−x̄)(y−ȳ) / Σ(x−x̄)²\`  and  \`a = ȳ − b·x̄\`

**R²** (here just r²) = share of variance in y explained by x.

Three truths to repeat in every interview:

1. **Correlation ≠ causation** — ice cream sales correlate with drownings (summer causes both).
2. r catches only **linear** relationships — always plot (see *Anscombe's quartet*).
3. Extrapolating beyond the observed x-range is fiction-writing with numbers.`,
        },
        {
          kind: 'example',
          title: 'Ad spend vs revenue',
          lang: 'python',
          code: `xs = [10, 15, 20, 25, 30, 35, 40]   # ad spend ($k)
ys = [120, 138, 160, 175, 198, 210, 232]  # revenue ($k)

n = len(xs)
mx, my = sum(xs)/n, sum(ys)/n
cov = sum((x-mx)*(y-my) for x, y in zip(xs, ys))
b = cov / sum((x-mx)**2 for x in xs)
a = my - b * mx

print(f"revenue ≈ {a:.1f} + {b:.2f} × spend")
print(f"predicted at $50k spend: {a + b*50:.1f}")`,
        },
        {
          kind: 'exercise',
          id: 'ex-st-reg-1',
          title: 'Implement correlation from scratch',
          lang: 'python',
          prompt: `Write \`pearson(xs, ys)\` implementing the formula above, then compute \`r\` for the hours-studied vs exam-score data. (Implementing r by hand is a real interview task!)`,
          starter: `hours  = [1, 2, 3, 4, 5, 6, 7, 8]
scores = [52, 55, 61, 64, 70, 72, 75, 81]

def pearson(xs, ys):
    pass

r = pearson(hours, scores)
print(f"r = {r:.4f}")`,
          solution: `hours  = [1, 2, 3, 4, 5, 6, 7, 8]
scores = [52, 55, 61, 64, 70, 72, 75, 81]

def pearson(xs, ys):
    n = len(xs)
    mx = sum(xs) / n
    my = sum(ys) / n
    num = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    den = (sum((x - mx) ** 2 for x in xs) * sum((y - my) ** 2 for y in ys)) ** 0.5
    return num / den

r = pearson(hours, scores)
print(f"r = {r:.4f}")`,
          tests: `assert abs(r - 0.9948) < 0.001, f"r is {r}"
assert abs(pearson([1,2,3], [3,2,1]) - (-1.0)) < 1e-9, "perfect negative should be -1"
assert abs(pearson([1,2,3,4], [10,10,10,11]) - 0.7746) < 0.01
print("OK: correlation implemented from scratch")`,
          hint: 'Numerator: sum of products of deviations. Denominator: sqrt of (sum of squared x-deviations × sum of squared y-deviations).',
        },
        {
          kind: 'quiz',
          id: 'q-st-reg-1',
          question: 'Cities with more firefighters have more fire damage (r = 0.85). Therefore…',
          choices: [
            'firefighters cause damage',
            'we should reduce fire departments',
            'a confounder (city size / fire severity) likely drives both',
            'the correlation must be a calculation error',
          ],
          answer: 2,
          explain: 'Classic confounding: bigger fires → more firefighters AND more damage. Say "confounder" in interviews and watch them nod.',
        },
        {
          kind: 'quiz',
          id: 'q-st-reg-2',
          question: 'Your model has R² = 0.81 predicting sales from foot traffic. This means…',
          choices: [
            '81% of predictions are correct',
            '81% of the variance in sales is explained by the linear relationship with foot traffic',
            'foot traffic causes 81% of sales',
            'the slope is 0.81',
          ],
          answer: 1,
          explain: 'R² is explained variance — nothing about accuracy percentages or causality.',
        },
      ],
    },
    {
      id: 'st-bootstrap',
      title: 'The Bootstrap: Uncertainty Without Formulas',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: 'Resample your way to a confidence interval',
          md: `The CI formula from the sampling lesson works for **means**. But what's the confidence interval of a *median*? A *95th percentile*? A *ratio of two metrics*? There's no clean formula — and in industry you need those constantly.

**The bootstrap** (Efron, 1979) sidesteps formulas entirely:

1. Resample your data **with replacement** to the same size n
2. Compute the statistic on the resample
3. Repeat ~1,000–10,000 times
4. The middle 95% of those values **is** your 95% CI

\`\`\`python
import random
boots = []
for _ in range(5000):
    resample = random.choices(data, k=len(data))   # with replacement!
    boots.append(my_statistic(resample))
boots.sort()
ci = (boots[int(0.025 * len(boots))], boots[int(0.975 * len(boots))])
\`\`\`

Why it works: the resampling distribution mimics what you'd see if you could re-run the original data collection. Limits to mention in interviews: it can't fix a biased sample, and it struggles with extreme tail statistics on tiny n.`,
        },
        {
          kind: 'example',
          title: 'CI of a median — impossible by formula, easy by bootstrap',
          lang: 'python',
          code: `import random, statistics
random.seed(42)

sessions = [2.1, 3.4, 2.8, 45.0, 3.1, 2.5, 4.2, 3.8, 2.9, 60.2, 3.3, 2.7]

boots = []
for _ in range(3000):
    resample = random.choices(sessions, k=len(sessions))
    boots.append(statistics.median(resample))
boots.sort()

lo, hi = boots[int(0.025 * 3000)], boots[int(0.975 * 3000)]
print(f"median: {statistics.median(sessions)}")
print(f"95% bootstrap CI: [{lo:.2f}, {hi:.2f}]")`,
        },
        {
          kind: 'exercise',
          id: 'ex-st-bs-1',
          title: 'Build a generic bootstrap_ci',
          lang: 'python',
          prompt: `Implement \`bootstrap_ci(data, stat_fn, n_boot)\` returning a \`(lo, hi)\` 95% CI:
- each iteration: \`random.choices(data, k=len(data))\`, apply \`stat_fn\`
- sort results; take the values at index \`int(0.025 * n_boot)\` and \`int(0.975 * n_boot)\`

Then compute \`ci_median\` for the latencies using \`statistics.median\`.`,
          starter: `import random, statistics
random.seed(7)

latencies = [102, 98, 110, 95, 105, 99, 230, 101, 97, 103, 108, 96]

def bootstrap_ci(data, stat_fn, n_boot=4000):
    pass

ci_median = bootstrap_ci(latencies, statistics.median)
print(ci_median)`,
          solution: `import random, statistics
random.seed(7)

latencies = [102, 98, 110, 95, 105, 99, 230, 101, 97, 103, 108, 96]

def bootstrap_ci(data, stat_fn, n_boot=4000):
    boots = []
    for _ in range(n_boot):
        resample = random.choices(data, k=len(data))
        boots.append(stat_fn(resample))
    boots.sort()
    return (boots[int(0.025 * n_boot)], boots[int(0.975 * n_boot)])

ci_median = bootstrap_ci(latencies, statistics.median)
print(ci_median)`,
          tests: `lo, hi = ci_median
assert lo < hi, "lower bound must be below upper bound"
assert min(latencies) <= lo and hi <= max(latencies), "bounds must come from the data's range"
assert lo <= statistics.median(latencies) <= hi, "the observed median should sit inside its own CI"
assert hi < 230, "the 230 outlier should not be the upper CI bound for a median"
mean_lo, mean_hi = bootstrap_ci(latencies, statistics.mean)
assert mean_hi > hi, "the mean's CI should reach higher — the outlier drags the mean, not the median"
print("OK: a formula-free CI machine, and it behaves correctly")`,
          hint: 'Collect stat_fn results in a list, sort it, index at 2.5% and 97.5%. The structural checks pass for any correct implementation.',
        },
        {
          kind: 'quiz',
          id: 'q-st-bs-1',
          question: 'Why must bootstrap resampling be done WITH replacement?',
          choices: [
            'It is faster',
            'Sampling n items from n without replacement returns the identical dataset every time — zero variation to measure',
            'Replacement removes outliers',
            'Python only supports replacement',
          ],
          answer: 1,
          explain:
            'Without replacement, every "resample" is just the original data reshuffled. Replacement lets some points repeat and others drop out — that variation is the whole signal.',
        },
        {
          kind: 'quiz',
          id: 'q-st-bs-2',
          question: 'What can the bootstrap NOT fix?',
          choices: [
            'Unknown formulas for weird statistics',
            'Asymmetric confidence intervals',
            'A sample that was biased when collected',
            'CIs for medians',
          ],
          answer: 2,
          explain:
            'The bootstrap quantifies sampling noise around the data you have. If the data itself is unrepresentative, you get a precise interval around the wrong answer.',
        },
      ],
    },
    {
      id: 'st-power',
      title: 'Experiment Design: Power & Sample Size',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: '"How long do we need to run this test?"',
          md: `The question every PM asks, and most analysts can't answer. The vocabulary:

- **MDE (minimum detectable effect)** — the smallest lift worth detecting (e.g. +1 percentage point on a 5% conversion rate)
- **Power (1 − β)** — probability of detecting that effect if it's real; the standard target is **80%**
- **α** — false-positive tolerance, usually 5%

The working approximation for comparing two proportions (80% power, α = 5%, per group):

\`n ≈ 16 × p(1−p) / MDE²\`

where p is the baseline rate and MDE is in absolute terms. Implications you should be able to recite:

- **Halving the MDE quadruples the sample size** (the MDE is squared)
- Tiny baseline rates need enormous samples — detecting +0.1pp on a 2% rate takes ~500k users per group
- This is why "let's just run it a few days and see" produces false negatives: an underpowered test mostly misses real effects, and the "significant" results it does find are inflated (the winner's curse).`,
        },
        {
          kind: 'example',
          title: 'Why small effects are expensive',
          lang: 'python',
          code: `def sample_size(p, mde):
    """Per-group n for ~80% power, alpha=5% (two-proportion approximation)."""
    return 16 * p * (1 - p) / mde ** 2

for mde in [0.05, 0.02, 0.01, 0.005]:
    print(f"baseline 5%, MDE {mde:.3f}: {sample_size(0.05, mde):,.0f} per group")`,
        },
        {
          kind: 'exercise',
          id: 'ex-st-pw-1',
          title: 'The test-length calculator',
          lang: 'python',
          prompt: `Implement:
1. \`sample_size(p, mde)\` — the formula above, \`round()\`-ed to a whole user
2. \`days_needed(p, mde, daily_users)\` — total days to fill **two** groups of that size, with \`math.ceil\` (a fraction of a day still costs a day)

Then compute \`days\` for: baseline 5%, MDE 1pp (0.01), 4,000 users/day available.`,
          starter: `import math

def sample_size(p, mde):
    pass

def days_needed(p, mde, daily_users):
    pass

days = days_needed(0.05, 0.01, 4000)
print(sample_size(0.05, 0.01), days)`,
          solution: `import math

def sample_size(p, mde):
    return round(16 * p * (1 - p) / mde ** 2)

def days_needed(p, mde, daily_users):
    return math.ceil(2 * sample_size(p, mde) / daily_users)

days = days_needed(0.05, 0.01, 4000)
print(sample_size(0.05, 0.01), days)`,
          tests: `assert sample_size(0.05, 0.01) == 7600, f"got {sample_size(0.05, 0.01)}, expected 7600"
assert sample_size(0.5, 0.05) == 1600, f"got {sample_size(0.5, 0.05)}"
assert sample_size(0.1, 0.02) == 3600, f"got {sample_size(0.1, 0.02)}"
assert days == 4, f"days is {days}: two groups of 7600 = 15200 users / 4000 per day, ceiled"
print("OK: you can answer the PM's question with numbers")`,
          hint: '16 × 0.05 × 0.95 / 0.0001 = 7,600 per group. Two groups → 15,200 users → 3.8 days → ceil to 4.',
        },
        {
          kind: 'quiz',
          id: 'q-st-pw-1',
          question: 'Your test needs 4 weeks for an MDE of 2%. The PM wants to detect 1% instead. New duration?',
          choices: ['8 weeks', '16 weeks', '6 weeks', 'Still 4 weeks, just less certain'],
          answer: 1,
          explain: 'MDE is squared in the denominator: half the effect → 4× the sample → 16 weeks. This single fact reshapes roadmap conversations.',
        },
        {
          kind: 'quiz',
          id: 'q-st-pw-2',
          question: 'A test with 30% power finds a "significant" +8% lift. The danger of shipping based on this?',
          choices: [
            'None — significant is significant',
            'Underpowered tests that do reach significance systematically overestimate the effect (winner\'s curse), so the true lift is likely much smaller',
            'The p-value must be recomputed weekly',
            'Power only matters for negative results',
          ],
          answer: 1,
          explain:
            'At low power, only flukishly large observed effects cross the significance line — so the ones you see are biased upward. Expect the "8%" to shrink on relaunch.',
        },
      ],
    },
  ],
}

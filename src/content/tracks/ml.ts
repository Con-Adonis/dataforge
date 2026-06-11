import type { Track } from '../../lib/types'

export const mlTrack: Track = {
  id: 'machine-learning',
  title: 'Machine Learning',
  tagline: 'From metrics to models — the concepts every ML interview drills.',
  icon: '🤖',
  color: '#38bdf8',
  level: 'Advanced',
  lessons: [
    {
      id: 'ml-landscape',
      title: 'The ML Landscape & Problem Framing',
      minutes: 12,
      blocks: [
        {
          kind: 'concept',
          title: 'What ML actually is',
          md: `Machine learning = programs that improve from data instead of hand-written rules. The map:

- **Supervised learning** — learn from labeled examples.
  - *Regression*: predict a number (house price, demand, LTV)
  - *Classification*: predict a category (churn yes/no, spam, fraud)
- **Unsupervised learning** — find structure without labels: *clustering* (customer segments), *dimensionality reduction* (PCA), *anomaly detection*.
- **Reinforcement learning** — learn actions from rewards (recommenders, robotics, game AI).

**Problem framing is the real skill.** "Reduce churn" is not an ML problem. "Predict which subscribers will cancel in the next 30 days, so retention can call the top 5%" is: a binary classification task, with a clear label (cancelled within 30 days), features known *at prediction time*, and an action attached to the score.

Interviewers love: "Should this even be ML?" If 3 if-statements get 90% of the value — ship the if-statements first.`,
        },
        {
          kind: 'quiz',
          id: 'q-ml-land-1',
          question: '"Predict tomorrow\'s delivery demand per zone" is which task type?',
          choices: ['Classification', 'Regression', 'Clustering', 'Reinforcement learning'],
          answer: 1,
          explain: 'The target (number of orders) is a continuous quantity → regression.',
        },
        {
          kind: 'quiz',
          id: 'q-ml-land-2',
          question: '"Group our 2M customers into behavioral segments for marketing" — no labels exist. This is…',
          choices: ['Supervised classification', 'Regression', 'Unsupervised clustering', 'A/B testing'],
          answer: 2,
          explain: 'No ground-truth labels + goal of discovering structure = clustering (k-means is the classic first try).',
        },
        {
          kind: 'quiz',
          id: 'q-ml-land-3',
          question: 'A churn model uses "number of support calls in the 7 days *after* cancellation" as a feature. The flaw?',
          choices: [
            'Support calls are irrelevant',
            'That information will not exist at prediction time — target leakage',
            'The feature should be log-transformed',
            '7 days is too short',
          ],
          answer: 1,
          explain: 'Features must be available when the prediction is made. Leakage produces fake offline accuracy and dead production models.',
        },
      ],
    },
    {
      id: 'ml-traintest',
      title: 'Train/Test Splits & Data Leakage',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'The cardinal rule: evaluate on unseen data',
          md: `A model graded on the data it studied is a student grading their own exam. The discipline:

- **Training set** (~70–80%) — fit the model
- **Test set** (~20–30%) — touch ONCE at the end for the honest score
- **Validation set** (or cross-validation) — for tuning in between

\`\`\`python
from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42)
\`\`\`

**Leakage** — test information sneaking into training — is ML's most expensive bug:

- Scaling/imputing using statistics of the **full** dataset before splitting (fit the scaler on train only!)
- Duplicate rows landing in both sets
- **Time series**: random splits let the model "see the future" — always split by time (train on past, test on later period)
- Features derived from the target (the lesson-1 churn example)

If your model looks *too* good, your first hypothesis should be leakage — not genius.`,
        },
        {
          kind: 'exercise',
          id: 'ex-ml-tt-1',
          title: 'Time-aware split',
          lang: 'python',
          prompt: `\`events\` are (day, value) tuples. Write \`time_split(events, train_frac)\` that **sorts by day** and splits chronologically — no shuffling! Return \`(train, test)\`. With \`train_frac=0.75\`, the first 75% of days (after sorting) go to train.`,
          starter: `events = [(5, 110), (1, 95), (3, 102), (7, 130), (2, 98),
          (8, 135), (4, 107), (6, 121)]

def time_split(events, train_frac):
    pass

train, test = time_split(events, 0.75)
print(train)
print(test)`,
          solution: `events = [(5, 110), (1, 95), (3, 102), (7, 130), (2, 98),
          (8, 135), (4, 107), (6, 121)]

def time_split(events, train_frac):
    ordered = sorted(events, key=lambda e: e[0])
    cut = int(len(ordered) * train_frac)
    return ordered[:cut], ordered[cut:]

train, test = time_split(events, 0.75)
print(train)
print(test)`,
          tests: `assert train == [(1, 95), (2, 98), (3, 102), (4, 107), (5, 110), (6, 121)], f"train: {train}"
assert test == [(7, 130), (8, 135)], f"test: {test}"
assert max(d for d, _ in train) < min(d for d, _ in test), "future leaked into training!"
print("OK: chronological split, no time travel")`,
          hint: 'Sort by the day element (`key=lambda e: e[0]`), compute the cut index, slice.',
        },
        {
          kind: 'quiz',
          id: 'q-ml-tt-1',
          question: 'You standardize features using the mean/std of the FULL dataset, then split. Why is this leakage?',
          choices: [
            'Standardizing is always wrong',
            'The training data was scaled using statistics that include test rows — test info influenced training',
            'The test set becomes too small',
            'Means cannot be computed before splitting',
          ],
          answer: 1,
          explain: 'Fit preprocessing on train only, then apply to test — exactly what sklearn Pipelines automate.',
        },
        {
          kind: 'quiz',
          id: 'q-ml-tt-2',
          question: 'Your fraud model scores 99.7% AUC offline but flops in production. Most likely culprit?',
          choices: [
            'Not enough epochs',
            'Leakage — a feature that encodes the answer (e.g. chargeback flag set after fraud is confirmed)',
            'The test set was too large',
            'Python version mismatch',
          ],
          answer: 1,
          explain: 'Near-perfect offline scores on hard problems are a leakage alarm. Audit features for "known only after the outcome".',
        },
      ],
    },
    {
      id: 'ml-regmetrics',
      title: 'Regression Metrics from Scratch',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'How wrong is the model, in dollars?',
          md: `Implementing metrics by hand is a real screen question — and the only way to truly know them.

- **MAE** — mean absolute error: \`mean(|y − ŷ|)\`. In the target's units; robust to outliers. "We're off by $12 on average."
- **RMSE** — root mean squared error: \`sqrt(mean((y − ŷ)²))\`. Punishes big misses; RMSE ≥ MAE always. Big gap between them ⇒ a few huge errors.
- **R²** — 1 − SSE/SST: fraction of variance explained vs just predicting the mean. Can be **negative** (you're worse than the mean!).

\`\`\`python
sse = sum((y - p) ** 2 for y, p in zip(ys, preds))
sst = sum((y - mean_y) ** 2 for y in ys)
r2 = 1 - sse / sst
\`\`\`

Choose by cost shape: occasional disasters very costly → RMSE; all errors equal → MAE; explaining to stakeholders → MAE in dollars beats any abstract score.`,
        },
        {
          kind: 'exercise',
          id: 'ex-ml-reg-1',
          title: 'Implement MAE, RMSE, R²',
          lang: 'python',
          prompt: `Implement all three. \`actual\` and \`pred\` are aligned lists. Return floats from each function.`,
          starter: `actual = [250, 310, 480, 290, 520, 410]
pred   = [265, 300, 450, 310, 580, 395]

def mae(ys, ps):
    pass

def rmse(ys, ps):
    pass

def r2(ys, ps):
    pass

print(mae(actual, pred), rmse(actual, pred), r2(actual, pred))`,
          solution: `actual = [250, 310, 480, 290, 520, 410]
pred   = [265, 300, 450, 310, 580, 395]

def mae(ys, ps):
    return sum(abs(y - p) for y, p in zip(ys, ps)) / len(ys)

def rmse(ys, ps):
    return (sum((y - p) ** 2 for y, p in zip(ys, ps)) / len(ys)) ** 0.5

def r2(ys, ps):
    my = sum(ys) / len(ys)
    sse = sum((y - p) ** 2 for y, p in zip(ys, ps))
    sst = sum((y - my) ** 2 for y in ys)
    return 1 - sse / sst

print(mae(actual, pred), rmse(actual, pred), r2(actual, pred))`,
          tests: `assert abs(mae(actual, pred) - 25.0) < 1e-9, f"mae: {mae(actual, pred)}"
assert abs(rmse(actual, pred) - 30.1386) < 0.001, f"rmse: {rmse(actual, pred)}"
assert abs(r2(actual, pred) - 0.9097) < 0.001, f"r2: {r2(actual, pred)}"
assert rmse(actual, pred) >= mae(actual, pred), "RMSE must be >= MAE"
assert r2(actual, actual) == 1.0, "perfect predictions must give R2=1"
print("OK: regression metrics implemented")`,
          hint: 'zip(ys, ps) pairs actual with predicted. For R², compare model errors (SSE) to mean-baseline errors (SST).',
        },
        {
          kind: 'quiz',
          id: 'q-ml-reg-1',
          question: 'Model A: MAE 12, RMSE 13. Model B: MAE 12, RMSE 41. What does this tell you?',
          choices: [
            'The models are equivalent',
            'B makes a few catastrophic errors while A errs consistently small',
            'A is overfit',
            'B has better variance',
          ],
          answer: 1,
          explain: 'RMSE ≫ MAE means squared errors are dominated by a few huge misses. If disasters are costly, choose A.',
        },
        {
          kind: 'quiz',
          id: 'q-ml-reg-2',
          question: 'Your model\'s R² on test data is −0.2. This means…',
          choices: [
            'A bug — R² cannot be negative',
            'The model performs worse than just predicting the training mean for everything',
            'The correlation is negative but the model is fine',
            '20% of predictions are wrong',
          ],
          answer: 1,
          explain: 'R² < 0 is perfectly possible out-of-sample and means your model is worse than the dumbest baseline. Back to the drawing board.',
        },
      ],
    },
    {
      id: 'ml-clsmetrics',
      title: 'Classification Metrics & the Confusion Matrix',
      minutes: 16,
      blocks: [
        {
          kind: 'concept',
          title: 'Why accuracy lies',
          md: `Fraud is 0.5% of transactions. A model that says "never fraud" is **99.5% accurate** and 100% useless. Enter the confusion matrix:

| | Predicted + | Predicted − |
|---|---|---|
| **Actually +** | TP | FN |
| **Actually −** | FP | TN |

- **Precision** = TP / (TP + FP) — *of flagged items, how many were real?* (cost of false alarms)
- **Recall** = TP / (TP + FN) — *of real positives, how many did we catch?* (cost of misses)
- **F1** = harmonic mean = \`2·P·R / (P + R)\` — balance when you need one number.

They trade off via the **decision threshold**: lower it → catch more (recall ↑) but more false alarms (precision ↓).

Anchor with stories: **cancer screening** → optimize recall (a miss is catastrophic, a false alarm is a follow-up test). **Spam filter** → optimize precision (deleting a real email is worse than seeing spam).`,
        },
        {
          kind: 'exercise',
          id: 'ex-ml-cls-1',
          title: 'Confusion matrix from scratch',
          lang: 'python',
          prompt: `Given \`actual\` and \`pred\` (1 = positive), compute \`tp\`, \`fp\`, \`fn\`, \`tn\`, then \`precision\`, \`recall\` and \`f1\`.`,
          starter: `actual = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1]
pred   = [1, 0, 0, 1, 0, 1, 1, 0, 0, 0, 1, 1]

tp = fp = fn = tn = 0
# count the four cells

precision = # ...
recall = # ...
f1 = # ...

print(tp, fp, fn, tn)
print(precision, recall, f1)`,
          solution: `actual = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 1]
pred   = [1, 0, 0, 1, 0, 1, 1, 0, 0, 0, 1, 1]

tp = fp = fn = tn = 0
for a, p in zip(actual, pred):
    if a == 1 and p == 1: tp += 1
    elif a == 0 and p == 1: fp += 1
    elif a == 1 and p == 0: fn += 1
    else: tn += 1

precision = tp / (tp + fp)
recall = tp / (tp + fn)
f1 = 2 * precision * recall / (precision + recall)

print(tp, fp, fn, tn)
print(precision, recall, f1)`,
          tests: `assert (tp, fp, fn, tn) == (4, 2, 2, 4), f"cells: {(tp, fp, fn, tn)}"
assert abs(precision - 0.6667) < 0.001, f"precision: {precision}"
assert abs(recall - 0.6667) < 0.001, f"recall: {recall}"
assert abs(f1 - 0.6667) < 0.001, f"f1: {f1}"
print("OK: confusion matrix conquered")`,
          hint: 'Loop over zip(actual, pred) with four if-branches. Precision divides by predicted positives, recall by actual positives.',
        },
        {
          kind: 'quiz',
          id: 'q-ml-cls-1',
          question: 'For a cancer-screening model, which error is worse and what should you optimize?',
          choices: [
            'False positives — optimize precision',
            'False negatives — optimize recall',
            'Both equally — optimize accuracy',
            'Neither — optimize speed',
          ],
          answer: 1,
          explain: 'Missing a cancer (FN) can be fatal; a false alarm triggers more tests. Screening systems run recall-heavy thresholds.',
        },
        {
          kind: 'quiz',
          id: 'q-ml-cls-2',
          question: 'You lower a churn model\'s decision threshold from 0.5 to 0.3. What happens?',
          choices: [
            'Recall rises, precision usually falls',
            'Precision rises, recall falls',
            'Both rise',
            'Nothing — thresholds only matter in training',
          ],
          answer: 0,
          explain: 'More customers get flagged: you catch more true churners (recall ↑) but include more false alarms (precision ↓).',
        },
      ],
    },
    {
      id: 'ml-overfit',
      title: 'Overfitting, Bias–Variance & Cross-Validation',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'Memorizing vs learning',
          md: `**Overfitting**: the model memorizes noise — great on training data, bad on new data. **Underfitting**: too simple to capture the signal — bad everywhere.

The diagnostic is the gap:

| Train score | Test score | Diagnosis |
|---|---|---|
| 99% | 71% | Overfitting (high variance) |
| 74% | 73% | Possibly underfitting (high bias) — try more capacity/features |
| 92% | 90% | Healthy |

Remedies for overfitting: more data, simpler model, **regularization** (L1/Lasso, L2/Ridge — penalties on large weights), early stopping, dropout (neural nets), feature pruning.

**k-fold cross-validation**: split train data into k folds; train on k−1, validate on the held-out fold; rotate; average. More reliable than one validation split, and the standard for model selection on small/medium data. The test set still stays untouched until the very end.`,
        },
        {
          kind: 'exercise',
          id: 'ex-ml-of-1',
          title: 'Build k-fold splits',
          lang: 'python',
          prompt: `Write \`kfold_indices(n, k)\` returning a list of k \`(train_idx, val_idx)\` tuples of index lists. Distribute remainders so fold sizes differ by at most 1 (first folds get the extra). E.g. n=10, k=3 → val folds of size 4, 3, 3.`,
          starter: `def kfold_indices(n, k):
    folds = []
    # 1) compute each fold's val size (n // k, +1 for the first n % k folds)
    # 2) for each fold: val = that slice, train = everything else
    return folds

for tr, va in kfold_indices(10, 3):
    print("val:", va)`,
          solution: `def kfold_indices(n, k):
    folds = []
    start = 0
    for i in range(k):
        size = n // k + (1 if i < n % k else 0)
        val = list(range(start, start + size))
        train = [j for j in range(n) if j < start or j >= start + size]
        folds.append((train, val))
        start += size
    return folds

for tr, va in kfold_indices(10, 3):
    print("val:", va)`,
          tests: `folds = kfold_indices(10, 3)
assert len(folds) == 3
assert folds[0][1] == [0, 1, 2, 3] and folds[1][1] == [4, 5, 6] and folds[2][1] == [7, 8, 9]
for tr, va in folds:
    assert sorted(tr + va) == list(range(10)), "train+val must cover everything exactly once"
    assert not set(tr) & set(va), "train and val must not overlap"
all_val = [i for _, va in folds for i in va]
assert sorted(all_val) == list(range(10)), "each index validates exactly once"
print("OK: k-fold machinery built by hand")`,
          hint: 'Walk a `start` pointer through the indices; fold size is `n//k` plus 1 while `i < n % k`.',
        },
        {
          kind: 'quiz',
          id: 'q-ml-of-1',
          question: 'Train accuracy 98%, validation accuracy 72%. Which action is LEAST likely to help?',
          choices: [
            'Adding regularization',
            'Getting more training data',
            'Increasing model complexity',
            'Removing noisy features',
          ],
          answer: 2,
          explain: 'A big train/val gap = overfitting. More capacity makes memorization easier — the opposite of the cure.',
        },
        {
          kind: 'quiz',
          id: 'q-ml-of-2',
          question: 'Why is cross-validation preferred over a single validation split for model selection on a 2,000-row dataset?',
          choices: [
            'It is faster',
            'One small split gives a noisy estimate; averaging k rotations uses all data and stabilizes the score',
            'It eliminates overfitting entirely',
            'sklearn requires it',
          ],
          answer: 1,
          explain: 'On small data, a lucky/unlucky single split can flip your model choice. CV averages away that luck.',
        },
      ],
    },
    {
      id: 'ml-models',
      title: 'The Model Zoo (and kNN from Scratch)',
      minutes: 18,
      blocks: [
        {
          kind: 'concept',
          title: 'Which model, when',
          md: `The working data scientist's menu:

- **Linear / logistic regression** — fast, interpretable, the baseline you must beat. Logistic outputs probabilities for classification.
- **Decision trees** — human-readable if/else splits; overfit alone.
- **Random forest** — many trees on bootstrapped samples, averaged (*bagging*). Robust default for tabular data.
- **Gradient boosting (XGBoost / LightGBM)** — trees built sequentially, each fixing the last's errors. **Wins most tabular competitions and powers most production tabular ML.**
- **k-Nearest Neighbors** — predict from the k most similar examples. No training; needs feature scaling; slow at prediction.
- **Neural networks** — kings of images, text, audio; usually overkill for small tabular data.
- **k-means** — the go-to clustering start.

Interview one-liners: bagging reduces **variance**, boosting reduces **bias**; start simple and benchmark — "I'd fit logistic regression first" is a senior answer, not a junior one.`,
        },
        {
          kind: 'exercise',
          id: 'ex-ml-mod-1',
          title: 'kNN classifier from scratch',
          lang: 'python',
          prompt: `Implement \`knn_predict(train, point, k)\`:
- \`train\` = list of \`(x, y, label)\`
- Euclidean distance: \`((x1-x2)**2 + (y1-y2)**2) ** 0.5\`
- Find the \`k\` nearest training points, return the **majority label**.

Predict the label of point \`(4.8, 3.1)\` with k=3 into \`result\`.`,
          starter: `train = [
    (1.0, 1.2, "A"), (1.5, 0.9, "A"), (1.2, 1.8, "A"), (2.0, 1.5, "A"),
    (5.0, 3.0, "B"), (5.5, 3.5, "B"), (4.6, 2.8, "B"), (6.0, 3.2, "B"),
]

def knn_predict(train, point, k):
    pass

result = knn_predict(train, (4.8, 3.1), 3)
print(result)`,
          solution: `train = [
    (1.0, 1.2, "A"), (1.5, 0.9, "A"), (1.2, 1.8, "A"), (2.0, 1.5, "A"),
    (5.0, 3.0, "B"), (5.5, 3.5, "B"), (4.6, 2.8, "B"), (6.0, 3.2, "B"),
]

def knn_predict(train, point, k):
    px, py = point
    by_dist = sorted(train, key=lambda t: ((t[0]-px)**2 + (t[1]-py)**2) ** 0.5)
    votes = {}
    for _, _, label in by_dist[:k]:
        votes[label] = votes.get(label, 0) + 1
    return max(votes, key=votes.get)

result = knn_predict(train, (4.8, 3.1), 3)
print(result)`,
          tests: `assert result == "B", f"result is {result}"
assert knn_predict(train, (1.3, 1.3), 3) == "A"
assert knn_predict(train, (3.0, 2.0), 7) == "A", "with k=7 the A cluster outvotes"
print("OK: you built a working classifier from scratch")`,
          hint: 'Sort the training points by distance to the query, slice the first k, count labels with a dict, return the max by votes.',
        },
        {
          kind: 'quiz',
          id: 'q-ml-mod-1',
          question: 'For a 50k-row tabular churn problem, the strongest *first serious model* by industry consensus is…',
          choices: [
            'A deep neural network',
            'Gradient-boosted trees (XGBoost/LightGBM), after a logistic-regression baseline',
            'k-means',
            'A single decision tree',
          ],
          answer: 1,
          explain: 'GBMs dominate medium tabular data. The logistic baseline first tells you how much the fancy model actually adds.',
        },
        {
          kind: 'quiz',
          id: 'q-ml-mod-2',
          question: 'Random forests improve on single decision trees primarily by…',
          choices: [
            'training faster',
            'averaging many decorrelated trees to cut variance (bagging)',
            'using gradient descent',
            'requiring no hyperparameters',
          ],
          answer: 1,
          explain: 'Each tree overfits differently on its bootstrap sample; averaging cancels the noise. That is bagging in one sentence.',
        },
        {
          kind: 'quiz',
          id: 'q-ml-mod-3',
          question: 'kNN performs terribly when one feature is "income in dollars" and another is "age in years". Why?',
          choices: [
            'kNN cannot handle two features',
            'Distance is dominated by the large-scale feature — features must be scaled first',
            'Age is categorical',
            'Income is always noisy',
          ],
          answer: 1,
          explain: 'A $10,000 income gap dwarfs a 40-year age gap in raw Euclidean distance. Standardize features for any distance-based model.',
        },
      ],
    },
  ],
}

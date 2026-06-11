# Runs each new exercise's reference solution + grading tests in an isolated
# namespace — exactly how the app grades — so bad expected values never ship.
SECTIONS = []


def section(name):
    def reg(fn):
        SECTIONS.append((name, fn))
        return fn
    return reg


@section("ex-py-json-1")
def _():
    import json
    raw = '{"users": [{"id": 1, "name": "Ava", "orders": [{"total": 120.5}, {"total": 89.0}]}, {"id": 2, "name": "Liam", "orders": []}, {"id": 3, "name": "Sofia", "orders": [{"total": 230.0}]}]}'
    data = json.loads(raw)
    n_users = len(data["users"])
    revenue = sum(o["total"] for u in data["users"] for o in u["orders"])
    spend = {u["name"]: sum(o["total"] for o in u["orders"]) for u in data["users"]}
    biggest_spender = max(spend, key=spend.get)
    assert n_users == 3
    assert abs(revenue - 439.5) < 1e-9
    assert biggest_spender == "Sofia"


@section("ex-py-dates-1")
def _():
    from datetime import date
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
    assert longest == 4, f"longest is {longest}"


@section("ex-dw-rs-1")
def _():
    import pandas as pd
    sales = pd.DataFrame({
        "month": ["Jan", "Jan", "Feb", "Feb", "Jan"],
        "region": ["east", "west", "east", "west", "east"],
        "sales": [100, 150, 120, 130, 50],
    })
    wide = sales.pivot_table(index="month", columns="region", values="sales", aggfunc="sum")
    jan_east = wide.loc["Jan", "east"]
    feb_west = wide.loc["Feb", "west"]
    assert wide.shape == (2, 2)
    assert jan_east == 150, f"jan_east {jan_east}"
    assert feb_west == 130
    assert wide.loc["Feb", "east"] == 120


@section("ex-dw-ts-1")
def _():
    import pandas as pd
    ts = pd.Series(
        [10, 12, 11, 15, 14, 16, 18, 17, 20, 22],
        index=pd.date_range("2024-01-01", periods=10, freq="D"),
    )
    weekly = ts.resample("W").sum()
    roll_last = ts.rolling(3).mean().iloc[-1]
    assert len(weekly) == 2, f"{len(weekly)} buckets"
    assert weekly.iloc[0] == 96, f"week1 {weekly.iloc[0]}"
    assert weekly.iloc[1] == 59
    assert abs(roll_last - 19.666667) < 0.001


@section("ex-st-bs-1")
def _():
    import random, statistics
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
    lo, hi = ci_median
    assert lo < hi
    assert min(latencies) <= lo and hi <= max(latencies)
    assert lo <= statistics.median(latencies) <= hi
    assert hi < 230, f"hi is {hi}"
    mean_lo, mean_hi = bootstrap_ci(latencies, statistics.mean)
    assert mean_hi > hi, f"mean_hi {mean_hi} vs median hi {hi}"


@section("ex-st-pw-1")
def _():
    import math

    def sample_size(p, mde):
        return round(16 * p * (1 - p) / mde ** 2)

    def days_needed(p, mde, daily_users):
        return math.ceil(2 * sample_size(p, mde) / daily_users)

    days = days_needed(0.05, 0.01, 4000)
    assert sample_size(0.05, 0.01) == 7600, sample_size(0.05, 0.01)
    assert sample_size(0.5, 0.05) == 1600
    assert sample_size(0.1, 0.02) == 3600
    assert days == 4, days


@section("ex-ml-gd-1")
def _():
    xs = [0, 1, 2, 3, 4]
    ys = [1, 3, 5, 7, 9]

    def gd_fit(xs, ys, lr=0.05, steps=2000):
        a, b = 0.0, 0.0
        n = len(xs)
        for _ in range(steps):
            errs = [y - (a + b * x) for x, y in zip(xs, ys)]
            a += lr * 2 * sum(errs) / n
            b += lr * 2 * sum(e * x for e, x in zip(errs, xs)) / n
        return a, b

    a, b = gd_fit(xs, ys)
    assert abs(a - 1) < 0.05, f"a={a}"
    assert abs(b - 2) < 0.02, f"b={b}"
    a2, b2 = gd_fit([0, 1, 2], [5, 5, 5])
    assert abs(a2 - 5) < 0.1 and abs(b2) < 0.05, f"a2={a2} b2={b2}"


@section("ex-ml-km-1")
def _():
    points = [1, 2, 3, 10, 11, 12]

    def kmeans2(points, c0, c1, iters=10):
        for _ in range(iters):
            g0 = [p for p in points if abs(p - c0) <= abs(p - c1)]
            g1 = [p for p in points if abs(p - c0) > abs(p - c1)]
            if g0:
                c0 = sum(g0) / len(g0)
            if g1:
                c1 = sum(g1) / len(g1)
        return c0, c1

    assert kmeans2(points, 2.0, 10.0) == (2.0, 11.0), kmeans2(points, 2.0, 10.0)
    assert kmeans2(points, 1.0, 3.0) == (2.0, 11.0), kmeans2(points, 1.0, 3.0)
    assert kmeans2([5, 5, 5, 5], 0.0, 10.0)[0] == 5.0


@section("ex-iv-st-1")
def _():
    def expected_value(outcomes, probs):
        return sum(x * p for x, p in zip(outcomes, probs))

    def variance(outcomes, probs):
        ev = expected_value(outcomes, probs)
        ev2 = sum(x * x * p for x, p in zip(outcomes, probs))
        return ev2 - ev ** 2

    die = [1, 2, 3, 4, 5, 6]
    fair = [1 / 6] * 6
    profit = expected_value(die, fair) - 4
    assert abs(expected_value(die, fair) - 3.5) < 1e-9
    assert abs(variance(die, fair) - 35 / 12) < 1e-9
    assert abs(profit - (-0.5)) < 1e-9
    assert abs(expected_value([0, 100], [0.9, 0.1]) - 10) < 1e-9


failed = 0
for name, fn in SECTIONS:
    try:
        fn()
        print(f"PASS  {name}")
    except AssertionError as e:
        failed += 1
        print(f"FAIL  {name}: {e}")
print(f"\n{len(SECTIONS) - failed}/{len(SECTIONS)} passed")
raise SystemExit(1 if failed else 0)

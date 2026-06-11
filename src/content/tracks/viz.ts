import type { Track } from '../../lib/types'

export const vizTrack: Track = {
  id: 'data-viz',
  title: 'Data Visualization',
  tagline: 'Charts that persuade. The skill stakeholders actually see.',
  icon: '📊',
  color: '#fb7185',
  level: 'Intermediate',
  lessons: [
    {
      id: 'viz-choose',
      title: 'Choosing the Right Chart',
      minutes: 12,
      blocks: [
        {
          kind: 'concept',
          title: 'Match the chart to the question',
          md: `Every chart answers a question type. Memorize this mapping — it's asked in interviews and used daily:

| Question | Chart |
|---|---|
| Comparison across categories | **Bar chart** (horizontal if labels are long) |
| Trend over time | **Line chart** |
| Distribution of one variable | **Histogram** / box plot |
| Relationship between two variables | **Scatter plot** |
| Part-of-whole (few parts) | Stacked bar — pie only with ≤ 3 slices |
| Magnitude across geography | Map (choropleth) |

Hard-won rules:

- **Bar charts must start at zero** — truncated axes exaggerate differences (classic chart crime).
- Line charts may zoom the axis (you're showing change, not magnitude) — but label it.
- Pie charts: humans are bad at comparing angles. 5+ slices → use a bar.
- 3D effects, dual axes and rainbow color scales destroy trust. Boring and readable beats flashy and confusing.`,
        },
        {
          kind: 'quiz',
          id: 'q-viz-ch-1',
          question: 'You need to show how 12 product categories compare on revenue. Best chart?',
          choices: ['Pie chart', 'Horizontal bar chart, sorted by revenue', 'Line chart', 'Scatter plot'],
          answer: 1,
          explain: 'Many categories with long labels → horizontal bars, sorted so the ranking is instantly readable.',
        },
        {
          kind: 'quiz',
          id: 'q-viz-ch-2',
          question: 'A bar chart of "support tickets by team" has its y-axis starting at 480 instead of 0. The problem?',
          choices: [
            'Nothing, it saves space',
            'Bars encode value by length, so truncation visually exaggerates the differences',
            'It should start at 500 for round numbers',
            'Bar charts cannot show counts',
          ],
          answer: 1,
          explain: 'A bar twice as long reads as twice the value. Truncated baselines break that contract — the most common misleading-chart pattern.',
        },
        {
          kind: 'quiz',
          id: 'q-viz-ch-3',
          question: 'To check whether ad spend and revenue move together across 200 campaigns, plot a…',
          choices: ['histogram', 'scatter plot', 'stacked area chart', 'pie chart'],
          answer: 1,
          explain: 'Two continuous variables, looking for a relationship = scatter plot (add a trend line for the story).',
        },
      ],
    },
    {
      id: 'viz-matplotlib',
      title: 'Matplotlib in Practice',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'The grammar of Python charts',
          md: `Matplotlib renders to a screen normally; in this app we compute the chart's **data** and verify it (the skill that matters), while the syntax below is what you'd run in a notebook:

\`\`\`python
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(8, 4))
ax.bar(categories, revenues, color="steelblue")
ax.set_title("Revenue by category")
ax.set_xlabel("Category")
ax.set_ylabel("Revenue ($)")
plt.show()
\`\`\`

The pattern is always: prepare data → create figure/axes → plot → label → show/save. \`ax.plot\` (line), \`ax.bar\`, \`ax.hist(values, bins=20)\`, \`ax.scatter(x, y)\` cover 90% of work. \`fig.savefig("chart.png", dpi=150)\` exports for reports.

The *data preparation* before plotting — aggregating, sorting, binning — is where analysts earn their keep. A histogram is just \`counts per bin\`; let's build one by hand so you truly own it.`,
        },
        {
          kind: 'exercise',
          id: 'ex-viz-mpl-1',
          title: 'Build a histogram by hand',
          lang: 'python',
          prompt: `Implement \`histogram(values, n_bins)\` returning a list of counts:
- bin width = (max − min) / n_bins
- bin i covers \`[min + i*width, min + (i+1)*width)\` — except the **last bin includes the max**.

Compute \`counts\` for the session durations with 4 bins.`,
          starter: `durations = [2, 5, 7, 8, 11, 12, 13, 14, 15, 18, 21, 25, 28, 30]

def histogram(values, n_bins):
    pass

counts = histogram(durations, 4)
print(counts)  # bars of your histogram`,
          solution: `durations = [2, 5, 7, 8, 11, 12, 13, 14, 15, 18, 21, 25, 28, 30]

def histogram(values, n_bins):
    lo, hi = min(values), max(values)
    width = (hi - lo) / n_bins
    counts = [0] * n_bins
    for v in values:
        i = int((v - lo) / width)
        if i == n_bins:  # the max value belongs to the last bin
            i = n_bins - 1
        counts[i] += 1
    return counts

counts = histogram(durations, 4)
print(counts)`,
          tests: `assert counts == [4, 5, 2, 3], f"counts is {counts}"
assert sum(counts) == len(durations), "every value must land in a bin"
assert histogram([0, 1, 2, 3, 4], 5) == [1, 1, 1, 1, 1]
print("OK: you understand histograms at the metal")`,
          hint: 'Bin index = `int((v - lo) / width)`; clamp the max value into the last bin.',
        },
        {
          kind: 'quiz',
          id: 'q-viz-mpl-1',
          question: 'Your histogram looks like a single giant bar with a long invisible tail. The standard fix?',
          choices: [
            'Use fewer bins',
            'Use a log scale on the x-axis (or log-transform the data)',
            'Switch to a pie chart',
            'Delete the outliers',
          ],
          answer: 1,
          explain: 'Heavy-tailed data (revenue, latency) becomes readable in log space. Deleting data to fix a chart is how scandals start.',
        },
        {
          kind: 'quiz',
          id: 'q-viz-mpl-2',
          question: 'In matplotlib, `fig` and `ax` are…',
          choices: [
            'two names for the same object',
            'the whole canvas (fig) and one plotting area inside it (ax)',
            'the x-axis and y-axis',
            'deprecated aliases',
          ],
          answer: 1,
          explain: 'One figure can hold many axes (subplots). The fig/ax API is the professional style over plt.plot global state.',
        },
      ],
    },
    {
      id: 'viz-story',
      title: 'Dashboards & Data Storytelling',
      minutes: 12,
      blocks: [
        {
          kind: 'concept',
          title: 'From chart to decision',
          md: `Nobody pays for charts; they pay for **decisions**. Storytelling structure for any analysis readout:

1. **Lead with the answer**: "Churn is concentrated in month-1 users on the free plan."
2. **Show the evidence**: 2–3 charts max, each making exactly one point.
3. **Recommend an action**: "Target onboarding emails at day 3; projected save: $40k/yr."

Dashboard craft (Tableau, Power BI, Looker, Metabase — concepts transfer):

- Top-left gets seen first: put the single most important KPI there.
- Five-second test: can a stranger state the main message in 5 seconds?
- Every number needs a comparison — vs target, vs last period, vs cohort. "Revenue: $1.2M" means nothing; "+18% vs Q3" means everything.
- Annotate anomalies on the chart itself ("Black Friday spike") — don't make readers guess.

**Declutter ruthlessly**: drop gridlines, borders, legends-when-one-series, redundant decimals. Ink should carry information (Tufte's data-ink ratio).`,
        },
        {
          kind: 'quiz',
          id: 'q-viz-st-1',
          question: 'The best first slide of an analysis readout for executives is…',
          choices: [
            'Your methodology and data sources',
            'The main finding and recommended action',
            'A table of all the data',
            'Team introductions',
          ],
          answer: 1,
          explain: 'Bottom Line Up Front (BLUF). Executives decide in the first minute whether to keep listening; methodology goes in the appendix.',
        },
        {
          kind: 'quiz',
          id: 'q-viz-st-2',
          question: 'A KPI card reads "Active users: 48,213". What single addition makes it 10× more useful?',
          choices: [
            'More decimal places',
            'A comparison: vs last month, vs target, or a sparkline trend',
            'A company logo',
            'Animated counting effect',
          ],
          answer: 1,
          explain: 'Numbers only become information with context. Is 48,213 good? Up or down? Every KPI needs a reference point.',
        },
        {
          kind: 'quiz',
          id: 'q-viz-st-3',
          question: 'You have one chart with 6 lines, 3 colors repeated, and a legend the reader must cross-reference. Better approach?',
          choices: [
            'Add more colors',
            'Small multiples — six mini-charts with one line each — or highlight one line and grey the rest',
            'Use 3D to separate the lines',
            'Make the legend bigger',
          ],
          answer: 1,
          explain: 'Spaghetti charts hide stories. Small multiples or focus+context (one bold line, others muted) keep the comparison readable.',
        },
      ],
    },
    {
      id: 'viz-capstone',
      title: 'Capstone: Prep Data for a KPI Dashboard',
      minutes: 14,
      blocks: [
        {
          kind: 'concept',
          title: 'The analyst behind every dashboard',
          md: `A dashboard is only as good as the table feeding it. Your task: transform raw daily events into the exact structure a "Weekly KPI" dashboard needs — the *last-mile data shaping* that fills an analyst's week.

Target shape per week: total revenue, order count, average order value, and **week-over-week revenue growth %** — the four numbers every commerce dashboard opens with.`,
        },
        {
          kind: 'exercise',
          id: 'ex-viz-cap-1',
          title: 'Weekly KPI table',
          lang: 'python',
          prompt: `\`daily\` maps ISO week → list of order amounts. Build \`kpis\`: a list of dicts (in week order) with keys \`week\`, \`revenue\`, \`orders\`, \`aov\` (revenue/orders), and \`wow_growth\` — % revenue growth vs the previous week (\`None\` for the first week). Round revenue, aov and wow_growth to 2 decimals.`,
          starter: `daily = {
    "2024-W01": [120.0, 89.5, 230.0, 45.25],
    "2024-W02": [310.0, 95.0, 178.5],
    "2024-W03": [410.0, 220.0, 99.99, 305.01, 88.0],
}

kpis = []
# build the table

for row in kpis:
    print(row)`,
          solution: `daily = {
    "2024-W01": [120.0, 89.5, 230.0, 45.25],
    "2024-W02": [310.0, 95.0, 178.5],
    "2024-W03": [410.0, 220.0, 99.99, 305.01, 88.0],
}

kpis = []
prev = None
for week, amounts in daily.items():
    revenue = sum(amounts)
    orders = len(amounts)
    aov = revenue / orders
    growth = None if prev is None else round((revenue - prev) / prev * 100, 2)
    kpis.append({
        "week": week,
        "revenue": round(revenue, 2),
        "orders": orders,
        "aov": round(aov, 2),
        "wow_growth": growth,
    })
    prev = revenue

for row in kpis:
    print(row)`,
          tests: `assert len(kpis) == 3
assert kpis[0]["revenue"] == 484.75 and kpis[0]["wow_growth"] is None
assert kpis[1]["revenue"] == 583.5 and abs(kpis[1]["wow_growth"] - 20.37) < 0.01
assert kpis[2]["orders"] == 5 and abs(kpis[2]["aov"] - 224.6) < 0.01
assert abs(kpis[2]["wow_growth"] - 92.46) < 0.01
print("OK: dashboard-ready KPI table")`,
          hint: 'Track `prev` revenue across the loop. Growth = `(revenue - prev) / prev * 100`. Dicts preserve insertion order in Python 3.7+.',
        },
        {
          kind: 'quiz',
          id: 'q-viz-cap-1',
          question: 'Week 3 revenue grew 92% — mostly because week 2 was unusually weak. How should the dashboard handle this?',
          choices: [
            'Celebrate the 92%',
            'Show the trend line alongside the % so readers see the base effect, and/or add a 4-week rolling average',
            'Hide week 2',
            'Switch to daily granularity only',
          ],
          answer: 1,
          explain: 'Percentages off small bases mislead. Pairing growth rates with absolute trends (or smoothing) is honest dashboard design.',
        },
      ],
    },
    {
      id: 'viz-color',
      title: 'Color: The Most Misused Channel',
      minutes: 13,
      blocks: [
        {
          kind: 'concept',
          title: 'Color is data — treat it like data',
          md: `Three palette types, three jobs. Mixing them up is the most common dashboard mistake after truncated axes:

- **Categorical** — distinct hues for distinct groups (regions, products). Max ~6–8 before it's noise.
- **Sequential** — one hue, light → dark, for ordered magnitude (low → high sales). Choropleth maps live here.
- **Diverging** — two hues meeting at a meaningful midpoint (loss ↔ profit, below ↔ above target). The midpoint must mean something!

Hard rules:

1. **~1 in 12 men is red-green colorblind.** Never encode meaning in red vs green alone — pair color with position, shape or labels. Use colorblind-safe palettes (Okabe-Ito, viridis).
2. **Rainbow palettes lie**: perceived brightness jumps unevenly, inventing false boundaries in smooth data (the reason "jet" was banished from matplotlib).
3. **Grey is your best color.** Grey everything, then one saturated color on the thing that matters — the highlight pattern from the storytelling lesson.
4. Red means "bad/down" in Western business charts and "up" in East Asian stock markets. Know your audience.`,
        },
        {
          kind: 'quiz',
          id: 'q-viz-col-1',
          question: 'A map of unemployment rate (0–15%) by county needs which palette type?',
          choices: [
            'Categorical — one color per county',
            'Sequential — light to dark in one hue',
            'Diverging — red to green',
            'Rainbow — maximum differentiation',
          ],
          answer: 1,
          explain:
            'One ordered magnitude → sequential. Diverging would need a meaningful midpoint; rainbow invents fake structure.',
        },
        {
          kind: 'quiz',
          id: 'q-viz-col-2',
          question: 'Your dashboard marks "good" metrics green and "bad" metrics red, with no other cue. The problem?',
          choices: [
            'Red and green clash aesthetically',
            'Roughly 8% of male viewers cannot distinguish them — encode with an icon, label or position as well',
            'Green is reserved for finance',
            'Nothing, this is the standard',
          ],
          answer: 1,
          explain:
            'Deuteranopia makes red/green-only encoding unreadable. ▲/▼ icons or explicit labels cost nothing and fix it.',
        },
        {
          kind: 'quiz',
          id: 'q-viz-col-3',
          question: 'Showing each region\'s deviation from the sales TARGET (some above, some below) calls for…',
          choices: [
            'Sequential palette centered on zero',
            'A diverging palette with the midpoint at the target',
            'Categorical palette',
            'A single color at varying opacity',
          ],
          answer: 1,
          explain:
            'Two directions from a meaningful middle = diverging. The midpoint at target makes over/under instantly visible.',
        },
        {
          kind: 'quiz',
          id: 'q-viz-col-4',
          question: 'Why was the "jet" rainbow colormap removed as the matplotlib default?',
          choices: [
            'Licensing issues',
            'Its uneven perceived brightness creates artificial bands and hides real gradients; viridis is perceptually uniform',
            'It rendered slowly',
            'Users found it ugly',
          ],
          answer: 1,
          explain:
            'Perceptual uniformity means equal data steps look like equal color steps — the property jet lacks and viridis was designed for.',
        },
      ],
    },
  ],
}

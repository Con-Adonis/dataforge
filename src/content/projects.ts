import type { Project } from '../lib/types'

export const PROJECTS: Project[] = [
  {
    id: 'pj-sales-dashboard',
    shipSteps: [
      'Publish the repo to GitHub with the README and pinned screenshots',
      'Deploy the dashboard live on Streamlit Community Cloud (free)',
      'Verify the live link in an incognito window, then add it to your resume and LinkedIn featured section',
    ],
    guides: ['git-github', 'streamlit-cloud'],
    title: 'E-commerce Sales Dashboard',
    difficulty: 'Starter',
    domain: 'Business Analytics',
    skills: ['SQL', 'Python', 'pandas', 'Dashboarding'],
    xp: 310,
    brief: `Build the dashboard every retail company runs on: revenue, orders, AOV, top products and regional breakdowns, with month-over-month trends.

You'll take a raw transactions dataset from CSV to an interactive dashboard a manager could use Monday morning. This is the single most common "show me you can do the job" portfolio piece for analyst roles.`,
    datasets: [
      { name: 'Olist Brazilian E-commerce (Kaggle)', url: 'https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce' },
      { name: 'Superstore Sales (Kaggle)', url: 'https://www.kaggle.com/datasets/vivek468/superstore-dataset-final' },
    ],
    steps: [
      'Load the data with pandas; run the first-contact checklist (`shape`, `info()`, `isna().sum()`, `describe()`) and write down 5 data-quality issues you find',
      'Clean: fix dtypes (dates!), handle missing values with stated rules, deduplicate orders',
      'Build core KPI tables: monthly revenue, orders, AOV, and MoM growth %',
      'Compute top 10 products and revenue by region/category with groupby',
      'Create 4–6 charts (matplotlib/plotly): revenue trend, category bars, regional map or bars, AOV trend',
      'Assemble into a dashboard — Streamlit app or a polished notebook with a summary section',
      'Write a README: business questions, 3 key findings with numbers, screenshots, and how to run it',
      'Publish to GitHub and (free) Streamlit Community Cloud; link it on your resume',
    ],
    impress: [
      'A "Data Quality Notes" section — listing the dirty data you found and your handling rules reads as real-world experience',
      'MoM growth with a rolling average, not just raw monthly bars',
      'One genuinely surprising insight called out in the README (e.g. "8% of products drive 62% of revenue")',
      'A live, clickable deployment link — most candidates only have notebooks',
    ],
    resumeBullets: [
      'Built an end-to-end sales analytics dashboard (Python, pandas, Streamlit) over 100k+ orders, surfacing category and regional trends used to identify the top revenue drivers',
      'Automated KPI computation (revenue, AOV, MoM growth) with documented data-cleaning rules covering 6 data-quality issue types',
    ],
  },
  {
    id: 'pj-ab-test',
    shipSteps: [
      'Publish the repo (notebook + decision memo) to GitHub',
      'Publish the decision memo as a readable web page via GitHub Pages (or a rendered PDF linked from the README)',
      'Verify all links in incognito; add the memo link to your portfolio',
    ],
    guides: ['git-github', 'github-pages'],
    title: 'A/B Test Analysis, End to End',
    difficulty: 'Intermediate',
    domain: 'Experimentation / Statistics',
    skills: ['Statistics', 'Python', 'Hypothesis testing', 'Communication'],
    xp: 310,
    brief: `Analyze a real experiment dataset: did the variant move the metric, is the result trustworthy, and what should the business do?

Experimentation skill is the sharpest dividing line between junior and mid-level data scientists — this project proves you have it.`,
    datasets: [
      { name: 'Cookie Cats Mobile Game A/B Test (Kaggle)', url: 'https://www.kaggle.com/datasets/yufengsui/mobile-games-ab-testing' },
      { name: 'Marketing A/B Testing (Kaggle)', url: 'https://www.kaggle.com/datasets/faviovaz/marketing-ab-testing' },
    ],
    steps: [
      'Define the hypothesis, primary metric and guardrail metrics BEFORE looking at outcomes (write them down)',
      'Run sanity checks: sample ratio mismatch (chi-square on group sizes), pre-experiment balance, bot/outlier handling',
      'Compute the lift and run the significance test (two-proportion z-test; bootstrap as a robustness check)',
      'Build the confidence interval for the lift and translate it to business terms ("between +0.4% and +2.1% retention")',
      'Segment the effect (platform, user tenure) and check the guardrail metrics',
      'Write the decision memo: ship / don\'t ship / extend, with the statistical reasoning in plain English',
      'Publish notebook + memo on GitHub with a README stating methodology and limitations',
    ],
    impress: [
      'A sample-ratio-mismatch check — almost no junior candidates do this; every experimentation team does',
      'Bootstrap CI agreeing with the parametric test (shows you can verify assumptions)',
      'An explicit "what I would NOT conclude" section — overclaiming is the #1 reviewer red flag',
      'The decision memo written for a PM, not a statistician',
    ],
    resumeBullets: [
      'Analyzed a 90k-user mobile A/B test (two-proportion z-test, bootstrap CIs), including sample-ratio-mismatch and guardrail checks; delivered a ship/no-ship memo',
      'Quantified retention impact with confidence intervals and segment-level analysis, communicating statistical limitations to non-technical stakeholders',
    ],
  },
  {
    id: 'pj-churn-model',
    shipSteps: [
      'Publish the repo to GitHub with the leakage audit and lift charts in the README',
      'Deploy an interactive scoring demo (enter customer attributes → churn risk) on Hugging Face Spaces or Streamlit Cloud',
      'Verify the demo cold-loads for a stranger; link it from README, resume and LinkedIn',
    ],
    guides: ['git-github', 'hf-spaces', 'streamlit-cloud'],
    title: 'Customer Churn Prediction Model',
    difficulty: 'Intermediate',
    domain: 'Machine Learning',
    skills: ['scikit-learn', 'Feature engineering', 'Model evaluation', 'Python'],
    xp: 330,
    brief: `Predict which customers will churn and — the part that gets you hired — turn the model into a business action plan with a measurable dollar impact.

A churn model touches everything: framing, leakage discipline, imbalanced classes, metric choice, and stakeholder translation.`,
    datasets: [
      { name: 'Telco Customer Churn (Kaggle)', url: 'https://www.kaggle.com/datasets/blastchar/telco-customer-churn' },
      { name: 'Bank Customer Churn (Kaggle)', url: 'https://www.kaggle.com/datasets/radheshyamkollipara/bank-customer-churn' },
    ],
    steps: [
      'Frame it: define the churn label and prediction window; audit every feature for "known at prediction time" (leakage check)',
      'EDA: churn rate by segment, feature distributions, correlations — 5 charts max, each with a takeaway',
      'Build a leakage-safe pipeline: train/test split, then preprocessing fit on train only (sklearn Pipeline)',
      'Baseline first: logistic regression; then random forest / gradient boosting; compare honestly',
      'Evaluate properly for imbalance: precision-recall curve, choose a threshold from a cost model (cost of outreach vs value of a save)',
      'Explain the model: feature importances or SHAP, in plain English ("month-to-month contracts churn 3×")',
      'Estimate business impact: "targeting the top decile catches X% of churners ≈ $Y/yr retained"',
      'README + notebook + a saved-model demo script on GitHub',
    ],
    impress: [
      'A cost-based threshold instead of the default 0.5 — this is the difference between knowing sklearn and knowing ML',
      'Leakage audit documented feature-by-feature',
      'Lift/gains chart framed for the retention team ("call these 500 customers first")',
      'Honest limitations section (correlation vs causation of "churn drivers")',
    ],
    resumeBullets: [
      'Built a churn prediction pipeline (Python, scikit-learn, gradient boosting) with leakage-safe preprocessing; achieved 0.84 AUC and selected the operating threshold via a cost model',
      'Translated model output into a retention play: top-decile targeting projected to retain ~$120k/yr, presented with lift charts and SHAP-based driver analysis',
    ],
  },
  {
    id: 'pj-sql-warehouse',
    shipSteps: [
      'Publish the repo: SQL models, test results and the lineage diagram',
      'Publish the schema documentation (grain + column definitions) as a browsable GitHub Pages site',
      'Verify the docs page renders correctly and link it from the repo description',
    ],
    guides: ['git-github', 'github-pages'],
    title: 'SQL Analytics Warehouse from Raw Data',
    difficulty: 'Intermediate',
    domain: 'Analytics Engineering',
    skills: ['SQL', 'Data modeling', 'dbt concepts', 'Documentation'],
    xp: 290,
    brief: `Take messy raw CSVs and build a small, documented analytics warehouse: staging views, clean dimensional models (facts and dimensions), and a metrics layer answering real business questions in pure SQL.

Analytics engineering is the fastest-growing analyst-adjacent role, and this project speaks its language: layered models, tested assumptions, documented columns.`,
    datasets: [
      { name: 'DuckDB (free, runs anywhere)', url: 'https://duckdb.org/' },
      { name: 'NYC Taxi Trips sample', url: 'https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page' },
      { name: 'Olist E-commerce (multi-table!)', url: 'https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce' },
    ],
    steps: [
      'Load raw CSVs into DuckDB (or SQLite); keep them untouched as a `raw` schema',
      'Write staging views: rename to consistent snake_case, cast types, handle NULLs — one view per source table',
      'Design a star schema: fact table (orders/trips) + dimensions (customer, product/location, date) and build them in SQL',
      'Write 5 data-quality test queries (uniqueness of keys, no orphaned foreign keys, valid ranges) and record the results',
      'Build a metrics layer: 8–10 business questions answered in SQL (revenue trends, cohort retention, top-N per group with window functions)',
      'Document every model: purpose, grain ("one row per order"), column descriptions — in a README or schema.md',
      'Publish to GitHub with a diagram of the model lineage (raw → staging → marts)',
    ],
    impress: [
      'Stating the grain of every table — instantly signals analytics-engineering literacy',
      'Data-quality tests with results (and one intentionally failing test you then fix)',
      'A cohort-retention query using window functions — senior-level SQL on display',
      'Lineage diagram, even hand-drawn in Mermaid',
    ],
    resumeBullets: [
      'Designed a layered analytics warehouse (raw → staging → star schema) in DuckDB/SQL over a 100k-row multi-table dataset, with documented grain and column definitions',
      'Implemented SQL data-quality tests (key uniqueness, referential integrity) and a 10-query metrics layer including window-function cohort retention',
    ],
  },
  {
    id: 'pj-scraper-pipeline',
    shipSteps: [
      'Push the repo and enable the GitHub Actions scheduled workflow',
      'Let it run on schedule for at least 7 consecutive days (fix any red runs — that is the job)',
      'Add the green status badge to the README and link the auto-updating report page',
    ],
    guides: ['git-github', 'github-actions', 'github-pages'],
    title: 'Automated Data Pipeline (Collect → Clean → Report)',
    difficulty: 'Advanced',
    domain: 'Data Engineering',
    skills: ['Python', 'APIs', 'Scheduling', 'ETL'],
    xp: 330,
    brief: `Build a pipeline that pulls fresh data from a public API daily, validates and stores it, and regenerates a report — automatically.

Most candidates show static analyses of dead CSVs. A pipeline that ran itself yesterday is alive — and proves engineering maturity that analysts rarely demonstrate.`,
    datasets: [
      { name: 'Open-Meteo Weather API (free, no key)', url: 'https://open-meteo.com/' },
      { name: 'CoinGecko API (free tier)', url: 'https://www.coingecko.com/en/api' },
      { name: 'TfL / city open-data APIs', url: 'https://api.tfl.gov.uk/' },
    ],
    steps: [
      'Pick an API and define the question your report answers (e.g. "city air quality trends, updated daily")',
      'Write the extractor: requests with retries, timeouts and explicit error handling; raw responses saved as dated files',
      'Write the transformer: validate schema, handle missing data, append to a SQLite/DuckDB table (idempotent — rerunning a day must not duplicate)',
      'Write the reporter: regenerate charts + a markdown/HTML summary from the database',
      'Schedule it free: GitHub Actions cron running the pipeline daily, committing the updated report',
      'Add logging and a data-quality check that fails loudly (row counts, value ranges)',
      'README with an architecture diagram and a link to the auto-updating report',
    ],
    impress: [
      'Idempotency — rerun-safe loads are the mark of someone who has felt pipeline pain',
      'The GitHub Actions badge showing green scheduled runs for the past weeks',
      'A failure you handled gracefully (API down → logged, alerted, yesterday\'s report preserved)',
      'Architecture diagram with the words "extract", "validate", "load", "report"',
    ],
    resumeBullets: [
      'Built and operated an automated ETL pipeline (Python, GitHub Actions, DuckDB) ingesting a public API daily with idempotent loads, schema validation and quality checks',
      'Maintained 60+ consecutive scheduled runs producing an auto-regenerating analytical report with full logging and failure handling',
    ],
  },
  {
    id: 'pj-nlp-reviews',
    shipSteps: [
      'Publish the repo with the product-team brief front and center',
      'Deploy the review explorer (search by theme, see sentiment trend) on Streamlit Cloud or HF Spaces',
      'Verify the live demo with a stranger-test, then link it everywhere',
    ],
    guides: ['git-github', 'streamlit-cloud', 'hf-spaces'],
    title: 'Customer Review Mining (NLP)',
    difficulty: 'Advanced',
    domain: 'NLP / Machine Learning',
    skills: ['NLP', 'scikit-learn', 'Text processing', 'Visualization'],
    xp: 330,
    brief: `Mine thousands of product reviews: what do customers complain about, how does sentiment trend, and what should the product team fix first?

Text data is everywhere and most analysts can't touch it — this project makes you the one who can.`,
    datasets: [
      { name: 'Amazon Fine Food Reviews (Kaggle)', url: 'https://www.kaggle.com/datasets/snap/amazon-fine-food-reviews' },
      { name: 'Women\'s E-commerce Clothing Reviews', url: 'https://www.kaggle.com/datasets/nicapotato/womens-ecommerce-clothing-reviews' },
    ],
    steps: [
      'Clean the text: lowercase, strip HTML, handle emoji; document each rule and tokenize',
      'Baseline sentiment classifier: TF-IDF + logistic regression against star ratings; report precision/recall per class',
      'Mine themes: top n-grams per rating bucket, or topic modeling (LDA/NMF) with human-readable topic labels',
      'Trend it: sentiment and theme volume over time — did complaints about "shipping" spike in Q4?',
      'Tie themes to impact: which complaint themes correlate with 1-star ratings most strongly?',
      'Build the "Product team brief": top 3 fixable complaint themes with example quotes and estimated volume',
      'GitHub repo: notebook + brief + README; optional Streamlit explorer for searching reviews by theme',
    ],
    impress: [
      'Per-class metrics (5-star reviews are easy; nailing the rare 2-star class is the skill)',
      'Topic labels a human wrote after reading examples — not raw word soup',
      'Linking themes to business impact (volume × severity), not just word clouds',
      'Example quotes in the brief — stakeholders trust verbatims over charts',
    ],
    resumeBullets: [
      'Mined 500k product reviews (TF-IDF, logistic regression, topic modeling) to extract complaint themes; classifier reached 0.89 F1 on sentiment',
      'Delivered a product-team brief ranking the top complaint themes by volume and severity, with trend analysis revealing a 3× Q4 spike in shipping complaints',
    ],
  },
  {
    id: 'pj-forecast',
    shipSteps: [
      'Publish the repo with the backtest results table in the README',
      'Deploy a forecast explorer app (pick a store/series → see forecast vs actuals) or publish the backtest report via GitHub Pages',
      'Verify the live link and add it to your portfolio',
    ],
    guides: ['git-github', 'streamlit-cloud', 'github-pages'],
    title: 'Demand Forecasting with Backtesting',
    difficulty: 'Advanced',
    domain: 'Time Series / ML',
    skills: ['Time series', 'Python', 'Backtesting', 'Feature engineering'],
    xp: 330,
    brief: `Forecast daily demand (sales, rides, energy) and prove your forecast is trustworthy with honest backtesting — the time-series equivalent of cross-validation.

Forecasting is a top-3 requested DS skill in retail, logistics, energy and finance, and almost everyone screws up the evaluation. You won't.`,
    datasets: [
      { name: 'Store Sales Forecasting (Kaggle)', url: 'https://www.kaggle.com/competitions/store-sales-time-series-forecasting' },
      { name: 'Bike Sharing Demand (UCI)', url: 'https://archive.ics.uci.edu/dataset/275/bike+sharing+dataset' },
    ],
    steps: [
      'Explore: trend, weekly/yearly seasonality, holidays, anomalies — decompose and plot',
      'Build naive baselines first: "same as last week", moving average — these are your honesty anchor',
      'Engineer features: lags, rolling means, day-of-week, holiday flags (no future information!)',
      'Train a gradient-boosting model on the features; compare against the baselines',
      'Backtest properly: rolling-origin evaluation (train → predict next 14 days → slide forward), report MAE/MAPE per horizon',
      'Visualize forecasts vs actuals, with the worst weeks examined and explained',
      'Write up: when the model is reliable, when it degrades (long horizons, holidays), and the retraining policy you\'d recommend',
    ],
    impress: [
      'Beating the naive baseline and SAYING BY HOW MUCH — most portfolios never even compute it',
      'Rolling-origin backtest instead of one lucky split',
      'Error broken down by forecast horizon (day-1 vs day-14)',
      'A "when not to trust this model" section',
    ],
    resumeBullets: [
      'Developed a demand forecasting model (lag/rolling features + gradient boosting) outperforming a seasonal-naive baseline by 23% MAE under rolling-origin backtesting',
      'Designed horizon-aware evaluation (1–14 days) and documented model degradation modes and a retraining policy',
    ],
  },
  {
    id: 'pj-rag-assistant',
    title: 'LLM Document Q&A (RAG) with a Real Eval Harness',
    difficulty: 'Advanced',
    domain: 'AI Engineering / LLMs',
    skills: ['LLM APIs', 'Embeddings', 'RAG', 'Evaluation', 'Python'],
    xp: 350,
    brief: `Build a retrieval-augmented question-answering assistant over a real document set — and, the part that actually separates you from every chatbot tutorial: a rigorous **evaluation harness** that measures whether it answers correctly.

"Knows how to evaluate LLM systems" is the single hottest line on data/AI job descriptions right now. Companies are drowning in demos and starving for people who can measure them.`,
    datasets: [
      { name: 'SEC company filings (10-Ks, free)', url: 'https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany' },
      { name: 'Hugging Face datasets (docs/QA corpora)', url: 'https://huggingface.co/datasets' },
      { name: 'Anthropic API docs (build on Claude)', url: 'https://docs.claude.com/' },
    ],
    steps: [
      'Pick a document corpus you genuinely care about (one company\'s filings, a tool\'s documentation, a set of research papers)',
      'Build the ingestion: parse documents, chunk them (experiment: ~300–800 tokens, with overlap), and record chunk metadata (source, section)',
      'Embed chunks and build retrieval (FAISS/Chroma — or plain NumPy cosine similarity, which is fine at this scale and shows you understand it)',
      'Assemble the RAG loop: retrieve top-k chunks → prompt the LLM with question + chunks → answer with citations to sources',
      'Create a golden test set: 25–40 question/answer pairs you write by hand from the documents (this is the real work)',
      'Measure retrieval: hit-rate@k (is the needed chunk in the top k?) — tune chunk size and k against it',
      'Measure answers: exact-match where possible plus LLM-as-judge with a written rubric; spot-check 20 judgments by hand and report judge agreement',
      'Failure analysis: categorize every miss (retrieval miss vs hallucination vs bad question) and fix the top category',
    ],
    shipSteps: [
      'Publish the repo with the eval results table (before/after tuning) front and center in the README',
      'Deploy the assistant as a Gradio demo on Hugging Face Spaces (API key in Space secrets)',
      'Verify a stranger can ask a question and get a cited answer; link the demo everywhere',
    ],
    guides: ['git-github', 'hf-spaces'],
    impress: [
      'An eval table with numbers that changed as you tuned — evidence of engineering, not vibes',
      'Hand-verified LLM-judge agreement rate (catches the #1 methodological criticism instantly)',
      'Citations in every answer — the difference between a toy and a trustworthy tool',
      'A failure taxonomy with counts ("11/14 misses were retrieval, not generation")',
    ],
    resumeBullets: [
      'Built a RAG question-answering system (embeddings, vector retrieval, Claude API) over 1,200 document chunks with cited answers, deployed as a public demo',
      'Designed an evaluation harness (40-question golden set, hit-rate@k, rubric-based LLM-judge with 92% human agreement), improving answer accuracy from 61% to 84% through chunking and retrieval tuning',
    ],
  },
  {
    id: 'pj-portfolio-site',
    shipSteps: [
      'Deploy the site live on GitHub Pages at <you>.github.io',
      'Click every link on the live site in an incognito window — fix anything broken or slow',
      'Share the live URL for one round of feedback and ship the revision',
    ],
    guides: ['github-pages', 'git-github'],
    title: 'Your Portfolio Site & Story',
    difficulty: 'Starter',
    domain: 'Career',
    skills: ['Communication', 'GitHub', 'Personal branding'],
    xp: 250,
    brief: `Package everything: a portfolio that recruiters can absorb in 90 seconds. One page, three projects, clear stories, working links.

Hiring managers spend under two minutes on a candidate. This project makes those two minutes count.`,
    datasets: [
      { name: 'GitHub Pages (free hosting)', url: 'https://pages.github.com/' },
      { name: 'Streamlit Community Cloud (free apps)', url: 'https://streamlit.io/cloud' },
    ],
    steps: [
      'Pick your 3 strongest projects (diverse: one analytics, one ML, one engineering-flavored)',
      'Rewrite each project README: business question first, 3 findings with numbers, 2 screenshots, run instructions',
      'Write your 4-sentence professional summary (who you are, what you build, proof, what you want)',
      'Build a one-page site (GitHub Pages is enough): summary, projects with images + links, skills, contact',
      'Pin the 3 repos on your GitHub profile; add a profile README',
      'Update LinkedIn: headline with target role + skills, summary, featured links to the portfolio',
      'Get one round of feedback (community, mentor, or honest friend) and revise',
    ],
    impress: [
      'Every project link works and loads in seconds (test in incognito!)',
      'Numbers in every project description — "analyzed 500k reviews", "0.84 AUC", "saved 3 days/week"',
      'A live demo recruiters can click without installing anything',
      'Consistent naming/branding across GitHub, LinkedIn and resume',
    ],
    resumeBullets: [
      'Portfolio: github.com/you — featuring an e-commerce analytics dashboard, a churn prediction model with cost-based thresholds, and an automated daily data pipeline',
    ],
  },
]

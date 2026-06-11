/**
 * Opt-in tutorials for the mechanics around projects (git, hosting, CI).
 * Collapsed by default in the UI: the learner ships on their own and only
 * opens these when they explicitly want the how-to.
 */
export interface DeployGuide {
  title: string
  md: string
}

export const DEPLOY_GUIDES: Record<string, DeployGuide> = {
  'git-github': {
    title: 'Git & GitHub: publish a project repo',
    md: `1. Install git (git-scm.com) and create a free github.com account.
2. In your project folder:

\`\`\`bash
git init
git add .
git commit -m "Initial commit: <project name>"
\`\`\`

3. On GitHub: **New repository** → name it after the project (kebab-case, e.g. \`churn-prediction\`) → don't add a README (you have one) → create.
4. Connect and push:

\`\`\`bash
git remote add origin https://github.com/<you>/<repo>.git
git branch -M main
git push -u origin main
\`\`\`

5. Add a \`.gitignore\` **before** committing data: \`data/\`, \`*.csv\` over ~10 MB, \`.env\`, \`__pycache__/\`. Never commit credentials or raw datasets you don't have rights to redistribute.
6. Pin the repo on your GitHub profile (Profile → Customize your pins).`,
  },
  'streamlit-cloud': {
    title: 'Streamlit Community Cloud: deploy a live app (free)',
    md: `1. Your repo needs: \`app.py\` (or similar) and \`requirements.txt\` listing exact deps (\`streamlit\`, \`pandas\`, …).
2. Test locally first:

\`\`\`bash
pip install streamlit
streamlit run app.py
\`\`\`

3. Go to **share.streamlit.io** → sign in with GitHub → **New app** → pick repo/branch/file → Deploy.
4. First build takes a few minutes. Your app gets a public URL like \`https://<you>-<repo>.streamlit.app\`.
5. Gotchas: keep data files small (< 50 MB) or load from a URL; cache expensive work with \`@st.cache_data\`; secrets go in the app's **Settings → Secrets**, never in code.
6. Put the live URL at the top of your README and on your resume.`,
  },
  'github-actions': {
    title: 'GitHub Actions: schedule a pipeline (free cron)',
    md: `1. In your repo create \`.github/workflows/pipeline.yml\`:

\`\`\`yaml
name: daily-pipeline
on:
  schedule:
    - cron: "0 6 * * *"   # 06:00 UTC daily
  workflow_dispatch:        # manual run button
permissions:
  contents: write
jobs:
  run:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12" }
      - run: pip install -r requirements.txt
      - run: python pipeline.py
      - name: Commit updated outputs
        run: |
          git config user.name "pipeline-bot"
          git config user.email "bot@users.noreply.github.com"
          git add -A && git diff --cached --quiet || git commit -m "Daily data refresh"
          git push
\`\`\`

2. Push it; check the **Actions** tab and trigger a manual run with *Run workflow* to debug.
3. API keys: repo **Settings → Secrets and variables → Actions**, then \`env: API_KEY: \${{ secrets.API_KEY }}\` in the step.
4. Free tier: 2,000 minutes/month — a daily 5-minute job uses ~150. Add the status badge to your README (Actions → workflow → ⋯ → Create status badge).`,
  },
  'github-pages': {
    title: 'GitHub Pages: free static hosting (portfolio/reports)',
    md: `1. For a portfolio site: create a repo named \`<username>.github.io\` — anything pushed to main serves at \`https://<username>.github.io\`.
2. For a project report/site in any repo: **Settings → Pages → Source: Deploy from a branch** → pick \`main\` and \`/ (root)\` or \`/docs\`.
3. Plain HTML works; no build needed. A single \`index.html\` with your summary, charts (as PNG) and project links is a complete portfolio.
4. Changes go live within a minute of pushing. Test in an incognito window — that's what recruiters see.
5. Custom domain optional (Settings → Pages → Custom domain) — not required to look professional.`,
  },
  'hf-spaces': {
    title: 'Hugging Face Spaces: deploy an ML demo (free)',
    md: `1. Create a free account at huggingface.co → **New Space** → SDK: *Gradio* (simplest for model demos).
2. A minimal \`app.py\`:

\`\`\`python
import gradio as gr

def predict(text):
    return my_model_fn(text)

gr.Interface(fn=predict, inputs="text", outputs="label").launch()
\`\`\`

3. Add \`requirements.txt\`; push to the Space's git repo (or upload via the web UI). It builds and serves automatically at \`https://huggingface.co/spaces/<you>/<space>\`.
4. Free CPU hardware is fine for classical-ML and small-model demos. Embed the Space link in your README.
5. For LLM/RAG demos: store API keys in Space **Settings → Variables and secrets** and read them with \`os.environ\`.`,
  },
}

import { useNavigate, useParams } from 'react-router-dom'
import { PROJECTS } from '../content'
import { DEPLOY_GUIDES } from '../content/deployGuides'
import { useStore } from '../lib/store'
import { Md } from '../components/Md'

export function ProjectsPage() {
  const nav = useNavigate()
  const s = useStore()
  return (
    <div className="page">
      <h1>Portfolio Projects 💼</h1>
      <p className="sub">
        Real, end-to-end projects that impress recruiters. Check off steps as you build — each finished project is a
        portfolio piece and a story for interviews.
      </p>
      {PROJECTS.map((p) => {
        const steps = s.projectSteps[p.id] ?? {}
        const total = p.steps.length + p.shipSteps.length
        const done = Object.values(steps).filter(Boolean).length
        const complete = !!s.projectsDone[p.id]
        return (
          <div key={p.id} className="card tap" onClick={() => nav(`/project/${p.id}`)}>
            <div className="row" style={{ marginBottom: 6 }}>
              <strong className="grow">{complete ? '🏆 ' : ''}{p.title}</strong>
              <span className={`pill ${p.difficulty === 'Starter' ? 'green' : p.difficulty === 'Advanced' ? 'gold' : 'accent'}`}>
                {p.difficulty}
              </span>
            </div>
            <div className="sub" style={{ margin: '0 0 8px', fontSize: 13 }}>{p.domain}</div>
            <div className="bar">
              <div style={{ width: `${Math.round((done / total) * 100)}%` }} />
            </div>
            <div className="sub" style={{ margin: '6px 0 0', fontSize: 12 }}>
              {done}/{total} steps (incl. deployment) · {p.skills.slice(0, 4).join(' · ')}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function ProjectPage() {
  const { projectId } = useParams()
  const nav = useNavigate()
  const s = useStore()
  const p = PROJECTS.find((x) => x.id === projectId)
  if (!p) return <div className="page">Project not found.</div>
  const steps = s.projectSteps[p.id] ?? {}
  const complete = !!s.projectsDone[p.id]
  const totalSteps = p.steps.length + p.shipSteps.length

  return (
    <div className="page">
      <button className="back" onClick={() => nav('/projects')}>← Projects</button>
      <h1>{p.title}</h1>
      <p className="sub">
        <span className="pill accent">{p.difficulty}</span>
        <span className="pill">{p.domain}</span>
        <span className="pill gold">up to {p.xp} XP</span>
      </p>
      {complete && <div className="verdict pass">🏆 Project complete — add it to your portfolio and resume!</div>}

      <div className="card">
        <strong>The brief</strong>
        <Md src={p.brief} />
      </div>

      <div className="card">
        <strong>📦 Datasets</strong>
        <ul style={{ paddingLeft: 20, margin: '8px 0 0' }}>
          {p.datasets.map((d) => (
            <li key={d.url} style={{ marginBottom: 4 }}>
              <a href={d.url} target="_blank" rel="noreferrer">{d.name} ↗</a>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <strong>🛠 Build steps</strong>
        <div style={{ marginTop: 6 }}>
          {p.steps.map((step, i) => (
            <div className="step-row" key={i}>
              <button
                className={`checkbox ${steps[i] ? 'on' : ''}`}
                onClick={() => s.toggleProjectStep(p.id, i, totalSteps)}
              >
                {steps[i] ? '✓' : ''}
              </button>
              <Md src={step} className="grow" />
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <strong>🚀 Ship it — required to complete</strong>
        <p className="sub" style={{ margin: '4px 0 6px', fontSize: 13 }}>
          A project that isn't live doesn't exist to a recruiter. No walkthrough here — you ship it yourself. Stuck on
          mechanics? The tutorials below open only if you ask.
        </p>
        <div>
          {p.shipSteps.map((step, i) => {
            const idx = p.steps.length + i
            return (
              <div className="step-row" key={idx}>
                <button
                  className={`checkbox ${steps[idx] ? 'on' : ''}`}
                  onClick={() => s.toggleProjectStep(p.id, idx, totalSteps)}
                >
                  {steps[idx] ? '✓' : ''}
                </button>
                <Md src={step} className="grow" />
              </div>
            )
          })}
        </div>
        {p.guides.length > 0 && (
          <div style={{ marginTop: 10 }}>
            {p.guides.map((g) =>
              DEPLOY_GUIDES[g] ? (
                <details className="hintbox" key={g}>
                  <summary>📘 Tutorial (only if you need it): {DEPLOY_GUIDES[g].title}</summary>
                  <Md src={DEPLOY_GUIDES[g].md} />
                </details>
              ) : null,
            )}
          </div>
        )}
      </div>

      <div className="card">
        <strong>✨ What makes it impressive</strong>
        <ul style={{ paddingLeft: 20, margin: '8px 0 0' }}>
          {p.impress.map((x, i) => (
            <li key={i} style={{ marginBottom: 4, fontSize: 14 }}>{x}</li>
          ))}
        </ul>
      </div>

      <div className="card">
        <strong>📄 Resume bullets (steal these)</strong>
        <ul style={{ paddingLeft: 20, margin: '8px 0 0' }}>
          {p.resumeBullets.map((x, i) => (
            <li key={i} style={{ marginBottom: 6, fontSize: 14, fontStyle: 'italic', color: 'var(--muted)' }}>
              “{x}”
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

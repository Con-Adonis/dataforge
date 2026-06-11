import { useState } from 'react'
import { useStore, effectiveStreak } from '../lib/store'
import { levelFor, BADGES } from '../lib/gamification'
import { loadPyodideRuntime, getPyStatus, onPyStatus, type PyStatus } from '../lib/pyRunner'
import { useEffect } from 'react'
import { TRACKS, PROJECTS, LIBRARY } from '../content'
import { trackMastery } from '../lib/adaptive'

export function ProfilePage() {
  const s = useStore()
  const lvl = levelFor(s.xp)
  const streak = effectiveStreak(s)
  const [pyStatus, setPyStatus] = useState<PyStatus>(getPyStatus())
  const [confirmReset, setConfirmReset] = useState(false)
  useEffect(() => onPyStatus(setPyStatus), [])

  const lessonsTotal = TRACKS.reduce((n, t) => n + t.lessons.length, 0)
  const lessonsDone = Object.keys(s.lessonsDone).length
  const earned = BADGES.filter((b) => s.badges[b.id])
  const locked = BADGES.filter((b) => !s.badges[b.id])

  return (
    <div className="page">
      <h1>Profile 🏆</h1>
      <p className="sub">
        Lv {lvl.level} — <strong>{lvl.title}</strong>
      </p>

      <div className="stat-grid">
        <div className="stat"><div className="v">⚡ {s.xp}</div><div className="k">total XP</div></div>
        <div className="stat"><div className="v">🔥 {streak}</div><div className="k">day streak (best {s.bestStreak})</div></div>
        <div className="stat"><div className="v">📘 {lessonsDone}/{lessonsTotal}</div><div className="k">lessons</div></div>
        <div className="stat"><div className="v">💼 {Object.keys(s.projectsDone).length}/{PROJECTS.length}</div><div className="k">projects</div></div>
        <div className="stat"><div className="v">🧪 {Object.keys(s.exercisesDone).length}</div><div className="k">exercises passed</div></div>
        <div className="stat"><div className="v">📚 {Object.keys(s.readDone).length}/{LIBRARY.length}</div><div className="k">items read</div></div>
      </div>

      <div className="card">
        <strong>📲 Offline mode</strong>
        <p style={{ fontSize: 14, margin: '6px 0 10px' }}>
          All lessons, projects and SQL exercises are bundled with the app and work offline once installed (use your
          browser's <em>Add to Home Screen</em>). The Python engine (~12 MB) downloads on first use — tap below to
          pre-download it while you're on Wi-Fi.
        </p>
        <button
          className="btn block"
          disabled={pyStatus === 'loading' || pyStatus === 'ready'}
          onClick={() => loadPyodideRuntime().catch(() => {})}
        >
          {pyStatus === 'ready'
            ? '✅ Python engine ready for offline use'
            : pyStatus === 'loading'
              ? '⏳ Downloading Python engine…'
              : pyStatus === 'error'
                ? '⚠️ Failed — tap to retry'
                : '⬇️ Download Python engine for offline use'}
        </button>
      </div>

      <div className="section-label">Skill mastery (drives your adaptive plan)</div>
      <div className="card">
        {TRACKS.map((t) => {
          const m = trackMastery(s, t.id)
          const attempted = m.completion > 0 || m.accuracy < 1
          return (
            <div key={t.id} className="row" style={{ marginBottom: 10 }}>
              <span style={{ width: 26 }}>{t.icon}</span>
              <div className="grow">
                <div className="row" style={{ fontSize: 13, fontWeight: 600 }}>
                  <span className="grow">{t.title}</span>
                  <span style={{ color: 'var(--muted)', fontSize: 12 }}>
                    {attempted ? `${Math.round(m.accuracy * 100)}% accuracy` : 'not started'}
                  </span>
                </div>
                <div className="bar" style={{ marginTop: 4 }}>
                  <div style={{ width: `${Math.round(m.completion * 100)}%` }} />
                </div>
              </div>
            </div>
          )
        })}
        <div className="sub" style={{ margin: 0, fontSize: 12 }}>
          🔁 {s.reviewsCompleted} spaced-repetition reviews completed. Low-accuracy skills get prioritized in Today's
          Forge.
        </div>
      </div>

      <div className="section-label">Badges ({earned.length}/{BADGES.length})</div>
      <div className="badge-grid">
        {[...earned, ...locked].map((b) => (
          <div key={b.id} className={`badge-cell ${s.badges[b.id] ? '' : 'locked'}`}>
            <div className="bicon">{b.icon}</div>
            <div className="bname">{b.name}</div>
            <div className="bdesc">{b.desc}</div>
          </div>
        ))}
      </div>

      <div className="section-label">Danger zone</div>
      {!confirmReset ? (
        <button className="btn ghost block" onClick={() => setConfirmReset(true)}>
          Reset all progress
        </button>
      ) : (
        <div className="card">
          <p style={{ fontSize: 14, marginTop: 0 }}>This wipes XP, streaks, badges and all completion. Sure?</p>
          <div className="row">
            <button
              className="btn small"
              style={{ background: 'var(--red)', color: '#fff' }}
              onClick={() => {
                s.resetAll()
                setConfirmReset(false)
              }}
            >
              Yes, reset everything
            </button>
            <button className="btn ghost small" onClick={() => setConfirmReset(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

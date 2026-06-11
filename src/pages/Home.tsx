import { useNavigate } from 'react-router-dom'
import { TRACKS } from '../content'
import { useStore, effectiveStreak, dayKey } from '../lib/store'
import { levelFor, DAILY_GOAL } from '../lib/gamification'
import { trackProgress } from '../lib/badges'
import { dueReviewCount, recommendNextLesson } from '../lib/adaptive'
import { Ring } from '../components/Ring'

export function Home() {
  const nav = useNavigate()
  const s = useStore()
  const streak = effectiveStreak(s)
  const lvl = levelFor(s.xp)
  // Compare in local time — toISOString() is UTC and goes wrong near midnight.
  const xpToday = s.todayKey === dayKey() ? s.xpToday : 0
  const levelProgress = lvl.next ? (s.xp - lvl.min) / (lvl.next - lvl.min) : 1
  const due = dueReviewCount(s)
  const rec = recommendNextLesson(s)

  return (
    <div className="page">
      <h1>DataForge ⚒️</h1>
      <p className="sub">Forge yourself into a hireable data scientist.</p>

      <div className="card">
        <div className="row">
          <Ring progress={Math.min(1, xpToday / DAILY_GOAL)} size={70} color="var(--gold)">
            <div>
              {xpToday}
              <div style={{ fontSize: 9, color: 'var(--muted)' }}>/ {DAILY_GOAL} XP</div>
            </div>
          </Ring>
          <div className="grow">
            <strong>Daily goal</strong>
            <div className="sub" style={{ margin: '2px 0 0' }}>
              {xpToday >= DAILY_GOAL ? 'Crushed it today! 🎉' : `${DAILY_GOAL - xpToday} XP to keep your streak alive`}
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 24 }}>🔥</div>
            <strong>{streak}</strong>
            <div style={{ fontSize: 10, color: 'var(--muted)' }}>day streak</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="row" style={{ marginBottom: 6 }}>
          <strong className="grow">
            Lv {lvl.level} — {lvl.title}
          </strong>
          <span className="pill gold">⚡ {s.xp} XP</span>
        </div>
        <div className="bar">
          <div style={{ width: `${Math.round(levelProgress * 100)}%` }} />
        </div>
        {lvl.next && (
          <div className="sub" style={{ margin: '6px 0 0', fontSize: 12 }}>
            {lvl.next - s.xp} XP to next level
          </div>
        )}
      </div>

      <div className="section-label">Today's Forge — your adaptive plan</div>
      <div className="card">
        {due > 0 && (
          <>
            <div className="row" style={{ marginBottom: 8 }}>
              <div className="grow">
                <strong>1 · Strengthen memory</strong>
                <div className="sub" style={{ margin: '2px 0 0', fontSize: 13 }}>
                  {due} item{due === 1 ? '' : 's'} hit their forgetting curve today — review before learning new
                  material.
                </div>
              </div>
              <button className="btn small" onClick={() => nav('/review')}>
                🧠 Review ({due})
              </button>
            </div>
            <div style={{ height: 1, background: 'var(--border)', margin: '10px 0' }} />
          </>
        )}
        {rec ? (
          <div className="row">
            <div className="grow">
              <strong>{due > 0 ? '2 · Learn' : '1 · Learn'}: {rec.lesson.title}</strong>
              <div className="sub" style={{ margin: '2px 0 0', fontSize: 13 }}>{rec.reason}</div>
            </div>
            <button className="btn small" onClick={() => nav(`/lesson/${rec.track.id}/${rec.lesson.id}`)}>
              {rec.track.icon} Go
            </button>
          </div>
        ) : (
          <div className="sub" style={{ margin: 0 }}>All tracks complete — keep your reviews green and ship projects. 🏆</div>
        )}
      </div>

      <div className="section-label">Learning paths</div>
      {TRACKS.map((t) => {
        const p = trackProgress(t.id, s.lessonsDone)
        return (
          <div key={t.id} className="card tap" onClick={() => nav(`/track/${t.id}`)}>
            <div className="row">
              <div className="track-icon" style={{ background: `${t.color}22`, border: `1px solid ${t.color}55` }}>
                {t.icon}
              </div>
              <div className="grow">
                <strong>{t.title}</strong>
                <div className="sub" style={{ margin: '2px 0 6px', fontSize: 13 }}>{t.tagline}</div>
                <div className="bar">
                  <div style={{ width: `${Math.round(p * 100)}%` }} />
                </div>
              </div>
              <div style={{ textAlign: 'center', minWidth: 44 }}>
                {p >= 1 ? (
                  <span style={{ fontSize: 22 }}>🏅</span>
                ) : (
                  <strong style={{ color: t.color }}>{Math.round(p * 100)}%</strong>
                )}
                <div style={{ fontSize: 10, color: 'var(--muted)' }}>{t.lessons.length} lessons</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

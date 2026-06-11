import { useNavigate, useParams } from 'react-router-dom'
import { TRACKS } from '../content'
import { useStore } from '../lib/store'

export function TrackPage() {
  const { trackId } = useParams()
  const nav = useNavigate()
  const lessonsDone = useStore((s) => s.lessonsDone)
  const track = TRACKS.find((t) => t.id === trackId)
  if (!track) return <div className="page">Track not found.</div>

  const doneCount = track.lessons.filter((l) => lessonsDone[l.id]).length

  return (
    <div className="page">
      <button className="back" onClick={() => nav('/')}>← Learn</button>
      <div className="row" style={{ marginBottom: 6 }}>
        <div className="track-icon" style={{ background: `${track.color}22`, border: `1px solid ${track.color}55` }}>
          {track.icon}
        </div>
        <div>
          <h1 style={{ margin: 0 }}>{track.title}</h1>
          <span className="pill">{track.level}</span>
          <span className="pill green">
            {doneCount}/{track.lessons.length} complete
          </span>
        </div>
      </div>
      <p className="sub">{track.tagline}</p>

      {track.lessons.map((l, i) => {
        const done = !!lessonsDone[l.id]
        // soft gating: lesson unlocks when previous one is done (first is always open)
        const locked = i > 0 && !lessonsDone[track.lessons[i - 1].id] && !done
        return (
          <div
            key={l.id}
            className={`card tap ${locked ? '' : ''}`}
            style={{ opacity: locked ? 0.55 : 1, padding: 0 }}
            onClick={() => !locked && nav(`/lesson/${track.id}/${l.id}`)}
          >
            <div className="lesson-row">
              <div className={`lesson-num ${done ? 'done' : ''}`}>{done ? '✓' : i + 1}</div>
              <div className="grow">
                <strong>{l.title}</strong>
                <div className="sub" style={{ margin: 0, fontSize: 12 }}>
                  ~{l.minutes} min · {l.blocks.filter((b) => b.kind === 'exercise').length} exercises ·{' '}
                  {l.blocks.filter((b) => b.kind === 'quiz').length} quizzes
                </div>
              </div>
              <span style={{ fontSize: 18 }}>{locked ? '🔒' : done ? '🏅' : '▶'}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

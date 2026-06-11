import { useNavigate, useParams } from 'react-router-dom'
import { TRACKS } from '../content'
import { useStore } from '../lib/store'
import { Md } from '../components/Md'
import { Example } from '../components/Example'
import { PythonExercise } from '../components/PythonExercise'
import { SqlExercise } from '../components/SqlExercise'
import { Quiz } from '../components/Quiz'
import type { Block } from '../lib/types'

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case 'concept':
      return (
        <div className="card">
          <h2 style={{ marginTop: 0 }}>{block.title}</h2>
          <Md src={block.md} />
        </div>
      )
    case 'example':
      return <Example ex={block} />
    case 'exercise':
      return block.lang === 'sql' ? <SqlExercise ex={block} /> : <PythonExercise ex={block} />
    case 'quiz':
      return <Quiz q={block} />
  }
}

export function LessonPage() {
  const { trackId, lessonId } = useParams()
  const nav = useNavigate()
  const s = useStore()
  const track = TRACKS.find((t) => t.id === trackId)
  const lessonIdx = track?.lessons.findIndex((l) => l.id === lessonId) ?? -1
  const lesson = track?.lessons[lessonIdx]
  if (!track || !lesson) return <div className="page">Lesson not found.</div>

  const exercises = lesson.blocks.filter((b) => b.kind === 'exercise')
  const quizzes = lesson.blocks.filter((b) => b.kind === 'quiz')
  const exercisesDone = exercises.every((e) => s.exercisesDone[(e as { id: string }).id])
  const quizzesDone = quizzes.every((q) => s.quizzesDone[(q as { id: string }).id])
  const canComplete = exercisesDone && quizzesDone
  const isDone = !!s.lessonsDone[lesson.id]
  const next = track.lessons[lessonIdx + 1]

  return (
    <div className="page">
      <button className="back" onClick={() => nav(`/track/${track.id}`)}>← {track.title}</button>
      <h1>{lesson.title}</h1>
      <p className="sub">
        Lesson {lessonIdx + 1} of {track.lessons.length} · ~{lesson.minutes} min {isDone && '· ✅ completed'}
      </p>

      {lesson.blocks.map((b, i) => (
        // Key by lesson too: the router reuses this component across lessons,
        // so block-local state (editor code, outputs) must not leak between them.
        <BlockView key={`${lesson.id}-${i}`} block={b} />
      ))}

      <div className="card" style={{ textAlign: 'center' }}>
        {isDone ? (
          <div className="verdict pass" style={{ margin: 0 }}>🏅 Lesson complete!</div>
        ) : (
          <>
            {!canComplete && (
              <p className="sub">Finish every exercise and quiz above to complete the lesson (+50 XP bonus).</p>
            )}
            <button
              className="btn green block"
              disabled={!canComplete}
              onClick={() => s.completeLesson(lesson.id)}
            >
              🏁 Complete lesson (+50 XP)
            </button>
          </>
        )}
        {isDone && next && (
          <button className="btn block" style={{ marginTop: 10 }} onClick={() => nav(`/lesson/${track.id}/${next.id}`)}>
            ▶ Next: {next.title}
          </button>
        )}
        {isDone && !next && (
          <button className="btn block" style={{ marginTop: 10 }} onClick={() => nav(`/track/${track.id}`)}>
            🎉 Track overview
          </button>
        )}
      </div>
    </div>
  )
}

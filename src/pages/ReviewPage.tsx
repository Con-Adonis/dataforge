import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore, dayKey } from '../lib/store'
import { dueReviews, type ItemRef } from '../lib/adaptive'
import type { ExerciseBlock, QuizBlock } from '../lib/types'
import { Quiz } from '../components/Quiz'
import { PythonExercise } from '../components/PythonExercise'
import { SqlExercise } from '../components/SqlExercise'

function ReviewItem({ item }: { item: ItemRef }) {
  const stillDue = useStore((s) => (s.reviews[item.id]?.due ?? '') <= dayKey())
  if (!stillDue)
    return (
      <div className="card">
        <div className="verdict pass" style={{ margin: 0 }}>
          ✅ {item.lesson.title} — reviewed. Next rep scheduled.
        </div>
      </div>
    )
  if (item.kind === 'quiz') return <Quiz q={item.block as QuizBlock} review />
  const ex = item.block as ExerciseBlock
  return ex.lang === 'sql' ? <SqlExercise ex={ex} review /> : <PythonExercise ex={ex} review />
}

export function ReviewPage() {
  const nav = useNavigate()
  const reviews = useStore((s) => s.reviews)
  // Snapshot the session's queue on first render so items don't vanish
  // from under the user as they complete them.
  const queue = useMemo(
    () => dueReviews({ reviews }, 6),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  return (
    <div className="page">
      <button className="back" onClick={() => nav('/')}>← Home</button>
      <h1>Review Session 🧠</h1>
      <p className="sub">
        Spaced repetition: these items are due right when you're about to forget them. Nail one and its next review
        moves further out (1 → 3 → 7 → 16 → 35 days); miss it and it comes back tomorrow.
      </p>
      {queue.length === 0 ? (
        <div className="card" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 15 }}>🎉 Nothing due. Your memory schedule is clear — go learn something new.</p>
          <button className="btn" onClick={() => nav('/')}>Back to learning</button>
        </div>
      ) : (
        queue.map((item) => (
          <div key={item.id}>
            <div className="block-divider">
              {item.track.icon} {item.track.title} · {item.lesson.title}
            </div>
            <ReviewItem item={item} />
          </div>
        ))
      )}
    </div>
  )
}

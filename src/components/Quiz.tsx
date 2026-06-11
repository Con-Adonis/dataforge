import { useState } from 'react'
import type { QuizBlock } from '../lib/types'
import { useStore } from '../lib/store'
import { Md } from './Md'

export function Quiz({ q, review = false }: { q: QuizBlock; review?: boolean }) {
  const done = useStore((s) => s.quizzesDone[q.id])
  const answerQuiz = useStore((s) => s.answerQuiz)
  const completeReview = useStore((s) => s.completeReview)
  const recordAttempt = useStore((s) => s.recordAttempt)
  const [picked, setPicked] = useState<number | null>(null)
  const [solved, setSolved] = useState(review ? false : (done ?? false))
  const [attempts, setAttempts] = useState(0)

  function pick(i: number) {
    if (solved) return
    setPicked(i)
    const correct = i === q.answer
    recordAttempt(q.id, correct)
    if (correct) {
      setSolved(true)
      if (review) completeReview(q.id, attempts === 0)
      else answerQuiz(q.id, attempts === 0)
    } else {
      setAttempts((a) => a + 1)
    }
  }

  return (
    <div className="card">
      <div className="row" style={{ marginBottom: 8 }}>
        <strong className="grow">❓ {review ? 'Review' : 'Quiz'} {solved && '✅'}</strong>
        <span className="pill gold">{review ? 'Review · 10 XP' : '15 XP'}</span>
      </div>
      <Md src={q.question} />
      {q.choices.map((c, i) => {
        let cls = 'quiz-choice'
        if (solved && i === q.answer) cls += ' correct'
        else if (picked === i && i !== q.answer) cls += ' wrong'
        return (
          <button key={i} className={cls} disabled={solved} onClick={() => pick(i)}>
            <Md src={c} />
          </button>
        )
      })}
      {picked !== null && picked !== q.answer && !solved && (
        <div className="verdict fail">Not quite — try again!</div>
      )}
      {solved && (
        <div className="verdict pass">
          ✅ Correct! <span style={{ fontWeight: 400 }}>{q.explain}</span>
        </div>
      )}
    </div>
  )
}

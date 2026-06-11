import { useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'
import type { ExerciseBlock } from '../lib/types'
import { runPython, getPyStatus } from '../lib/pyRunner'
import { useStore } from '../lib/store'
import { Md } from './Md'

export function PythonExercise({ ex, review = false }: { ex: ExerciseBlock; review?: boolean }) {
  const [code, setCode] = useState(ex.starter)
  const [output, setOutput] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [verdict, setVerdict] = useState<'pass' | 'fail' | null>(null)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [showSolution, setShowSolution] = useState(false)
  const done = useStore((s) => s.exercisesDone[ex.id]) && !review
  const passExercise = useStore((s) => s.passExercise)
  const completeReview = useStore((s) => s.completeReview)
  const recordAttempt = useStore((s) => s.recordAttempt)

  async function exec(withTests: boolean) {
    setBusy(true)
    setVerdict(null)
    setError(null)
    setOutput(null)
    if (getPyStatus() !== 'ready') {
      setStatus('Setting up the Python engine — one-time download, cached for offline use…')
    }
    try {
      const full = withTests && ex.tests ? `${code}\n\n# --- checks ---\n${ex.tests}` : code
      const res = await runPython(full)
      setStatus('')
      setOutput(res.output || (res.ok ? '(no output)' : ''))
      if (!res.ok) {
        setError(res.error ?? 'Unknown error')
        if (withTests) {
          setVerdict('fail')
          setAttempts((a) => a + 1)
          recordAttempt(ex.id, false)
        }
      } else if (withTests) {
        setVerdict('pass')
        recordAttempt(ex.id, true)
        if (review) completeReview(ex.id, attempts === 0)
        else passExercise(ex.id)
      }
    } catch {
      setStatus('')
      setError(
        'Could not start the Python engine. Check your connection for the first-time download (it works offline afterwards).',
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card">
      <div className="row" style={{ marginBottom: 8 }}>
        <strong className="grow">
          🧪 {ex.title} {done && '✅'}
        </strong>
        <span className={`pill ${review ? 'gold' : 'accent'}`}>
          {review ? 'Review · 10 XP' : 'Python · 25 XP'}
        </span>
      </div>
      <Md src={ex.prompt} />
      <div className="editor-wrap">
        <CodeMirror
          value={code}
          onChange={setCode}
          theme={oneDark}
          extensions={[python()]}
          basicSetup={{ lineNumbers: true, foldGutter: false, autocompletion: false }}
        />
      </div>
      <div className="row">
        <button className="btn ghost small" disabled={busy} onClick={() => exec(false)}>
          ▶ Run
        </button>
        <button className="btn green small" disabled={busy} onClick={() => exec(true)}>
          ✓ Check answer
        </button>
        {busy && <span className="sub" style={{ margin: 0 }}>running…</span>}
      </div>
      {status && <div className="output">{status}</div>}
      {verdict === 'pass' && (
        <div className="verdict pass">✅ {review ? 'Retained! Review logged. +10 XP' : done ? 'Passed! Nice work.' : 'Passed! +25 XP'}</div>
      )}
      {verdict === 'fail' && <div className="verdict fail">❌ Not quite — read the error and try again.</div>}
      {output !== null && output !== '' && <div className="output">{output}</div>}
      {error && <div className="output err">{error}</div>}
      {ex.hint && (
        <details className="hintbox">
          <summary>💡 Need a nudge? (hint)</summary>
          <Md src={ex.hint} />
        </details>
      )}
      {attempts >= 3 && !showSolution && verdict !== 'pass' && !done && (
        <button className="btn ghost small" onClick={() => setShowSolution(true)}>
          🏳️ I'm stuck — show the solution
        </button>
      )}
      {showSolution && (
        <div className="output" style={{ color: '#c9d6f5' }}>{ex.solution}</div>
      )}
    </div>
  )
}

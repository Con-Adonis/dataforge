import { useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { sql } from '@codemirror/lang-sql'
import { oneDark } from '@codemirror/theme-one-dark'
import type { ExerciseBlock } from '../lib/types'
import { runSql, resultsMatch, type SqlResult } from '../lib/sqlRunner'
import { SQL_SCHEMA_MD } from '../content/sqlSeed'
import { useStore } from '../lib/store'
import { Md } from './Md'

function ResultTable({ res }: { res: SqlResult }) {
  if (res.columns.length === 0) return <div className="output">(no rows)</div>
  const max = 40
  return (
    <div className="result-table">
      <table>
        <thead>
          <tr>{res.columns.map((c) => <th key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {res.rows.slice(0, max).map((row, i) => (
            <tr key={i}>
              {row.map((v, j) => (
                <td key={j}>{v === null ? 'NULL' : typeof v === 'number' ? Math.round(v * 100) / 100 : String(v)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {res.rows.length > max && <div className="sub">…{res.rows.length - max} more rows</div>}
    </div>
  )
}

export function SqlExercise({ ex, review = false }: { ex: ExerciseBlock; review?: boolean }) {
  const [code, setCode] = useState(ex.starter)
  const [result, setResult] = useState<SqlResult | null>(null)
  const [verdict, setVerdict] = useState<'pass' | 'fail' | null>(null)
  const [busy, setBusy] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [showSolution, setShowSolution] = useState(false)
  const done = useStore((s) => s.exercisesDone[ex.id]) && !review
  const passExercise = useStore((s) => s.passExercise)
  const completeReview = useStore((s) => s.completeReview)
  const recordAttempt = useStore((s) => s.recordAttempt)

  async function exec(check: boolean) {
    setBusy(true)
    setVerdict(null)
    const res = await runSql(code)
    setResult(res)
    if (check) {
      let pass = false
      if (!res.error) {
        const expected = await runSql(ex.solution)
        pass = resultsMatch(res, expected, ex.ordered ?? false)
      }
      recordAttempt(ex.id, pass)
      if (pass) {
        setVerdict('pass')
        if (review) completeReview(ex.id, attempts === 0)
        else passExercise(ex.id)
      } else {
        setVerdict('fail')
        setAttempts((a) => a + 1)
      }
    }
    setBusy(false)
  }

  return (
    <div className="card">
      <div className="row" style={{ marginBottom: 8 }}>
        <strong className="grow">
          🧪 {ex.title} {done && '✅'}
        </strong>
        <span className={`pill ${review ? 'gold' : 'accent'}`}>
          {review ? 'Review · 10 XP' : 'SQL · 25 XP'}
        </span>
      </div>
      <Md src={ex.prompt} />
      <details className="hintbox">
        <summary>🗄️ Database schema (NovaMart)</summary>
        <Md src={SQL_SCHEMA_MD} />
      </details>
      <div className="editor-wrap">
        <CodeMirror
          value={code}
          onChange={setCode}
          theme={oneDark}
          extensions={[sql()]}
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
      </div>
      {verdict === 'pass' && (
        <div className="verdict pass">✅ {review ? 'Retained! Review logged. +10 XP' : done ? 'Correct! Nice work.' : 'Correct! +25 XP'}</div>
      )}
      {verdict === 'fail' && (
        <div className="verdict fail">
          ❌ {result?.error ? 'SQL error — check the message below.' : "Results don't match the expected output yet."}
        </div>
      )}
      {result?.error && <div className="output err">{result.error}</div>}
      {result && !result.error && <ResultTable res={result} />}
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
      {showSolution && <div className="output" style={{ color: '#c9d6f5' }}>{ex.solution}</div>}
    </div>
  )
}

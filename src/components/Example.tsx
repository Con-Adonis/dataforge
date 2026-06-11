import { useState } from 'react'
import type { ExampleBlock } from '../lib/types'
import { runPython } from '../lib/pyRunner'
import { runSql, type SqlResult } from '../lib/sqlRunner'
import { Md } from './Md'

export function Example({ ex }: { ex: ExampleBlock }) {
  const [output, setOutput] = useState<string | null>(null)
  const [sqlRes, setSqlRes] = useState<SqlResult | null>(null)
  const [busy, setBusy] = useState(false)

  async function run() {
    setBusy(true)
    if (ex.lang === 'python') {
      const res = await runPython(ex.code)
      setOutput(res.ok ? res.output || '(no output)' : `${res.output}\n${res.error ?? ''}`.trim())
    } else {
      const res = await runSql(ex.code)
      setSqlRes(res)
    }
    setBusy(false)
  }

  return (
    <div className="card">
      <strong>📖 {ex.title}</strong>
      {ex.md && <Md src={ex.md} />}
      <pre className="output" style={{ color: '#c9d6f5' }}>{ex.code}</pre>
      <button className="btn ghost small" disabled={busy} onClick={run}>
        {busy ? 'running…' : '▶ Run this example'}
      </button>
      {output !== null && <div className="output">{output}</div>}
      {sqlRes &&
        (sqlRes.error ? (
          <div className="output err">{sqlRes.error}</div>
        ) : (
          <div className="result-table">
            <table>
              <thead>
                <tr>{sqlRes.columns.map((c) => <th key={c}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {sqlRes.rows.slice(0, 25).map((row, i) => (
                  <tr key={i}>
                    {row.map((v, j) => (
                      <td key={j}>
                        {v === null ? 'NULL' : typeof v === 'number' ? Math.round(v * 100) / 100 : String(v)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
    </div>
  )
}

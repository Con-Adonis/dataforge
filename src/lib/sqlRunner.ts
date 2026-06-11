/**
 * Runs SQL on-device via sql.js (SQLite compiled to WebAssembly).
 * The wasm binary is bundled with the app, so SQL works offline out of the box.
 */
import initSqlJs from 'sql.js'
import type { SqlJsStatic } from 'sql.js'
import { SQL_SEED } from '../content/sqlSeed'

let sqlPromise: Promise<SqlJsStatic> | null = null

function getSqlJs(): Promise<SqlJsStatic> {
  if (!sqlPromise) {
    sqlPromise = initSqlJs({ locateFile: () => `${import.meta.env.BASE_URL}sql-wasm.wasm` })
  }
  return sqlPromise
}

export interface SqlResult {
  columns: string[]
  rows: (string | number | null | Uint8Array)[][]
  error?: string
}

export async function runSql(query: string): Promise<SqlResult> {
  const SQL = await getSqlJs()
  const db = new SQL.Database()
  try {
    db.run(SQL_SEED)
    const res = db.exec(query)
    if (res.length === 0) return { columns: [], rows: [] }
    const last = res[res.length - 1]
    return { columns: last.columns, rows: last.values }
  } catch (e) {
    return { columns: [], rows: [], error: e instanceof Error ? e.message : String(e) }
  } finally {
    db.close()
  }
}

function normCell(v: string | number | null | Uint8Array): string {
  if (v === null) return 'NULL'
  if (typeof v === 'number') return String(Math.round(v * 1e6) / 1e6)
  return String(v)
}

/** Compare two result sets; row order ignored unless `ordered` is true. */
export function resultsMatch(a: SqlResult, b: SqlResult, ordered: boolean): boolean {
  if (a.error || b.error) return false
  if (a.columns.length !== b.columns.length) return false
  if (a.rows.length !== b.rows.length) return false
  const ser = (r: SqlResult) => {
    const rows = r.rows.map((row) => row.map(normCell).join(''))
    if (!ordered) rows.sort()
    return rows.join('')
  }
  return ser(a) === ser(b)
}

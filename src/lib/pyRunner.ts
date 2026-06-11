/**
 * Runs Python on-device via Pyodide (CPython compiled to WebAssembly).
 * The runtime (~12 MB) is fetched once from the CDN and then served from the
 * service-worker cache, so Python exercises work fully offline afterwards.
 */
const PYODIDE_VERSION = 'v0.27.7'
const PYODIDE_BASE = `https://cdn.jsdelivr.net/pyodide/${PYODIDE_VERSION}/full/`

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let pyodidePromise: Promise<any> | null = null

export type PyStatus = 'idle' | 'loading' | 'ready' | 'error'

const statusListeners = new Set<(s: PyStatus) => void>()
let currentStatus: PyStatus = 'idle'

function setStatus(s: PyStatus) {
  currentStatus = s
  statusListeners.forEach((fn) => fn(s))
}

export function getPyStatus(): PyStatus {
  return currentStatus
}

export function onPyStatus(fn: (s: PyStatus) => void): () => void {
  statusListeners.add(fn)
  return () => statusListeners.delete(fn)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function loadPyodideRuntime(): Promise<any> {
  if (!pyodidePromise) {
    setStatus('loading')
    pyodidePromise = (async () => {
      const mod = await import(/* @vite-ignore */ `${PYODIDE_BASE}pyodide.mjs`)
      const py = await mod.loadPyodide({ indexURL: PYODIDE_BASE })
      setStatus('ready')
      return py
    })().catch((e) => {
      pyodidePromise = null
      setStatus('error')
      throw e
    })
  }
  return pyodidePromise
}

export interface RunResult {
  ok: boolean
  output: string
  error?: string
}

function formatPyError(e: unknown): string {
  const msg = e instanceof Error ? e.message : String(e)
  // Pyodide tracebacks include internal frames; keep from the user's code down.
  const lines = msg.split('\n')
  const fileIdx = lines.findIndex((l) => l.includes('File "<exec>"'))
  const trimmed = fileIdx > 0 ? lines.slice(fileIdx) : lines
  return trimmed.join('\n').trim()
}

export async function runPython(code: string): Promise<RunResult> {
  const py = await loadPyodideRuntime()
  let out = ''
  py.setStdout({ batched: (s: string) => (out += s + '\n') })
  py.setStderr({ batched: (s: string) => (out += s + '\n') })
  // Fresh namespace per run so exercises don't leak state into each other.
  const ns = py.globals.get('dict')()
  try {
    await py.loadPackagesFromImports(code)
    await py.runPythonAsync(code, { globals: ns })
    return { ok: true, output: out.trimEnd() }
  } catch (e) {
    return { ok: false, output: out.trimEnd(), error: formatPyError(e) }
  } finally {
    ns.destroy()
  }
}

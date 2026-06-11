import { useEffect, useState } from 'react'
import { LIBRARY } from '../content'
import type { ReadingCategory } from '../lib/types'
import { useStore } from '../lib/store'
import { getFeed, loadCachedFeed, type FeedCache } from '../lib/feed'

const CATEGORIES: (ReadingCategory | 'All')[] = [
  'All',
  'Foundational Papers',
  'ML & AI',
  'Tools & Engineering',
  'Career & Practice',
]

function ago(ts: number): string {
  const mins = Math.round((Date.now() - ts) / 60000)
  if (mins < 60) return `${mins} min ago`
  const hrs = Math.round(mins / 60)
  return hrs < 24 ? `${hrs}h ago` : `${Math.round(hrs / 24)}d ago`
}

function LiveFeed() {
  const [feed, setFeed] = useState<FeedCache | null>(loadCachedFeed())
  const [busy, setBusy] = useState(false)
  const [open, setOpen] = useState(false)

  // Auto-refresh on page visit when the cache is stale (or empty).
  useEffect(() => {
    let cancelled = false
    getFeed().then((f) => !cancelled && setFeed(f)).catch(() => {})
    return () => {
      cancelled = true
    }
  }, [])

  async function refresh() {
    setBusy(true)
    try {
      setFeed(await getFeed(true))
    } finally {
      setBusy(false)
    }
  }

  const items = feed?.items ?? []
  return (
    <div className="card">
      <div className="row" style={{ marginBottom: 4 }}>
        <strong className="grow">📡 Live from the field</strong>
        <button className="btn ghost small" disabled={busy} onClick={refresh}>
          {busy ? '…' : '↻ Refresh'}
        </button>
      </div>
      <div className="sub" style={{ margin: '0 0 8px', fontSize: 12 }}>
        Trending ML/AI papers + top data stories. Auto-updates every 12h
        {feed && feed.fetchedAt > 0 ? ` · updated ${ago(feed.fetchedAt)}` : ''}
        {!navigator.onLine ? ' · offline, showing cached' : ''}
      </div>
      {items.length === 0 ? (
        <div className="sub" style={{ margin: 0 }}>
          {navigator.onLine ? 'Loading feed…' : 'Connect once to populate the live feed — it works offline after.'}
        </div>
      ) : (
        (open ? items : items.slice(0, 5)).map((it) => (
          <a key={it.id} href={it.url} target="_blank" rel="noreferrer" style={{ display: 'block', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>
              {it.source === 'Papers' ? '📄' : '🗞️'} {it.title}
            </div>
            <div className="sub" style={{ margin: '2px 0 0', fontSize: 12 }}>
              {it.source} · {it.meta}
            </div>
            {it.summary && open && (
              <div className="sub" style={{ margin: '4px 0 0', fontSize: 12.5 }}>{it.summary}</div>
            )}
          </a>
        ))
      )}
      {items.length > 5 && (
        <button className="btn ghost small" style={{ marginTop: 10 }} onClick={() => setOpen(!open)}>
          {open ? 'Show less' : `Show all ${items.length}`}
        </button>
      )}
    </div>
  )
}

export function LibraryPage() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('All')
  const s = useStore()
  const items = LIBRARY.filter((i) => cat === 'All' || i.category === cat)
  const readCount = Object.keys(s.readDone).length

  return (
    <div className="page">
      <h1>Reading Library 📚</h1>
      <p className="sub">
        Curated papers, tools and essays that separate candidates who <em>did a course</em> from candidates who{' '}
        <em>know the field</em>. {readCount}/{LIBRARY.length} read.
      </p>
      <LiveFeed />
      <div className="section-label">Curated essentials</div>
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 8, marginBottom: 6 }}>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className="btn small"
            style={{
              whiteSpace: 'nowrap',
              background: cat === c ? undefined : 'var(--card-2)',
              color: cat === c ? undefined : 'var(--text)',
              border: cat === c ? 'none' : '1px solid var(--border)',
            }}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>
      {items.map((item) => {
        const read = !!s.readDone[item.id]
        return (
          <div key={item.id} className="card">
            <div className="row" style={{ marginBottom: 4 }}>
              <strong className="grow">{read ? '✅ ' : ''}{item.title}</strong>
              <span className="pill">{item.minutes} min</span>
            </div>
            <div className="sub" style={{ margin: '0 0 6px', fontSize: 12 }}>
              {item.author}
              {item.year ? ` · ${item.year}` : ''} · {item.category}
            </div>
            <p style={{ fontSize: 14, margin: '0 0 6px' }}>{item.summary}</p>
            <p style={{ fontSize: 13, margin: '0 0 10px', color: 'var(--accent-2)' }}>💡 {item.why}</p>
            <div className="row">
              <a className="btn ghost small" href={item.url} target="_blank" rel="noreferrer">
                Open ↗
              </a>
              {!read && (
                <button className="btn small" onClick={() => s.markRead(item.id)}>
                  Mark read (+10 XP)
                </button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

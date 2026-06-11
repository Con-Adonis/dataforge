/**
 * Auto-updating industry feed, fully client-side (no backend, no keys):
 *  - Trending ML/AI papers from the Hugging Face daily-papers API (curated,
 *    CORS-enabled; raw arXiv blocks browser CORS)
 *  - High-signal data/ML stories from the Hacker News (Algolia) API
 *
 * Results are cached in localStorage and refreshed automatically when older
 * than 12 hours (and the device is online), so the feed still renders offline.
 */
export interface FeedItem {
  id: string
  title: string
  url: string
  source: 'Papers' | 'Hacker News'
  meta: string
  summary?: string
}

export interface FeedCache {
  fetchedAt: number
  items: FeedItem[]
}

const CACHE_KEY = 'dataforge-feed'
const MAX_AGE_MS = 12 * 60 * 60 * 1000

export function loadCachedFeed(): FeedCache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    return raw ? (JSON.parse(raw) as FeedCache) : null
  } catch {
    return null
  }
}

interface HfPaper {
  paper?: {
    id?: string
    title?: string
    summary?: string
    publishedAt?: string
    authors?: { name?: string }[]
  }
}

async function fetchPapers(): Promise<FeedItem[]> {
  const res = await fetch('https://huggingface.co/api/daily_papers?limit=8')
  if (!res.ok) throw new Error(`HF ${res.status}`)
  const data = (await res.json()) as HfPaper[]
  return data
    .filter((d) => d.paper?.title && d.paper?.id)
    .map((d) => {
      const p = d.paper!
      const authors = (p.authors ?? []).map((a) => a.name).filter(Boolean).slice(0, 3) as string[]
      const summary = (p.summary ?? '').replace(/\s+/g, ' ').trim()
      return {
        id: `paper-${p.id}`,
        title: p.title!.replace(/\s+/g, ' ').trim(),
        url: `https://arxiv.org/abs/${p.id}`,
        source: 'Papers' as const,
        meta: `${authors.join(', ')}${(p.authors?.length ?? 0) > 3 ? ' et al.' : ''} · ${(p.publishedAt ?? '').slice(0, 10)}`,
        summary: summary.length > 220 ? summary.slice(0, 217) + '…' : summary || undefined,
      }
    })
}

/**
 * Relevance gate: only stories clearly about data/ML/AI pass. Full-text search
 * matches loosely, so titles are re-checked against the domain vocabulary.
 */
const RELEVANT =
  /\b(data|machine.?learning|deep.?learning|ml|ai|llm|gpt|claude|gemini|model(s|ing)?|analytics|statistic\w*|sql|python|pandas|pytorch|tensorflow|neural|dataset|embedding|rag|transformer|forecast\w*|a\/b test\w*|database)\b/i

interface HnHit {
  objectID: string
  title: string
  url: string | null
  points: number
  created_at: string
}

async function fetchHackerNews(): Promise<FeedItem[]> {
  const queries = ['%22machine%20learning%22', '%22data%20science%22']
  const results = await Promise.all(
    queries.map(async (q) => {
      const res = await fetch(
        `https://hn.algolia.com/api/v1/search_by_date?query=${q}&tags=story&numericFilters=points%3E40&hitsPerPage=10`,
      )
      if (!res.ok) throw new Error(`HN ${res.status}`)
      return ((await res.json()) as { hits: HnHit[] }).hits
    }),
  )
  const seen = new Set<string>()
  return results
    .flat()
    .filter((h) => {
      if (!h.title || seen.has(h.objectID) || !RELEVANT.test(h.title)) return false
      seen.add(h.objectID)
      return true
    })
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
    .slice(0, 8)
    .map((h) => ({
      id: `hn-${h.objectID}`,
      title: h.title,
      url: h.url ?? `https://news.ycombinator.com/item?id=${h.objectID}`,
      source: 'Hacker News' as const,
      meta: `▲ ${h.points} points · ${h.created_at.slice(0, 10)}`,
    }))
}

/**
 * Returns the freshest feed available. Uses the cache when young or offline;
 * otherwise refetches and updates the cache. Partial failures degrade
 * gracefully (one source down ≠ empty feed).
 */
export async function getFeed(force = false): Promise<FeedCache> {
  const cached = loadCachedFeed()
  const fresh = cached && Date.now() - cached.fetchedAt < MAX_AGE_MS
  if (cached && fresh && !force) return cached
  if (!navigator.onLine) return cached ?? { fetchedAt: 0, items: [] }

  const [papers, hn] = await Promise.allSettled([fetchPapers(), fetchHackerNews()])
  const a = papers.status === 'fulfilled' ? papers.value : []
  const b = hn.status === 'fulfilled' ? hn.value : []
  if (a.length + b.length === 0) return cached ?? { fetchedAt: 0, items: [] }

  // Interleave sources so the list isn't one block of papers then one of news.
  const mixed: FeedItem[] = []
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (b[i]) mixed.push(b[i])
    if (a[i]) mixed.push(a[i])
  }

  const result = { fetchedAt: Date.now(), items: mixed }
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(result))
  } catch {
    // storage full — serve without caching
  }
  return result
}

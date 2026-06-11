/**
 * The adaptive learning engine. Two mechanisms, both grounded in learning science:
 *
 * 1. Spaced repetition — every quiz/exercise you complete is rescheduled for
 *    review at expanding intervals (1 → 3 → 7 → 16 → 35 → 60 days; a failed
 *    review resets to 1 day). Retrieval right before forgetting is the single
 *    best-evidenced way to make learning stick.
 *
 * 2. Weakness targeting — attempt history per item rolls up to an error rate
 *    per track, and the daily recommendation steers you to the weakest
 *    in-progress skill instead of whatever is next in the menu.
 */
import { TRACKS } from '../content'
import type { ExerciseBlock, Lesson, QuizBlock, Track } from './types'
import { dayKey, type AppState } from './store'

export interface ItemRef {
  id: string
  kind: 'quiz' | 'exercise'
  block: QuizBlock | ExerciseBlock
  lesson: Lesson
  track: Track
}

const INDEX = new Map<string, ItemRef>()
for (const track of TRACKS) {
  for (const lesson of track.lessons) {
    for (const block of lesson.blocks) {
      if (block.kind === 'exercise' || block.kind === 'quiz') {
        INDEX.set(block.id, { id: block.id, kind: block.kind, block, lesson, track })
      }
    }
  }
}

export function itemRef(id: string): ItemRef | undefined {
  return INDEX.get(id)
}

/** Items whose review is due today or overdue, most overdue first. */
export function dueReviews(state: Pick<AppState, 'reviews'>, limit = 6): ItemRef[] {
  const today = dayKey()
  return Object.entries(state.reviews)
    .filter(([, r]) => r.due <= today)
    .sort((a, b) => (a[1].due < b[1].due ? -1 : 1))
    .map(([id]) => INDEX.get(id))
    .filter((x): x is ItemRef => !!x)
    .slice(0, limit)
}

export function dueReviewCount(state: Pick<AppState, 'reviews'>): number {
  const today = dayKey()
  return Object.values(state.reviews).filter((r) => r.due <= today).length
}

/** Error rate across all attempted items in a track (0 if untouched). */
export function trackErrorRate(state: Pick<AppState, 'attempts'>, trackId: string): number {
  let fails = 0
  let total = 0
  for (const ref of INDEX.values()) {
    if (ref.track.id !== trackId) continue
    const a = state.attempts[ref.id]
    if (!a) continue
    fails += a.fails
    total += a.fails + a.passes
  }
  return total === 0 ? 0 : fails / total
}

export interface Recommendation {
  track: Track
  lesson: Lesson
  reason: string
}

/**
 * The daily pick: weakest in-progress track first (error rate ≥ 25% reads as
 * "shaky"), otherwise continue the furthest-along unfinished track, otherwise
 * start the next track in curriculum order.
 */
export function recommendNextLesson(
  state: Pick<AppState, 'lessonsDone' | 'attempts'>,
): Recommendation | null {
  const unfinished = TRACKS.map((track) => {
    const done = track.lessons.filter((l) => state.lessonsDone[l.id]).length
    return { track, done, total: track.lessons.length }
  }).filter((t) => t.done < t.total)

  if (unfinished.length === 0) return null

  const inProgress = unfinished.filter((t) => t.done > 0)
  if (inProgress.length > 0) {
    const ranked = [...inProgress].sort(
      (a, b) => trackErrorRate(state, b.track.id) - trackErrorRate(state, a.track.id),
    )
    const weakest = ranked[0]
    const err = trackErrorRate(state, weakest.track.id)
    const pick = err >= 0.25 ? weakest : inProgress.sort((a, b) => b.done / b.total - a.done / a.total)[0]
    const lesson = pick.track.lessons.find((l) => !state.lessonsDone[l.id])!
    return {
      track: pick.track,
      lesson,
      reason:
        pick === weakest && err >= 0.25
          ? `Your ${pick.track.title} accuracy is ${Math.round((1 - err) * 100)}% — shore it up before moving on`
          : `Continue ${pick.track.title} — ${pick.done}/${pick.total} lessons down`,
    }
  }

  const first = unfinished[0]
  return {
    track: first.track,
    lesson: first.track.lessons[0],
    reason: `Start ${first.track.title} — the next skill in the curriculum`,
  }
}

/** Per-track mastery (completion × accuracy) for the profile skill readout. */
export function trackMastery(
  state: Pick<AppState, 'lessonsDone' | 'attempts'>,
  trackId: string,
): { completion: number; accuracy: number } {
  const track = TRACKS.find((t) => t.id === trackId)
  if (!track) return { completion: 0, accuracy: 1 }
  const completion = track.lessons.filter((l) => state.lessonsDone[l.id]).length / track.lessons.length
  return { completion, accuracy: 1 - trackErrorRate(state, trackId) }
}

import { useEffect } from 'react'
import { useStore, effectiveStreak } from './store'
import { TRACKS } from '../content'

const TRACK_BADGE: Record<string, string> = {
  'sql-foundations': 'sql-slayer',
  'python-foundations': 'pythonista',
  'data-wrangling': 'wrangler',
  statistics: 'statistician',
  'machine-learning': 'ml-initiate',
  'interview-prep': 'interview-ready',
}

export function trackProgress(trackId: string, lessonsDone: Record<string, boolean>): number {
  const track = TRACKS.find((t) => t.id === trackId)
  if (!track || track.lessons.length === 0) return 0
  const done = track.lessons.filter((l) => lessonsDone[l.id]).length
  return done / track.lessons.length
}

/** Watches progress and awards badges as thresholds are crossed. */
export function useBadgeWatcher() {
  const s = useStore()
  useEffect(() => {
    const award = useStore.getState().awardBadge
    if (Object.keys(s.lessonsDone).length >= 1) award('first-steps')
    if (Object.keys(s.exercisesDone).length >= 1) award('code-runner')
    if (s.quizCorrectCount >= 10) award('quiz-whiz')
    const streak = effectiveStreak(s)
    if (streak >= 3) award('streak-3')
    if (streak >= 7) award('streak-7')
    if (streak >= 30) award('streak-30')
    if (s.xp >= 500) award('xp-500')
    if (s.xp >= 2000) award('xp-2000')
    if (s.xp >= 5000) award('xp-5000')
    const projectsDone = Object.keys(s.projectsDone).length
    if (projectsDone >= 1) award('first-project')
    if (projectsDone >= 3) award('three-projects')
    if (Object.keys(s.readDone).length >= 10) award('bookworm')
    for (const [trackId, badgeId] of Object.entries(TRACK_BADGE)) {
      if (trackProgress(trackId, s.lessonsDone) >= 1) award(badgeId)
    }
  }, [s])
}

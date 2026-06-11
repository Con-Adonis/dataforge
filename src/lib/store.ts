import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { XP } from './gamification'

export function dayKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function addDaysKey(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return dayKey(d)
}

function yesterdayKey(): string {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return dayKey(d)
}

export interface ReviewState {
  due: string
  interval: number
}

export interface AppState {
  xp: number
  xpToday: number
  todayKey: string
  streak: number
  bestStreak: number
  lastActive: string
  lessonsDone: Record<string, boolean>
  exercisesDone: Record<string, boolean>
  quizzesDone: Record<string, boolean>
  quizCorrectCount: number
  projectSteps: Record<string, Record<number, boolean>>
  projectsDone: Record<string, boolean>
  readDone: Record<string, boolean>
  badges: Record<string, string>
  lastXpGain: { amount: number; at: number } | null
  /** Per-item attempt history — feeds the adaptive recommendation engine. */
  attempts: Record<string, { fails: number; passes: number }>
  /** Spaced-repetition schedule per completed quiz/exercise. */
  reviews: Record<string, ReviewState>
  reviewsCompleted: number

  addXp: (n: number) => void
  recordAttempt: (id: string, ok: boolean) => void
  passExercise: (id: string) => void
  answerQuiz: (id: string, firstTry: boolean) => void
  completeReview: (id: string, success: boolean) => void
  /** Migration: items completed before spaced repetition existed get scheduled. */
  backfillReviews: () => void
  completeLesson: (id: string) => void
  toggleProjectStep: (projectId: string, step: number, totalSteps: number) => void
  markRead: (id: string) => void
  awardBadge: (id: string) => void
  resetAll: () => void
}

const initial = {
  xp: 0,
  xpToday: 0,
  todayKey: dayKey(),
  streak: 0,
  bestStreak: 0,
  lastActive: '',
  lessonsDone: {},
  exercisesDone: {},
  quizzesDone: {},
  quizCorrectCount: 0,
  projectSteps: {},
  projectsDone: {},
  readDone: {},
  badges: {},
  lastXpGain: null,
  attempts: {},
  reviews: {},
  reviewsCompleted: 0,
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initial,

      addXp: (n) => {
        const s = get()
        const today = dayKey()
        let { streak, bestStreak, lastActive, xpToday } = s
        if (s.todayKey !== today) xpToday = 0
        if (lastActive !== today) {
          streak = lastActive === yesterdayKey() ? streak + 1 : 1
          bestStreak = Math.max(bestStreak, streak)
          lastActive = today
        }
        set({
          xp: s.xp + n,
          xpToday: xpToday + n,
          todayKey: today,
          streak,
          bestStreak,
          lastActive,
          lastXpGain: { amount: n, at: Date.now() },
        })
      },

      recordAttempt: (id, ok) => {
        set((s) => {
          const cur = s.attempts[id] ?? { fails: 0, passes: 0 }
          return {
            attempts: {
              ...s.attempts,
              [id]: ok
                ? { ...cur, passes: cur.passes + 1 }
                : { ...cur, fails: cur.fails + 1 },
            },
          }
        })
      },

      passExercise: (id) => {
        if (get().exercisesDone[id]) return
        set((s) => ({
          exercisesDone: { ...s.exercisesDone, [id]: true },
          // first review lands sooner if the item took multiple attempts
          reviews: {
            ...s.reviews,
            [id]: (s.attempts[id]?.fails ?? 0) > 0
              ? { due: addDaysKey(1), interval: 1 }
              : { due: addDaysKey(3), interval: 3 },
          },
        }))
        get().addXp(XP.exercise)
      },

      answerQuiz: (id, firstTry) => {
        if (get().quizzesDone[id]) return
        set((s) => ({
          quizzesDone: { ...s.quizzesDone, [id]: true },
          quizCorrectCount: s.quizCorrectCount + 1,
          reviews: {
            ...s.reviews,
            [id]: firstTry
              ? { due: addDaysKey(3), interval: 3 }
              : { due: addDaysKey(1), interval: 1 },
          },
        }))
        get().addXp(firstTry ? XP.quizFirstTry : XP.quizRetry)
      },

      completeReview: (id, success) => {
        const r = get().reviews[id]
        if (!r) return
        // SM-2-lite: success expands the interval (1→3→7→16→35→60 cap),
        // failure resets to 1 day.
        const interval = success ? Math.min(Math.max(Math.round(r.interval * 2.2), r.interval + 1), 60) : 1
        set((s) => ({
          reviews: { ...s.reviews, [id]: { due: addDaysKey(interval), interval } },
          reviewsCompleted: s.reviewsCompleted + 1,
        }))
        get().addXp(XP.review)
      },

      backfillReviews: () => {
        const s = get()
        const missing = [...Object.keys(s.exercisesDone), ...Object.keys(s.quizzesDone)].filter(
          (id) => !s.reviews[id],
        )
        if (missing.length === 0) return
        const added: Record<string, ReviewState> = {}
        for (const id of missing) added[id] = { due: addDaysKey(3), interval: 3 }
        set({ reviews: { ...s.reviews, ...added } })
      },

      completeLesson: (id) => {
        if (get().lessonsDone[id]) return
        set((s) => ({ lessonsDone: { ...s.lessonsDone, [id]: true } }))
        get().addXp(XP.lessonBonus)
      },

      toggleProjectStep: (projectId, step, totalSteps) => {
        const s = get()
        const cur = { ...(s.projectSteps[projectId] ?? {}) }
        const turningOn = !cur[step]
        cur[step] = turningOn
        set({ projectSteps: { ...s.projectSteps, [projectId]: cur } })
        if (turningOn) get().addXp(XP.projectStep)
        const allDone = Array.from({ length: totalSteps }, (_, i) => cur[i]).every(Boolean)
        if (allDone && !get().projectsDone[projectId]) {
          set((st) => ({ projectsDone: { ...st.projectsDone, [projectId]: true } }))
          get().addXp(XP.projectBonus)
        }
      },

      markRead: (id) => {
        if (get().readDone[id]) return
        set((s) => ({ readDone: { ...s.readDone, [id]: true } }))
        get().addXp(XP.reading)
      },

      awardBadge: (id) => {
        if (get().badges[id]) return
        set((s) => ({ badges: { ...s.badges, [id]: new Date().toISOString() } }))
      },

      resetAll: () => set({ ...initial }),
    }),
    { name: 'dataforge-progress' },
  ),
)

/** Streak shown in the UI: 0 if the chain is broken (no activity today or yesterday). */
export function effectiveStreak(s: Pick<AppState, 'streak' | 'lastActive'>): number {
  if (s.lastActive === dayKey() || s.lastActive === yesterdayKey()) return s.streak
  return 0
}

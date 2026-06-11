export type Lang = 'python' | 'sql'

export interface ConceptBlock {
  kind: 'concept'
  title: string
  md: string
}

export interface ExampleBlock {
  kind: 'example'
  title: string
  md?: string
  code: string
  lang: Lang
}

export interface ExerciseBlock {
  kind: 'exercise'
  id: string
  title: string
  prompt: string
  lang: Lang
  starter: string
  solution: string
  /** Python only: test code appended after the user's code; raise AssertionError to fail. */
  tests?: string
  /** SQL only: compare row order too (when the task requires ORDER BY). */
  ordered?: boolean
  hint?: string
}

export interface QuizBlock {
  kind: 'quiz'
  id: string
  question: string
  choices: string[]
  answer: number
  explain: string
}

export type Block = ConceptBlock | ExampleBlock | ExerciseBlock | QuizBlock

export interface Lesson {
  id: string
  title: string
  minutes: number
  blocks: Block[]
}

export interface Track {
  id: string
  title: string
  tagline: string
  icon: string
  color: string
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  lessons: Lesson[]
}

export interface Project {
  id: string
  title: string
  difficulty: 'Starter' | 'Intermediate' | 'Advanced'
  domain: string
  skills: string[]
  brief: string
  datasets: { name: string; url: string }[]
  steps: string[]
  /** Required deployment steps — the project isn't complete until it's live. */
  shipSteps: string[]
  /** IDs into DEPLOY_GUIDES: opt-in tutorials for the non-core mechanics. */
  guides: string[]
  impress: string[]
  resumeBullets: string[]
  xp: number
}

export type ReadingCategory =
  | 'Foundational Papers'
  | 'ML & AI'
  | 'Tools & Engineering'
  | 'Career & Practice'

export interface ReadingItem {
  id: string
  title: string
  author?: string
  year?: number
  category: ReadingCategory
  url: string
  minutes: number
  summary: string
  why: string
}

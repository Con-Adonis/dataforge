export const XP = {
  exercise: 25,
  quizFirstTry: 15,
  quizRetry: 5,
  lessonBonus: 50,
  projectStep: 20,
  projectBonus: 150,
  reading: 10,
  review: 10,
}

export const DAILY_GOAL = 60

export interface LevelInfo {
  level: number
  title: string
  min: number
  next: number | null
}

const LEVELS: { title: string; min: number }[] = [
  { title: 'Data Curious', min: 0 },
  { title: 'Spreadsheet Survivor', min: 100 },
  { title: 'Query Cadet', min: 250 },
  { title: 'Insight Apprentice', min: 500 },
  { title: 'Junior Analyst', min: 850 },
  { title: 'Data Analyst', min: 1300 },
  { title: 'Senior Analyst', min: 1900 },
  { title: 'Data Scientist', min: 2700 },
  { title: 'Senior Data Scientist', min: 3700 },
  { title: 'ML Engineer', min: 5000 },
  { title: 'Staff Data Scientist', min: 6600 },
  { title: 'Principal / Data Legend', min: 8500 },
]

export function levelFor(xp: number): LevelInfo {
  let idx = 0
  for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].min) idx = i
  return {
    level: idx + 1,
    title: LEVELS[idx].title,
    min: LEVELS[idx].min,
    next: idx + 1 < LEVELS.length ? LEVELS[idx + 1].min : null,
  }
}

export interface BadgeDef {
  id: string
  name: string
  icon: string
  desc: string
}

export const BADGES: BadgeDef[] = [
  { id: 'first-steps', name: 'First Steps', icon: '🐣', desc: 'Complete your first lesson' },
  { id: 'code-runner', name: 'Code Runner', icon: '⚡', desc: 'Pass your first coding exercise' },
  { id: 'quiz-whiz', name: 'Quiz Whiz', icon: '🧠', desc: 'Answer 10 quiz questions correctly' },
  { id: 'streak-3', name: 'Warming Up', icon: '🔥', desc: 'Reach a 3-day streak' },
  { id: 'streak-7', name: 'On Fire', icon: '🚒', desc: 'Reach a 7-day streak' },
  { id: 'streak-30', name: 'Unstoppable', icon: '🌋', desc: 'Reach a 30-day streak' },
  { id: 'xp-500', name: 'Half-K Club', icon: '🥉', desc: 'Earn 500 XP' },
  { id: 'xp-2000', name: '2K Grinder', icon: '🥈', desc: 'Earn 2,000 XP' },
  { id: 'xp-5000', name: '5K Forged', icon: '🥇', desc: 'Earn 5,000 XP' },
  { id: 'sql-slayer', name: 'SQL Slayer', icon: '🗡️', desc: 'Finish the SQL Foundations track' },
  { id: 'pythonista', name: 'Pythonista', icon: '🐍', desc: 'Finish the Python Foundations track' },
  { id: 'wrangler', name: 'Data Wrangler', icon: '🤠', desc: 'Finish the Pandas & NumPy track' },
  { id: 'statistician', name: 'Statistician', icon: '📐', desc: 'Finish the Statistics track' },
  { id: 'ml-initiate', name: 'ML Initiate', icon: '🤖', desc: 'Finish the Machine Learning track' },
  { id: 'first-project', name: 'Portfolio Born', icon: '💼', desc: 'Complete your first project' },
  { id: 'three-projects', name: 'Triple Threat', icon: '🏗️', desc: 'Complete 3 portfolio projects' },
  { id: 'bookworm', name: 'Bookworm', icon: '📚', desc: 'Read 10 library items' },
  { id: 'interview-ready', name: 'Interview Ready', icon: '🎯', desc: 'Finish the Interview Prep track' },
]

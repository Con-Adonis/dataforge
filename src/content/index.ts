import type { Track } from '../lib/types'
import { sqlTrack } from './tracks/sql'
import { pythonTrack } from './tracks/python'
import { pandasTrack } from './tracks/pandas'
import { statsTrack } from './tracks/stats'
import { vizTrack } from './tracks/viz'
import { mlTrack } from './tracks/ml'
import { interviewTrack } from './tracks/interview'

export const TRACKS: Track[] = [
  sqlTrack,
  pythonTrack,
  pandasTrack,
  statsTrack,
  vizTrack,
  mlTrack,
  interviewTrack,
]

export { PROJECTS } from './projects'
export { LIBRARY } from './library'

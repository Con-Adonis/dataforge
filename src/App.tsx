import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Home } from './pages/Home'
import { TrackPage } from './pages/TrackPage'
import { LessonPage } from './pages/LessonPage'
import { ProjectsPage, ProjectPage } from './pages/ProjectsPage'
import { LibraryPage } from './pages/LibraryPage'
import { ProfilePage } from './pages/ProfilePage'
import { ReviewPage } from './pages/ReviewPage'
import { TabBar } from './components/TabBar'
import { XpToast } from './components/XpToast'
import { useBadgeWatcher } from './lib/badges'
import { useStore } from './lib/store'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

function Shell() {
  useBadgeWatcher()
  useEffect(() => useStore.getState().backfillReviews(), [])
  return (
    <>
      <ScrollToTop />
      <XpToast />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/track/:trackId" element={<TrackPage />} />
        <Route path="/lesson/:trackId/:lessonId" element={<LessonPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/project/:projectId" element={<ProjectPage />} />
        <Route path="/library" element={<LibraryPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/review" element={<ReviewPage />} />
      </Routes>
      <TabBar />
    </>
  )
}

export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  )
}

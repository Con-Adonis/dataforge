import { NavLink } from 'react-router-dom'

const TABS = [
  { to: '/', icon: '🎓', label: 'Learn' },
  { to: '/projects', icon: '💼', label: 'Projects' },
  { to: '/library', icon: '📚', label: 'Library' },
  { to: '/profile', icon: '🏆', label: 'Profile' },
]

export function TabBar() {
  return (
    <nav className="tabbar">
      {TABS.map((t) => (
        <NavLink key={t.to} to={t.to} end={t.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
          <span className="ticon">{t.icon}</span>
          {t.label}
        </NavLink>
      ))}
    </nav>
  )
}

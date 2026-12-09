import { useEffect, useState } from 'react'
import '../styles/ThemeNavigation.css'

const getInitialTheme = () => {
  const savedTheme = window.localStorage.getItem('theme')

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function ThemeNavigation() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <nav className="theme-navigation" aria-label="Preferencias de visualización">
      <button
        className="theme-navigation__toggle"
        type="button"
        aria-label="Alternar tema oscuro"
        aria-pressed={theme === 'dark'}
        onClick={toggleTheme}
      >
        <span aria-hidden="true">{theme === 'dark' ? '☾' : '☀'}</span>
        <span>Tema oscuro</span>
      </button>
    </nav>
  )
}

export default ThemeNavigation

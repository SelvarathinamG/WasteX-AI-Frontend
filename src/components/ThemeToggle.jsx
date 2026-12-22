import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const label = dark ? 'Switch to light theme' : 'Switch to dark theme'

  function switchTheme() {
    const theme = dark ? 'light' : 'dark'
    const apply = () => { document.documentElement.dataset.theme = theme }
    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(apply)
    } else {
      apply()
    }
    setDark(!dark)
    try {
      localStorage.setItem('wastex.ui.theme', theme)
    } catch {
      // Private browsing can block preference storage.
    }
  }

  return (
    <button type="button" className="theme-toggle" onClick={switchTheme} title={label} aria-label={label}>
      {dark ? <Sun size={19}/> : <Moon size={19}/>}
    </button>
  )
}

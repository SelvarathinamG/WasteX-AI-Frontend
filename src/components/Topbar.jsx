import ThemeToggle from './ThemeToggle'
import EcoScene from './EcoScene'
import { LogOut, Wifi, Rows3, LayoutDashboard } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Topbar({ title, subtitle }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <>
    <header className="app-bar">
      <div className="bar-label"><LayoutDashboard size={17}/> Operations workspace</div>
      <div className="tools flex items-center gap-3">
        <ThemeToggle />
        <label className="density" title="Compact spacing">
          <input type="checkbox" aria-label="Compact spacing" />
          <Rows3 size={18} />
        </label>
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-wastex-green font-medium">
          <Wifi size={14} />
          Live
        </div>
        <div className="flex items-center gap-2 pl-4 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-navy-900 text-white flex items-center justify-center text-xs font-bold">
            {(user?.fullName || user?.businessName || user?.username || '?').charAt(0).toUpperCase()}
          </div>
          <div className="hidden md:block text-xs">
            <p className="font-semibold text-slate-700 leading-none">{user?.fullName || user?.businessName || user?.username}</p>
            <p className="text-slate-400 mt-0.5 capitalize">{user?.role}</p>
          </div>
          <button onClick={handleLogout} title="Sign out" className="ml-2 p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-wastex-red">
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
    <div className="hero">
      <EcoScene/>
      <div className="hero-copy">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
    </>
  )
}

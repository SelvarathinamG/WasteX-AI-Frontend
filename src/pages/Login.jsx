import ThemeToggle from '../components/ThemeToggle'
import EcoScene from '../components/EcoScene'
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Recycle, Loader2, ShieldCheck, Truck, Store, UserRound, LockKeyhole, ArrowRight } from 'lucide-react'
import { loginWithUsername } from '../firebase/auth'
import { isFirebaseConfigured } from '../firebase/config'
import { useToast } from '../components/Toast'
import { seedDemoData } from '../services/seedService'

const TABS = [
  { role: 'admin', label: 'Admin' },
  { role: 'collector', label: 'Collector' },
  { role: 'vendor', label: 'Vendor' }
]

const ROLE_HOME = { admin: '/admin', collector: '/collector/dashboard', vendor: '/vendor/dashboard' }

export default function Login() {
  const [tab, setTab] = useState('admin')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [seeding, setSeeding] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const toast = useToast()

  if (!isFirebaseConfigured) {
    return (
      <div className="config-screen min-h-screen flex items-center justify-center p-6">
        <ThemeToggle/>
        <div className="max-w-md text-center space-y-3">
          <h1 className="text-xl font-semibold">Firebase configuration missing</h1>
          <p className="text-sm text-slate-300">
            Copy <code className="bg-navy-800 px-1 py-0.5 rounded">.env.example</code> to{' '}
            <code className="bg-navy-800 px-1 py-0.5 rounded">.env.local</code>, fill in your Firebase project
            credentials, then restart the dev server.
          </p>
        </div>
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const profile = await loginWithUsername(username, password, tab)
      toast.success(`Welcome back, ${profile.fullName || profile.businessName || profile.username}.`)
      navigate(ROLE_HOME[tab])
    } catch (err) {
      setError(mapAuthError(err))
    } finally {
      setLoading(false)
    }
  }

  const handleSeed = async () => {
    setSeeding(true)
    try {
      const summary = await seedDemoData((msg) => toast.info(msg))
      toast.success(`Demo data ready: ${summary.bins} bins, ${summary.vehicles} vehicles, ${summary.collectors} collectors, ${summary.vendors} vendors.`)
    } catch (err) {
      toast.error(err.message || 'Failed to seed demo data.')
    } finally {
      setSeeding(false)
    }
  }

  return (
    <div className="login" data-role={tab}>
      <ThemeToggle/>
      <section className="landscape">
        <EcoScene/>
        <div className="brand"><Recycle size={34}/> WasteX AI</div>
        <h1>Smarter waste.<br/><span>Cleaner cities.</span></h1>
        <p>AI-enabled waste segregation and resource recovery</p>
      </section>
      <div className="access">
        <h2>Welcome back</h2>
        <p>Choose your role to sign in to WasteX AI.</p>
        <div>
          <div className="roles">
            {TABS.map((t) => (
              <button
                key={t.role} aria-pressed={tab === t.role}
                onClick={() => { setTab(t.role); setError('') }}
                className={`py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  tab === t.role ? 'bg-wastex-green text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t.role === 'admin' ? <ShieldCheck/> : t.role === 'collector' ? <Truck/> : <Store/>}
                {t.label}
              </button>
            ))}
          </div>

          <p className="role-note" key={tab} aria-live="polite">
            {tab === 'admin' ? 'Monitor bins, crews and fleet activity.' : tab === 'collector' ? 'Review your route and manage pickups.' : 'Check available materials and track dispatches.'}
          </p>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-xs text-slate-400" htmlFor="username">Username</label><UserRound/>
              <input
                className="w-full mt-1 bg-navy-950 border border-navy-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-wastex-green"
                id="username" value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={tab === 'admin' ? 'Selva' : tab === 'collector' ? 'arun01' : 'greencycle'}
                autoFocus
              />
            </div>
            <div>
              <label className="text-xs text-slate-400" htmlFor="password">Password</label><LockKeyhole/>
              <input
                type="password"
                className="w-full mt-1 bg-navy-950 border border-navy-700 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-wastex-green"
                id="password" value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-xs text-wastex-red bg-red-500/10 rounded-lg px-3 py-2">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-wastex-green hover:bg-wastex-greendark text-white text-sm font-semibold py-2.5 rounded-lg transition-colors disabled:opacity-60"
            >
              {loading && <Loader2 size={15} className="animate-spin" />}
              Sign in <ArrowRight size={18}/>
            </button>
          </form>

          {tab === 'vendor' && (
            <p className="text-center text-xs text-slate-400 mt-4">
              New recycling partner?{' '}
              <Link to="/vendor/register" className="text-wastex-green font-semibold hover:underline">
                Register as vendor
              </Link>
            </p>
          )}
        </div>

        <button
          onClick={handleSeed}
          disabled={seeding}
          className="w-full mt-4 text-xs text-slate-500 hover:text-slate-300 underline underline-offset-2 disabled:opacity-50"
        >
          {seeding ? 'Seeding demo data into Firebase…' : 'First time here? Seed demo data (Selva / selva2005, and more)'}
        </button>
      </div>
    </div>
  )
}

function mapAuthError(err) {
  const code = err?.code || ''
  if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found')) {
    return 'Incorrect username or password.'
  }
  if (code.includes('too-many-requests')) return 'Too many attempts. Try again shortly.'
  return err.message || 'Sign-in failed. Please try again.'
}

import { useState, useEffect } from 'react'
import {
  Lock, LogOut, Save, RotateCcw, Upload, Plus, Trash2, ArrowLeft,
  User, Briefcase, Code2, Award, GraduationCap, CheckCircle2,
  AlertCircle, Loader2, Sun, Moon, ArrowUp, ArrowDown, FileText, BookOpen,
  ThumbsUp, ThumbsDown, RefreshCw, Bot,
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import { DEFAULT_PORTFOLIO_CONTENT, resolveAsset } from '../data/defaultPortfolioContent'

const TOKEN_KEY = 'portfolio_admin_token'
const AI_FEEDBACK_STORAGE_KEY = 'portfolio_ai_feedback'

const readFileAsDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })

async function parseJsonSafe(res) {
  const text = await res.text()
  if (!text) return null
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

const InputField = ({ label, value, onChange, placeholder = '', type = 'text' }) => (
  <div>
    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">
      {label}
    </label>
    <input
      type={type}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04] text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#fbad18] focus:border-transparent outline-none transition-all"
    />
  </div>
)

const TextAreaField = ({ label, value, onChange, rows = 3, placeholder = '' }) => (
  <div>
    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">
      {label}
    </label>
    <textarea
      rows={rows}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04] text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#fbad18] focus:border-transparent outline-none transition-all resize-y"
    />
  </div>
)

const MediaUploader = ({ label, currentValue, fallbackKey, accept = 'image/*', folder = 'portfolio', resourceType = 'image', token, onUploaded }) => {
  const [uploading, setUploading] = useState(false)
  const [err, setErr] = useState('')
  const previewSrc = resolveAsset(currentValue, fallbackKey)
  const isPdf = accept.includes('pdf') || resourceType === 'raw'

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setErr('')
    setUploading(true)
    try {
      const fileData = await readFileAsDataUrl(file)
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ fileData, folder, resourceType }),
      })
      const data = await parseJsonSafe(res)
      if (!res.ok) {
        throw new Error(
          data?.message || data?.error || `Upload failed (HTTP ${res.status}). Make sure /api/upload is running (use 'vercel dev' locally or deploy to Vercel).`
        )
      }
      if (!data?.url) throw new Error('Upload succeeded but no URL was returned.')
      onUploaded(data.url)
    } catch (error) {
      setErr(error.message)
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  return (
    <div className="p-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50/70 dark:bg-white/[0.03] space-y-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-300">
          {label}
        </span>
        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#07324f] hover:bg-[#0b4870] text-[#fbad18] text-xs font-bold cursor-pointer transition-colors">
          {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
          <span>{uploading ? 'Uploading...' : 'Upload to Cloudinary'}</span>
          <input type="file" accept={accept} onChange={handleFile} disabled={uploading} className="hidden" />
        </label>
      </div>

      {!isPdf && previewSrc && (
        <div className="relative h-32 w-full rounded-xl overflow-hidden border border-gray-200 dark:border-white/10 bg-white dark:bg-black/30">
          <img src={previewSrc} alt={label} className="w-full h-full object-cover" />
        </div>
      )}

      {isPdf && previewSrc && (
        <a
          href={previewSrc}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#07324f] dark:text-[#fbad18] hover:underline"
        >
          <FileText className="w-4 h-4" />
          Preview Current CV PDF
        </a>
      )}

      <input
        type="text"
        value={currentValue || ''}
        onChange={(e) => onUploaded(e.target.value)}
        placeholder="Or paste an image/file URL..."
        className="w-full px-3 py-1.5 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-black/30 text-xs text-gray-700 dark:text-gray-300 outline-none focus:ring-1 focus:ring-[#fbad18]"
      />
      {err && <p className="text-xs text-red-500">{err}</p>}
    </div>
  )
}

const AdminDashboard = ({ darkMode, toggleDarkMode, onExitAdmin }) => {
  const { content, setContent, refreshContent, updatedAt } = usePortfolio()
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '')
  const [authChecked, setAuthChecked] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)
  const [envStatus, setEnvStatus] = useState({ adminConfigured: true, mongoConfigured: true, cloudinaryConfigured: true })

  // Login form state
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loggingIn, setLoggingIn] = useState(false)

  // Editor state
  const [draft, setDraft] = useState(() => structuredClone(content))
  const [activeTab, setActiveTab] = useState('profile')
  const [saving, setSaving] = useState(false)
  const [banner, setBanner] = useState(null)

  // AI Feedback state
  const [aiFeedback, setAiFeedback] = useState([])
  const [feedbackFilter, setFeedbackFilter] = useState('all')
  const [feedbackLoading, setFeedbackLoading] = useState(false)

  useEffect(() => {
    setDraft(structuredClone(content))
  }, [content])

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch('/api/auth', {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        })
        const data = await parseJsonSafe(res)
        if (res.ok && data) {
          setAuthenticated(Boolean(data.authenticated))
          if (data.envStatus) setEnvStatus(data.envStatus)
          if (!data.authenticated && token) {
            localStorage.removeItem(TOKEN_KEY)
            setToken('')
          }
        }
      } catch {
        // Offline / local Vite without serverless API
      } finally {
        setAuthChecked(true)
      }
    }
    checkSession()
  }, [token])

  const loadAiFeedback = async () => {
    setFeedbackLoading(true)
    let localItems = []
    try {
      const raw = JSON.parse(localStorage.getItem(AI_FEEDBACK_STORAGE_KEY) || '[]')
      if (Array.isArray(raw)) localItems = raw
    } catch {
      localItems = []
    }

    try {
      const res = await fetch('/api/ai-feedback', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
      const data = await parseJsonSafe(res)
      if (res.ok && Array.isArray(data?.items)) {
        // Merge remote MongoDB items with any unsynced local items
        const seen = new Set(data.items.map((i) => i.messageId))
        const merged = [...data.items, ...localItems.filter((i) => !seen.has(i.messageId))]
        setAiFeedback(merged)
      } else {
        setAiFeedback(localItems)
      }
    } catch {
      setAiFeedback(localItems)
    } finally {
      setFeedbackLoading(false)
    }
  }

  useEffect(() => {
    if (authenticated && token) {
      loadAiFeedback()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authenticated, token])

  const handleDeleteFeedback = async (messageId) => {
    setAiFeedback((prev) => prev.filter((item) => item.messageId !== messageId))
    try {
      const raw = JSON.parse(localStorage.getItem(AI_FEEDBACK_STORAGE_KEY) || '[]')
      if (Array.isArray(raw)) {
        localStorage.setItem(
          AI_FEEDBACK_STORAGE_KEY,
          JSON.stringify(raw.filter((item) => item.messageId !== messageId))
        )
      }
    } catch {
      // ignore
    }
    try {
      await fetch(`/api/ai-feedback?id=${encodeURIComponent(messageId)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
    } catch {
      // ignore
    }
  }

  const handleClearFeedback = async () => {
    if (!window.confirm('Clear all AI feedback history?')) return
    setAiFeedback([])
    try {
      localStorage.removeItem(AI_FEEDBACK_STORAGE_KEY)
    } catch {
      // ignore
    }
    try {
      await fetch('/api/ai-feedback?all=true', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
    } catch {
      // ignore
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoginError('')
    setLoggingIn(true)
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const data = await parseJsonSafe(res)
      if (!res.ok || !data?.token) {
        throw new Error(
          data?.message ||
            data?.error ||
            `API returned empty response (HTTP ${res.status}). If testing locally, run 'vercel dev' from the root folder instead of 'npm run dev'.`
        )
      }
      localStorage.setItem(TOKEN_KEY, data.token)
      setToken(data.token)
      setAuthenticated(true)
      setPassword('')
    } catch (err) {
      setLoginError(err.message)
    } finally {
      setLoggingIn(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY)
    setToken('')
    setAuthenticated(false)
  }

  const handleSaveAll = async () => {
    setSaving(true)
    setBanner(null)
    try {
      const res = await fetch('/api/content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content: draft }),
      })
      const data = await parseJsonSafe(res)
      if (!res.ok) {
        throw new Error(data?.message || data?.error || `Failed to save changes (HTTP ${res.status})`)
      }
      setContent(draft)
      await refreshContent()
      setBanner({ type: 'success', text: 'All changes saved to MongoDB and published live!' })
    } catch (err) {
      setBanner({ type: 'error', text: err.message })
    } finally {
      setSaving(false)
    }
  }

  const handleResetDefaults = async () => {
    if (!window.confirm('Reset all portfolio content in MongoDB back to the default template?')) return
    setSaving(true)
    setBanner(null)
    try {
      const res = await fetch('/api/content', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await parseJsonSafe(res)
      if (!res.ok) {
        throw new Error(data?.message || data?.error || `Reset failed (HTTP ${res.status})`)
      }
      setDraft(structuredClone(DEFAULT_PORTFOLIO_CONTENT))
      setContent(DEFAULT_PORTFOLIO_CONTENT)
      setBanner({ type: 'success', text: 'Reset to default portfolio content.' })
    } catch (err) {
      setBanner({ type: 'error', text: err.message })
    } finally {
      setSaving(false)
    }
  }

  const updateSection = (section, updater) => {
    setDraft((prev) => ({
      ...prev,
      [section]: typeof updater === 'function' ? updater(prev[section]) : updater,
    }))
  }

  const moveItem = (section, index, dir) => {
    updateSection(section, (list) => {
      const next = [...list]
      const target = index + dir
      if (target < 0 || target >= next.length) return list
      ;[next[index], next[target]] = [next[target], next[index]]
      return next
    })
  }

  // ── Login Gate ──
  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#07070c]">
        <Loader2 className="w-8 h-8 animate-spin text-[#fbad18]" />
      </div>
    )
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50 dark:bg-[#07070c] text-gray-900 dark:text-white">
        <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-[#07324f] shadow-2xl p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#07324f] text-[#fbad18] flex items-center justify-center shadow-lg">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-[#07324f] dark:text-white">Portfolio Admin</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">MongoDB + Cloudinary CMS</p>
              </div>
            </div>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl border border-gray-200 dark:border-white/10 text-[#07324f] dark:text-[#fbad18] cursor-pointer"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {(!envStatus.adminConfigured || !envStatus.mongoConfigured || !envStatus.cloudinaryConfigured) && (
            <div className="p-3.5 rounded-2xl bg-[#fbad18]/10 border border-[#fbad18]/40 text-xs space-y-1 text-gray-700 dark:text-gray-200">
              <p className="font-bold text-[#07324f] dark:text-[#fbad18]">Environment Variables Status:</p>
              <p>• Admin Password: {envStatus.adminConfigured ? '✅ Ready' : '⚠️ Missing ADMIN_PASSWORD'}</p>
              <p>• MongoDB Atlas: {envStatus.mongoConfigured ? '✅ Ready' : '⚠️ Missing MONGODB_URI'}</p>
              <p>• Cloudinary: {envStatus.cloudinaryConfigured ? '✅ Ready' : '⚠️ Missing CLOUDINARY_*'}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <InputField label="Username" value={username} onChange={setUsername} placeholder="admin" />
            <InputField label="Password" type="password" value={password} onChange={setPassword} placeholder="Enter admin password" />

            {loginError && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded-xl bg-[#fbad18] hover:bg-[#ffc145] text-[#07324f] font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
              {loggingIn ? 'Signing In...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <button
            onClick={onExitAdmin}
            className="w-full py-2 text-xs font-semibold text-gray-500 hover:text-[#07324f] dark:hover:text-[#fbad18] flex items-center justify-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
          </button>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'profile', label: 'Profile & About', Icon: User },
    { id: 'projects', label: `Projects (${draft.projects.length})`, Icon: Briefcase },
    { id: 'skills', label: `Skills (${draft.skills.length})`, Icon: Code2 },
    { id: 'resume', label: 'Resume', Icon: GraduationCap },
    { id: 'certificates', label: `Certificates (${draft.certificates.length})`, Icon: Award },
    { id: 'blogs', label: `Daily Blog (${(draft.blogs || []).length})`, Icon: BookOpen },
    { id: 'ai-feedback', label: `AI Feedback (${aiFeedback.length})`, Icon: ThumbsUp },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#07070c] text-gray-900 dark:text-gray-100 pb-16">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/95 dark:bg-[#0a0f17]/95 border-b border-gray-200 dark:border-[#07324f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#07324f] text-[#fbad18] flex items-center justify-center font-black text-sm">
              {draft.profile.brandInitials}
            </div>
            <div>
              <h1 className="text-base font-extrabold text-[#07324f] dark:text-white leading-tight">
                Portfolio Admin CMS
              </h1>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                {updatedAt ? `Last saved: ${new Date(updatedAt).toLocaleString()}` : 'Using default content until first save'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onExitAdmin}
              className="px-3 py-2 rounded-xl text-xs font-semibold border border-gray-200 dark:border-white/10 hover:border-[#fbad18] flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> View Site
            </button>
            <button
              onClick={handleResetDefaults}
              disabled={saving}
              className="px-3 py-2 rounded-xl text-xs font-semibold border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:text-red-500 flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
            <button
              onClick={handleSaveAll}
              disabled={saving}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#fbad18] hover:bg-[#ffc145] text-[#07324f] shadow-md flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
              {saving ? 'Saving...' : 'Save All Changes'}
            </button>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl border border-gray-200 dark:border-white/10 text-[#07324f] dark:text-[#fbad18] cursor-pointer"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={handleLogout}
              className="p-2 rounded-xl border border-gray-200 dark:border-white/10 text-gray-500 hover:text-red-500 cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {banner && (
          <div
            className={`p-4 rounded-2xl border flex items-center gap-2.5 text-sm font-medium ${
              banner.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                : 'bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400'
            }`}
          >
            {banner.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            <span>{banner.text}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#07324f] text-[#fbad18] shadow-md'
                  : 'bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:border-[#fbad18]'
              }`}
            >
              <tab.Icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── TAB 1: PROFILE & ABOUT ── */}
        {activeTab === 'profile' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-white/10 space-y-4">
              <h2 className="text-lg font-bold text-[#07324f] dark:text-[#fbad18]">Hero & Identity</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <InputField label="First Name" value={draft.profile.firstName} onChange={(v) => updateSection('profile', (p) => ({ ...p, firstName: v }))} />
                <InputField label="Last Name" value={draft.profile.lastName} onChange={(v) => updateSection('profile', (p) => ({ ...p, lastName: v }))} />
                <InputField label="Brand Initials" value={draft.profile.brandInitials} onChange={(v) => updateSection('profile', (p) => ({ ...p, brandInitials: v }))} />
                <InputField label="Header Subtitle" value={draft.profile.brandSubtitle} onChange={(v) => updateSection('profile', (p) => ({ ...p, brandSubtitle: v }))} />
              </div>
              <InputField label="Tagline" value={draft.profile.tagline} onChange={(v) => updateSection('profile', (p) => ({ ...p, tagline: v }))} />
              <InputField label="Availability Badge" value={draft.profile.availability} onChange={(v) => updateSection('profile', (p) => ({ ...p, availability: v }))} />
              <TextAreaField label="Hero Bio" rows={3} value={draft.profile.heroBio} onChange={(v) => updateSection('profile', (p) => ({ ...p, heroBio: v }))} />
              <InputField
                label="Typewriter Roles (comma separated)"
                value={(draft.profile.roles || []).join(', ')}
                onChange={(v) =>
                  updateSection('profile', (p) => ({
                    ...p,
                    roles: v.split(',').map((s) => s.trim()).filter(Boolean),
                  }))
                }
              />

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <MediaUploader
                  label="Profile Photo"
                  currentValue={draft.profile.profileImage}
                  fallbackKey="asset:profile"
                  folder="portfolio/profile"
                  token={token}
                  onUploaded={(url) => updateSection('profile', (p) => ({ ...p, profileImage: url }))}
                />
                <MediaUploader
                  label="Resume / CV (PDF)"
                  currentValue={draft.profile.cvUrl}
                  fallbackKey="asset:cv"
                  accept="application/pdf"
                  resourceType="raw"
                  folder="portfolio/cv"
                  token={token}
                  onUploaded={(url) => updateSection('profile', (p) => ({ ...p, cvUrl: url }))}
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-3xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-white/10 space-y-4">
                <h2 className="text-lg font-bold text-[#07324f] dark:text-[#fbad18]">About & RAMA Highlight</h2>
                <TextAreaField label="Background Intro" rows={3} value={draft.about.bioIntro} onChange={(v) => updateSection('about', (a) => ({ ...a, bioIntro: v }))} />
                <div className="p-4 rounded-2xl bg-[#07324f]/5 dark:bg-[#07324f]/30 border border-[#fbad18]/30 space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#07324f] dark:text-[#fbad18]">RAMA Highlight Box</span>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <InputField label="Role" value={draft.about.ramaHighlight?.role} onChange={(v) => updateSection('about', (a) => ({ ...a, ramaHighlight: { ...a.ramaHighlight, role: v } }))} />
                    <InputField label="Company" value={draft.about.ramaHighlight?.company} onChange={(v) => updateSection('about', (a) => ({ ...a, ramaHighlight: { ...a.ramaHighlight, company: v } }))} />
                    <InputField label="Period" value={draft.about.ramaHighlight?.period} onChange={(v) => updateSection('about', (a) => ({ ...a, ramaHighlight: { ...a.ramaHighlight, period: v } }))} />
                  </div>
                  <TextAreaField label="Summary" rows={2} value={draft.about.ramaHighlight?.summary} onChange={(v) => updateSection('about', (a) => ({ ...a, ramaHighlight: { ...a.ramaHighlight, summary: v } }))} />
                </div>
                <InputField label="Pull Quote" value={draft.about.quote} onChange={(v) => updateSection('about', (a) => ({ ...a, quote: v }))} />
                <TextAreaField label="Closing Statement" rows={2} value={draft.about.bioClosing} onChange={(v) => updateSection('about', (a) => ({ ...a, bioClosing: v }))} />
              </div>

              <div className="p-6 rounded-3xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-white/10 space-y-4">
                <h2 className="text-lg font-bold text-[#07324f] dark:text-[#fbad18]">Contact & Social Links</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <InputField label="Email" value={draft.contact.email} onChange={(v) => updateSection('contact', (c) => ({ ...c, email: v }))} />
                  <InputField label="Phone" value={draft.contact.phone} onChange={(v) => updateSection('contact', (c) => ({ ...c, phone: v }))} />
                </div>
                <InputField label="Location" value={draft.contact.location} onChange={(v) => updateSection('contact', (c) => ({ ...c, location: v }))} />
                <div className="grid sm:grid-cols-2 gap-4">
                  <InputField label="GitHub URL" value={draft.contact.github} onChange={(v) => updateSection('contact', (c) => ({ ...c, github: v }))} />
                  <InputField label="LinkedIn URL" value={draft.contact.linkedin} onChange={(v) => updateSection('contact', (c) => ({ ...c, linkedin: v }))} />
                  <InputField label="Telegram URL" value={draft.contact.telegram} onChange={(v) => updateSection('contact', (c) => ({ ...c, telegram: v }))} />
                  <InputField label="Facebook URL" value={draft.contact.facebook} onChange={(v) => updateSection('contact', (c) => ({ ...c, facebook: v }))} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: PROJECTS ── */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-[#07324f] dark:text-[#fbad18]">Manage Projects</h2>
              <button
                onClick={() =>
                  updateSection('projects', (list) => [
                    {
                      id: Date.now(),
                      title: 'New Project',
                      shortTitle: 'New Project',
                      subtitle: 'Full-Stack App',
                      role: 'Full-Stack Developer',
                      badge: 'New',
                      shortDescription: 'Brief summary for the 3D hero carousel.',
                      description: 'Detailed project description.',
                      image: 'asset:erp',
                      techStack: ['React', 'Node.js'],
                      github: '',
                      live: '',
                      youtube: '',
                    },
                    ...list,
                  ])
                }
                className="px-4 py-2 rounded-xl bg-[#07324f] text-[#fbad18] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Project
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {draft.projects.map((proj, idx) => (
                <div key={proj.id || idx} className="p-5 rounded-3xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-white/10 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#07324f] text-[#fbad18]">
                      #{idx + 1} {proj.shortTitle || proj.title}
                    </span>
                    <div className="flex items-center gap-1">
                      <button onClick={() => moveItem('projects', idx, -1)} className="p-1.5 rounded-lg border border-gray-200 dark:border-white/10 cursor-pointer" title="Move Up"><ArrowUp className="w-3.5 h-3.5" /></button>
                      <button onClick={() => moveItem('projects', idx, 1)} className="p-1.5 rounded-lg border border-gray-200 dark:border-white/10 cursor-pointer" title="Move Down"><ArrowDown className="w-3.5 h-3.5" /></button>
                      <button
                        onClick={() => updateSection('projects', (list) => list.filter((_, i) => i !== idx))}
                        className="p-1.5 rounded-lg border border-red-200 dark:border-red-900/40 text-red-500 cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <InputField
                      label="Full Title"
                      value={proj.title}
                      onChange={(v) => updateSection('projects', (l) => l.map((p, i) => (i === idx ? { ...p, title: v } : p)))}
                    />
                    <InputField
                      label="Carousel Short Title"
                      value={proj.shortTitle}
                      onChange={(v) => updateSection('projects', (l) => l.map((p, i) => (i === idx ? { ...p, shortTitle: v } : p)))}
                    />
                    <InputField
                      label="Subtitle"
                      value={proj.subtitle}
                      onChange={(v) => updateSection('projects', (l) => l.map((p, i) => (i === idx ? { ...p, subtitle: v } : p)))}
                    />
                    <InputField
                      label="Role"
                      value={proj.role}
                      onChange={(v) => updateSection('projects', (l) => l.map((p, i) => (i === idx ? { ...p, role: v } : p)))}
                    />
                  </div>

                  <TextAreaField
                    label="Description"
                    rows={3}
                    value={proj.description}
                    onChange={(v) => updateSection('projects', (l) => l.map((p, i) => (i === idx ? { ...p, description: v } : p)))}
                  />

                  <InputField
                    label="Tech Stack (comma separated)"
                    value={(proj.techStack || []).join(', ')}
                    onChange={(v) =>
                      updateSection('projects', (l) =>
                        l.map((p, i) => (i === idx ? { ...p, techStack: v.split(',').map((s) => s.trim()).filter(Boolean) } : p))
                      )
                    }
                  />

                  <div className="grid sm:grid-cols-3 gap-3">
                    <InputField label="GitHub URL" value={proj.github} onChange={(v) => updateSection('projects', (l) => l.map((p, i) => (i === idx ? { ...p, github: v } : p)))} />
                    <InputField label="Live Demo URL" value={proj.live} onChange={(v) => updateSection('projects', (l) => l.map((p, i) => (i === idx ? { ...p, live: v } : p)))} />
                    <InputField label="YouTube URL" value={proj.youtube} onChange={(v) => updateSection('projects', (l) => l.map((p, i) => (i === idx ? { ...p, youtube: v } : p)))} />
                  </div>

                  <MediaUploader
                    label="Project Image"
                    currentValue={proj.image}
                    fallbackKey="asset:erp"
                    folder="portfolio/projects"
                    token={token}
                    onUploaded={(url) => updateSection('projects', (l) => l.map((p, i) => (i === idx ? { ...p, image: url } : p)))}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 3: SKILLS ── */}
        {activeTab === 'skills' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-[#07324f] dark:text-[#fbad18]">Manage Skill Categories</h2>
              <button
                onClick={() =>
                  updateSection('skills', (list) => [...list, { title: 'New Category', icon: 'Code2', items: [{ name: 'New Skill', level: 85 }] }])
                }
                className="px-4 py-2 rounded-xl bg-[#07324f] text-[#fbad18] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Category
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {draft.skills.map((cat, cIdx) => (
                <div key={cIdx} className="p-5 rounded-3xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-white/10 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex-1 grid grid-cols-2 gap-3">
                      <InputField
                        label="Category Title"
                        value={cat.title}
                        onChange={(v) => updateSection('skills', (l) => l.map((c, i) => (i === cIdx ? { ...c, title: v } : c)))}
                      />
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1.5">Icon</label>
                        <select
                          value={cat.icon || 'Code2'}
                          onChange={(e) => updateSection('skills', (l) => l.map((c, i) => (i === cIdx ? { ...c, icon: e.target.value } : c)))}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04] text-sm outline-none"
                        >
                          <option value="Code2">Code2</option>
                          <option value="Server">Server</option>
                          <option value="Database">Database</option>
                          <option value="Terminal">Terminal</option>
                        </select>
                      </div>
                    </div>
                    <button
                      onClick={() => updateSection('skills', (l) => l.filter((_, i) => i !== cIdx))}
                      className="mt-5 p-2 rounded-xl border border-red-200 dark:border-red-900/40 text-red-500 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {(cat.items || []).map((skill, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={skill.name}
                          onChange={(e) =>
                            updateSection('skills', (l) =>
                              l.map((c, i) =>
                                i === cIdx ? { ...c, items: c.items.map((sk, j) => (j === sIdx ? { ...sk, name: e.target.value } : sk)) } : c
                              )
                            )
                          }
                          className="flex-1 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04] text-xs"
                        />
                        {!skill.isHeader && (
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={skill.level || 0}
                            onChange={(e) =>
                              updateSection('skills', (l) =>
                                l.map((c, i) =>
                                  i === cIdx
                                    ? { ...c, items: c.items.map((sk, j) => (j === sIdx ? { ...sk, level: Number(e.target.value) } : sk)) }
                                    : c
                                )
                              )
                            }
                            className="w-16 px-2 py-1.5 rounded-lg border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04] text-xs text-center"
                          />
                        )}
                        <button
                          onClick={() =>
                            updateSection('skills', (l) =>
                              l.map((c, i) => (i === cIdx ? { ...c, items: c.items.filter((_, j) => j !== sIdx) } : c))
                            )
                          }
                          className="p-1.5 text-red-500 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() =>
                        updateSection('skills', (l) =>
                          l.map((c, i) => (i === cIdx ? { ...c, items: [...(c.items || []), { name: 'New Skill', level: 85 }] } : c))
                        )
                      }
                      className="text-xs font-bold text-[#07324f] dark:text-[#fbad18] hover:underline flex items-center gap-1 pt-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Skill
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 4: RESUME ── */}
        {activeTab === 'resume' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold text-[#07324f] dark:text-[#fbad18]">Experience</h2>
                <button
                  onClick={() =>
                    updateSection('experience', (l) => [{ year: '2026', position: 'Developer', company: 'Company', description: '' }, ...l])
                  }
                  className="px-3 py-1.5 rounded-xl bg-[#07324f] text-[#fbad18] text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
              {draft.experience.map((exp, idx) => (
                <div key={idx} className="p-5 rounded-3xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-white/10 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-[#fbad18]">{exp.company || 'Experience'}</span>
                    <button onClick={() => updateSection('experience', (l) => l.filter((_, i) => i !== idx))} className="text-red-500 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    <InputField label="Year" value={exp.year} onChange={(v) => updateSection('experience', (l) => l.map((e, i) => (i === idx ? { ...e, year: v } : e)))} />
                    <InputField label="Position" value={exp.position} onChange={(v) => updateSection('experience', (l) => l.map((e, i) => (i === idx ? { ...e, position: v } : e)))} />
                    <InputField label="Company" value={exp.company} onChange={(v) => updateSection('experience', (l) => l.map((e, i) => (i === idx ? { ...e, company: v } : e)))} />
                  </div>
                  <TextAreaField
                    label="Description (one bullet per line)"
                    rows={3}
                    value={Array.isArray(exp.description) ? exp.description.join('\n') : exp.description}
                    onChange={(v) => {
                      const lines = v.split('\n').filter((line) => line.trim() !== '')
                      updateSection('experience', (l) => l.map((e, i) => (i === idx ? { ...e, description: lines.length > 1 ? lines : v } : e)))
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold text-[#07324f] dark:text-[#fbad18]">Education</h2>
                <button
                  onClick={() =>
                    updateSection('education', (l) => [...l, { year: '2026', degree: 'Degree', institution: 'University', description: '', cgpa: '' }])
                  }
                  className="px-3 py-1.5 rounded-xl bg-[#07324f] text-[#fbad18] text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
              {draft.education.map((edu, idx) => (
                <div key={idx} className="p-5 rounded-3xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-white/10 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-[#fbad18]">{edu.institution || 'Education'}</span>
                    <button onClick={() => updateSection('education', (l) => l.filter((_, i) => i !== idx))} className="text-red-500 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <InputField label="Year" value={edu.year} onChange={(v) => updateSection('education', (l) => l.map((e, i) => (i === idx ? { ...e, year: v } : e)))} />
                    <InputField label="CGPA" value={edu.cgpa} onChange={(v) => updateSection('education', (l) => l.map((e, i) => (i === idx ? { ...e, cgpa: v } : e)))} />
                    <InputField label="Degree" value={edu.degree} onChange={(v) => updateSection('education', (l) => l.map((e, i) => (i === idx ? { ...e, degree: v } : e)))} />
                    <InputField label="Institution" value={edu.institution} onChange={(v) => updateSection('education', (l) => l.map((e, i) => (i === idx ? { ...e, institution: v } : e)))} />
                  </div>
                  <TextAreaField label="Description" rows={2} value={edu.description} onChange={(v) => updateSection('education', (l) => l.map((e, i) => (i === idx ? { ...e, description: v } : e)))} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 5: CERTIFICATES ── */}
        {activeTab === 'certificates' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-[#07324f] dark:text-[#fbad18]">Manage Certificates</h2>
              <button
                onClick={() =>
                  updateSection('certificates', (l) => [
                    { id: Date.now(), title: 'New Certificate', issuer: 'Organization', date: '2026', description: '', image: 'asset:hackathon', link: '' },
                    ...l,
                  ])
                }
                className="px-4 py-2 rounded-xl bg-[#07324f] text-[#fbad18] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Certificate
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {draft.certificates.map((cert, idx) => (
                <div key={cert.id || idx} className="p-5 rounded-3xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-white/10 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-[#fbad18]">#{idx + 1} {cert.title}</span>
                    <button onClick={() => updateSection('certificates', (l) => l.filter((_, i) => i !== idx))} className="text-red-500 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <InputField label="Title" value={cert.title} onChange={(v) => updateSection('certificates', (l) => l.map((c, i) => (i === idx ? { ...c, title: v } : c)))} />
                    <InputField label="Issuer" value={cert.issuer} onChange={(v) => updateSection('certificates', (l) => l.map((c, i) => (i === idx ? { ...c, issuer: v } : c)))} />
                    <InputField label="Date" value={cert.date} onChange={(v) => updateSection('certificates', (l) => l.map((c, i) => (i === idx ? { ...c, date: v } : c)))} />
                    <InputField label="External Link (Optional)" value={cert.link} onChange={(v) => updateSection('certificates', (l) => l.map((c, i) => (i === idx ? { ...c, link: v } : c)))} />
                  </div>
                  <TextAreaField label="Description" rows={3} value={cert.description} onChange={(v) => updateSection('certificates', (l) => l.map((c, i) => (i === idx ? { ...c, description: v } : c)))} />
                  <MediaUploader
                    label="Certificate Image"
                    currentValue={cert.image}
                    fallbackKey="asset:hackathon"
                    folder="portfolio/certificates"
                    token={token}
                    onUploaded={(url) => updateSection('certificates', (l) => l.map((c, i) => (i === idx ? { ...c, image: url } : c)))}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TAB 6: DAILY BLOG ── */}
        {activeTab === 'blogs' && (
          <div className="space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#07324f] dark:text-[#fbad18]">Manage Daily Blog</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Write daily engineering logs, tutorials, or updates. Click &ldquo;Save All Changes&rdquo; to publish.
                </p>
              </div>
              <button
                onClick={() =>
                  updateSection('blogs', (l = []) => [
                    {
                      id: `blog-${Date.now()}`,
                      title: 'New Daily Blog Post',
                      date: new Date().toISOString().slice(0, 10),
                      category: 'Daily Log',
                      readTime: '3 min read',
                      coverImage: 'asset:erp',
                      tags: ['Engineering', 'Daily Log'],
                      featured: false,
                      published: true,
                      excerpt: 'Short summary of today’s engineering insight or update.',
                      content: 'Write your full daily post here...\n\n## Key Takeaway\n- Point one\n- Point two',
                    },
                    ...l,
                  ])
                }
                className="px-4 py-2 rounded-xl bg-[#07324f] text-[#fbad18] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> New Daily Post
              </button>
            </div>

            {(draft.blogs || []).length === 0 ? (
              <div className="p-10 rounded-3xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-white/10 text-center space-y-2">
                <BookOpen className="w-8 h-8 mx-auto text-[#fbad18]" />
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">No blog posts yet</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Click &ldquo;New Daily Post&rdquo; above to write your first entry.</p>
              </div>
            ) : (
              <div className="space-y-5">
                {(draft.blogs || []).map((post, idx) => (
                  <div key={post.id || idx} className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-white/10 space-y-4">
                    <div className="flex flex-wrap justify-between items-center gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold text-[#fbad18]">#{idx + 1}</span>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">{post.title || 'Untitled Post'}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            post.published !== false
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                              : 'bg-gray-500/15 text-gray-500'
                          }`}
                        >
                          {post.published !== false ? 'Published' : 'Draft'}
                        </span>
                        {post.featured && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#fbad18]/20 text-[#d99006] dark:text-[#fbad18]">
                            Featured
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => moveItem('blogs', idx, -1)}
                          disabled={idx === 0}
                          className="p-1.5 rounded-lg border border-gray-200 dark:border-white/10 disabled:opacity-30 cursor-pointer"
                          title="Move Up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => moveItem('blogs', idx, 1)}
                          disabled={idx === (draft.blogs || []).length - 1}
                          className="p-1.5 rounded-lg border border-gray-200 dark:border-white/10 disabled:opacity-30 cursor-pointer"
                          title="Move Down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => updateSection('blogs', (l = []) => l.filter((_, i) => i !== idx))}
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10 cursor-pointer"
                          title="Delete Post"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div className="sm:col-span-2">
                        <InputField
                          label="Post Title"
                          value={post.title}
                          onChange={(v) => updateSection('blogs', (l = []) => l.map((b, i) => (i === idx ? { ...b, title: v } : b)))}
                        />
                      </div>
                      <InputField
                        label="Date"
                        type="date"
                        value={post.date}
                        onChange={(v) => updateSection('blogs', (l = []) => l.map((b, i) => (i === idx ? { ...b, date: v } : b)))}
                      />
                      <InputField
                        label="Read Time"
                        value={post.readTime}
                        placeholder="e.g. 4 min read"
                        onChange={(v) => updateSection('blogs', (l = []) => l.map((b, i) => (i === idx ? { ...b, readTime: v } : b)))}
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <InputField
                        label="Category"
                        value={post.category}
                        placeholder="Engineering, AI & Tech, Daily Log..."
                        onChange={(v) => updateSection('blogs', (l = []) => l.map((b, i) => (i === idx ? { ...b, category: v } : b)))}
                      />
                      <InputField
                        label="Tags (comma separated)"
                        value={Array.isArray(post.tags) ? post.tags.join(', ') : ''}
                        placeholder="React, MongoDB, Architecture"
                        onChange={(v) =>
                          updateSection('blogs', (l = []) =>
                            l.map((b, i) =>
                              i === idx
                                ? {
                                    ...b,
                                    tags: v
                                      .split(',')
                                      .map((t) => t.trim())
                                      .filter(Boolean),
                                  }
                                : b
                            )
                          )
                        }
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-6 pt-1">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 dark:text-gray-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={post.published !== false}
                          onChange={(e) =>
                            updateSection('blogs', (l = []) => l.map((b, i) => (i === idx ? { ...b, published: e.target.checked } : b)))
                          }
                          className="w-4 h-4 accent-[#fbad18] rounded cursor-pointer"
                        />
                        Published (visible on portfolio)
                      </label>
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 dark:text-gray-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(post.featured)}
                          onChange={(e) =>
                            updateSection('blogs', (l = []) => l.map((b, i) => (i === idx ? { ...b, featured: e.target.checked } : b)))
                          }
                          className="w-4 h-4 accent-[#fbad18] rounded cursor-pointer"
                        />
                        Featured Spotlight Post
                      </label>
                    </div>

                    <TextAreaField
                      label="Short Excerpt"
                      rows={2}
                      value={post.excerpt}
                      onChange={(v) => updateSection('blogs', (l = []) => l.map((b, i) => (i === idx ? { ...b, excerpt: v } : b)))}
                    />

                    <TextAreaField
                      label='Full Article Content (Use "## Heading" for headings and "- item" for bullets)'
                      rows={6}
                      value={post.content}
                      onChange={(v) => updateSection('blogs', (l = []) => l.map((b, i) => (i === idx ? { ...b, content: v } : b)))}
                    />

                    <MediaUploader
                      label="Cover Image"
                      currentValue={post.coverImage}
                      fallbackKey="asset:erp"
                      folder="portfolio/blogs"
                      token={token}
                      onUploaded={(url) => updateSection('blogs', (l = []) => l.map((b, i) => (i === idx ? { ...b, coverImage: url } : b)))}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── TAB 7: AI FEEDBACK ── */}
        {activeTab === 'ai-feedback' && (() => {
          const totalCount = aiFeedback.length
          const likesCount = aiFeedback.filter((i) => i.rating === 'like').length
          const dislikesCount = aiFeedback.filter((i) => i.rating === 'dislike').length
          const approvalRate = totalCount > 0 ? Math.round((likesCount / totalCount) * 100) : 0
          const filteredFeedback =
            feedbackFilter === 'all'
              ? aiFeedback
              : aiFeedback.filter((i) => i.rating === feedbackFilter)

          return (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[#07324f] dark:text-[#fbad18] flex items-center gap-2">
                    <Bot className="w-5 h-5" />
                    AI Assistant Feedback
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Review visitor likes and dislikes on Marelign AI responses along with the asked questions.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={loadAiFeedback}
                    disabled={feedbackLoading}
                    className="px-3 py-2 rounded-xl text-xs font-semibold border border-gray-200 dark:border-white/10 hover:border-[#fbad18] flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${feedbackLoading ? 'animate-spin' : ''}`} />
                    Refresh
                  </button>
                  {totalCount > 0 && (
                    <button
                      onClick={handleClearFeedback}
                      className="px-3 py-2 rounded-xl text-xs font-semibold border border-red-500/30 text-red-500 hover:bg-red-500/10 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Clear All
                    </button>
                  )}
                </div>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-white/10">
                  <div className="text-xs font-semibold text-gray-500 dark:text-gray-400">Total Ratings</div>
                  <div className="text-2xl font-black text-[#07324f] dark:text-white mt-1">{totalCount}</div>
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-[#0c111a] border border-emerald-500/25">
                  <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                    <ThumbsUp className="w-3.5 h-3.5" /> Likes
                  </div>
                  <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">{likesCount}</div>
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-[#0c111a] border border-red-500/25">
                  <div className="text-xs font-semibold text-red-600 dark:text-red-400 flex items-center gap-1.5">
                    <ThumbsDown className="w-3.5 h-3.5" /> Dislikes
                  </div>
                  <div className="text-2xl font-black text-red-600 dark:text-red-400 mt-1">{dislikesCount}</div>
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-[#0c111a] border border-[#fbad18]/30">
                  <div className="text-xs font-semibold text-[#d99006] dark:text-[#fbad18]">Approval Rate</div>
                  <div className="text-2xl font-black text-[#d99006] dark:text-[#fbad18] mt-1">{approvalRate}%</div>
                </div>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: `All (${totalCount})` },
                  { id: 'like', label: `Likes (${likesCount})` },
                  { id: 'dislike', label: `Dislikes (${dislikesCount})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFeedbackFilter(f.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      feedbackFilter === f.id
                        ? 'bg-[#07324f] text-[#fbad18] shadow-sm'
                        : 'bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:border-[#fbad18]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Feedback Items */}
              {filteredFeedback.length === 0 ? (
                <div className="p-10 rounded-3xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-white/10 text-center space-y-2">
                  <Bot className="w-8 h-8 mx-auto text-[#fbad18]" />
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                    No AI feedback recorded yet
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    When visitors click Like or Dislike on an AI response, their question, response, and rating will appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredFeedback.map((item) => (
                    <div
                      key={item.messageId}
                      className="p-5 rounded-3xl bg-white dark:bg-[#0c111a] border border-gray-200 dark:border-white/10 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                              item.rating === 'like'
                                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                : 'bg-red-500/15 text-red-600 dark:text-red-400'
                            }`}
                          >
                            {item.rating === 'like' ? (
                              <>
                                <ThumbsUp className="w-3.5 h-3.5" /> Liked
                              </>
                            ) : (
                              <>
                                <ThumbsDown className="w-3.5 h-3.5" /> Disliked
                              </>
                            )}
                          </span>
                          {item.updatedAt && (
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {new Date(item.updatedAt).toLocaleString()}
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => handleDeleteFeedback(item.messageId)}
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10 cursor-pointer"
                          title="Delete feedback entry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.rating === 'dislike' && item.reason && (
                        <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/25">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-1">
                            Why Disliked
                          </div>
                          <p className="text-sm text-red-700 dark:text-red-200 whitespace-pre-wrap">
                            {item.reason}
                          </p>
                        </div>
                      )}

                      <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200/70 dark:border-white/10">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#07324f] dark:text-[#fbad18] mb-1">
                          Asked Text
                        </div>
                        <p className="text-sm text-gray-800 dark:text-gray-100 whitespace-pre-wrap">
                          {item.question || '(No question text captured)'}
                        </p>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border border-gray-200/70 dark:border-white/10">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">
                          AI Response
                        </div>
                        <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                          {item.response}
                        </p>
                      </div>

                      {Array.isArray(item.sources) && item.sources.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {item.sources.map((src, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-[#07324f]/[0.07] dark:bg-[#07324f]/50 text-[#07324f] dark:text-[#fbad18]"
                            >
                              {src}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })()}
      </div>
    </div>
  )
}

export default AdminDashboard

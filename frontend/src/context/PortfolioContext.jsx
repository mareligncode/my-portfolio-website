import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { DEFAULT_PORTFOLIO_CONTENT } from '../data/defaultPortfolioContent'

const PortfolioContext = createContext({
  content: DEFAULT_PORTFOLIO_CONTENT,
  loading: false,
  updatedAt: null,
  refreshContent: async () => {},
  setContent: () => {},
})

function mergeContent(remote) {
  if (!remote || typeof remote !== 'object') return DEFAULT_PORTFOLIO_CONTENT
  return {
    profile: { ...DEFAULT_PORTFOLIO_CONTENT.profile, ...(remote.profile || {}) },
    about: {
      ...DEFAULT_PORTFOLIO_CONTENT.about,
      ...(remote.about || {}),
      ramaHighlight: {
        ...DEFAULT_PORTFOLIO_CONTENT.about.ramaHighlight,
        ...(remote.about?.ramaHighlight || {}),
      },
    },
    skills: Array.isArray(remote.skills) && remote.skills.length > 0 ? remote.skills : DEFAULT_PORTFOLIO_CONTENT.skills,
    projects:
      Array.isArray(remote.projects) && remote.projects.length > 0
        ? remote.projects
        : DEFAULT_PORTFOLIO_CONTENT.projects,
    education:
      Array.isArray(remote.education) && remote.education.length > 0
        ? remote.education
        : DEFAULT_PORTFOLIO_CONTENT.education,
    experience:
      Array.isArray(remote.experience) && remote.experience.length > 0
        ? remote.experience
        : DEFAULT_PORTFOLIO_CONTENT.experience,
    certificates:
      Array.isArray(remote.certificates) && remote.certificates.length > 0
        ? remote.certificates
        : DEFAULT_PORTFOLIO_CONTENT.certificates,
    contact: { ...DEFAULT_PORTFOLIO_CONTENT.contact, ...(remote.contact || {}) },
    blogs: Array.isArray(remote.blogs) ? remote.blogs : DEFAULT_PORTFOLIO_CONTENT.blogs,
  }
}

export const PortfolioProvider = ({ children }) => {
  const [content, setContent] = useState(DEFAULT_PORTFOLIO_CONTENT)
  const [loading, setLoading] = useState(true)
  const [updatedAt, setUpdatedAt] = useState(null)

  const refreshContent = useCallback(async () => {
    try {
      const res = await fetch('/api/content')
      if (!res.ok) return
      const text = await res.text()
      if (!text) return
      const data = JSON.parse(text)
      if (data?.content) {
        setContent(mergeContent(data.content))
        setUpdatedAt(data.updatedAt || null)
      } else {
        setContent(DEFAULT_PORTFOLIO_CONTENT)
      }
    } catch {
      // Standalone Vite dev or offline: keep default content
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshContent()
  }, [refreshContent])

  return (
    <PortfolioContext.Provider value={{ content, loading, updatedAt, refreshContent, setContent }}>
      {children}
    </PortfolioContext.Provider>
  )
}

export const usePortfolio = () => useContext(PortfolioContext)

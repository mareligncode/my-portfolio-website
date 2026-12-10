import { useState, useMemo, useEffect, useRef } from 'react'
import {
  BookOpen,
  Calendar,
  Clock,
  Search,
  ArrowRight,
  X,
  Tag,
  Sparkles,
  Share2,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import { resolveAsset } from '../data/defaultPortfolioContent'

function formatBlogDate(dateStr) {
  if (!dateStr) return ''
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) return dateStr
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function renderFormattedBody(body) {
  if (!body) return null
  const blocks = body.split(/\n\s*\n/)
  return blocks.map((block, idx) => {
    const trimmed = block.trim()
    if (!trimmed) return null

    if (trimmed.startsWith('## ')) {
      return (
        <h3
          key={idx}
          className="text-xl md:text-2xl font-bold text-[#07324f] dark:text-[#fbad18] mt-8 mb-3 tracking-tight"
        >
          {trimmed.replace(/^##\s+/, '')}
        </h3>
      )
    }

    if (trimmed.startsWith('# ')) {
      return (
        <h2
          key={idx}
          className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mt-8 mb-4 tracking-tight"
        >
          {trimmed.replace(/^#\s+/, '')}
        </h2>
      )
    }

    const lines = trimmed.split('\n')
    const isBulletList = lines.every((l) => /^[-*•]\s+/.test(l.trim()))
    if (isBulletList) {
      return (
        <ul key={idx} className="space-y-2.5 my-5 pl-1">
          {lines.map((line, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-gray-700 dark:text-gray-300 leading-relaxed"
            >
              <span className="mt-2 w-2 h-2 rounded-full bg-[#fbad18] flex-shrink-0" />
              <span>{line.trim().replace(/^[-*•]\s+/, '')}</span>
            </li>
          ))}
        </ul>
      )
    }

    return (
      <p
        key={idx}
        className="text-gray-700 dark:text-gray-300 leading-relaxed text-base md:text-[17px] mb-5 whitespace-pre-line"
      >
        {trimmed}
      </p>
    )
  })
}

const Blog = () => {
  const { content } = usePortfolio()
  const { profile } = content
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [activePost, setActivePost] = useState(null)
  const [copiedId, setCopiedId] = useState(null)
  const [readProgress, setReadProgress] = useState(0)
  const modalBodyRef = useRef(null)

  const publishedPosts = useMemo(() => {
    const raw = Array.isArray(content.blogs) ? content.blogs : []
    return raw
      .filter((post) => post.published !== false)
      .map((post) => ({
        ...post,
        image: resolveAsset(post.coverImage, 'asset:erp'),
        tags: Array.isArray(post.tags) ? post.tags : [],
      }))
      .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
  }, [content.blogs])

  const categories = useMemo(() => {
    const set = new Set(['All'])
    publishedPosts.forEach((p) => {
      if (p.category) set.add(p.category)
    })
    return Array.from(set)
  }, [publishedPosts])

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return publishedPosts.filter((post) => {
      const catMatch = selectedCategory === 'All' || post.category === selectedCategory
      if (!catMatch) return false
      if (!q) return true
      return (
        post.title?.toLowerCase().includes(q) ||
        post.excerpt?.toLowerCase().includes(q) ||
        post.category?.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [publishedPosts, selectedCategory, searchQuery])

  const showSpotlight = selectedCategory === 'All' && !searchQuery.trim() && filteredPosts.length > 0
  const spotlightPost = useMemo(() => {
    if (!showSpotlight) return null
    return filteredPosts.find((p) => p.featured) || filteredPosts[0]
  }, [showSpotlight, filteredPosts])

  const gridPosts = useMemo(() => {
    if (!spotlightPost) return filteredPosts
    return filteredPosts.filter((p) => p.id !== spotlightPost.id)
  }, [filteredPosts, spotlightPost])

  useEffect(() => {
    if (!activePost) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActivePost(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activePost])

  useEffect(() => {
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0
    }
  }, [activePost])

  const openPost = (post) => {
    setReadProgress(0)
    setActivePost(post)
  }

  const handleModalScroll = (e) => {
    const el = e.currentTarget
    const max = el.scrollHeight - el.clientHeight
    setReadProgress(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 100)
  }

  const handleShare = async (post) => {
    const shareUrl = `${window.location.origin}/#blog`
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${post.title} — ${shareUrl}`)
        setCopiedId(post.id)
        setTimeout(() => setCopiedId(null), 2000)
      }
    } catch {
      // Ignore clipboard permission errors
    }
  }

  const activeIndex = activePost ? publishedPosts.findIndex((p) => p.id === activePost.id) : -1
  const prevPost = activeIndex > 0 ? publishedPosts[activeIndex - 1] : null
  const nextPost = activeIndex >= 0 && activeIndex < publishedPosts.length - 1 ? publishedPosts[activeIndex + 1] : null
  const authorAvatar = resolveAsset(profile?.profileImage, 'asset:profile')

  return (
    <section
      id="blog"
      className="py-14 md:py-20 bg-gray-50 dark:bg-[#0a0a0f] relative overflow-hidden"
    >
      {/* Subtle ambient background accents */}
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#fbad18]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#07324f]/10 dark:bg-[#07324f]/25 blur-3xl" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* ── Section Header ── */}
          <div className="text-center mb-14 scroll-reveal">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#07324f]/10 dark:bg-[#fbad18]/10 border border-[#07324f]/15 dark:border-[#fbad18]/25 text-[#07324f] dark:text-[#fbad18] text-xs font-bold uppercase tracking-widest mb-5">
              <BookOpen className="w-3.5 h-3.5" />
              Daily Journal &amp; Engineering Notes
            </div>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 dark:text-white text-gray-900 tracking-tight">
              Daily <span className="gradient-text">Blog</span>
            </h2>
            <div className="section-divider scroll-reveal-scale"></div>
            <p className="mt-8 text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Daily dispatches on full-stack architecture, AI engineering, problem-solving, and lessons from building real-world software.
            </p>
          </div>

          {/* ── Filter & Search Bar ── */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#07324f] text-[#fbad18] shadow-md shadow-[#07324f]/20'
                        : 'bg-white dark:bg-white/[0.04] text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-white/10 hover:border-[#fbad18]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search daily posts..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-white/[0.04] border border-gray-200 dark:border-white/10 text-sm text-gray-800 dark:text-gray-100 placeholder-gray-400 focus:ring-2 focus:ring-[#fbad18] focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>

          {/* ── Empty State ── */}
          {filteredPosts.length === 0 ? (
            <div className="glass-card rounded-3xl p-12 text-center border border-gray-200 dark:border-white/10">
              <BookOpen className="w-12 h-12 mx-auto text-[#fbad18] mb-4 opacity-80" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                No matching blog posts found
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                {publishedPosts.length === 0
                  ? 'New daily posts will appear here as soon as they are published from the admin dashboard.'
                  : 'Try clearing your search or selecting a different category.'}
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {/* ── Featured Spotlight Card ── */}
              {spotlightPost && (
                <article
                  onClick={() => openPost(spotlightPost)}
                  className="group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-[#11131d] border border-gray-200/80 dark:border-white/10 shadow-xl hover:shadow-2xl hover:border-[#fbad18]/50 transition-all duration-300 grid lg:grid-cols-12"
                >
                  <div className="lg:col-span-6 relative h-64 lg:h-auto min-h-[280px] overflow-hidden">
                    <img
                      src={spotlightPost.image}
                      alt={spotlightPost.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fbad18] text-[#07324f] text-xs font-extrabold shadow-lg">
                        <Sparkles className="w-3.5 h-3.5" />
                        Featured Post
                      </span>
                      {spotlightPost.category && (
                        <span className="px-3 py-1 rounded-full bg-[#07324f]/90 text-white text-xs font-semibold backdrop-blur-sm">
                          {spotlightPost.category}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500 dark:text-gray-400 mb-4">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#fbad18]" />
                          {formatBlogDate(spotlightPost.date)}
                        </span>
                        {spotlightPost.readTime && (
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-[#fbad18]" />
                            {spotlightPost.readTime}
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white mb-4 leading-snug group-hover:text-[#07324f] dark:group-hover:text-[#fbad18] transition-colors">
                        {spotlightPost.title}
                      </h3>

                      <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed mb-6">
                        {spotlightPost.excerpt}
                      </p>

                      {spotlightPost.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {spotlightPost.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 text-xs font-semibold rounded-lg bg-[#07324f]/[0.07] dark:bg-[#07324f]/50 text-[#07324f] dark:text-[#fbad18] border border-[#07324f]/15 dark:border-[#fbad18]/25"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-5 border-t border-gray-100 dark:border-white/10">
                      <div className="flex items-center gap-2.5">
                        {authorAvatar && (
                          <img
                            src={authorAvatar}
                            alt={`${profile.firstName} ${profile.lastName}`}
                            className="w-8 h-8 rounded-full object-cover ring-2 ring-[#fbad18]/60"
                          />
                        )}
                        <span className="text-xs font-bold text-gray-700 dark:text-gray-200">
                          {profile.firstName} {profile.lastName}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#07324f] dark:text-[#fbad18] group-hover:translate-x-1 transition-transform">
                        Read Article <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </article>
              )}

              {/* ── Daily Blog Cards Grid ── */}
              {gridPosts.length > 0 && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {gridPosts.map((post, index) => (
                    <article
                      key={post.id || index}
                      onClick={() => openPost(post)}
                      className="cursor-pointer hover-lift glass-card rounded-2xl overflow-hidden group hover-glow flex flex-col bg-white dark:bg-[#11131d] border border-gray-200/80 dark:border-white/10 hover:border-[#fbad18]/50 transition-all duration-300"
                    >
                      <div className="relative h-52 overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <img
                          src={post.image}
                          alt={post.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          {post.category && (
                            <span className="px-2.5 py-1 rounded-lg bg-[#07324f]/90 text-[#fbad18] text-[11px] font-bold backdrop-blur-sm">
                              {post.category}
                            </span>
                          )}
                          <span className="px-2.5 py-1 rounded-lg bg-black/60 text-white text-[11px] font-medium backdrop-blur-sm inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-[#fbad18]" />
                            {formatBlogDate(post.date)}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 flex flex-col flex-grow">
                        {post.readTime && (
                          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">
                            <Clock className="w-3.5 h-3.5 text-[#fbad18]" />
                            <span>{post.readTime}</span>
                          </div>
                        )}

                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 leading-snug group-hover:text-[#07324f] dark:group-hover:text-[#fbad18] transition-colors">
                          {post.title}
                        </h3>

                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-5 flex-grow">
                          {post.excerpt}
                        </p>

                        {post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-5">
                            {post.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-[#07324f]/[0.07] dark:bg-[#07324f]/50 text-[#07324f] dark:text-[#fbad18]"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="pt-4 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
                          <span className="text-xs font-bold text-[#07324f] dark:text-[#fbad18] inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                            Read Full Post <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Full-Page Article Reader Modal ── */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-fade-in"
          onClick={() => setActivePost(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92vh] rounded-3xl bg-white dark:bg-[#0d1018] border border-gray-200 dark:border-[#07324f] shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Reading Progress Bar */}
            <div className="h-1 w-full bg-gray-100 dark:bg-white/10 flex-shrink-0">
              <div
                className="h-full bg-gradient-to-r from-[#07324f] via-[#0d4b75] to-[#fbad18] transition-all duration-150"
                style={{ width: `${readProgress}%` }}
              />
            </div>

            {/* Top Modal Toolbar */}
            <div className="px-5 sm:px-8 py-3.5 border-b border-gray-100 dark:border-white/10 flex items-center justify-between gap-3 flex-shrink-0 bg-white/95 dark:bg-[#0d1018]/95">
              <div className="flex items-center gap-2 text-xs font-bold text-[#07324f] dark:text-[#fbad18]">
                <BookOpen className="w-4 h-4" />
                <span>{activePost.category || 'Daily Blog'}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleShare(activePost)}
                  className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-white/10 text-xs font-semibold text-gray-600 dark:text-gray-300 hover:border-[#fbad18] flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === activePost.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      Share
                    </>
                  )}
                </button>
                <button
                  onClick={() => setActivePost(null)}
                  className="p-2 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-200 hover:bg-red-500/10 hover:text-red-500 transition-colors cursor-pointer"
                  aria-label="Close article"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Article Content */}
            <div
              ref={modalBodyRef}
              onScroll={handleModalScroll}
              className="overflow-y-auto flex-1"
            >
              {activePost.image && (
                <div className="relative h-56 sm:h-72 w-full overflow-hidden">
                  <img
                    src={activePost.image}
                    alt={activePost.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                </div>
              )}

              <div className="px-6 sm:px-10 py-8 max-w-3xl mx-auto">
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500 dark:text-gray-400 mb-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#fbad18]" />
                    {formatBlogDate(activePost.date)}
                  </span>
                  {activePost.readTime && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#fbad18]" />
                      {activePost.readTime}
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white leading-tight mb-6">
                  {activePost.title}
                </h1>

                {/* Author Row */}
                <div className="flex items-center gap-3 pb-6 mb-7 border-b border-gray-200 dark:border-white/10">
                  {authorAvatar && (
                    <img
                      src={authorAvatar}
                      alt={`${profile.firstName} ${profile.lastName}`}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-[#fbad18]"
                    />
                  )}
                  <div>
                    <div className="text-sm font-bold text-gray-900 dark:text-white">
                      {profile.firstName} {profile.lastName}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {profile.brandSubtitle || 'Full-Stack Developer'}
                    </div>
                  </div>
                </div>

                {/* Article Body */}
                <div className="prose-custom">
                  {renderFormattedBody(activePost.content || activePost.excerpt)}
                </div>

                {/* Tags */}
                {activePost.tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-6 mt-8 border-t border-gray-200 dark:border-white/10">
                    <Tag className="w-4 h-4 text-[#fbad18]" />
                    {activePost.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#07324f]/[0.07] dark:bg-[#07324f]/50 text-[#07324f] dark:text-[#fbad18]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Prev / Next Navigation */}
                {(prevPost || nextPost) && (
                  <div className="grid sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-gray-200 dark:border-white/10">
                    {prevPost ? (
                      <button
                        onClick={() => openPost(prevPost)}
                        className="p-4 rounded-2xl border border-gray-200 dark:border-white/10 hover:border-[#fbad18] text-left transition-all cursor-pointer group"
                      >
                        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1 mb-1">
                          <ChevronLeft className="w-3.5 h-3.5" /> Newer Post
                        </span>
                        <span className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-[#fbad18] line-clamp-1">
                          {prevPost.title}
                        </span>
                      </button>
                    ) : (
                      <div />
                    )}

                    {nextPost && (
                      <button
                        onClick={() => openPost(nextPost)}
                        className="p-4 rounded-2xl border border-gray-200 dark:border-white/10 hover:border-[#fbad18] text-right transition-all cursor-pointer group"
                      >
                        <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex items-center justify-end gap-1 mb-1">
                          Older Post <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-[#fbad18] line-clamp-1">
                          {nextPost.title}
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Blog

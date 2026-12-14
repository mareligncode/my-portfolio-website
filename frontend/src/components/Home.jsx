import { useEffect, useRef, useState } from 'react'
import {
  Layers,
  ArrowRight,
  Eye,
  Box,
  MousePointerClick,
  Mail,
  Sparkles,
  Play,
  RotateCcw
} from 'lucide-react'
import { Github, Linkedin, Telegram } from './Icons'
import CircularCarousel from './CircularCarousel'
import { usePortfolio } from '../context/PortfolioContext'
import { resolveAsset } from '../data/defaultPortfolioContent'
import heroVideo from '../assets/video.mp4'

const Home = ({ darkMode }) => {
  const { content } = usePortfolio()
  const { profile, contact, projects } = content

  const PORTFOLIO_PROJECTS = projects.map((p) => ({
    id: p.id,
    src: resolveAsset(p.image, 'asset:erp'),
    alt: p.shortTitle || p.title,
    title: p.shortTitle || p.title,
    subtitle: p.subtitle || '',
    role: p.role || '',
    description: p.shortDescription || p.description,
    tags: p.techStack || [],
    live: p.live,
    github: p.github,
    youtube: p.youtube,
    badge: p.badge || '',
  }))
  const [typedText, setTypedText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [loopNum, setLoopNum] = useState(0)

  // Carousel interactive preset state
  const [selectedPreset, setSelectedPreset] = useState('cylinder')
  const [showHeroVideo, setShowHeroVideo] = useState(false)
  const heroVideoRef = useRef(null)
  const [internalDark, setInternalDark] = useState(() => {
    if (typeof darkMode === 'boolean') return darkMode
    if (typeof document !== 'undefined') return document.documentElement.classList.contains('dark')
    return false
  })
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200)

  const roles = profile.roles?.length ? profile.roles : [
    'Full-Stack Developer',
    'MERN Stack Architect',
    'Software Engineer',
    'AI Solutions Developer',
    'Enterprise ERP Architect'
  ]
  const typingSpeed = 90
  const deletingSpeed = 45
  const pauseTime = 1600

  // Detect theme dynamically
  useEffect(() => {
    if (typeof darkMode === 'boolean') {
      setInternalDark(darkMode)
      return
    }

    const checkDark = () => {
      setInternalDark(document.documentElement.classList.contains('dark'))
    }
    checkDark()

    const observer = new MutationObserver(checkDark)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    const handleResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', handleResize)
    }
  }, [darkMode])

  const isThemeDark = typeof darkMode === 'boolean' ? darkMode : internalDark

  // Hero transition: show existing hero for 3s, transition to video for 9s, then back
  useEffect(() => {
    const durationMs = showHeroVideo ? 9000 : 3000
    const timer = setTimeout(() => {
      setShowHeroVideo((prev) => !prev)
    }, durationMs)
    return () => clearTimeout(timer)
  }, [showHeroVideo])

  // Restart and play video smoothly whenever transitioning into video view
  useEffect(() => {
    const videoEl = heroVideoRef.current
    if (!videoEl) return
    if (showHeroVideo) {
      videoEl.currentTime = 0
      const playPromise = videoEl.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {})
      }
    } else {
      videoEl.pause()
    }
  }, [showHeroVideo])

  // Typewriter effect
  useEffect(() => {
    const handleTyping = () => {
      const currentRole = roles[loopNum % roles.length]
      const updatedText = isDeleting
        ? currentRole.substring(0, textIndex - 1)
        : currentRole.substring(0, textIndex + 1)

      setTypedText(updatedText)

      if (!isDeleting && updatedText === currentRole) {
        setTimeout(() => setIsDeleting(true), pauseTime)
      } else if (isDeleting && updatedText === '') {
        setIsDeleting(false)
        setLoopNum(loopNum + 1)
        setTextIndex(0)
        return
      }

      setTimeout(() => {
        setTextIndex(isDeleting ? textIndex - 1 : textIndex + 1)
      }, isDeleting ? deletingSpeed : typingSpeed)
    }

    const timer = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed)
    return () => clearTimeout(timer)
  }, [textIndex, isDeleting, loopNum])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) element.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToProject = (projectId) => {
    const el = document.getElementById(`project-${projectId}`) || document.getElementById('projects')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      el.classList.add('ring-2', 'ring-[#fbad18]', 'ring-offset-4')
      setTimeout(() => {
        el.classList.remove('ring-2', 'ring-[#fbad18]', 'ring-offset-4')
      }, 2000)
    }
  }

  const openResume = () => {
    window.open(resolveAsset(profile.cvUrl, 'asset:cv'), '_blank')
  }

  // Adaptive card width tailored for the right-hand side hero column
  const cardWidth = windowWidth < 640 ? 145 : windowWidth < 1024 ? 165 : 185

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-12 transition-colors duration-500"
      style={{
        backgroundColor: isThemeDark ? '#07070c' : '#ffffff',
        backgroundImage: isThemeDark
          ? 'radial-gradient(circle at 50% 0%, rgba(7, 50, 79, 0.35) 0%, rgba(7, 7, 12, 0) 70%)'
          : 'linear-gradient(to bottom, #f8fafc 0%, #ffffff 50%, rgba(7, 50, 79, 0.05) 100%)'
      }}
    >
      {/* Crisp background ambient lighting */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#07324f]/[0.04] via-transparent to-[#fbad18]/[0.05] dark:from-[#07324f]/[0.18] dark:via-transparent dark:to-[#fbad18]/[0.06] pointer-events-none" />

      {/* Subtle tech dot matrix */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(7,50,79,0.45) 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }}
      />

      {/* ── Hero Video Transition Layer (appears after 3s for 9s) ── */}
      <div
        className={`absolute inset-0 z-20 transition-all duration-1000 ease-in-out ${
          showHeroVideo
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-105 pointer-events-none'
        }`}
        aria-hidden={!showHeroVideo}
      >
        <video
          ref={heroVideoRef}
          src={heroVideo}
          muted
          playsInline
          loop
          preload="auto"
          className="w-full h-full object-cover"
        />
        {/* Subtle cinematic vignette so controls & header remain crisp */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/40 pointer-events-none" />
      </div>

      {/* Subtle Hero View Switcher Pill */}
      <button
        type="button"
        onClick={() => setShowHeroVideo((prev) => !prev)}
        className="absolute bottom-5 right-5 z-30 inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold backdrop-blur-md border border-[#fbad18]/40 bg-[#07324f]/85 text-[#fbad18] hover:bg-[#07324f] shadow-lg transition-all duration-300 cursor-pointer"
        title={showHeroVideo ? 'Return to Hero Intro' : 'Play Hero Video'}
      >
        {showHeroVideo ? (
          <>
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Back to Intro</span>
          </>
        ) : (
          <>
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Watch Reel</span>
          </>
        )}
      </button>

      <div
        className={`container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl transition-all duration-1000 ease-in-out ${
          showHeroVideo ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
        }`}
      >
        {/* Balanced 2-Column Hero: Left Intro + Right 3D Circular Carousel */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-8 items-center">

          {/* ── Left Column: Personal Introduction ── */}
          <div className="lg:col-span-6 text-left space-y-4">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#07324f]/[0.07] dark:bg-[#07324f]/50 border border-[#07324f]/20 dark:border-[#fbad18]/35 backdrop-blur-md shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#fbad18] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#fbad18]" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-[#07324f] dark:text-[#fbad18]">
                {profile.availability}
              </span>
            </div>

            {/* Name Heading */}
            <div className="space-y-1">
              <span className="text-xs font-bold tracking-widest uppercase text-[#d99006] dark:text-[#fbad18] block">
                {profile.tagline}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-5xl font-black tracking-tight leading-tight">
                <span className="text-[#07324f] dark:text-white">{profile.firstName} </span>
                <span className="text-[#fbad18]">
                  {profile.lastName}
                </span>
              </h1>
            </div>

            {/* Dynamic Typewriter */}
            <div className="flex items-center flex-wrap gap-2 text-base sm:text-lg font-medium">
              <span className="text-gray-700 dark:text-gray-200">Engineering as a</span>
              <span className="font-extrabold typing-text">{typedText}</span>
              <span className="blinking-cursor ml-0.5">|</span>
            </div>

            {/* Clean Professional Bio */}
            <p className="text-sm sm:text-base text-gray-700 dark:text-gray-200 max-w-xl leading-relaxed font-normal">
              {profile.heroBio}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                onClick={() => scrollToSection('projects')}
                className="group relative px-5 py-2.5 bg-[#fbad18] hover:bg-[#ffc145] text-[#07324f] rounded-xl font-bold text-xs sm:text-sm shadow-md shadow-[#fbad18]/25 hover:shadow-[#fbad18]/45 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden flex items-center gap-2 cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                <span>Explore Projects</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                onClick={openResume}
                className="px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm border border-[#07324f]/25 dark:border-white/15 bg-white/90 dark:bg-white/[0.05] backdrop-blur-md text-[#07324f] dark:text-gray-100 hover:border-[#fbad18] dark:hover:border-[#fbad18] hover:text-[#07324f] dark:hover:text-[#fbad18] transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Eye className="w-4 h-4 text-[#fbad18]" />
                <span>View CV</span>
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className="px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm text-[#07324f] dark:text-[#fbad18] hover:bg-[#07324f]/5 dark:hover:bg-white/10 transition-all cursor-pointer border border-transparent hover:border-[#fbad18]/40"
              >
                Contact Me
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-2.5 pt-2 max-w-lg">
              {(profile.metrics || []).map((m, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white/80 dark:bg-[#07324f]/30 border border-gray-200/90 dark:border-[#07324f] text-center shadow-xs">
                  <div className={`text-xl sm:text-2xl font-black ${idx === 2 ? 'text-[#fbad18]' : 'text-[#07324f] dark:text-[#fbad18]'}`}>
                    {m.value}
                  </div>
                  <div className="text-[11px] font-semibold text-gray-600 dark:text-gray-300">{m.label}</div>
                </div>
              ))}
            </div>

            {/* Direct Social Links */}
            <div className="flex items-center gap-2 pt-1 text-gray-600 dark:text-gray-300">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mr-1">
                Connect:
              </span>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-gray-200/90 dark:border-white/10 bg-white/80 dark:bg-[#07324f]/40 text-[#07324f] dark:text-gray-200 hover:text-[#fbad18] dark:hover:text-[#fbad18] hover:border-[#fbad18] dark:hover:border-[#fbad18] transition-colors shadow-xs cursor-pointer"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-gray-200/90 dark:border-white/10 bg-white/80 dark:bg-[#07324f]/40 text-[#07324f] dark:text-gray-200 hover:text-[#fbad18] dark:hover:text-[#fbad18] hover:border-[#fbad18] dark:hover:border-[#fbad18] transition-colors shadow-xs cursor-pointer"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={contact.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg border border-gray-200/90 dark:border-white/10 bg-white/80 dark:bg-[#07324f]/40 text-[#07324f] dark:text-gray-200 hover:text-[#fbad18] dark:hover:text-[#fbad18] hover:border-[#fbad18] dark:hover:border-[#fbad18] transition-colors shadow-xs cursor-pointer"
                title="Telegram"
              >
                <Telegram className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="p-2 rounded-lg border border-gray-200/90 dark:border-white/10 bg-white/80 dark:bg-[#07324f]/40 text-[#07324f] dark:text-gray-200 hover:text-[#fbad18] dark:hover:text-[#fbad18] hover:border-[#fbad18] dark:hover:border-[#fbad18] transition-colors shadow-xs cursor-pointer"
                title="Email Marelign"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* ── Right Column: Interactive 3D Circular Carousel ── */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="rounded-2xl border border-gray-200/90 dark:border-white/10 bg-white/80 dark:bg-[#0c0d18]/90 backdrop-blur-xl shadow-xl dark:shadow-2xl dark:shadow-black/60 overflow-hidden p-3 sm:p-4">
              
              {/* Top Controls Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-200/70 dark:border-white/[0.08] mb-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-[#07324f] text-[#fbad18] shadow-xs">
                    <Box className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-[#07324f] dark:text-white block leading-tight">
                      Project Showcase
                    </span>
                    <span className="text-[10px] text-gray-600 dark:text-gray-300 flex items-center gap-1 font-medium">
                      <MousePointerClick className="w-3 h-3 text-[#fbad18]" />
                      Drag to rotate &bull; Click to open
                    </span>
                  </div>
                </div>

                {/* Shape Preset Switcher */}
                <div className="flex items-center gap-1 p-0.5 rounded-lg bg-gray-100 dark:bg-white/[0.06] border border-gray-200/80 dark:border-white/10">
                  {[
                    { id: 'cylinder', label: 'Cylinder' },
                    { id: 'orbit', label: 'Orbit' },
                    { id: 'wheel', label: 'Wheel' }
                  ].map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => setSelectedPreset(preset.id)}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                        selectedPreset === preset.id
                          ? 'bg-[#07324f] text-[#fbad18] shadow-xs'
                          : 'text-gray-600 dark:text-gray-300 hover:text-[#07324f] dark:hover:text-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3D Carousel Stage */}
              <div
                style={{ width: '100%', height: '440px', position: 'relative' }}
                className="rounded-xl overflow-hidden bg-gradient-to-b from-[#07324f]/[0.04] via-slate-50/40 to-white/60 dark:from-[#071522] dark:via-[#060d14] dark:to-[#05060b] border border-gray-200/50 dark:border-white/[0.05]"
              >
                <CircularCarousel
                  items={PORTFOLIO_PROJECTS}
                  preset={selectedPreset}
                  intro="rise"
                  cardWidth={cardWidth}
                  aspectRatio={1}
                  speed={14}
                  captions={true}
                  gap={20}
                  tilt={-4}
                  curve={1}
                  perspective={2200}
                  autoplay="drift"
                  interval={3}
                  direction="left"
                  momentum={0.6}
                  snap
                  pauseOnHover
                  focusOnClick
                  draggable
                  parallax={0.25}
                  stretch={0.4}
                  fadeColor={isThemeDark ? '#07080f' : '#f1f5f9'}
                  depthFade={0.5}
                  innerShade={isThemeDark ? 0.45 : 0.2}
                  cornerRadius={10}
                  onItemClick={(item) => scrollToProject(item.id)}
                />
              </div>

              {/* Bottom Quick Tip */}
              <div className="pt-2.5 flex items-center justify-between text-[11px] text-gray-600 dark:text-gray-300 border-t border-gray-200/70 dark:border-white/[0.08] mt-2">
                <span className="flex items-center gap-1.5 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-[#fbad18]" />
                  Showing {PORTFOLIO_PROJECTS.length} Real Production Systems
                </span>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="font-bold text-[#07324f] dark:text-[#fbad18] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  View All Details <ArrowRight className="w-3 h-3" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>

      <style>{`
        .typing-text {
          background: linear-gradient(135deg, #07324f 0%, #0d4b75 50%, #fbad18 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .dark .typing-text {
          background: linear-gradient(135deg, #fbad18 0%, #ffd06b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .blinking-cursor {
          display: inline-block;
          width: 2.5px;
          height: 1.2em;
          background: #fbad18;
          animation: blink 1s step-end infinite;
          vertical-align: middle;
        }
        
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  )
}

export default Home

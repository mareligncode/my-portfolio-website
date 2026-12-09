import { useRef, useEffect } from 'react'
import { GitBranch, Calendar, Quote, Zap, Code2, Briefcase } from 'lucide-react'
import photo from '../assets/marelignyimer.jpg'
import marelign from '../assets/marelign.png'

const About = () => {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('animate-in')
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-16 overflow-hidden bg-white dark:bg-[#0a0a0a] transition-colors duration-500"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-[#07324f] rounded-full mix-blend-multiply filter blur-3xl opacity-[0.06] animate-blob" />
        <div className="absolute top-0 -right-4 w-96 h-96 bg-[#fbad18] rounded-full mix-blend-multiply filter blur-3xl opacity-[0.06] animate-blob animation-delay-2000" />
        <div className="absolute bottom-32 left-20 w-96 h-96 bg-[#0d4b75] rounded-full mix-blend-multiply filter blur-3xl opacity-[0.05] animate-blob animation-delay-4000" />
      </div>

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ── */}
        <div className="text-center mb-16 about-fade-up">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-[#d99006] dark:text-[#fbad18] mb-2">
            About Me
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#07324f] dark:text-white tracking-tight">
            Engineering Systems That <span className="gradient-text">Make An Impact</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#07324f] to-[#fbad18] mx-auto rounded-full mt-4"></div>
        </div>

        {/* ── Two-Column Layout ── */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">

          {/* ── Left — Profile Card + Stats ── */}
          <div className="space-y-8 about-slide-right">

            {/* Profile Card – big soft rectangle with inner photo card, like template */}
            <div className="relative rounded-[28px] sm:rounded-[32px] bg-gradient-to-br from-[#07324f]/[0.08] via-slate-50 to-white dark:from-[#07324f] dark:via-[#051f31] dark:to-slate-950 shadow-2xl overflow-hidden px-4 sm:px-8 md:px-10 py-6 sm:py-8">
              {/* Top-right dots */}
              <div
                className="pointer-events-none hidden sm:block absolute -top-10 right-4 w-52 h-32 opacity-40 text-[#07324f] dark:text-[#fbad18]"
                style={{
                  backgroundImage: 'radial-gradient(currentColor 2px, transparent 2px)',
                  backgroundSize: '12px 12px',
                  borderBottomLeftRadius: '999px',
                }}
              />
              {/* Bottom-left dots */}
              <div
                className="pointer-events-none hidden sm:block absolute bottom-0 left-10 w-52 h-28 opacity-40 text-[#fbad18] dark:text-[#fbad18]/60"
                style={{
                  backgroundImage: 'radial-gradient(currentColor 2px, transparent 2px)',
                  backgroundSize: '12px 12px',
                  borderTopRightRadius: '999px',
                }}
              />

              {/* Content row: BIG photo on the left, empty space on the right (like template) */}
              <div className="relative flex items-end md:items-stretch min-h-[290px] sm:min-h-[360px] md:min-h-[420px]">
                {/* Glow accents behind image */}
                <div className="pointer-events-none absolute -top-10 left-6 w-36 sm:w-44 h-36 sm:h-44 rounded-[48px] bg-[#fbad18]/20 blur-3xl" />
                <div className="pointer-events-none absolute bottom-8 left-24 sm:left-44 w-44 sm:w-56 h-36 sm:h-44 rounded-[56px] bg-[#07324f]/20 blur-3xl" />

                {/* Image block – balanced width/height (no "thin" look) */}
                <div className="relative w-full sm:w-[86%] md:w-[72%] lg:w-[68%] max-w-none translate-x-0 md:-translate-x-6 self-end">
                  <div className="relative w-full aspect-[4/5] overflow-hidden rounded-[34px] shadow-[0_28px_70px_rgba(15,23,42,0.18)]">
                    <img
                      src={marelign}
                      alt="Marelign Yimer — Full-Stack Software Engineer & AI Developer"
                      loading="eager"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover object-[50%_18%]"
                    />
                  </div>
                </div>

                {/* Right side left empty so background shows, matching template composition */}
                <div className="hidden md:block flex-1" />
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
              {[
                { value: '15+', label: 'Projects', Icon: GitBranch },
                { value: '3+',  label: 'Years Exp.', Icon: Calendar },
              ].map((stat) => (
                <div key={stat.label} className="text-center group flex-1">
                  <div className="text-base text-gray-400 dark:text-gray-600 mb-2 group-hover:scale-110 group-hover:text-[#fbad18] transition-all duration-300 flex justify-center">
                    <stat.Icon className="w-5 h-5" />
                  </div>
                  <div className="text-2xl font-extrabold text-[#07324f] dark:text-[#fbad18]">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right — Bio + Philosophy ── */}
          <div className="space-y-8 about-slide-left">

            {/* Bio Card */}
            <div className="bg-white dark:bg-gray-800/30 rounded-3xl p-8 backdrop-blur-sm border border-gray-200 dark:border-gray-700/50 shadow-xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#07324f] flex items-center justify-center text-[#fbad18] text-xl shadow-lg flex-shrink-0">
                  <Quote className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-[#07324f] dark:text-white mb-2">
                    My Background
                  </h4>
                  <div className="w-20 h-1 bg-gradient-to-r from-[#07324f] to-[#fbad18] rounded-full" />
                </div>
              </div>

              <div className="space-y-5 text-gray-600 dark:text-gray-400">
                <p className="text-base leading-relaxed">
                  I hold a{' '}
                  <span className="text-[#07324f] dark:text-[#fbad18] font-semibold">
                    BSc in Computer Science at BahirDar University,
                  </span>{' '}
                  and specialized as a Full Stack & MERN Developer, mastering algorithms, scalable distributed systems, and modern web application development. That
                  foundation combined with real-world project experience lets me architect solutions that are
                  both technically sound and user-centric.
                </p>

                {/* RAMA Experience Highlight */}
                <div className="flex items-start gap-3.5 rounded-2xl bg-[#07324f] text-white p-4 border border-[#fbad18]/40 shadow-md">
                  <div className="mt-0.5 h-9 w-9 rounded-xl bg-[#fbad18] text-[#07324f] flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-white">
                        Full-Stack Developer @ <span className="text-[#fbad18]">RAMA Software &amp; IT Solutions</span>
                      </span>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#fbad18]/15 text-[#fbad18] border border-[#fbad18]/30">
                        2026 – Present
                      </span>
                    </div>
                    <p className="text-xs text-gray-200 mt-1 leading-relaxed">
                      Architecting &amp; shipping production-grade enterprise ERP systems powering daily manufacturing, inventory, HR, and finance operations.
                    </p>
                  </div>
                </div>

                {/* Pull quote */}
                <div className="relative pl-5 border-l-4 border-[#fbad18] py-1">
                  <p className="text-base italic text-gray-700 dark:text-gray-300">
                    "I don't just write code I solve problems, lead with empathy, and build with the end-user always in mind."
                  </p>
                </div>

                <p className="text-base leading-relaxed">
                  My passion lies in bridging{' '}
                  <span className="text-[#07324f] dark:text-[#fbad18] font-semibold">design</span> and{' '}
                  <span className="text-[#07324f] dark:text-[#fbad18] font-semibold">developing</span>  turning
                  complex requirements into clean, maintainable systems that scale.
                </p>

                {/* Simple philosophy pills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-start gap-3 rounded-2xl bg-[#07324f]/[0.05] dark:bg-[#07324f]/40 px-4 py-3 border border-[#07324f]/15 dark:border-[#07324f]">
                    <div className="mt-0.5 h-8 w-8 rounded-xl bg-[#07324f] text-[#fbad18] flex items-center justify-center text-sm flex-shrink-0">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#07324f] dark:text-white">Fast &amp; Scalable</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        Apps engineered for performance and future growth.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl bg-[#fbad18]/10 dark:bg-[#fbad18]/10 px-4 py-3 border border-[#fbad18]/30 dark:border-[#fbad18]/25">
                    <div className="mt-0.5 h-8 w-8 rounded-xl bg-[#fbad18] text-[#07324f] flex items-center justify-center text-sm flex-shrink-0">
                      <Code2 className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#07324f] dark:text-white">Clean Code</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        Maintainable, readable solutions teams enjoy working with.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative blobs */}
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-br from-[#07324f]/20 to-[#fbad18]/20 rounded-full blur-3xl opacity-25 -z-10 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-gradient-to-br from-[#0d4b75]/20 to-[#07324f]/20 rounded-full blur-3xl opacity-20 -z-10 pointer-events-none" />

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33%       { transform: translate(30px, -50px) scale(1.1); }
          66%       { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob            { animation: blob 7s infinite; }
        .animation-delay-2000    { animation-delay: 2s; }
        .animation-delay-4000    { animation-delay: 4s; }

        @keyframes fadeUp    { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideRight{ from { opacity:0; transform:translateX(-36px); } to { opacity:1; transform:translateX(0); } }
        @keyframes slideLeft { from { opacity:0; transform:translateX(36px); }  to { opacity:1; transform:translateX(0); } }

        .about-fade-up     { animation: fadeUp    0.9s ease-out both; }
        .about-slide-right { animation: slideRight 0.9s ease-out 0.15s both; }
        .about-slide-left  { animation: slideLeft  0.9s ease-out 0.25s both; }
      `}</style>
    </section>
  )
}

export default About
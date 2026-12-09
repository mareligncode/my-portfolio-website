import { Download, GraduationCap, Briefcase } from 'lucide-react'
import resume from '../assets/marelign yimer.pdf'

const Resume = () => {
  const education = [
    {
      year: '2023 - 2026',
      degree: 'Bachelor of Science in Computer Science',
      institution: 'Bahir Dar University',
      description: 'Specialized in Full-Stack Development & Distributed Systems',
      cgpa: '3.65',
    },
  ]

  const experience = [
    {
      year: '2026 June – Present',
      position: 'Full-Stack Developer',
      company: 'RAMA Software and IT Solutions',
      description: [
        'Architected and developed a production-grade ERP system with a team for Vector Advert & Manufacturing Company, digitizing manufacturing, inventory, HR, finance, CRM, and business operations.',
        'Built scalable frontend and backend services using React.js, Node.js, Express.js, PostgreSQL, and ORM, with REST APIs and role-based access control.',
        'Implemented real-time analytics and system updates using WebSockets, Supabase, and microservices-based backend architecture.',
        'Deployed and supported the system for real-world daily business operations, from development through testing and production use.',
      ],
    },
    {
      year: '2025 – 2026',
      position: 'Full-Stack Developer',
      company: 'Freelance & Contract',
      description:
        'Advanced development of scalable web and mobile applications using React, React Native with Expo, Node.js, Express, Golang, MySQL, and ORM. Mentoring junior developers and implementing best practices.',
    },
    {
      year: '2024 – 2025',
      position: 'Junior Full-Stack Developer',
      company: 'Bahir Dar University',
      description:
        'Developed and maintained multiple projects. Worked with various technologies including MongoDB, Express, React, and Node.js.',
    },
    {
      year: '2023',
      position: 'Algorithm, Programming & Machine Learning Basics',
      company: 'Bahir Dar University',
      description:
        'Started my professional journey studying the logic of programming and learning industry best practices.',
    },
  ]

  const downloadResume = () => {
    // Placeholder - replace with actual resume URL
    const resumeUrl = resume
    const link = document.createElement('a')
    link.href = resumeUrl
    link.download = 'Marelign.pdf'
    link.click()
  }

  return (
    <section
      id="resume"
      className="py-24 md:py-32 dark:bg-[#0a0a0a] bg-[#fafafa]"
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-reveal">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 dark:text-white text-gray-900 tracking-tight">
              My <span className="gradient-text">Resume</span>
            </h2>
            <div className="section-divider scroll-reveal-scale"></div>
            <div className="mt-10 scroll-reveal-scale">
              <button
                onClick={downloadResume}
                className="magnetic-btn ripple px-8 py-4 bg-[#fbad18] hover:bg-[#ffc145] text-[#07324f] rounded-xl font-bold text-base shadow-lg shadow-[#fbad18]/25 hover-glow group cursor-pointer"
              >
                <span className="flex items-center">
                  <Download className="w-5 h-5 mr-2 group-hover:translate-y-0.5 transition-transform" />
                  Download Resume (PDF)
                </span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 lg:gap-20">
            {/* Education */}
            <div className="scroll-reveal-left">
              <h3 className="text-3xl font-bold mb-12 dark:text-white text-[#07324f] flex items-center">
                <div className="w-12 h-12 bg-[#07324f] rounded-xl flex items-center justify-center mr-4 shadow-lg pulse-glow hover:scale-110 transition-transform border border-[#fbad18]/30">
                  <GraduationCap className="w-6 h-6 text-[#fbad18]" />
                </div>
                Education
              </h3>
              <div className="space-y-10">
                {education.map((edu, index) => (
                  <div
                    key={index}
                    className="relative pl-10 border-l-2 border-[#07324f]/30 dark:border-[#fbad18]/30 stagger-item hover-glow group"
                  >
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-[#fbad18] rounded-full shadow-lg group-hover:scale-150 group-hover:shadow-xl transition-all duration-300 border-2 border-[#07324f]"></div>
                    <div className="mb-3">
                      <span className="text-sm font-bold text-[#d99006] dark:text-[#fbad18] uppercase tracking-wider">
                        {edu.year}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold mb-2 dark:text-white text-gray-900">
                      {edu.degree}
                    </h4>
                    <p className="text-[#07324f] dark:text-[#fbad18] font-semibold mb-3">
                      {edu.institution}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                      {edu.description}
                    </p>
                    {edu.cgpa && (
                      <p className="text-gray-800 dark:text-gray-200 font-semibold mt-2">
                        CGPA: <span className="text-[#07324f] dark:text-[#fbad18]">{edu.cgpa}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="scroll-reveal-right">
              <h3 className="text-3xl font-bold mb-12 dark:text-white text-[#07324f] flex items-center">
                <div className="w-12 h-12 bg-[#07324f] rounded-xl flex items-center justify-center mr-4 shadow-lg pulse-glow hover:scale-110 transition-transform border border-[#fbad18]/30">
                  <Briefcase className="w-6 h-6 text-[#fbad18]" />
                </div>
                Experience
              </h3>
              <div className="space-y-10">
                {experience.map((exp, index) => (
                  <div
                    key={index}
                    className="relative pl-10 border-l-2 border-[#07324f]/30 dark:border-[#fbad18]/30 stagger-item hover-glow group"
                  >
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-[#fbad18] rounded-full shadow-lg group-hover:scale-150 group-hover:shadow-xl transition-all duration-300 border-2 border-[#07324f]"></div>
                    <div className="mb-3">
                      <span className="text-sm font-bold text-[#d99006] dark:text-[#fbad18] uppercase tracking-wider">
                        {exp.year}
                      </span>
                    </div>
                    <h4 className="text-xl font-bold mb-2 dark:text-white text-gray-900">
                      {exp.position}
                    </h4>
                    <p className="text-[#07324f] dark:text-[#fbad18] font-semibold mb-3">
                      {exp.company}
                    </p>
                    {Array.isArray(exp.description) ? (
                      <ul className="space-y-2 text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#fbad18] font-bold mt-0.5">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Resume

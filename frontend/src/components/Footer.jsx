import { Github, Linkedin, Telegram, Mail } from './Icons'
import { usePortfolio } from '../context/PortfolioContext'

const Footer = () => {
  const { content } = usePortfolio()
  const { profile, contact } = content
  const currentYear = new Date().getFullYear()

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="py-8 dark:bg-[#05080c] bg-[#07324f] text-gray-300 border-t border-[#0d4b75] dark:border-[#07324f]/50">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-[#fbad18] rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-[#07324f] font-black text-lg">{profile.brandInitials}</span>
                </div>
                <span className="text-white font-bold text-xl">
                  {profile.brandSubtitle}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-gray-300">
                Building modern, scalable application applications with passion and
                precision.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-[#fbad18] font-bold mb-6 text-lg">Quick Links</h4>
              <ul className="space-y-3">
                <li>
                  <button
                    onClick={() => scrollToSection('home')}
                    className="text-sm hover:text-[#fbad18] transition-colors duration-200 cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('about')}
                    className="text-sm hover:text-[#fbad18] transition-colors duration-200 cursor-pointer"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('projects')}
                    className="text-sm hover:text-[#fbad18] transition-colors duration-200 cursor-pointer"
                  >
                    Projects
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('blog')}
                    className="text-sm hover:text-[#fbad18] transition-colors duration-200 cursor-pointer"
                  >
                    Daily Blog
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="text-sm hover:text-[#fbad18] transition-colors duration-200 cursor-pointer"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-[#fbad18] font-bold mb-6 text-lg">Connect</h4>
              <div className="flex space-x-4">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-[#fbad18] hover:text-[#07324f] transition-all duration-300 group backdrop-blur-sm border border-white/15 magnetic-btn hover-glow"
                >
                  <Github className="w-5 h-5 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300" />
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-[#fbad18] hover:text-[#07324f] transition-all duration-300 group backdrop-blur-sm border border-white/15 magnetic-btn hover-glow"
                >
                  <Linkedin className="w-5 h-5 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300" />
                </a>
              
                <a
                  href={contact.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-[#fbad18] hover:text-[#07324f] transition-all duration-300 group backdrop-blur-sm border border-white/15 magnetic-btn hover-glow"
                >
                  <Telegram className="w-5 h-5 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300" />
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  aria-label="Email"
                  className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-[#fbad18] hover:text-[#07324f] transition-all duration-300 group backdrop-blur-sm border border-white/15 magnetic-btn hover-glow"
                >
                  <Mail className="w-5 h-5 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300" />
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/15 pt-8 text-center">
            <p className="text-sm text-gray-300">
              © 2022-{currentYear} {profile.firstName} {profile.lastName}: Full-Stack Developer Portfolio. All rights
              reserved.
            </p>
            <p className="text-xs mt-3 text-gray-400">
              Built with React js, Tailwind CSS.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer


import { Github, Youtube, ExternalLink } from './Icons'
import { usePortfolio } from '../context/PortfolioContext'
import { resolveAsset } from '../data/defaultPortfolioContent'

const Projects = () => {
  const { content } = usePortfolio()
  const projects = (content.projects || []).map((p) => ({
    ...p,
    image: resolveAsset(p.image, 'asset:erp'),
  }))

  return (
    <section
      id="projects"
      className="py-12 md:py-16 dark:bg-[#0f0f0f] bg-white"
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 scroll-reveal">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 dark:text-white text-gray-900 tracking-tight">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <div className="section-divider scroll-reveal-scale"></div>
            <p className="mt-8 text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed scroll-reveal">
              Production-grade applications, enterprise ERP platforms, and full stack MERN solutions engineered for performance and real-world impact.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                id={`project-${project.id}`}
                className="hover-lift glass-card card-tilt rounded-2xl overflow-hidden group stagger-item hover-glow"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Project Image */}
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute inset-0 shimmer"></div>
                  <img
                    src={project.image}
                    alt={`${project.title} - Full Stack & MERN Developer Project by Marelign Yimer`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 scale-on-hover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-90"></div>
                  <div className="absolute bottom-4 left-4 right-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold text-white mb-1">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <p className="text-gray-600 dark:text-gray-400 mb-5 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#07324f]/[0.07] dark:bg-[#07324f]/50 text-[#07324f] dark:text-[#fbad18] border border-[#07324f]/15 dark:border-[#fbad18]/25"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-6 pt-4 border-t border-gray-200 dark:border-gray-800">
                    {project.github && project.github !== '#' && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-sm font-semibold text-[#07324f] dark:text-gray-300 hover:text-[#fbad18] dark:hover:text-[#fbad18] transition-colors group/link"
                      >
                        <Github className="w-4 h-4 mr-1.5 group-hover/link:scale-110 transition-transform" />
                        Code
                      </a>
                    )}
                    {project.youtube && (
                      <a
                        href={project.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-sm font-semibold text-[#07324f] dark:text-gray-300 hover:text-[#fbad18] dark:hover:text-[#fbad18] transition-colors group/link"
                      >
                        <Youtube className="w-4 h-4 mr-1.5 group-hover/link:scale-110 transition-transform text-red-500" />
                        Video
                      </a>
                    )}
                    {project.live && project.live !== '#' && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-sm font-semibold text-[#07324f] dark:text-gray-300 hover:text-[#fbad18] dark:hover:text-[#fbad18] transition-colors group/link"
                      >
                        <ExternalLink className="w-4 h-4 mr-1.5 group-hover/link:scale-110 transition-transform" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects

